/* Shema — página "Meus sermões" em estilo de streaming.
   Destaque com capa cinematográfica + fileiras que rolam para o lado.
   As capas são geradas por IA (função shema-image) e guardadas na conta do usuário. */
(function () {
  'use strict';

  const CACHE_KEY = 'shema-sermon-covers-v1';
  const FAIL_KEY = 'shema-sermon-cover-failure-v2';
  const CACHE_TTL = 20 * 60 * 60 * 1000; // os links assinados valem 24 h
  let covers = readCache();             // { [sermonId]: { url, path, id } }
  let coversLoaded = false;
  let featuredId = null;
  let pendingScene = '';                // cena sugerida pela IA na última organização
  const scenes = {};                    // { [sermonId]: cena para a capa }
  const generating = new Set();
  const queue = [];
  let queueRunning = false;
  let root = null;

  const esc = s => (typeof escapeHTML === 'function' ? escapeHTML(String(s == null ? '' : s)) : String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]));
  const list = () => (typeof sermons !== 'undefined' && Array.isArray(sermons) ? sermons : []);
  const signedIn = () => typeof activeUser !== 'undefined' && !!activeUser && !!(window.SHEMA_DB && window.SHEMA_DB.configured);
  const isCloudId = id => typeof id === 'string' && /^[0-9a-f-]{36}$/i.test(id);

  function readCache() {
    try {
      const raw = JSON.parse(sessionStorage.getItem(CACHE_KEY) || 'null');
      if (raw && raw.at && Date.now() - raw.at < CACHE_TTL && raw.covers) return raw.covers;
    } catch (_) {}
    return {};
  }
  function writeCache() {
    try { sessionStorage.setItem(CACHE_KEY, JSON.stringify({ at: Date.now(), covers })); } catch (_) {}
  }

  // ---------- dados
  function updatedAt(s) { return new Date(s.updatedAt || s.updated_at || s.createdAt || s.created_at || 0).getTime() || 0; }
  function sorted() { return list().slice().sort((a, b) => updatedAt(b) - updatedAt(a)); }
  function bookOf(ref) {
    const m = String(ref || '').trim().match(/^((?:[1-3]\s*)?[A-Za-zÀ-ÿ]+)/);
    return m ? m[1].replace(/\s+/g, ' ') : '';
  }
  function hash(str) { let h = 0; for (const ch of String(str)) h = (h * 31 + ch.charCodeAt(0)) | 0; return Math.abs(h); }
  function blurb(s) {
    const text = s.theme || s.proposition || s.central_proposition || s.note || s.objective || s.introduction || '';
    return String(text).replace(/[#*>_]/g, '').replace(/\s+/g, ' ').trim();
  }
  function rows() {
    const all = sorted();
    const result = [];
    const preparing = all.filter(s => s.status === 'Em construção' || s.status === 'Rascunho');
    const ready = all.filter(s => s.status === 'Concluído');
    const preached = all.filter(s => s.status === 'Pregado' || s.preachedAt || s.preached_at);
    if (preparing.length) result.push({ title: 'Continuar preparando', items: preparing });
    if (ready.length) result.push({ title: 'Prontos para pregar', items: ready });
    if (preached.length) result.push({ title: 'Já pregados', items: preached });
    const series = typeof cloudSeries !== 'undefined' && Array.isArray(cloudSeries) ? cloudSeries : [];
    series.forEach(se => {
      const items = all.filter(s => String(s.series_id || s.seriesId || '') === String(se.id));
      if (items.length) result.push({ title: 'Série · ' + (se.title || se.name || 'Sem nome'), items });
    });
    result.push({ title: 'Todos os sermões', items: all });
    return result;
  }

  // ---------- markup
  function artAttrs(s) {
    const tone = hash(s.id || s.title) % 5;
    const cover = covers[s.id];
    const style = cover ? ' style="background-image:url(\'' + esc(cover.url) + '\')"' : '';
    return 'data-cover-id="' + esc(s.id) + '" data-tone="' + tone + '"' + style + (cover ? ' data-has-cover="1"' : '');
  }
  function fallbackMark(s) {
    const book = bookOf(s.reference || s.base_reference);
    return '<span class="sg-art-mark" aria-hidden="true">' + esc(book || (s.title || 'Shema').split(/\s+/)[0]) + '</span>';
  }

  function heroHTML(s) {
    if (!s) {
      return '<section class="sg-hero sg-hero-empty"><div class="sg-art" data-tone="0"><span class="sg-art-mark" aria-hidden="true">Shema</span></div><div class="sg-hero-shade"></div>' +
        '<div class="sg-hero-body"><span class="sg-kicker">SUA BIBLIOTECA DE MENSAGENS</span><h1>Seu primeiro sermão começa aqui</h1>' +
        '<p class="sg-blurb">Crie uma mensagem do zero, importe suas anotações ou suba o PDF pronto. Cada sermão ganha uma capa cinematográfica.</p>' +
        '<div class="sg-actions"><button type="button" class="sg-play" data-sg-new>＋ Novo sermão</button></div></div></section>';
    }
    const meta = [s.reference || s.base_reference || 'Texto bíblico não definido'];
    const busy = generating.has(String(s.id));
    return '<section class="sg-hero" data-sg-hero data-id="' + esc(s.id) + '">' +
      '<div class="sg-art" ' + artAttrs(s) + '>' + fallbackMark(s) + '</div>' +
      '<div class="sg-hero-shade"></div>' +
      '<div class="sg-hero-body">' +
        '<span class="sg-kicker"><b>SERMÃO</b> · ' + esc(String(s.type || 'Mensagem').toUpperCase()) + '</span>' +
        '<h1>' + esc(s.title || 'Sem título') + '</h1>' +
        '<div class="sg-meta"><strong>' + esc(meta[0]) + '</strong><span class="sg-status" data-status="' + esc(s.status) + '">' + esc(s.status || 'Rascunho') + '</span>' + (s.date ? '<span>' + esc(s.date) + '</span>' : '') + '</div>' +
        (blurb(s) ? '<p class="sg-blurb">' + esc(blurb(s)) + '</p>' : '') +
        '<div class="sg-actions">' +
          '<button type="button" class="sg-play" data-action="open-sermon" data-id="' + esc(s.id) + '"><span aria-hidden="true">▶</span> Pregar</button>' +
          '<button type="button" class="sg-ghost" data-sg-edit data-id="' + esc(s.id) + '">Editar</button>' +
          (isCloudId(s.id) ? '<button type="button" class="sg-ghost sg-cover-btn" data-sg-cover data-id="' + esc(s.id) + '"' + (busy ? ' disabled' : '') + '>' + (busy ? 'Escolhendo capa…' : 'Capa') + '</button>' : '') +
        '</div>' +
      '</div>' +
      (covers[s.id] && covers[s.id].credit ? '<span class="sg-credit">' + esc(covers[s.id].credit) + '</span>' : '') +
    '</section>';
  }

  function cardHTML(s) {
    const busy = generating.has(String(s.id));
    return '<article class="sg-card' + (busy ? ' is-generating' : '') + (String(s.id) === String(featuredId) ? ' is-featured' : '') + '" data-sg-card data-id="' + esc(s.id) + '" tabindex="0" ' +
      'data-search="' + esc(((s.title || '') + ' ' + (s.reference || '') + ' ' + (s.theme || '') + ' ' + (s.type || '')).toLowerCase()) + '">' +
      '<div class="sg-art" ' + artAttrs(s) + '>' + fallbackMark(s) + '</div>' +
      '<div class="sg-card-shade"></div>' +
      '<span class="sg-card-badge" data-status="' + esc(s.status) + '">' + esc(s.status || 'Rascunho') + '</span>' +
      '<div class="sg-card-body"><span class="sg-card-type">' + esc(String(s.type || 'Mensagem').toUpperCase()) + '</span><h3>' + esc(s.title || 'Sem título') + '</h3><span class="sg-card-ref">' + esc(s.reference || s.base_reference || '') + '</span></div>' +
      '<div class="sg-card-actions">' +
        '<button type="button" data-action="open-sermon" data-id="' + esc(s.id) + '" title="Pregar" aria-label="Pregar ' + esc(s.title) + '">▶</button>' +
        '<button type="button" data-sg-edit data-id="' + esc(s.id) + '" title="Editar" aria-label="Editar ' + esc(s.title) + '">✎</button>' +
        (isCloudId(s.id) ? '<button type="button" data-sg-cover data-id="' + esc(s.id) + '" title="Trocar capa" aria-label="Trocar capa de ' + esc(s.title) + '">▣</button>' : '') +
        '<button type="button" class="danger" data-library-delete="sermon" data-id="' + esc(s.id) + '" title="Excluir" aria-label="Excluir ' + esc(s.title) + '">✕</button>' +
      '</div>' +
      '<span class="sg-card-loading" aria-hidden="true">Escolhendo capa…</span>' +
    '</article>';
  }

  function rowHTML(row, index) {
    return '<section class="sg-row" data-sg-row>' +
      '<h2>' + esc(row.title) + ' <small>' + row.items.length + '</small></h2>' +
      '<div class="sg-rail">' +
        '<button type="button" class="sg-arrow sg-prev" data-sg-scroll="-1" aria-label="Voltar" disabled>‹</button>' +
        '<div class="sg-track" data-sg-track tabindex="-1">' + row.items.map(cardHTML).join('') + '</div>' +
        '<button type="button" class="sg-arrow sg-next" data-sg-scroll="1" aria-label="Avançar">›</button>' +
      '</div>' +
    '</section>';
  }

  function render() {
    const all = sorted();
    if (!all.some(s => String(s.id) === String(featuredId))) featuredId = all[0] ? all[0].id : null;
    const featured = all.find(s => String(s.id) === String(featuredId));
    const newButton = typeof button === 'function' ? button('Novo sermão', 'new-sermon', 'plus') : '<button class="btn btn-primary" data-action="new-sermon">Novo sermão</button>';
    return '<div class="sg" data-sg-root>' +
      '<header class="sg-top"><div><span class="sg-eyebrow">BIBLIOTECA DE MENSAGENS</span><h1 class="sg-title">Meus sermões</h1></div>' +
        '<div class="sg-tools">' + (all.length ? '<label class="sg-search"><span aria-hidden="true">⌕</span><input id="sermonFilter" type="search" placeholder="Buscar título, passagem ou tema…" autocomplete="off"></label>' : '') + newButton + '</div></header>' +
      '<div data-sg-hero-slot>' + heroHTML(featured) + '</div>' +
      (all.length ? '<div class="sg-rows">' + rows().map(rowHTML).join('') + '</div><p class="sg-empty-search" hidden>Nenhum sermão encontrado para essa busca.</p>' : '') +
    '</div>';
  }

  // ---------- comportamento
  function mount(view) {
    root = view.querySelector('[data-sg-root]');
    if (!root) return;
    root.addEventListener('click', onClick);
    root.addEventListener('keydown', event => {
      const card = event.target.closest('[data-sg-card]');
      if (card && (event.key === 'Enter' || event.key === ' ') && event.target === card) { event.preventDefault(); select(card.dataset.id, true); }
    });
    root.querySelectorAll('[data-sg-track]').forEach(track => {
      track.addEventListener('scroll', () => updateArrows(track), { passive: true });
      updateArrows(track);
    });
    const search = root.querySelector('#sermonFilter');
    if (search) search.addEventListener('input', () => filter(search.value));
    hydrate();
  }

  function onClick(event) {
    const newBtn = event.target.closest('[data-sg-new]');
    if (newBtn) { if (typeof openSermonModal === 'function') openSermonModal(); return; }
    const edit = event.target.closest('[data-sg-edit]');
    if (edit) { if (typeof openSermonModal === 'function') openSermonModal(edit.dataset.id); return; }
    const cover = event.target.closest('[data-sg-cover]');
    if (cover) { const s = list().find(x => String(x.id) === String(cover.dataset.id)); if (s) openCoverEditor(s); return; }
    const arrow = event.target.closest('[data-sg-scroll]');
    if (arrow) {
      const track = arrow.parentElement.querySelector('[data-sg-track]');
      track.scrollBy({ left: Number(arrow.dataset.sgScroll) * track.clientWidth * 0.85, behavior: 'smooth' });
      return;
    }
    if (event.target.closest('button, a, input')) return; // abrir/excluir são tratados pelo app
    const card = event.target.closest('[data-sg-card]');
    if (card) select(card.dataset.id, true);
  }

  function select(id, scroll) {
    featuredId = id;
    const s = list().find(x => String(x.id) === String(id));
    const slot = root && root.querySelector('[data-sg-hero-slot]');
    if (!slot || !s) return;
    slot.innerHTML = heroHTML(s);
    const hero = slot.firstElementChild;
    if (hero) { hero.classList.add('is-entering'); requestAnimationFrame(() => hero.classList.remove('is-entering')); }
    root.querySelectorAll('[data-sg-card]').forEach(c => c.classList.toggle('is-featured', String(c.dataset.id) === String(id)));
    if (scroll) {
      const top = slot.getBoundingClientRect().top + window.scrollY - 90;
      if (slot.getBoundingClientRect().top < 0 || slot.getBoundingClientRect().top > window.innerHeight * 0.4) window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
    }
  }

  function updateArrows(track) {
    const rail = track.parentElement;
    const prev = rail.querySelector('.sg-prev'), next = rail.querySelector('.sg-next');
    const max = track.scrollWidth - track.clientWidth - 4;
    if (prev) prev.disabled = track.scrollLeft <= 4;
    if (next) next.disabled = track.scrollLeft >= max;
  }

  function filter(text) {
    const q = String(text || '').toLowerCase().trim();
    let any = false;
    root.querySelectorAll('[data-sg-row]').forEach(row => {
      let visible = 0;
      row.querySelectorAll('[data-sg-card]').forEach(card => {
        const show = !q || card.dataset.search.includes(q);
        card.hidden = !show;
        if (show) visible++;
      });
      row.hidden = !visible;
      if (visible) any = true;
      const track = row.querySelector('[data-sg-track]');
      if (track) { track.scrollLeft = 0; updateArrows(track); }
    });
    const empty = root.querySelector('.sg-empty-search');
    if (empty) empty.hidden = any;
  }

  // ---------- capas
  function applyCover(id) {
    const cover = covers[id];
    document.querySelectorAll('[data-cover-id="' + CSS.escape(String(id)) + '"]').forEach(el => {
      if (!cover) return;
      const img = new Image();
      img.onload = () => { el.style.backgroundImage = "url('" + cover.url + "')"; el.dataset.hasCover = '1'; };
      img.src = cover.url;
    });
    const hero = root && root.querySelector('[data-sg-hero][data-id="' + CSS.escape(String(id)) + '"]');
    if (hero) {
      let credit = hero.querySelector('.sg-credit');
      if (cover && cover.credit) {
        if (!credit) { credit = document.createElement('span'); credit.className = 'sg-credit'; hero.appendChild(credit); }
        credit.textContent = cover.credit;
      } else if (credit) credit.remove();
    }
  }

  function refreshBusy(id) {
    const busy = generating.has(String(id));
    document.querySelectorAll('[data-sg-card][data-id="' + CSS.escape(String(id)) + '"]').forEach(c => c.classList.toggle('is-generating', busy));
    const btn = document.querySelector('[data-sg-cover][data-id="' + CSS.escape(String(id)) + '"]');
    if (btn) { btn.disabled = busy; btn.textContent = busy ? 'Escolhendo capa…' : 'Capa'; }
  }

  async function hydrate() {
    Object.keys(covers).forEach(applyCover);
    if (!signedIn()) return;
    try {
      const fresh = await window.SHEMA_DB.listSermonCovers();
      covers = fresh || {};
      coversLoaded = true;
      writeCache();
      Object.keys(covers).forEach(applyCover);
    } catch (err) {
      console.warn('Shema: não foi possível carregar as capas.', err);
      return;
    }
    // Sermões sem capa ganham uma automaticamente, um de cada vez.
    if (sessionStorage.getItem(FAIL_KEY)) return;
    // O sermão em destaque (por exemplo, o que acabou de ser salvo) vem primeiro na fila.
    sorted()
      .filter(s => isCloudId(s.id) && !covers[s.id])
      .sort((a, b) => (String(b.id) === String(featuredId)) - (String(a.id) === String(featuredId)))
      .forEach(s => enqueue(s, false));
  }

  function enqueue(sermon, manual) {
    const id = String(sermon.id);
    if (generating.has(id) || queue.some(item => String(item.sermon.id) === id)) return;
    if (manual) sessionStorage.removeItem(FAIL_KEY);
    queue.push({ sermon, manual });
    generating.add(id);
    refreshBusy(id);
    runQueue();
  }

  async function runQueue() {
    if (queueRunning) return;
    queueRunning = true;
    let failures = 0;
    while (queue.length) {
      const { sermon, manual } = queue.shift();
      const id = String(sermon.id);
      try {
        await createCover(sermon);
        failures = 0;
      } catch (err) {
        console.warn('Shema: capa não criada.', err);
        const message = (err && err.message) || 'erro desconhecido';
        if (manual && typeof toast === 'function') toast('Não foi possível escolher a capa: ' + message);
        // Falhas seguidas (sem internet, por exemplo) pausam a escolha automática nesta sessão.
        if (++failures >= 3) {
          sessionStorage.setItem(FAIL_KEY, message);
          queue.splice(0).forEach(item => { generating.delete(String(item.sermon.id)); refreshBusy(item.sermon.id); });
        }
      }
      generating.delete(id);
      refreshBusy(id);
    }
    queueRunning = false;
  }

  // ---------- pinturas clássicas (Wikimedia Commons, domínio público)
  const BOOK_EN = {
    'genesis':'Genesis','gênesis':'Genesis','exodo':'Exodus','êxodo':'Exodus','levitico':'Leviticus','levítico':'Leviticus','numeros':'Moses wilderness','números':'Moses wilderness',
    'deuteronomio':'Moses','deuteronômio':'Moses','josue':'Joshua','josué':'Joshua','juizes':'Judges Israel','juízes':'Judges Israel','rute':'Ruth Boaz',
    '1 samuel':'Samuel David','2 samuel':'King David','1 reis':'Solomon','2 reis':'Elijah Elisha','1 cronicas':'King David','1 crônicas':'King David','2 cronicas':'Solomon temple','2 crônicas':'Solomon temple',
    'esdras':'Ezra Jerusalem','neemias':'Nehemiah Jerusalem walls','ester':'Esther Ahasuerus','jo':'Job','jó':'Job','salmos':'King David harp','salmo':'King David harp',
    'proverbios':'Solomon wisdom','provérbios':'Solomon wisdom','eclesiastes':'Solomon','cantares':'Song of Songs','isaias':'Prophet Isaiah','isaías':'Prophet Isaiah',
    'jeremias':'Prophet Jeremiah','lamentacoes':'Jeremiah lamenting Jerusalem','lamentações':'Jeremiah lamenting Jerusalem','ezequiel':'Ezekiel vision','daniel':'Daniel','oseias':'Hosea prophet','oséias':'Hosea prophet',
    'joel':'Prophet Joel','amos':'Prophet Amos','amós':'Prophet Amos','obadias':'prophet','jonas':'Jonah whale','miqueias':'Prophet Micah','miquéias':'Prophet Micah','naum':'Nineveh','habacuque':'Prophet Habakkuk',
    'sofonias':'prophet','ageu':'temple rebuilding','zacarias':'Prophet Zechariah','malaquias':'prophet','mateus':'Jesus Christ','marcos':'Jesus Christ','lucas':'Jesus Christ','joao':'Jesus Christ','joão':'Jesus Christ',
    'atos':'Acts of the Apostles','romanos':'Saint Paul','1 corintios':'Saint Paul','1 coríntios':'Saint Paul','2 corintios':'Saint Paul','2 coríntios':'Saint Paul','galatas':'Saint Paul','gálatas':'Saint Paul',
    'efesios':'Saint Paul','efésios':'Saint Paul','filipenses':'Saint Paul','colossenses':'Saint Paul','1 tessalonicenses':'Saint Paul','2 tessalonicenses':'Saint Paul','1 timoteo':'Saint Paul Timothy','1 timóteo':'Saint Paul Timothy',
    '2 timoteo':'Saint Paul Timothy','2 timóteo':'Saint Paul Timothy','tito':'Saint Paul','filemom':'Saint Paul','hebreus':'Abraham faith','tiago':'Saint James','1 pedro':'Saint Peter','2 pedro':'Saint Peter',
    '1 joao':'Saint John','1 joão':'Saint John','2 joao':'Saint John','2 joão':'Saint John','3 joao':'Saint John','3 joão':'Saint John','judas':'apostle','apocalipse':'Apocalypse John Patmos'
  };
  const USED_KEY = 'shema-sermon-paintings-used';
  const queryCache = {}; // { [sermonId]: [buscas] }

  function usedPaintings() { try { return JSON.parse(localStorage.getItem(USED_KEY) || '[]'); } catch (_) { return []; } }
  function markUsed(pageId) {
    const used = usedPaintings().filter(x => x !== pageId);
    used.push(pageId);
    try { localStorage.setItem(USED_KEY, JSON.stringify(used.slice(-300))); } catch (_) {}
  }
  function bookQuery(s) {
    const ref = String(s.reference || s.base_reference || '').toLowerCase().trim();
    const m = ref.match(/^((?:[1-3]\s*)?[a-zà-ÿ]+)/);
    const key = m ? m[1].replace(/\s+/g, ' ') : '';
    return BOOK_EN[key] ? BOOK_EN[key] + ' painting' : '';
  }
  const stripHTML = html => { const d = document.createElement('div'); d.innerHTML = String(html || ''); return (d.textContent || '').replace(/\s+/g, ' ').trim(); };
  const sizedThumb = (url, width) => /\/\d+px-/.test(url) ? url.replace(/\/\d+px-/, '/' + width + 'px-') : url;

  async function commonsSearch(query, opts) {
    const options = Object.assign({ limit: 24, minWidth: 1200, minRatio: 1.15 }, opts || {});
    const params = new URLSearchParams({
      action: 'query', format: 'json', origin: '*', generator: 'search', gsrnamespace: '6', gsrlimit: String(options.limit),
      gsrsearch: query + ' filetype:bitmap', prop: 'imageinfo', iiprop: 'url|size|mime|extmetadata', iiurlwidth: '1920',
      iiextmetadatafilter: 'Artist|LicenseShortName|DateTimeOriginal|ObjectName'
    });
    let data = null;
    for (let attempt = 0; attempt < 2 && !data; attempt++) {
      try {
        const res = await fetch('https://commons.wikimedia.org/w/api.php?' + params.toString());
        if (res.ok) data = await res.json();
      } catch (_) {}
      if (!data && !attempt) await new Promise(r => setTimeout(r, 1500));
    }
    if (!data) throw new Error('Não foi possível acessar o acervo de pinturas. Verifique a internet.');
    const pages = Object.values((data.query && data.query.pages) || {}).sort((a, b) => (a.index || 0) - (b.index || 0));
    return pages.map(p => {
      const ii = (p.imageinfo || [])[0];
      if (!ii) return null;
      const meta = ii.extmetadata || {};
      const license = (meta.LicenseShortName && meta.LicenseShortName.value) || '';
      if (!/public domain|^pd|cc0|no restrictions/i.test(license)) return null;
      if (!/image\/(jpeg|png)/.test(ii.mime || '')) return null;
      if ((ii.width || 0) < options.minWidth || (ii.width || 0) < (ii.height || 1) * options.minRatio) return null;
      if (/stained|photograph|\bphoto\b|\bmap\b|coin|stamp|sculpture|church|exterior|interior|building|statue|relief|tapestry|postcard/i.test(p.title)) return null;
      // O nome do arquivo costuma trazer a obra e o pintor; o campo "Artist" às vezes é quem fotografou a pintura.
      const name = String(p.title || '').replace(/^File:/, '').replace(/\.[a-z0-9]+$/i, '').replace(/_+/g, ' ')
        .replace(/^\([^)]*\)\s*/, '').replace(/\s*-\s*Google Art Project.*$/i, '').replace(/\s*\((?:cropped|detail)[^)]*\)/ig, '')
        .replace(/\s*-\s*(?:WGA|Web Gallery of Art)\d*.*$/i, '').replace(/\s+\d{6,}.*$/, '').replace(/\s+/g, ' ').trim();
      const artist = stripHTML(meta.Artist && meta.Artist.value).replace(/\s*\(.*$/, '').slice(0, 50);
      const full = ii.thumburl || ii.url;
      return {
        id: 'commons:' + p.pageid,
        title: name.slice(0, 110),
        artist,
        image: full,
        thumb: sizedThumb(full, 500),
        credit: name.slice(0, 120) + ' · domínio público (Wikimedia Commons)'
      };
    }).filter(Boolean);
  }

  async function queriesFor(s) {
    if (queryCache[s.id]) return queryCache[s.id];
    let queries = [];
    try {
      if (signedIn() && window.SHEMA_DB.suggestCoverQueries) {
        queries = await window.SHEMA_DB.suggestCoverQueries({
          title: s.title, reference: s.reference || s.base_reference, theme: s.theme || s.proposition || '', scene: scenes[s.id] || ''
        });
      }
    } catch (err) { console.warn('Shema: sugestões de capa indisponíveis.', err); }
    const extra = [bookQuery(s), 'Bible scene landscape painting'].filter(Boolean);
    queryCache[s.id] = [...new Set(queries.concat(extra))];
    return queryCache[s.id];
  }

  // Junta candidatas das buscas em ordem até ter o suficiente.
  async function paintingCandidates(s, wanted) {
    const found = [], seen = new Set();
    for (const q of await queriesFor(s)) {
      let results = [];
      try { results = await commonsSearch(q); } catch (err) { if (!found.length && q === (queryCache[s.id] || [])[0]) throw err; }
      results.forEach(r => { if (!seen.has(r.id)) { seen.add(r.id); found.push(r); } });
      if (found.length >= wanted) break;
    }
    return found;
  }

  // Recorta no formato 16:9 (mantendo o terço de cima, onde costumam estar os rostos) e converte para JPEG.
  async function toCoverBlob(source) {
    const blob = source instanceof Blob ? source : await fetch(source).then(r => { if (!r.ok) throw new Error('Não foi possível baixar a imagem.'); return r.blob(); });
    const url = URL.createObjectURL(blob);
    try {
      const img = await new Promise((resolve, reject) => { const i = new Image(); i.onload = () => resolve(i); i.onerror = () => reject(new Error('Imagem inválida.')); i.src = url; });
      const sw = img.naturalWidth, sh = img.naturalHeight;
      let cw = sw, ch = Math.round(sw * 9 / 16);
      if (ch > sh) { ch = sh; cw = Math.round(sh * 16 / 9); }
      const sx = Math.round((sw - cw) / 2), sy = Math.round((sh - ch) * 0.35);
      const width = Math.min(1600, cw), height = Math.round(width * 9 / 16);
      const canvas = document.createElement('canvas');
      canvas.width = width; canvas.height = height;
      canvas.getContext('2d').drawImage(img, sx, sy, cw, ch, 0, 0, width, height);
      return await new Promise((resolve, reject) => canvas.toBlob(b => b ? resolve(b) : reject(new Error('Não foi possível preparar a imagem.')), 'image/jpeg', 0.85));
    } finally { URL.revokeObjectURL(url); }
  }

  async function saveCover(s, source, credit, paintingId) {
    const blob = await toCoverBlob(source);
    const saved = await window.SHEMA_DB.uploadSermonCover(s.id, blob, credit || '');
    covers[s.id] = Object.assign({}, saved, { credit: credit || '' });
    if (paintingId) markUsed(paintingId);
    writeCache();
    applyCover(s.id);
  }

  // Escolha automática: a primeira pintura ainda não usada em outro sermão.
  async function createCover(s) {
    const candidates = await paintingCandidates(s, 6);
    if (!candidates.length) throw new Error('nenhuma pintura encontrada para esta passagem');
    const used = new Set(usedPaintings());
    const pick = candidates.find(c => !used.has(c.id)) || candidates[0];
    await saveCover(s, pick.image, pick.credit, pick.id);
  }

  // ---------- editor de capa
  let editor = null;
  function openCoverEditor(s) {
    closeCoverEditor();
    const cover = covers[s.id];
    editor = document.createElement('div');
    editor.className = 'sg-ce';
    editor.setAttribute('role', 'dialog');
    editor.setAttribute('aria-modal', 'true');
    editor.setAttribute('aria-label', 'Capa do sermão');
    editor.innerHTML =
      '<div class="sg-ce-panel">' +
        '<header class="sg-ce-head"><div><span class="sg-eyebrow">CAPA DO SERMÃO</span><h2>' + esc(s.title || 'Sem título') + '</h2></div><button type="button" class="sg-ce-close" data-ce-close aria-label="Fechar">×</button></header>' +
        '<div class="sg-ce-preview"><div class="sg-art" data-tone="' + (hash(s.id) % 5) + '"' + (cover ? ' data-has-cover="1" style="background-image:url(\'' + esc(cover.url) + '\')"' : '') + '>' + fallbackMark(s) + '</div><span class="sg-ce-preview-label">' + (cover ? 'Capa atual' : 'Sem capa ainda') + '</span></div>' +
        '<section class="sg-ce-section"><div class="sg-ce-row"><h3>Pinturas clássicas</h3><small>Domínio público · Wikimedia Commons</small></div>' +
          '<form class="sg-ce-search" data-ce-search><input type="search" placeholder="Buscar outra cena ou personagem (ex.: Moisés, Mar Vermelho)" aria-label="Buscar pintura"><button type="submit" class="sg-ce-btn">Buscar</button></form>' +
          '<div class="sg-ce-grid" data-ce-grid><p class="sg-ce-msg">Procurando pinturas para ' + esc(s.reference || s.title || 'este sermão') + '…</p></div>' +
        '</section>' +
        '<section class="sg-ce-section"><div class="sg-ce-row"><h3>Sua própria imagem</h3><small>JPG, PNG ou WEBP</small></div>' +
          '<label class="sg-ce-drop" data-ce-drop><input type="file" accept="image/jpeg,image/png,image/webp" data-ce-file><strong>Arraste uma imagem para cá</strong><span>ou clique para escolher no computador ou celular</span></label>' +
        '</section>' +
        '<p class="sg-ce-status" data-ce-status role="status" aria-live="polite"></p>' +
      '</div>';
    document.body.appendChild(editor);
    document.documentElement.classList.add('sg-ce-open');
    editor.addEventListener('click', event => {
      if (event.target === editor || event.target.closest('[data-ce-close]')) { closeCoverEditor(); return; }
      const pick = event.target.closest('[data-ce-pick]');
      if (pick) choosePainting(s, pick);
    });
    editor.addEventListener('keydown', event => { if (event.key === 'Escape') closeCoverEditor(); });
    editor.querySelector('[data-ce-search]').addEventListener('submit', event => {
      event.preventDefault();
      const text = event.currentTarget.querySelector('input').value.trim();
      if (text) searchPaintings(s, text);
    });
    const file = editor.querySelector('[data-ce-file]');
    const drop = editor.querySelector('[data-ce-drop]');
    file.addEventListener('change', () => { if (file.files[0]) uploadOwn(s, file.files[0]); });
    ['dragenter', 'dragover'].forEach(t => drop.addEventListener(t, e => { e.preventDefault(); drop.classList.add('is-over'); }));
    ['dragleave', 'drop'].forEach(t => drop.addEventListener(t, e => { e.preventDefault(); drop.classList.remove('is-over'); }));
    drop.addEventListener('drop', e => { const f = [...(e.dataTransfer.files || [])].find(x => /^image\/(jpeg|png|webp)$/.test(x.type)); if (f) uploadOwn(s, f); else setStatus('Use uma imagem JPG, PNG ou WEBP.'); });
    editor.querySelector('.sg-ce-close').focus();
    loadSuggestions(s);
  }

  function closeCoverEditor() {
    if (!editor) return;
    editor.remove();
    editor = null;
    document.documentElement.classList.remove('sg-ce-open');
  }
  function setStatus(text) { const el = editor && editor.querySelector('[data-ce-status]'); if (el) el.textContent = text || ''; }
  function setBusy(busy) { if (editor) editor.classList.toggle('is-busy', !!busy); }

  function renderCandidates(list, emptyText) {
    const grid = editor && editor.querySelector('[data-ce-grid]');
    if (!grid) return;
    if (!list.length) { grid.innerHTML = '<p class="sg-ce-msg">' + esc(emptyText) + '</p>'; return; }
    grid.innerHTML = list.slice(0, 18).map(c =>
      '<button type="button" class="sg-ce-item" data-ce-pick data-id="' + esc(c.id) + '" data-image="' + esc(c.image) + '" data-credit="' + esc(c.credit) + '" title="' + esc(c.credit) + '">' +
        '<img src="' + esc(c.thumb) + '" alt="' + esc(c.title) + '" loading="lazy" referrerpolicy="no-referrer">' +
        '<span>' + esc(c.title) + '</span>' +
      '</button>').join('');
  }

  async function loadSuggestions(s) {
    try {
      const list = await paintingCandidates(s, 14);
      if (editor) renderCandidates(list, 'Nenhuma pintura encontrada para esta passagem. Tente buscar por um personagem ou cena.');
    } catch (err) {
      if (editor) renderCandidates([], (err && err.message) || 'Não foi possível buscar pinturas agora.');
    }
  }

  async function searchPaintings(s, text) {
    const grid = editor.querySelector('[data-ce-grid]');
    grid.innerHTML = '<p class="sg-ce-msg">Buscando “' + esc(text) + '”…</p>';
    try {
      // A IA traduz a busca para os nomes usados nos títulos das pinturas; a busca digitada também entra.
      let queries = [];
      if (signedIn() && window.SHEMA_DB.suggestCoverQueries) {
        try { queries = await window.SHEMA_DB.suggestCoverQueries({ title: text, reference: s.reference || '', theme: '', scene: '' }); } catch (_) {}
      }
      queries = [...new Set(queries.concat([text + ' painting', text]))];
      const found = [], seen = new Set();
      for (const q of queries) {
        const results = await commonsSearch(q, { minWidth: 1000, minRatio: 1.05 });
        results.forEach(r => { if (!seen.has(r.id)) { seen.add(r.id); found.push(r); } });
        if (found.length >= 14) break;
      }
      if (editor) renderCandidates(found, 'Nada encontrado para “' + text + '”. Tente outro termo, como o nome do personagem.');
    } catch (err) {
      if (editor) renderCandidates([], (err && err.message) || 'Não foi possível buscar agora.');
    }
  }

  async function choosePainting(s, button) {
    if (editor.classList.contains('is-busy')) return;
    setBusy(true);
    button.classList.add('is-picked');
    setStatus('Aplicando a capa…');
    try {
      await saveCover(s, button.dataset.image, button.dataset.credit, button.dataset.id);
      closeCoverEditor();
      if (typeof toast === 'function') toast('Capa atualizada.');
    } catch (err) {
      setStatus('Não foi possível usar esta pintura: ' + ((err && err.message) || 'erro'));
      button.classList.remove('is-picked');
    } finally { setBusy(false); }
  }

  async function uploadOwn(s, file) {
    if (!/^image\/(jpeg|png|webp)$/.test(file.type)) { setStatus('Use uma imagem JPG, PNG ou WEBP.'); return; }
    if (file.size > 20 * 1024 * 1024) { setStatus('A imagem deve ter no máximo 20 MB.'); return; }
    setBusy(true);
    setStatus('Enviando sua imagem…');
    try {
      await saveCover(s, file, '', '');
      closeCoverEditor();
      if (typeof toast === 'function') toast('Capa atualizada com a sua imagem.');
    } catch (err) {
      setStatus('Não foi possível enviar a imagem: ' + ((err && err.message) || 'erro'));
    } finally { setBusy(false); }
  }

  // Chamado pelo editor: a cena sugerida pela IA vale para o próximo sermão salvo.
  function rememberScene(scene) { pendingScene = String(scene || ''); }
  function afterSave(saved) {
    if (!saved || !isCloudId(saved.id)) return;
    if (pendingScene) { scenes[saved.id] = pendingScene; pendingScene = ''; }
    featuredId = saved.id;
  }
  function forget(id) { delete covers[id]; writeCache(); }

  window.SHEMA_SERMON_GALLERY = { render, mount, rememberScene, afterSave, forget, openCoverEditor, commonsSearch, get covers() { return covers; }, get coversLoaded() { return coversLoaded; } };
})();
