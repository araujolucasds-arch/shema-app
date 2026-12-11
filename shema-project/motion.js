/* ==========================================================================
   Shema · Motion — transições, rotas, revelação ao rolar e microinterações.
   Carregado por último. Não altera dados; só envolve renderPage e a interface.
   ========================================================================== */
(function () {
  'use strict';
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const view = document.getElementById('view');
  const PAGES = ['inicio', 'biblia', 'estudo', 'sermoes', 'biblioteca', 'agenda', 'assistente', 'conteudo', 'ensino', 'diario', 'configuracoes'];
  document.body.classList.add('aurora');

  /* ---------- Rotas com hash (#/biblia) ---------- */
  function pageFromHash() {
    const m = (location.hash || '').match(/^#\/?([a-z]+)/);
    return m && PAGES.includes(m[1]) ? m[1] : null;
  }
  function writeHash(page, push) {
    const target = '#/' + page;
    if (location.hash === target) return;
    try { history[push ? 'pushState' : 'replaceState']({ page: page }, '', target); } catch (_) { location.hash = target; }
  }

  /* ---------- Revelação ao rolar ---------- */
  const io = 'IntersectionObserver' in window ? new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      e.target.classList.add('is-in');
      e.target.querySelectorAll('[data-count]').forEach(countUp);
      if (e.target.hasAttribute('data-count')) countUp(e.target);
      io.unobserve(e.target);
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }) : null;

  function countUp(el) {
    if (el.dataset.counted) return;
    el.dataset.counted = '1';
    const target = Number(el.dataset.count) || 0;
    if (reduce || target === 0) { el.textContent = String(target); return; }
    const dur = Math.min(1600, 700 + target * 40), t0 = performance.now();
    (function tick(now) {
      const p = Math.min(1, (now - t0) / dur), eased = 1 - Math.pow(1 - p, 4);
      el.textContent = String(Math.round(target * eased));
      if (p < 1) requestAnimationFrame(tick);
    })(t0);
  }

  function splitTitles(root) {
    if (reduce) return;
    root.querySelectorAll('[data-split]:not([data-split-done])').forEach(function (el) {
      el.setAttribute('data-split-done', '');
      let i = 0;
      const walk = function (node) {
        Array.from(node.childNodes).forEach(function (child) {
          if (child.nodeType === 3) {
            const frag = document.createDocumentFragment();
            child.textContent.split(/(\s+)/).forEach(function (part) {
              if (!part) return;
              if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(part)); return; }
              const s = document.createElement('span');
              s.className = 'aur-split-word'; s.style.setProperty('--i', i++); s.textContent = part;
              frag.appendChild(s);
            });
            child.replaceWith(frag);
          } else if (child.nodeType === 1 && child.tagName !== 'BR') walk(child);
        });
      };
      walk(el);
    });
  }

  /* Marca automaticamente blocos das telas para entrarem em cascata ao rolar */
  const AUTO = '.panel,.surface,.sermon-card,.event-card,.series-card,.teaching-lesson-card,.diary-entry-card,.diary-plan-card,.reading-plan-card,.library-tile,.list-row,.recent-item';
  function enhance(root) {
    root = root || view;
    if (!root) return;
    let n = 0;
    root.querySelectorAll(AUTO).forEach(function (el) {
      if (el.hasAttribute('data-reveal') || el.closest('[data-reveal]') || el.closest('.shema-modal')) return;
      el.setAttribute('data-reveal', '');
      el.style.setProperty('--d', Math.min(n++ * 55, 330) + 'ms');
    });
    root.querySelectorAll('[data-reveal]:not(.is-in)').forEach(function (el) {
      if (reduce || !io) el.classList.add('is-in'); else io.observe(el);
    });
    root.querySelectorAll('[data-count]').forEach(function (el) { if (reduce || !io) countUp(el); });
    splitTitles(root);
  }

  /* Conteúdo redesenhado dentro da mesma tela (marcações, filtros, respostas)
     aparece na hora: só a troca de tela tem animação de entrada. */
  function settle(root) {
    root.querySelectorAll('[data-reveal]:not(.is-in)').forEach(function (el) {
      if (reduce || !io) { el.classList.add('is-in'); return; }
      const r = el.getBoundingClientRect();
      if (r.top < innerHeight && r.bottom > 0 && !el.closest('.aur-enter-pending')) el.classList.add('is-in');
      else io.observe(el);
    });
    root.querySelectorAll('[data-count]:not([data-counted])').forEach(function (el) { if (reduce || !io) countUp(el); });
  }

  /* ---------- Envolve renderPage ---------- */
  const original = window.renderPage;
  if (typeof original === 'function') {
    let first = true;
    window.renderPage = function (page) {
      const prev = typeof currentPage !== 'undefined' ? currentPage : null;
      const changed = prev !== page || first;
      const run = function () {
        original.apply(this, arguments.length ? arguments : [page]);
        if (view) {
          view.classList.remove('aur-enter');
          void view.offsetWidth;
          if (!reduce && changed) view.classList.add('aur-enter');
        }
        enhance(view);
      };
      if (changed && !first) window.scrollTo({ top: 0, behavior: 'auto' });
      if (!reduce && changed && !first && document.startViewTransition) {
        document.startViewTransition(function () { run(); });
      } else run();
      if (PAGES.includes(page)) writeHash(page, changed && !first && !window.__aurPop);
      first = false;
    };
    try { renderPage = window.renderPage; } catch (_) { /* binding global já aponta para window.renderPage */ }

    window.addEventListener('popstate', function () {
      const p = pageFromHash() || 'inicio';
      window.__aurPop = true;
      window.renderPage(p);
      window.__aurPop = false;
    });
    const initial = pageFromHash();
    if (initial && initial !== currentPage) {
      try { currentPage = initial; } catch (_) {}
      window.renderPage(initial);
    } else {
      enhance(view);
      writeHash(typeof currentPage !== 'undefined' ? currentPage : 'inicio', false);
    }
  }

  /* Conteúdo injetado depois (Bíblia, IA, biblioteca) também recebe a revelação */
  if ('MutationObserver' in window && view) {
    let pending = 0;
    new MutationObserver(function () {
      if (pending) return;
      pending = requestAnimationFrame(function () { pending = 0; settle(view); });
    }).observe(view, { childList: true, subtree: true });
  }

  /* ---------- Clique fora só fecha se começou fora (seleção de texto não fecha) ---------- */
  let downTarget = null;
  document.addEventListener('pointerdown', function (e) { downTarget = e.target; }, true);
  document.addEventListener('click', function (e) {
    const t = e.target;
    if (t && t.classList && (t.classList.contains('modal-backdrop') || t.classList.contains('research-overlay')) && downTarget !== t) {
      e.stopImmediatePropagation(); e.preventDefault();
    }
  }, true);

  /* ---------- Esc fecha o modal aberto mais acima ---------- */
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    const open = Array.from(document.querySelectorAll('.modal-backdrop:not([hidden]),.research-overlay:not([hidden])'))
      .filter(function (b) { return b.offsetParent !== null || getComputedStyle(b).position === 'fixed'; });
    const top = open[open.length - 1];
    if (!top) return;
    const closer = top.querySelector('[id^="close"],[aria-label="Fechar"],[data-close],[data-ai-save-close]');
    if (closer) closer.click(); else top.hidden = true;
  }, true);

  /* ---------- Rolagem: barra de progresso, topbar e parallax ---------- */
  const bar = document.createElement('div');
  bar.className = 'aur-progress'; bar.setAttribute('aria-hidden', 'true');
  document.body.appendChild(bar);
  let ticking = false;
  function onScroll() {
    ticking = false;
    const y = window.scrollY, max = document.documentElement.scrollHeight - innerHeight;
    bar.style.setProperty('--p', max > 0 ? (y / max).toFixed(4) : 0);
    document.body.classList.toggle('aur-scrolled', y > 12);
    if (reduce) return;
    document.querySelectorAll('[data-parallax]').forEach(function (el) {
      const r = el.parentElement.getBoundingClientRect();
      if (r.bottom < 0 || r.top > innerHeight) return;
      const k = parseFloat(el.dataset.parallax) || 0;
      el.style.transform = 'translate3d(0,' + (r.top * -k).toFixed(1) + 'px,0)';
    });
  }
  window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  onScroll();

  if (!fine || reduce) return;

  /* ---------- Microinterações de ponteiro ---------- */
  const glow = document.createElement('div');
  glow.className = 'aur-cursor'; glow.setAttribute('aria-hidden', 'true');
  document.body.prepend(glow);
  document.addEventListener('pointermove', function (e) {
    glow.style.setProperty('--cx', e.clientX + 'px');
    glow.style.setProperty('--cy', e.clientY + 'px');
    const btn = e.target.closest && e.target.closest('.btn-primary,.aur-round,.aur-tile-go');
    if (btn) {
      const r = btn.getBoundingClientRect();
      btn.style.setProperty('--mx', (e.clientX - r.left) + 'px');
      btn.style.setProperty('--my', (e.clientY - r.top) + 'px');
      const dx = (e.clientX - r.left - r.width / 2) / r.width, dy = (e.clientY - r.top - r.height / 2) / r.height;
      btn.style.translate = (dx * 6).toFixed(1) + 'px ' + (dy * 5).toFixed(1) + 'px';
    }
  }, { passive: true });
  document.addEventListener('pointerout', function (e) {
    const btn = e.target.closest && e.target.closest('.btn-primary,.aur-round,.aur-tile-go');
    if (btn && !btn.contains(e.relatedTarget)) btn.style.translate = '';
  });

  /* Herói: a palavra gigante acompanha levemente o ponteiro */
  document.addEventListener('pointermove', function (e) {
    const hero = document.querySelector('[data-aur-hero]');
    if (!hero) return;
    const r = hero.getBoundingClientRect();
    if (e.clientY < r.top || e.clientY > r.bottom) return;
    const dx = (e.clientX - r.left) / r.width - 0.5, dy = (e.clientY - r.top) / r.height - 0.5;
    const media = hero.querySelector('.aur-hero-media img');
    if (media) media.style.transform = 'translate3d(' + (dx * -14).toFixed(1) + 'px,' + (dy * -10).toFixed(1) + 'px,0) scale(1.04)';
    const word = hero.querySelector('.aur-hero-word span:last-child');
    if (word) word.style.transform = 'translate3d(' + (dx * 22).toFixed(1) + 'px,0,0)';
  }, { passive: true });
})();
/* Botões "Entrar" dentro das telas */
document.addEventListener('click', function (e) {
  if (e.target.closest && e.target.closest('[data-aur-signin]')) window.SHEMA_AUTH_OPEN && window.SHEMA_AUTH_OPEN();
});
