/* Shema cloud adapter — Supabase JS v2.120.0 */
(() => {
  const config = window.SHEMA_SUPABASE_CONFIG || {};
  const configured = Boolean(config.url && config.publishableKey && window.supabase?.createClient);
  let client = null;

  if (configured) {
    client = window.supabase.createClient(config.url, config.publishableKey, {
      auth: {
        autoRefreshToken: true,
        persistSession: true,
        detectSessionInUrl: true,
        flowType: 'pkce'
      }
    });
  }

  const requireClient = () => {
    if (!client) throw new Error('A conexão com o Shema ainda não foi configurada.');
    return client;
  };

  const mapSermon = row => ({
    id: row.id,
    title: row.title,
    reference: row.base_reference || '',
    type: ({ expository: 'Expositiva', textual: 'Textual', topical: 'Temática', narrative: 'Narrativa', devotional: 'Devocional', evangelistic: 'Evangelística', teaching: 'Ensino', other: 'Outra' })[row.sermon_type] || 'Expositiva',
    status: ({ draft: 'Rascunho', in_progress: 'Em construção', ready: 'Concluído', preached: 'Pregado', archived: 'Arquivado' })[row.status] || 'Rascunho',
    date: new Date(row.updated_at || row.created_at).toLocaleDateString('pt-BR', { day: '2-digit', month: 'short', year: 'numeric' }),
    note: row.objective || row.theme || '',
    theme: row.theme || '',
    proposition: row.central_proposition || '',
    introduction: row.introduction || '',
    development: row.development || '',
    conclusion: row.conclusion || '',
    privateNotes: row.private_notes || '',
    manuscript: row.manuscript || '',
    statusCode: row.status,
    raw: row
  });

  const typeToDb = value => ({ 'Expositiva': 'expository', 'Textual': 'textual', 'Temática': 'topical', 'Narrativa': 'narrative', 'Devocional': 'devotional', 'Evangelística': 'evangelistic', 'Ensino': 'teaching' })[value] || value || 'expository';

  const api = {
    configured,
    client,
    ready: configured
      ? client.auth.getSession().then(({ data, error }) => {
          if (error) throw error;
          return { user: data.session?.user || null };
        })
      : Promise.resolve({ user: null }),

    async signIn(email, password) {
      const { data, error } = await requireClient().auth.signInWithPassword({ email, password });
      if (error) throw error;
      return data;
    },

    async signUp(email, password, displayName) {
      const { data, error } = await requireClient().auth.signUp({
        email,
        password,
        options: { emailRedirectTo: window.location.origin, data: { display_name: displayName } }
      });
      if (error) throw error;
      return data;
    },

    async signOut() {
      const { error } = await requireClient().auth.signOut();
      if (error) throw error;
    },

    onAuthChange(callback) {
      const { data } = requireClient().auth.onAuthStateChange((_event, session) => {
        callback(session?.user || null);
      });
      return () => data.subscription.unsubscribe();
    },

    async ensureProfile(user) {
      const displayName = user.user_metadata?.display_name || user.email?.split('@')[0] || 'Usuário Shema';
      const { error } = await requireClient().from('profiles').upsert({
        id: user.id,
        display_name: displayName,
        timezone: Intl.DateTimeFormat().resolvedOptions().timeZone || 'America/Sao_Paulo'
      }, { onConflict: 'id' });
      if (error) throw error;
    },

    async loadSermons() {
      const { data, error } = await requireClient().from('sermons').select('*').order('updated_at', { ascending: false });
      if (error) throw error;
      return (data || []).map(mapSermon);
    },

    async createSermon({ title, reference, type, note, theme, proposition, introduction, development, conclusion, privateNotes, manuscript }) {
      const { data: { user }, error: authError } = await requireClient().auth.getUser();
      if (authError || !user) throw authError || new Error('Entre na sua conta para salvar na nuvem.');
      const { data, error } = await requireClient().from('sermons').insert({
        owner_id: user.id,
        title,
        base_reference: reference || null,
        sermon_type: typeToDb(type),
        status: 'in_progress',
        objective: note || null,
        theme: theme || null,
        central_proposition: proposition || null,
        introduction: introduction || null,
        development: development || null,
        conclusion: conclusion || null,
        private_notes: privateNotes || null,
        manuscript: manuscript || null
      }).select('*').single();
      if (error) throw error;
      return mapSermon(data);
    },

    async updateSermon(id, { title, reference, type, note, theme, proposition, introduction, development, conclusion, privateNotes, manuscript }) {
      const { data, error } = await requireClient().from('sermons').update({
        title,
        base_reference: reference || null,
        sermon_type: typeToDb(type),
        objective: note || null,
        theme: theme || null,
        central_proposition: proposition || null,
        introduction: introduction || null,
        development: development || null,
        conclusion: conclusion || null,
        private_notes: privateNotes || null,
        manuscript: manuscript || null
      }).eq('id', id).select('*').single();
      if (error) throw error;
      return mapSermon(data);
    },

    async createStudy({ title, passageReference, studyType }) {
      const { data: { user }, error: authError } = await requireClient().auth.getUser();
      if (authError || !user) throw authError || new Error('Entre na sua conta para salvar na nuvem.');
      const { data, error } = await requireClient().from('studies').insert({
        owner_id: user.id,
        title,
        passage_reference: passageReference || null,
        study_type: studyType || 'exegetical'
      }).select('*').single();
      if (error) throw error;
      return data;
    },

    async loadStudies() {
      const { data, error } = await requireClient().from('studies').select('*').order('updated_at', { ascending: false });
      if (error) throw error;
      return data || [];
    },

    async loadEvents(fromDate = new Date().toISOString()) {
      const { data, error } = await requireClient().from('ministry_events').select('*').gte('starts_at', fromDate).order('starts_at');
      if (error) throw error;
      return data || [];
    },

    async updateStudy(id, updates) {
      const allowed = ['title','passage_reference','study_type','status','summary','historical_context','literary_context','structure_analysis','pastoral_application'];
      const payload = Object.fromEntries(Object.entries(updates).filter(([key]) => allowed.includes(key)));
      const { data, error } = await requireClient().from('studies').update(payload).eq('id', id).select('*').single();
      if (error) throw error;
      return data;
    },

    async createBibleNote({ passageReference, translationCode, title, content, color }) {
      const { data: { user }, error: authError } = await requireClient().auth.getUser();
      if (authError || !user) throw authError || new Error('Entre na sua conta para salvar anotações na nuvem.');
      const { data, error } = await requireClient().from('bible_notes').insert({
        owner_id: user.id,
        passage_reference: passageReference,
        translation_code: translationCode || null,
        title: title || null,
        content: content || '',
        color: color || null
      }).select('*').single();
      if (error) throw error;
      return data;
    },

    async createEvent(event) {
      const { data: { user }, error: authError } = await requireClient().auth.getUser();
      if (authError || !user) throw authError || new Error('Entre na sua conta para salvar na nuvem.');
      const { data, error } = await requireClient().from('ministry_events').insert({ ...event, owner_id: user.id }).select('*').single();
      if (error) throw error;
      return data;
    },

    async askAssistant({ prompt, taskType = 'assist', history = [], context = {} }) {
      const supabase = requireClient();
      const { data: { user }, error: authError } = await supabase.auth.getUser();
      if (authError || !user) throw authError || new Error('Entre na sua conta para usar o Assistente Shema.');

      const { data, error } = await supabase.functions.invoke('shema-assistant', {
        body: { prompt, taskType, history: history.slice(-8), context }
      });

      if (error) {
        let message = error.message || 'Não foi possível conectar ao Assistente Shema.';
        try {
          if (error.context && typeof error.context.clone === 'function') {
            const detail = await error.context.clone().json();
            if (typeof detail?.error === 'string') message = detail.error;
          }
        } catch {
          // Preserve the SDK error when the response body is not JSON.
        }
        throw new Error(message);
      }
      if (data?.error) throw new Error(data.error);
      if (!data?.answer || typeof data.answer !== 'string') throw new Error('A resposta do assistente veio vazia. Tente novamente.');
      return data;
    }
  };

  window.SHEMA_DB = api;
})();
