/* Shema — página "Meus sermões" em estilo de streaming.
   Destaque com capa cinematográfica + fileiras que rolam para o lado.
   As capas são geradas por IA (função shema-image) e guardadas na conta do usuário. */
(function () {
  'use strict';

  const CACHE_KEY = 'shema-sermon-covers-v1';
  const FAIL_KEY = 'shema-sermon-cover-failure';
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
          (isCloudId(s.id) ? '<button type="button" class="sg-ghost sg-cover-btn" data-sg-cover data-id="' + esc(s.id) + '"' + (busy ? ' disabled' : '') + '>' + (busy ? 'Criando capa…' : (covers[s.id] ? 'Nova capa' : 'Criar capa')) + '</button>' : '') +
        '</div>' +
      '</div>' +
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
        '<button type="button" class="danger" data-library-delete="sermon" data-id="' + esc(s.id) + '" title="Excluir" aria-label="Excluir ' + esc(s.title) + '">✕</button>' +
      '</div>' +
      '<span class="sg-card-loading" aria-hidden="true">Criando capa…</span>' +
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
    if (cover) { const s = list().find(x => String(x.id) === String(cover.dataset.id)); if (s) enqueue(s, true); return; }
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
  }

  function refreshBusy(id) {
    const busy = generating.has(String(id));
    document.querySelectorAll('[data-sg-card][data-id="' + CSS.escape(String(id)) + '"]').forEach(c => c.classList.toggle('is-generating', busy));
    const btn = document.querySelector('[data-sg-cover][data-id="' + CSS.escape(String(id)) + '"]');
    if (btn) { btn.disabled = busy; btn.textContent = busy ? 'Criando capa…' : (covers[id] ? 'Nova capa' : 'Criar capa'); }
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
    while (queue.length) {
      const { sermon, manual } = queue.shift();
      const id = String(sermon.id);
      try {
        await createCover(sermon);
      } catch (err) {
        console.warn('Shema: capa não gerada.', err);
        const message = (err && err.message) || 'erro desconhecido';
        // Uma falha pausa a geração automática nesta sessão, para não repetir o erro em todos os sermões.
        if (!manual) sessionStorage.setItem(FAIL_KEY, message);
        queue.splice(0).forEach(item => { generating.delete(String(item.sermon.id)); refreshBusy(item.sermon.id); });
        if (typeof toast === 'function') toast('Não foi possível criar a capa: ' + message);
      }
      generating.delete(id);
      refreshBusy(id);
    }
    queueRunning = false;
  }

  function coverPrompt(s) {
    const clip = (t, n) => String(t || '').replace(/\s+/g, ' ').trim().slice(0, n);
    const scene = clip(scenes[s.id] || '', 420);
    const theme = clip(s.theme || s.proposition || s.central_proposition || '', 200);
    const parts = [
      'Cinematic biblical film still for the cover of a Christian sermon titled "' + clip(s.title, 90) + '".',
      s.reference ? 'Bible passage: ' + clip(s.reference, 60) + '.' : '',
      theme ? 'Message: ' + theme + '.' : '',
      scene ? 'Scene: ' + scene : 'Depict the central moment of this Bible passage as an epic historical movie scene, with the people and place described in the text.',
      'Historically accurate ancient Near Eastern setting, clothing and architecture. Wide 16:9 epic composition with calm negative space on the left third.',
      'Dramatic volumetric light, golden-hour or firelight glow, atmospheric haze, subtle film grain, anamorphic lens, photorealistic, reverent and hopeful mood.',
      'Color grade: deep petrol-teal shadows with warm amber highlights.',
      'No text, no letters, no captions, no logos, no watermark. Do not show the face of God.',
    ];
    return parts.filter(Boolean).join(' ').slice(0, 1350);
  }

  function toJpeg(base64, mimeType) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => {
        const width = Math.min(1600, img.naturalWidth || 1600);
        const height = Math.round(width * (img.naturalHeight / img.naturalWidth || 9 / 16));
        const canvas = document.createElement('canvas');
        canvas.width = width; canvas.height = height;
        canvas.getContext('2d').drawImage(img, 0, 0, width, height);
        canvas.toBlob(blob => blob ? resolve(blob) : reject(new Error('Não foi possível preparar a imagem.')), 'image/jpeg', 0.84);
      };
      img.onerror = () => reject(new Error('A imagem gerada veio corrompida.'));
      img.src = 'data:' + (mimeType || 'image/png') + ';base64,' + base64;
    });
  }

  async function createCover(s) {
    let result = null;
    for (let attempt = 0; attempt < 2; attempt++) {
      try { result = await window.SHEMA_DB.generateImage({ prompt: coverPrompt(s), aspectRatio: '16:9' }); break; }
      catch (err) { if (!err || !err.retryable || attempt) throw err; await new Promise(r => setTimeout(r, 8000)); }
    }
    const blob = await toJpeg(result.imageData, result.mimeType);
    const saved = await window.SHEMA_DB.uploadSermonCover(s.id, blob);
    covers[s.id] = saved;
    writeCache();
    applyCover(s.id);
  }

  // Chamado pelo editor: a cena sugerida pela IA vale para o próximo sermão salvo.
  function rememberScene(scene) { pendingScene = String(scene || ''); }
  function afterSave(saved) {
    if (!saved || !isCloudId(saved.id)) return;
    if (pendingScene) { scenes[saved.id] = pendingScene; pendingScene = ''; }
    featuredId = saved.id;
  }
  function forget(id) { delete covers[id]; writeCache(); }

  window.SHEMA_SERMON_GALLERY = { render, mount, rememberScene, afterSave, forget, coverPrompt, get covers() { return covers; }, get coversLoaded() { return coversLoaded; } };
})();
