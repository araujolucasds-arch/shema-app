
/*
 * SHEMA — Backend Supabase
 * Camada de dados para autenticação, estudos, sermões e recursos bíblicos.
 *
 * Requisitos:
 * - Supabase JS v2 carregado antes deste arquivo.
 * - supabase-config.js carregado antes deste arquivo.
 * - RLS habilitado nas tabelas do projeto.
 */

(function () {
  'use strict';

  const config = window.SHEMA_SUPABASE_CONFIG || {};
  const hasConfig = Boolean(
    config.url &&
    config.publishableKey &&
    window.supabase &&
    window.supabase.createClient
  );

  const unavailable = () => {
    throw new Error(
      'Supabase não configurado. Verifique a URL e a chave pública em supabase-config.js.'
    );
  };

  const client = hasConfig
    ? window.supabase.createClient(config.url, config.publishableKey, {
        auth: {
          autoRefreshToken: true,
          persistSession: true,
          detectSessionInUrl: true,
          flowType: 'pkce'
        }
      })
    : null;

  let currentUser = null;

  function requireClient() {
    if (!client) unavailable();
    return client;
  }

  function omitUndefined(object) {
    return Object.fromEntries(
      Object.entries(object).filter(([, value]) => value !== undefined)
    );
  }

  function pick(object, keys) {
    const result = {};
    keys.forEach((key) => {
      if (object && object[key] !== undefined) {
        result[key] = object[key];
      }
    });
    return result;
  }

  function firstDefined(...values) {
    return values.find((value) => value !== undefined && value !== null);
  }

  function normalizeSermonType(type) {
    if (!type) return 'expository';

    const value = String(type).toLowerCase().trim();

    const types = {
      'expositivo': 'expository',
      'expositiva': 'expository',
      'expository': 'expository',
      'textual': 'textual',
      'temático': 'topical',
      'tematico': 'topical',
      'tópico': 'topical',
      'topical': 'topical',
      'narrativo': 'narrative',
      'narrativa': 'narrative',
      'narrative': 'narrative',
      'devocional': 'devotional',
      'devotional': 'devotional',
      'evangelístico': 'evangelistic',
      'evangelistico': 'evangelistic',
      'evangelística': 'evangelistic',
      'evangelistica': 'evangelistic',
      'evangelistic': 'evangelistic',
      'ensino': 'teaching',
      'aula': 'teaching',
      'teaching': 'teaching'
    };

    return types[value] || value;
  }

  function normalizeSermonStatus(status) {
    const value = String(status || 'draft').toLowerCase().trim();
    const statuses = {
      'rascunho': 'draft',
      'draft': 'draft',
      'em construção': 'in_progress',
      'em construcao': 'in_progress',
      'in_progress': 'in_progress',
      'em andamento': 'in_progress',
      'concluído': 'ready',
      'concluido': 'ready',
      'ready': 'ready',
      'pregado': 'preached',
      'preached': 'preached',
      'arquivado': 'archived',
      'archived': 'archived'
    };
    return statuses[value] || 'draft';
  }

  function displaySermonStatus(status) {
    return ({
      draft: 'Rascunho',
      in_progress: 'Em construção',
      ready: 'Concluído',
      preached: 'Pregado',
      archived: 'Arquivado'
    })[status] || 'Rascunho';
  }

  function displaySermonType(type) {
    return ({
      expository: 'Expositiva',
      textual: 'Textual',
      topical: 'Temática',
      narrative: 'Narrativa',
      devotional: 'Devocional',
      evangelistic: 'Evangelística',
      teaching: 'Ensino',
      other: 'Outro'
    })[type] || type || 'Expositiva';
  }

  // Converte o erro de uma Edge Function em Error com a mensagem, o código e se vale tentar de novo.
  async function functionFailure(error, fallback) {
    let detail = error.message || fallback;
    let code = '', retryable = false;
    try {
      if (error.context && typeof error.context.json === 'function') {
        const body = await error.context.clone().json();
        detail = body.error || body.message || detail;
        code = body.code || '';
        retryable = body.retryable === true;
      }
    } catch (_) {}
    const failure = new Error(detail);
    failure.code = code;
    failure.retryable = retryable || !!(error.context && [503, 504].includes(error.context.status));
    return failure;
  }

  // Capas e PDFs do sermão ficam no bucket privado + registro em media_assets (related_type 'sermon').
  async function removeSermonCovers(supabase, sermonId, keepId) {
    const { data, error } = await supabase
      .from('media_assets')
      .select('id, storage_path')
      .eq('related_type', 'sermon')
      .eq('related_id', sermonId)
      .like('mime_type', 'image/%');
    if (error) throw error;
    const stale = (data || []).filter(row => String(row.id) !== String(keepId || ''));
    if (!stale.length) return 0;
    await supabase.storage.from('shema-private').remove(stale.map(row => row.storage_path));
    const { error: deleteError } = await supabase.from('media_assets').delete().in('id', stale.map(row => row.id));
    if (deleteError) throw deleteError;
    return stale.length;
  }

  // PDF original do sermão: arquivo no bucket privado + registro em media_assets (related_type 'sermon').
  async function removeSermonPdfs(supabase, sermonId, keepId) {
    const { data, error } = await supabase
      .from('media_assets')
      .select('id, storage_path')
      .eq('related_type', 'sermon')
      .eq('related_id', sermonId)
      .eq('mime_type', 'application/pdf');
    if (error) throw error;
    const stale = (data || []).filter(row => String(row.id) !== String(keepId || ''));
    if (!stale.length) return 0;
    await supabase.storage.from('shema-private').remove(stale.map(row => row.storage_path));
    const { error: deleteError } = await supabase.from('media_assets').delete().in('id', stale.map(row => row.id));
    if (deleteError) throw deleteError;
    return stale.length;
  }

  function mapSermon(row) {
    if (!row) return null;
    const createdAt = firstDefined(row.created_at, row.createdAt, null);
    const sermonType = firstDefined(row.sermon_type, row.sermonType, 'expository');

    return {
      ...row,
      reference: firstDefined(row.base_reference, row.baseReference, ''),
      baseReference: firstDefined(row.base_reference, row.baseReference, ''),
      type: displaySermonType(sermonType),
      sermonType,
      status: displaySermonStatus(row.status),
      proposition: firstDefined(row.central_proposition, row.centralProposition, ''),
      centralProposition: firstDefined(row.central_proposition, row.centralProposition, ''),
      note: firstDefined(row.objective, ''),
      objective: row.objective || '',
      privateNotes: firstDefined(row.private_notes, row.privateNotes, ''),
      preachedAt: firstDefined(row.preached_at, row.preachedAt, null),
      seriesId: firstDefined(row.series_id, row.seriesId, null),
      createdAt,
      date: createdAt ? new Date(createdAt).toLocaleDateString('pt-BR', { day: '2-digit', month: 'short', year: 'numeric' }) : '',
      updatedAt: firstDefined(row.updated_at, row.updatedAt, null)
    };
  }

  function mapStudy(row) {
    if (!row) return null;

    return {
      ...row,
      passageReference: firstDefined(row.passage_reference, row.passageReference, ''),
      studyType: firstDefined(row.study_type, row.studyType, 'exegetical'),
      historicalContext: firstDefined(row.historical_context, row.historicalContext, ''),
      literaryContext: firstDefined(row.literary_context, row.literaryContext, ''),
      structureAnalysis: firstDefined(row.structure_analysis, row.structureAnalysis, ''),
      originalLanguages: firstDefined(row.original_languages, row.originalLanguages, []),
      biblicalConnections: firstDefined(row.biblical_connections, row.biblicalConnections, []),
      theologicalThemes: firstDefined(row.theological_themes, row.theologicalThemes, []),
      pastoralApplication: firstDefined(row.pastoral_application, row.pastoralApplication, ''),
      researchData: firstDefined(row.research_data, row.researchData, {}),
      createdAt: firstDefined(row.created_at, row.createdAt, null),
      updatedAt: firstDefined(row.updated_at, row.updatedAt, null)
    };
  }

  function mapEvent(row) {
    if (!row) return null;

    return {
      ...row,
      startsAt: firstDefined(row.starts_at, row.startsAt, null),
      endsAt: firstDefined(row.ends_at, row.endsAt, null),
      eventType: firstDefined(row.event_type, row.eventType, 'general'),
      sermonId: firstDefined(row.sermon_id, row.sermonId, null),
      studyId: firstDefined(row.study_id, row.studyId, null),
      createdAt: firstDefined(row.created_at, row.createdAt, null)
    };
  }

  function sermonToDb(sermon) {
    return omitUndefined({
      title: sermon.title,
      subtitle: sermon.subtitle,
      base_reference: firstDefined(sermon.baseReference, sermon.base_reference, sermon.reference),
      sermon_type: normalizeSermonType(
        firstDefined(sermon.sermonType, sermon.sermon_type, sermon.type)
      ),
      status: normalizeSermonStatus(sermon.status),
      theme: sermon.theme,
      central_proposition: firstDefined(
        sermon.centralProposition,
        sermon.central_proposition,
        sermon.proposition
      ),
      objective: firstDefined(sermon.objective, sermon.note),
      introduction: sermon.introduction,
      development: sermon.development,
      conclusion: sermon.conclusion,
      appeal: sermon.appeal,
      manuscript: sermon.manuscript,
      private_notes: firstDefined(sermon.privateNotes, sermon.private_notes),
      tags: sermon.tags,
      preached_at: firstDefined(sermon.preachedAt, sermon.preached_at),
      series_id: firstDefined(sermon.seriesId, sermon.series_id)
    });
  }

  function studyToDb(study) {
    return omitUndefined({
      title: study.title,
      passage_reference: firstDefined(
        study.passageReference,
        study.passage_reference
      ),
      study_type: firstDefined(study.studyType, study.study_type),
      status: study.status,
      summary: study.summary,
      historical_context: firstDefined(
        study.historicalContext,
        study.historical_context
      ),
      literary_context: firstDefined(
        study.literaryContext,
        study.literary_context
      ),
      structure_analysis: firstDefined(
        study.structureAnalysis,
        study.structure_analysis
      ),
      original_languages: firstDefined(
        study.originalLanguages,
        study.original_languages
      ),
      biblical_connections: firstDefined(
        study.biblicalConnections,
        study.biblical_connections
      ),
      theological_themes: firstDefined(
        study.theologicalThemes,
        study.theological_themes
      ),
      pastoral_application: firstDefined(
        study.pastoralApplication,
        study.pastoral_application
      ),
      research_data: firstDefined(study.researchData, study.research_data)
    });
  }

  function eventToDb(event) {
    return omitUndefined({
      title: event.title,
      description: event.description,
      location: event.location,
      starts_at: firstDefined(event.startsAt, event.starts_at),
      ends_at: firstDefined(event.endsAt, event.ends_at),
      timezone: event.timezone,
      event_type: firstDefined(event.eventType, event.event_type),
      sermon_id: firstDefined(event.sermonId, event.sermon_id),
      study_id: firstDefined(event.studyId, event.study_id)
    });
  }

  async function getCurrentUser() {
    if (!client) return null;

    const { data, error } = await client.auth.getUser();
    if (error) throw error;

    currentUser = data.user || null;
    return currentUser;
  }

  async function getUserId() {
    const user = await getCurrentUser();

    if (!user) {
      throw new Error('Você precisa entrar na sua conta para realizar esta ação.');
    }

    return user.id;
  }

  async function runQuery(query) {
    const { data, error } = await query;

    if (error) throw error;
    return data;
  }

  const ready = (async () => {
    if (!client) {
      return { user: null, configured: false };
    }

    const { data, error } = await client.auth.getSession();

    if (error) throw error;

    currentUser = data.session?.user || null;

    return {
      user: currentUser,
      configured: true
    };
  })();

  const API = {
    client,
    ready,

    get configured() {
      return Boolean(client);
    },

    async getSession() {
      if (!client) return null;

      const { data, error } = await client.auth.getSession();
      if (error) throw error;

      currentUser = data.session?.user || null;
      return data.session;
    },

    async getCurrentUser() {
      return getCurrentUser();
    },

    // -------------------------------------------------------
    // AUTENTICAÇÃO
    // -------------------------------------------------------

    async signIn(email, password) {
      const supabase = requireClient();

      const { data, error } = await supabase.auth.signInWithPassword({
        email: String(email).trim(),
        password
      });

      if (error) throw error;

      currentUser = data.user || null;

      if (currentUser) {
        await this.ensureProfile(currentUser);
      }

      return data;
    },

    async signUp(email, password, displayName = '') {
      const supabase = requireClient();

      const { data, error } = await supabase.auth.signUp({
        email: String(email).trim(),
        password,
        options: {
          data: {
            display_name: displayName
          }
        }
      });

      if (error) throw error;

      currentUser = data.user || null;

      if (currentUser && data.session) {
        await this.ensureProfile(currentUser, displayName);
      }

      return data;
    },

    async signOut() {
      const supabase = requireClient();

      const { error } = await supabase.auth.signOut();
      if (error) throw error;

      currentUser = null;
      return true;
    },

    onAuthChange(callback) {
      if (!client) {
        callback(null);
        return { unsubscribe() {} };
      }

      const { data } = client.auth.onAuthStateChange((event, session) => {
        currentUser = session?.user || null;
        callback(currentUser, event, session);
      });

      return data.subscription;
    },

    async ensureProfile(user, displayName = '') {
      const supabase = requireClient();
      const targetUser = user || await getCurrentUser();

      if (!targetUser) return null;

      const name = firstDefined(
        displayName,
        targetUser.user_metadata?.display_name,
        targetUser.user_metadata?.full_name,
        targetUser.email?.split('@')[0],
        'Usuário Shema'
      );

      const { data, error } = await supabase
        .from('profiles')
        .upsert({
          id: targetUser.id,
          display_name: name,
          timezone: Intl.DateTimeFormat().resolvedOptions().timeZone
        }, { onConflict: 'id' })
        .select()
        .single();

      if (error) throw error;
      return data;
    },

    // -------------------------------------------------------
    // SERMÕES
    // -------------------------------------------------------

    async loadSermons() {
      const supabase = requireClient();

      const data = await runQuery(
        supabase
          .from('sermons')
          .select('*')
          .order('updated_at', { ascending: false })
      );

      return (data || []).map(mapSermon);
    },

    async createSermon(sermon) {
      const supabase = requireClient();
      await getUserId();

      const { data, error } = await supabase
        .from('sermons')
        .insert(sermonToDb(sermon || {}))
        .select()
        .single();

      if (error) throw error;
      return mapSermon(data);
    },

    async updateSermon(id, sermon) {
      const supabase = requireClient();

      const { data, error } = await supabase
        .from('sermons')
        .update(sermonToDb(sermon || {}))
        .eq('id', id)
        .select()
        .single();

      if (error) throw error;
      return mapSermon(data);
    },

    async deleteSermon(id) {
      const supabase = requireClient();
      try { await removeSermonPdfs(supabase, id); } catch (_) { /* o sermão é excluído mesmo se a limpeza do PDF falhar */ }
      try { await removeSermonCovers(supabase, id); } catch (_) {}

      const { error } = await supabase
        .from('sermons')
        .delete()
        .eq('id', id);

      if (error) throw error;
      return true;
    },

    // -------------------------------------------------------
    // SEÇÕES E ESTRUTURA DO SERMÃO
    // -------------------------------------------------------

    async loadSermonSections(sermonId) {
      if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(String(sermonId))) return [];
      const supabase = requireClient();

      return runQuery(
        supabase
          .from('sermon_sections')
          .select('*')
          .eq('sermon_id', sermonId)
          .order('sort_order', { ascending: true })
      );
    },

    async createSermonSection(section) {
      const supabase = requireClient();
      await getUserId();

      const payload = omitUndefined({
        sermon_id: firstDefined(section.sermonId, section.sermon_id),
        parent_id: firstDefined(section.parentId, section.parent_id),
        section_type: firstDefined(section.sectionType, section.section_type),
        title: section.title,
        content: section.content,
        sort_order: firstDefined(section.sortOrder, section.sort_order, 0),
        is_private: firstDefined(section.isPrivate, section.is_private, false)
      });

      const { data, error } = await supabase
        .from('sermon_sections')
        .insert(payload)
        .select()
        .single();

      if (error) throw error;
      return data;
    },

    async updateSermonSection(id, section) {
      const supabase = requireClient();

      const payload = omitUndefined({
        parent_id: firstDefined(section.parentId, section.parent_id),
        section_type: firstDefined(section.sectionType, section.section_type),
        title: section.title,
        content: section.content,
        sort_order: firstDefined(section.sortOrder, section.sort_order),
        is_private: firstDefined(section.isPrivate, section.is_private)
      });

      const { data, error } = await supabase
        .from('sermon_sections')
        .update(payload)
        .eq('id', id)
        .select()
        .single();

      if (error) throw error;
      return data;
    },

    async deleteSermonSection(id) {
      const supabase = requireClient();

      const { error } = await supabase
        .from('sermon_sections')
        .delete()
        .eq('id', id);

      if (error) throw error;
      return true;
    },

    // -------------------------------------------------------
    // SÉRIES DE SERMÕES
    // -------------------------------------------------------

    async loadSermonSeries() {
      const supabase = requireClient();

      return runQuery(
        supabase
          .from('sermon_series')
          .select('*')
          .order('created_at', { ascending: false })
      );
    },

    async createSermonSeries(series) {
      const supabase = requireClient();
      await getUserId();

      const { data, error } = await supabase
        .from('sermon_series')
        .insert(pick(series, ['title', 'description', 'status']))
        .select()
        .single();

      if (error) throw error;
      return data;
    },

    async updateSermonSeries(id, series) {
      const supabase = requireClient();

      const { data, error } = await supabase
        .from('sermon_series')
        .update(pick(series, ['title', 'description', 'status']))
        .eq('id', id)
        .select()
        .single();

      if (error) throw error;
      return data;
    },

    async deleteSermonSeries(id) {
      const supabase = requireClient();

      const { error } = await supabase
        .from('sermon_series')
        .delete()
        .eq('id', id);

      if (error) throw error;
      return true;
    },

    // -------------------------------------------------------
    // ESTUDOS BÍBLICOS
    // -------------------------------------------------------

    async loadStudies() {
      const supabase = requireClient();

      const data = await runQuery(
        supabase
          .from('studies')
          .select('*')
          .order('updated_at', { ascending: false })
      );

      return (data || []).map(mapStudy);
    },

    async createStudy(study) {
      const supabase = requireClient();
      await getUserId();

      const { data, error } = await supabase
        .from('studies')
        .insert(studyToDb(study || {}))
        .select()
        .single();

      if (error) throw error;
      return mapStudy(data);
    },

    async updateStudy(id, study) {
      const supabase = requireClient();

      const { data, error } = await supabase
        .from('studies')
        .update(studyToDb(study || {}))
        .eq('id', id)
        .select()
        .single();

      if (error) throw error;
      return mapStudy(data);
    },

    async deleteStudy(id) {
      const supabase = requireClient();

      const { error } = await supabase
        .from('studies')
        .delete()
        .eq('id', id);

      if (error) throw error;
      return true;
    },

    // -------------------------------------------------------
    // ANOTAÇÕES VINCULADAS A ESTUDOS
    // -------------------------------------------------------

    async loadStudyNotes(studyId) {
      const supabase = requireClient();

      let query = supabase
        .from('study_notes')
        .select('*')
        .order('sort_order', { ascending: true });

      if (studyId) query = query.eq('study_id', studyId);

      return runQuery(query);
    },

    async createStudyNote(note) {
      const supabase = requireClient();
      await getUserId();

      const payload = omitUndefined({
        study_id: firstDefined(note.studyId, note.study_id),
        passage_reference: firstDefined(
          note.passageReference,
          note.passage_reference
        ),
        category: note.category,
        title: note.title,
        content: note.content,
        sort_order: firstDefined(note.sortOrder, note.sort_order, 0)
      });

      const { data, error } = await supabase
        .from('study_notes')
        .insert(payload)
        .select()
        .single();

      if (error) throw error;
      return data;
    },

    async updateStudyNote(id, note) {
      const supabase = requireClient();

      const payload = omitUndefined({
        passage_reference: firstDefined(
          note.passageReference,
          note.passage_reference
        ),
        category: note.category,
        title: note.title,
        content: note.content,
        sort_order: firstDefined(note.sortOrder, note.sort_order)
      });

      const { data, error } = await supabase
        .from('study_notes')
        .update(payload)
        .eq('id', id)
        .select()
        .single();

      if (error) throw error;
      return data;
    },

    async deleteStudyNote(id) {
      const supabase = requireClient();

      const { error } = await supabase
        .from('study_notes')
        .delete()
        .eq('id', id);

      if (error) throw error;
      return true;
    },

    // -------------------------------------------------------
    // NOTAS BÍBLICAS
    // -------------------------------------------------------

    async loadBibleNotes(passageReference) {
      const supabase = requireClient();

      let query = supabase
        .from('bible_notes')
        .select('*')
        .order('updated_at', { ascending: false });

      if (passageReference) {
        query = query.eq('passage_reference', passageReference);
      }

      return runQuery(query);
    },

    async createBibleNote(note) {
      const supabase = requireClient();
      await getUserId();

      const payload = omitUndefined({
        passage_reference: firstDefined(
          note.passageReference,
          note.passage_reference
        ),
        translation_code: firstDefined(
          note.translationCode,
          note.translation_code
        ),
        title: note.title,
        content: note.content,
        color: note.color
      });

      const { data, error } = await supabase
        .from('bible_notes')
        .insert(payload)
        .select()
        .single();

      if (error) throw error;
      return data;
    },

    async updateBibleNote(id, note) {
      const supabase = requireClient();

      const payload = omitUndefined({
        passage_reference: firstDefined(
          note.passageReference,
          note.passage_reference
        ),
        translation_code: firstDefined(
          note.translationCode,
          note.translation_code
        ),
        title: note.title,
        content: note.content,
        color: note.color
      });

      const { data, error } = await supabase
        .from('bible_notes')
        .update(payload)
        .eq('id', id)
        .select()
        .single();

      if (error) throw error;
      return data;
    },

    async deleteBibleNote(id) {
      const supabase = requireClient();

      const { error } = await supabase
        .from('bible_notes')
        .delete()
        .eq('id', id);

      if (error) throw error;
      return true;
    },

    // -------------------------------------------------------
    // MARCADORES BÍBLICOS
    // -------------------------------------------------------

    async loadBibleBookmarks() {
      const supabase = requireClient();

      return runQuery(
        supabase
          .from('bible_bookmarks')
          .select('*')
          .order('created_at', { ascending: false })
      );
    },

    async createBibleBookmark(bookmark) {
      const supabase = requireClient();
      await getUserId();

      const payload = omitUndefined({
        passage_reference: firstDefined(
          bookmark.passageReference,
          bookmark.passage_reference
        ),
        label: bookmark.label,
        color: bookmark.color
      });

      const { data, error } = await supabase
        .from('bible_bookmarks')
        .insert(payload)
        .select()
        .single();

      if (error) throw error;
      return data;
    },

    async deleteBibleBookmark(id) {
      const supabase = requireClient();

      const { error } = await supabase
        .from('bible_bookmarks')
        .delete()
        .eq('id', id);

      if (error) throw error;
      return true;
    },

    // -------------------------------------------------------
    // FONTES E CITAÇÕES
    // -------------------------------------------------------

    async loadSources() {
      const supabase = requireClient();

      return runQuery(
        supabase
          .from('sources')
          .select('*')
          .order('created_at', { ascending: false })
      );
    },

    async createSource(source) {
      const supabase = requireClient();
      await getUserId();

      const payload = pick(source, [
        'title',
        'authors',
        'publication_year',
        'publisher',
        'source_type',
        'url',
        'isbn',
        'personal_notes'
      ]);

      const { data, error } = await supabase
        .from('sources')
        .insert(payload)
        .select()
        .single();

      if (error) throw error;
      return data;
    },

    async updateSource(id, source) {
      const supabase = requireClient();

      const payload = pick(source, [
        'title',
        'authors',
        'publication_year',
        'publisher',
        'source_type',
        'url',
        'isbn',
        'personal_notes'
      ]);

      const { data, error } = await supabase
        .from('sources')
        .update(payload)
        .eq('id', id)
        .select()
        .single();

      if (error) throw error;
      return data;
    },

    async deleteSource(id) {
      const supabase = requireClient();

      const { error } = await supabase
        .from('sources')
        .delete()
        .eq('id', id);

      if (error) throw error;
      return true;
    },

    async loadSourceCitations(filters = {}) {
      const supabase = requireClient();

      let query = supabase
        .from('source_citations')
        .select('*')
        .order('created_at', { ascending: false });

      if (filters.sourceId || filters.source_id) {
        query = query.eq('source_id', firstDefined(filters.sourceId, filters.source_id));
      }

      if (filters.studyId || filters.study_id) {
        query = query.eq('study_id', firstDefined(filters.studyId, filters.study_id));
      }

      if (filters.sermonId || filters.sermon_id) {
        query = query.eq('sermon_id', firstDefined(filters.sermonId, filters.sermon_id));
      }

      return runQuery(query);
    },

    async createSourceCitation(citation) {
      const supabase = requireClient();
      await getUserId();

      const payload = omitUndefined({
        source_id: firstDefined(citation.sourceId, citation.source_id),
        study_id: firstDefined(citation.studyId, citation.study_id),
        sermon_id: firstDefined(citation.sermonId, citation.sermon_id),
        locator: citation.locator,
        quotation: citation.quotation,
        note: citation.note
      });

      const { data, error } = await supabase
        .from('source_citations')
        .insert(payload)
        .select()
        .single();

      if (error) throw error;
      return data;
    },

    async deleteSourceCitation(id) {
      const supabase = requireClient();

      const { error } = await supabase
        .from('source_citations')
        .delete()
        .eq('id', id);

      if (error) throw error;
      return true;
    },

    // -------------------------------------------------------
    // AGENDA MINISTERIAL
    // -------------------------------------------------------

    async loadEvents(fromDate) {
      const supabase = requireClient();

      let query = supabase
        .from('ministry_events')
        .select('*')
        .order('starts_at', { ascending: true });

      const start = fromDate || new Date().toISOString();
      query = query.gte('starts_at', start);

      const data = await runQuery(query);
      return (data || []).map(mapEvent);
    },

    async createEvent(event) {
      const supabase = requireClient();
      await getUserId();

      const { data, error } = await supabase
        .from('ministry_events')
        .insert(eventToDb(event || {}))
        .select()
        .single();

      if (error) throw error;
      return mapEvent(data);
    },

    async updateEvent(id, event) {
      const supabase = requireClient();

      const { data, error } = await supabase
        .from('ministry_events')
        .update(eventToDb(event || {}))
        .eq('id', id)
        .select()
        .single();

      if (error) throw error;
      return mapEvent(data);
    },

    async deleteEvent(id) {
      const supabase = requireClient();

      const { error } = await supabase
        .from('ministry_events')
        .delete()
        .eq('id', id);

      if (error) throw error;
      return true;
    },

    // -------------------------------------------------------
    // ASSISTENTE DE IA
    // -------------------------------------------------------

    async transcribeSermonNotes({ files }) {
      const supabase = requireClient();
      if (!Array.isArray(files) || !files.length) throw new Error('Selecione ao menos um arquivo.');
      const { data, error } = await supabase.functions.invoke('shema-sermon-notes', { body: { files } });
      if (error) throw await functionFailure(error, 'Não foi possível ler suas anotações.');
      if (!data?.transcription) throw new Error(data?.error || 'A leitura não retornou texto.');
      return { transcription: data.transcription, model: data.model || 'Gemini Vision' };
    },

    // Transforma a transcrição inteira (sem cortes) na estrutura do sermão.
    async structureSermonNotes({ transcript, transform, sermonType, reference }) {
      const supabase = requireClient();
      if (!transcript || !String(transcript).trim()) throw new Error('A transcrição está vazia.');
      const { data, error } = await supabase.functions.invoke('shema-sermon-notes', {
        body: { mode: 'structure', transcript: String(transcript), transform, sermonType, reference }
      });
      if (error) throw await functionFailure(error, 'Não foi possível organizar o material.');
      if (!data?.sermon) throw new Error(data?.error || 'A organização não retornou o sermão.');
      return { sermon: data.sermon, model: data.model || 'Gemini' };
    },

    // Buscas sugeridas pela IA para achar uma pintura clássica que retrate a passagem.
    async suggestCoverQueries({ title, reference, theme, scene }) {
      const supabase = requireClient();
      const { data, error } = await supabase.functions.invoke('shema-sermon-notes', {
        body: { mode: 'coverQuery', title, reference, theme, scene }
      });
      if (error) throw await functionFailure(error, 'Não foi possível sugerir a capa.');
      return Array.isArray(data?.queries) ? data.queries : [];
    },

    async generateImage({ prompt, aspectRatio = '16:9' }) {
      const supabase = requireClient();
      const { data, error } = await supabase.functions.invoke('shema-image', { body: { prompt, aspectRatio } });
      if (error) throw await functionFailure(error, 'Não foi possível gerar a imagem.');
      if (!data?.imageData) throw new Error(data?.error || 'O gerador não retornou uma imagem.');
      return { imageData: data.imageData, mimeType: data.mimeType || 'image/png' };
    },

    // Capas: devolve { [sermonId]: { url, path, id } } com links temporários (24 h).
    async listSermonCovers() {
      const supabase = requireClient();
      const { data, error } = await supabase
        .from('media_assets')
        .select('id, storage_path, related_id, file_name, created_at')
        .eq('related_type', 'sermon')
        .like('mime_type', 'image/%')
        .order('created_at', { ascending: false });
      if (error) throw error;
      const latest = {};
      (data || []).forEach(row => { if (row.related_id && !latest[row.related_id]) latest[row.related_id] = row; });
      const rows = Object.values(latest);
      if (!rows.length) return {};
      const { data: signed, error: signError } = await supabase.storage
        .from('shema-private')
        .createSignedUrls(rows.map(row => row.storage_path), 60 * 60 * 24);
      if (signError) throw signError;
      const byPath = {};
      (signed || []).forEach(item => { if (item && item.signedUrl) byPath[item.path] = item.signedUrl; });
      const covers = {};
      rows.forEach(row => { if (byPath[row.storage_path]) covers[row.related_id] = { url: byPath[row.storage_path], path: row.storage_path, id: row.id, credit: /^capa\.[a-z]+$/.test(row.file_name || '') ? '' : (row.file_name || '') }; });
      return covers;
    },

    // credit: autoria da obra (pinturas clássicas) ou nome do arquivo enviado pelo usuário.
    async uploadSermonCover(sermonId, blob, credit) {
      const supabase = requireClient();
      const userId = await getUserId();
      if (!sermonId || !blob) throw new Error('Capa inválida.');
      const type = blob.type || 'image/jpeg';
      const ext = type === 'image/png' ? 'png' : type === 'image/webp' ? 'webp' : 'jpg';
      const path = userId + '/sermons/' + sermonId + '/cover-' + Date.now() + '.' + ext;
      const { error: uploadError } = await supabase.storage.from('shema-private').upload(path, blob, { contentType: type, upsert: false });
      if (uploadError) throw uploadError;
      const { data: asset, error } = await supabase
        .from('media_assets')
        .insert({ owner_id: userId, storage_path: path, file_name: String(credit || '').slice(0, 240) || ('capa.' + ext), mime_type: type, size_bytes: blob.size, related_type: 'sermon', related_id: sermonId })
        .select()
        .single();
      if (error) {
        await supabase.storage.from('shema-private').remove([path]);
        throw error;
      }
      try { await removeSermonCovers(supabase, sermonId, asset.id); } catch (_) {}
      const { data: signed } = await supabase.storage.from('shema-private').createSignedUrl(path, 60 * 60 * 24);
      return { id: asset.id, path, url: signed ? signed.signedUrl : '', credit: String(credit || '') };
    },

    async askAssistant({ prompt, taskType = 'general', history = [], context = {}, persona = '' }) {
      const supabase = requireClient();

      if (!prompt || !String(prompt).trim()) {
        throw new Error('Digite uma pergunta antes de enviar.');
      }

      const { data, error } = await supabase.functions.invoke(
        'shema-assistant',
        {
          body: {
            prompt: String(prompt).trim(),
            taskType,
            history: Array.isArray(history) ? history : [],
            context: context || {},
            persona
          }
        }
      );

      if (error) {
        let detail = error.message || 'Não foi possível consultar o assistente.';

        try {
          if (error.context && typeof error.context.json === 'function') {
            const body = await error.context.clone().json();
            detail = body.error || body.message || detail;
          }
        } catch (_) {
          // Mantém a mensagem original quando a resposta não for JSON.
        }

        throw new Error(detail);
      }

      if (!data) {
        throw new Error('O assistente não retornou uma resposta válida.');
      }

      return {
        ...data,
        answer: firstDefined(
          data.answer,
          data.response,
          data.output,
          data.output_content,
          ''
        ),
        citations: data.citations || data.source_references || [],
        model: firstDefined(data.model, data.model_name, null),
        provider: firstDefined(data.provider, data.model_provider, null),
        usage: data.usage || null,
        historySaved: firstDefined(
          data.historySaved,
          data.history_saved,
          false
        )
      };
    },

    // -------------------------------------------------------
    // HISTÓRICO DE GERAÇÕES DE IA
    // -------------------------------------------------------

    async loadAIGenerations(limit = 30) {
      const supabase = requireClient();

      return runQuery(
        supabase
          .from('ai_generations')
          .select('*')
          .order('created_at', { ascending: false })
          .limit(Math.max(1, Math.min(Number(limit) || 30, 100)))
      );
    },

    // -------------------------------------------------------
    // CADERNO BÍBLICO
    // -------------------------------------------------------

    async loadBibleNotes() {
      const supabase = requireClient();
      await getUserId();
      return runQuery(
        supabase.from('bible_notes').select('*').order('updated_at', { ascending: false })
      );
    },

    async createBibleNote(note) {
      const supabase = requireClient();
      await getUserId();
      const payload = omitUndefined({
        passage_reference: firstDefined(note.passageReference, note.passage_reference),
        translation_code: firstDefined(note.translationCode, note.translation_code),
        title: note.title,
        content: note.content,
        color: note.color
      });
      const { data, error } = await supabase.from('bible_notes').insert(payload).select().single();
      if (error) throw error;
      return data;
    },

    async deleteBibleNote(id) {
      const supabase = requireClient();
      await getUserId();
      const { error } = await supabase.from('bible_notes').delete().eq('id', id);
      if (error) throw error;
      return true;
    },

    async loadBibleBookmarks() {
      const supabase = requireClient();
      await getUserId();
      return runQuery(
        supabase.from('bible_bookmarks').select('*').order('created_at', { ascending: false })
      );
    },

    async createBibleBookmark(bookmark) {
      const supabase = requireClient();
      await getUserId();
      const payload = omitUndefined({
        passage_reference: firstDefined(bookmark.passageReference, bookmark.passage_reference),
        label: bookmark.label,
        color: bookmark.color
      });
      const { data, error } = await supabase.from('bible_bookmarks').insert(payload).select().single();
      if (error) throw error;
      return data;
    },

    async deleteBibleBookmark(id) {
      const supabase = requireClient();
      await getUserId();
      const { error } = await supabase.from('bible_bookmarks').delete().eq('id', id);
      if (error) throw error;
      return true;
    },

    // -------------------------------------------------------
    // PERFIL
    // -------------------------------------------------------

    async loadBibleReadingData() {
      const supabase = requireClient();
      const userId = await getUserId();
      const { data, error } = await supabase
        .from('profiles')
        .select('app_preferences')
        .eq('id', userId)
        .maybeSingle();
      if (error) throw error;
      const preferences = data && data.app_preferences && typeof data.app_preferences === 'object'
        ? data.app_preferences : {};
      return preferences.bibleReading || null;
    },

    async saveBibleReadingData(value) {
      const supabase = requireClient();
      const userId = await getUserId();
      const { data: current, error: readError } = await supabase
        .from('profiles')
        .select('app_preferences')
        .eq('id', userId)
        .maybeSingle();
      if (readError) throw readError;
      const preferences = current && current.app_preferences && typeof current.app_preferences === 'object'
        ? current.app_preferences : {};
      const { data, error } = await supabase
        .from('profiles')
        .update({
          app_preferences: Object.assign({}, preferences, { bibleReading: value }),
          updated_at: new Date().toISOString()
        })
        .eq('id', userId)
        .select('app_preferences')
        .single();
      if (error) throw error;
      return data && data.app_preferences ? data.app_preferences.bibleReading : value;
    },

    // Preferências genéricas sincronizadas (ex.: marcações da Bíblia)
    async loadAppPreference(name) {
      const supabase = requireClient();
      const userId = await getUserId();
      const { data, error } = await supabase.from('profiles').select('app_preferences').eq('id', userId).maybeSingle();
      if (error) throw error;
      const prefs = data && data.app_preferences && typeof data.app_preferences === 'object' ? data.app_preferences : {};
      return prefs[name] === undefined ? null : prefs[name];
    },

    async saveAppPreference(name, value) {
      const supabase = requireClient();
      const userId = await getUserId();
      const { data: current, error: readError } = await supabase.from('profiles').select('app_preferences').eq('id', userId).maybeSingle();
      if (readError) throw readError;
      const prefs = current && current.app_preferences && typeof current.app_preferences === 'object' ? current.app_preferences : {};
      const next = Object.assign({}, prefs); next[name] = value;
      const { error } = await supabase.from('profiles').update({ app_preferences: next, updated_at: new Date().toISOString() }).eq('id', userId);
      if (error) throw error;
      return value;
    },

    async listBibleVersionFiles() {
      const supabase = requireClient();
      const userId = await getUserId();
      const folder = userId + '/bible-versions';
      const { data, error } = await supabase.storage
        .from('shema-private')
        .list(folder, { limit: 100, sortBy: { column: 'name', order: 'asc' } });
      if (error) throw error;
      return (data || [])
        .filter(file => file && file.name && /\.json$/i.test(file.name))
        .map(file => ({
          name: file.name,
          path: folder + '/' + file.name,
          updatedAt: file.updated_at || file.created_at || null
        }));
    },

    async uploadBibleVersion(version) {
      const supabase = requireClient();
      const userId = await getUserId();
      if (!version || typeof version.slug !== 'string' || !Array.isArray(version.books)) {
        throw new Error('A versão bíblica está em um formato inválido para sincronização.');
      }
      const safeSlug = version.slug.replace(/[^a-z0-9-]/gi, '-');
      const path = userId + '/bible-versions/' + safeSlug + '.json';
      const payload = Object.assign({}, version, { updatedAt: version.updatedAt || new Date().toISOString() });
      const file = new Blob([JSON.stringify(payload)], { type: 'text/plain;charset=utf-8' });
      const { error } = await supabase.storage
        .from('shema-private')
        .upload(path, file, { contentType: 'text/plain', upsert: true });
      if (error) throw error;
      return { path, version: payload };
    },

    async downloadBibleVersion(path) {
      const supabase = requireClient();
      await getUserId();
      const { data, error } = await supabase.storage.from('shema-private').download(path);
      if (error) throw error;
      const version = JSON.parse(await data.text());
      if (!version || typeof version.slug !== 'string' || !Array.isArray(version.books) || !version.books.length) {
        throw new Error('Uma tradução sincronizada está em formato inválido.');
      }
      return version;
    },

    async uploadSermonPdf(sermonId, file) {
      const supabase = requireClient();
      const userId = await getUserId();
      if (!sermonId) throw new Error('Salve o sermão antes de anexar o PDF.');
      if (!file || !(file.type === 'application/pdf' || /\.pdf$/i.test(file.name || ''))) throw new Error('Escolha um arquivo PDF.');
      if (file.size > 25 * 1024 * 1024) throw new Error('O PDF deve ter no máximo 25 MB.');
      const safeName = String(file.name || 'sermao.pdf').normalize('NFD').replace(/[\u0300-\u036f]/g, '')
        .replace(/[^a-z0-9.-]+/gi, '-').replace(/^-+|-+$/g, '').slice(0, 80) || 'sermao.pdf';
      const path = userId + '/sermons/' + sermonId + '/' + Date.now() + '-' + safeName;
      const { error: uploadError } = await supabase.storage
        .from('shema-private')
        .upload(path, file, { contentType: 'application/pdf', upsert: false });
      if (uploadError) throw uploadError;
      const { data: asset, error } = await supabase
        .from('media_assets')
        .insert({ owner_id: userId, storage_path: path, file_name: file.name || safeName, mime_type: 'application/pdf', size_bytes: file.size, related_type: 'sermon', related_id: sermonId })
        .select()
        .single();
      if (error) {
        await supabase.storage.from('shema-private').remove([path]);
        throw error;
      }
      // Um sermão guarda um PDF por vez: o anterior é substituído.
      try { await removeSermonPdfs(supabase, sermonId, asset.id); } catch (_) {}
      return asset;
    },

    async loadSermonPdf(sermonId) {
      if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(String(sermonId))) return null;
      const supabase = requireClient();
      const { data, error } = await supabase
        .from('media_assets')
        .select('*')
        .eq('related_type', 'sermon')
        .eq('related_id', sermonId)
        .eq('mime_type', 'application/pdf')
        .order('created_at', { ascending: false })
        .limit(1)
        .maybeSingle();
      if (error) throw error;
      return data || null;
    },

    async downloadSermonPdf(asset) {
      const supabase = requireClient();
      if (!asset || !asset.storage_path) throw new Error('PDF não encontrado.');
      const { data, error } = await supabase.storage.from('shema-private').download(asset.storage_path);
      if (error) throw error;
      return data;
    },

    async removeSermonPdf(sermonId) {
      const supabase = requireClient();
      return removeSermonPdfs(supabase, sermonId);
    },

    async loadProfile() {
      const supabase = requireClient();
      const userId = await getUserId();

      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', userId)
        .maybeSingle();

      if (error) throw error;
      return data;
    },

    async updateProfile(profile) {
      const supabase = requireClient();
      const userId = await getUserId();

      const payload = omitUndefined({
        display_name: firstDefined(profile.displayName, profile.display_name),
        avatar_path: firstDefined(profile.avatarPath, profile.avatar_path),
        timezone: profile.timezone,
        preferred_bible_translation: firstDefined(
          profile.preferredBibleTranslation,
          profile.preferred_bible_translation
        )
      });

      const { data, error } = await supabase
        .from('profiles')
        .update(payload)
        .eq('id', userId)
        .select()
        .single();

      if (error) throw error;
      return data;
    }
  };

  window.SHEMA_DB = API;

  if (!hasConfig) {
    console.warn(
      '[Shema] Supabase ainda não configurado. O modo local do aplicativo poderá continuar disponível.'
    );
  } else {
    console.info('[Shema] Backend Supabase inicializado.');
  }
})();
