/*
 * Shema — modo de leitura do sermão.
 * Ao abrir um sermão, ele aparece como um documento único e corrido (como um PDF),
 * pensado para a leitura no púlpito. O botão "Editar" leva ao editor com as caixas.
 */
(function () {
  'use strict';

  const SIZE_KEY = 'shema-sermon-reader-size';
  const SIZES = [17, 19, 21, 23, 26, 29];
  let currentId = null;

  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const inline = s => esc(s)
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/__(.+?)__/g, '<strong>$1</strong>')
    .replace(/(^|[^*])\*(?!\s)(.+?)\*(?!\*)/g, '$1<em>$2</em>')
    .replace(/==(.+?)==/g, '<mark>$1</mark>');

  // Texto livre (com Markdown simples) → parágrafos, listas, citações e subtítulos.
  function prose(raw) {
    const lines = String(raw || '').replace(/\r/g, '').split('\n');
    const out = [];
    let para = [], list = null;
    const closeP = () => { if (para.length) { out.push('<p>' + inline(para.join(' ')) + '</p>'); para = []; } };
    const closeL = () => { if (list) { out.push('</' + list + '>'); list = null; } };
    for (const rawLine of lines) {
      const line = rawLine.trim();
      if (!line) { closeP(); closeL(); continue; }
      const h = line.match(/^#{1,6}\s+(.+)$/);
      if (h) { closeP(); closeL(); out.push('<h3 class="sr-subhead">' + inline(h[1].replace(/[*_]/g, '')) + '</h3>'); continue; }
      if (/^---+$/.test(line)) { closeP(); closeL(); out.push('<hr class="sr-rule">'); continue; }
      if (line.startsWith('>')) { closeP(); closeL(); out.push('<blockquote class="sr-quote">' + inline(line.replace(/^>\s?/, '')) + '</blockquote>'); continue; }
      const label = line.match(/^(?:\*\*|__)?(aplica[cç][aã]o|aplica[cç][oõ]es|ilustra[cç][aã]o|contexto|pr[aá]tica|transi[cç][aã]o)(?:\*\*|__)?\s*:?\s*(?:\*\*|__)?\s*$/i);
      if (label) { closeP(); closeL(); out.push('<div class="sr-label">' + esc(label[1].toUpperCase()) + '</div>'); continue; }
      const ol = line.match(/^(\d+)[.)]\s+(.+)$/), ul = line.match(/^[-•*]\s+(.+)$/);
      if (ol || ul) {
        closeP();
        const type = ol ? 'ol' : 'ul';
        if (list !== type) { closeL(); out.push('<' + type + ' class="sr-list">'); list = type; }
        out.push('<li>' + inline(ol ? ol[2] : ul[1]) + '</li>');
        continue;
      }
      closeL();
      para.push(line);
    }
    closeP(); closeL();
    return out.join('');
  }

  // Lista de aplicações: cada linha vira um item, mesmo sem marcador.
  function applicationList(raw) {
    const text = String(raw || '').trim();
    if (!text) return '';
    const items = text.replace(/\r/g, '').split(/\n+/).map(x => x.trim().replace(/^[-•*]\s+|^\d+[.)]\s+/, '')).filter(Boolean);
    if (items.length < 2) return '<div class="sr-label">APLICAÇÃO</div>' + prose(text);
    return '<div class="sr-label">APLICAÇÃO</div><ul class="sr-list">' + items.map(x => '<li>' + inline(x) + '</li>').join('') + '</ul>';
  }

  function pointData(point) {
    if (!point) return {};
    if (point.content && typeof point.content === 'string') {
      try { return Object.assign({ title: point.title }, JSON.parse(point.content)); } catch (_) { return { title: point.title, explanation: point.content }; }
    }
    if (point.content && typeof point.content === 'object') return Object.assign({ title: point.title }, point.content);
    return point;
  }

  function section(title, body, extraClass) {
    if (!body || !String(body).trim()) return '';
    return '<section class="sr-section ' + (extraClass || '') + '"><h2>' + esc(title) + '</h2>' + prose(body) + '</section>';
  }

  function documentHTML(s, points) {
    const reference = s.reference || s.base_reference || s.baseReference || '';
    const theme = s.theme || '';
    const proposition = s.proposition || s.central_proposition || '';
    const objective = s.objective || s.note || '';
    const divisions = points.map(pointData).filter(p => p.title || p.explanation || p.application || p.illustration);
    let html = '';

    html += '<header class="sr-cover">' +
      '<span class="sr-kicker">' + esc((s.type || 'Sermão').toUpperCase()) + (s.status ? ' · ' + esc(String(s.status).toUpperCase()) : '') + '</span>' +
      '<h1>' + esc(s.title || 'Sermão sem título') + '</h1>' +
      (theme ? '<p class="sr-theme">' + esc(theme) + '</p>' : '') +
      '<div class="sr-divider"></div>' +
      (reference ? '<span class="sr-eyebrow">TEXTO BASE</span><p class="sr-reference">' + esc(reference) + '</p>' : '') +
      (divisions.length > 1 ? '<p class="sr-keywords">' + divisions.map(p => esc(String(p.title || '').split(/[:—–-]/)[0].trim())).filter(Boolean).slice(0, 5).join(' <span>·</span> ') + '</p>' : '') +
      '</header>';

    if (proposition || objective) {
      html += '<section class="sr-section sr-thesis">' +
        (proposition ? '<p><strong>Tese da mensagem:</strong> ' + inline(proposition) + '</p>' : '') +
        (objective ? '<p><strong>Objetivo:</strong> ' + inline(objective) + '</p>' : '') +
        '</section>';
    }

    html += section('Introdução', s.introduction);

    divisions.forEach((p, i) => {
      const title = String(p.title || '').trim() || 'Divisão ' + (i + 1);
      const numbered = /^\d+[.)]/.test(title) ? title : (i + 1) + '. ' + title;
      html += '<section class="sr-section sr-point"><h2>' + inline(numbered) + '</h2>' +
        (p.verse ? '<blockquote class="sr-quote">' + inline(p.verse) + '</blockquote>' : '') +
        prose(p.explanation) +
        (p.illustration ? '<div class="sr-label">ILUSTRAÇÃO</div>' + prose(p.illustration) : '') +
        applicationList(p.application) +
        '</section>';
    });

    html += section(divisions.length ? 'Desenvolvimento' : 'Mensagem', s.development);
    html += section('Conclusão', s.conclusion);
    html += section('Apelo', s.appeal, 'sr-appeal');
    html += section('Manuscrito', s.manuscript, 'sr-manuscript');

    if (!/sr-section/.test(html)) {
      html += '<section class="sr-section sr-empty"><p>Este sermão ainda não tem conteúdo. Toque em <strong>Editar</strong> para escrever a introdução, as divisões e a conclusão.</p></section>';
    }
    html += '<footer class="sr-end">' + esc(s.title || '') + (reference ? ' · ' + esc(reference) : '') + '</footer>';
    return html;
  }

  function ensureShell() {
    let root = document.getElementById('sermonReader');
    if (root) return root;
    root = document.createElement('div');
    root.id = 'sermonReader';
    root.className = 'sermon-reader';
    root.hidden = true;
    root.setAttribute('role', 'dialog');
    root.setAttribute('aria-modal', 'true');
    root.setAttribute('aria-label', 'Leitura do sermão');
    root.innerHTML =
      '<div class="sr-toolbar">' +
        '<button type="button" class="sr-btn" data-sr-close aria-label="Fechar leitura">← Voltar</button>' +
        '<span class="sr-toolbar-title" id="sermonReaderTitle"></span>' +
        '<div class="sr-toolbar-actions">' +
          '<button type="button" class="sr-btn" data-sr-size="-1" aria-label="Diminuir letra" title="Diminuir letra">A−</button>' +
          '<button type="button" class="sr-btn" data-sr-size="1" aria-label="Aumentar letra" title="Aumentar letra">A+</button>' +
          '<button type="button" class="sr-btn" data-sr-print title="Imprimir ou salvar em PDF">Imprimir</button>' +
          '<button type="button" class="sr-btn sr-btn-primary" data-sr-edit>Editar</button>' +
        '</div>' +
      '</div>' +
      '<div class="sr-scroll" id="sermonReaderScroll"><article class="sr-page" id="sermonReaderPage"></article></div>' +
      '<div class="sr-progress"><i id="sermonReaderProgress"></i></div>';
    document.body.appendChild(root);

    root.addEventListener('click', function (event) {
      if (event.target.closest('[data-sr-close]')) { close(); return; }
      if (event.target.closest('[data-sr-edit]')) { const id = currentId; close(); if (typeof openSermonModal === 'function') openSermonModal(id); return; }
      if (event.target.closest('[data-sr-print]')) { window.print(); return; }
      const size = event.target.closest('[data-sr-size]');
      if (size) { changeSize(Number(size.dataset.srSize)); }
    });
    const scroller = root.querySelector('#sermonReaderScroll');
    scroller.addEventListener('scroll', function () {
      const max = scroller.scrollHeight - scroller.clientHeight;
      root.querySelector('#sermonReaderProgress').style.width = (max > 0 ? Math.min(100, scroller.scrollTop / max * 100) : 100) + '%';
    }, { passive: true });
    document.addEventListener('keydown', function (event) {
      if (root.hidden) return;
      if (event.key === 'Escape') close();
      else if ((event.ctrlKey || event.metaKey) && (event.key === '+' || event.key === '=')) { event.preventDefault(); changeSize(1); }
      else if ((event.ctrlKey || event.metaKey) && event.key === '-') { event.preventDefault(); changeSize(-1); }
    });
    applySize();
    return root;
  }

  function sizeIndex() { const saved = localStorage.getItem(SIZE_KEY); if (saved === null) return 1; const v = Number(saved); return Number.isInteger(v) && v >= 0 && v < SIZES.length ? v : 1; }
  function applySize() { const root = document.getElementById('sermonReader'); if (root) root.style.setProperty('--sr-size', SIZES[sizeIndex()] + 'px'); }
  function changeSize(delta) { const next = Math.max(0, Math.min(SIZES.length - 1, sizeIndex() + delta)); try { localStorage.setItem(SIZE_KEY, String(next)); } catch (_) {} applySize(); }

  function close() {
    const root = document.getElementById('sermonReader');
    if (root) root.hidden = true;
    document.documentElement.classList.remove('sermon-reader-open');
    currentId = null;
  }

  async function open(id) {
    const list = typeof sermons !== 'undefined' ? sermons : [];
    const found = list.find(x => String(x.id) === String(id));
    if (!found) { if (typeof openSermonModal === 'function') openSermonModal(id); return; }
    const root = ensureShell();
    currentId = found.id;
    root.querySelector('#sermonReaderTitle').textContent = found.title || 'Sermão';
    const page = root.querySelector('#sermonReaderPage');
    page.innerHTML = documentHTML(found, Array.isArray(found.points) ? found.points : []);
    root.hidden = false;
    document.documentElement.classList.add('sermon-reader-open');
    root.querySelector('#sermonReaderScroll').scrollTop = 0;
    root.querySelector('#sermonReaderProgress').style.width = '0%';

    // Sermões da conta guardam as divisões numa tabela à parte.
    const signedIn = typeof activeUser !== 'undefined' && activeUser && window.SHEMA_DB && window.SHEMA_DB.configured;
    if (signedIn && found.id) {
      try {
        const sections = await window.SHEMA_DB.loadSermonSections(found.id);
        if (currentId !== found.id) return;
        const points = (sections || []).filter(x => x.section_type === 'point' || (!x.section_type && !x.sectionType));
        if (points.length) page.innerHTML = documentHTML(found, points);
      } catch (err) {
        if (typeof toast === 'function') toast('Não foi possível carregar as divisões: ' + (err.message || 'erro'));
      }
    }
  }

  window.openSermonReader = open;
  window.closeSermonReader = close;
})();
