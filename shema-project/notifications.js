/* Shema — painel de notificações (sino da barra superior)
   Reúne o que pede atenção agora: compromissos próximos, plano de leitura,
   versículo do dia, rascunhos parados e estado da conta. Sem servidor:
   tudo é calculado a partir dos dados já carregados no app. */
(function () {
  'use strict';
  const SEEN_KEY = 'shema-notifications-seen-v1';
  const bell = document.querySelector('.notification-button');
  if (!bell) return;
  bell.setAttribute('aria-haspopup', 'dialog');
  bell.setAttribute('aria-expanded', 'false');
  bell.setAttribute('aria-label', 'Notificações');

  const esc = function (v) { return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  const seen = function () { try { return JSON.parse(localStorage.getItem(SEEN_KEY) || '[]'); } catch (_) { return []; } };
  const markSeen = function (ids) { try { localStorage.setItem(SEEN_KEY, JSON.stringify(Array.from(new Set(seen().concat(ids))).slice(-200))); } catch (_) {} };
  const dayKey = function () { const d = new Date(); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); };

  function relTime(date) {
    const diff = date - new Date(), h = Math.round(diff / 36e5), d = Math.round(diff / 864e5);
    if (h < 1) return 'em menos de 1 hora';
    if (h < 24) return 'em ' + h + ' hora' + (h > 1 ? 's' : '');
    if (d === 1) return 'amanhã';
    return 'em ' + d + ' dias';
  }

  function collect() {
    const items = [];
    const user = typeof activeUser !== 'undefined' ? activeUser : null;
    const events = typeof cloudEvents !== 'undefined' ? cloudEvents : [];
    const allSermons = typeof sermons !== 'undefined' ? sermons : [];

    if (!user) items.push({ id: 'guest-' + dayKey(), icon: '↗', tone: 'ink', title: 'Você está no modo local', text: 'Entre na sua conta para sincronizar sermões, estudos e agenda entre seus dispositivos.', action: 'signin', cta: 'Entrar' });

    const now = new Date(), week = new Date(now.getTime() + 7 * 864e5);
    events.filter(function (e) { const d = new Date(e.starts_at); return d >= now && d <= week; })
      .sort(function (a, b) { return new Date(a.starts_at) - new Date(b.starts_at); }).slice(0, 4)
      .forEach(function (e) {
        const d = new Date(e.starts_at);
        items.push({ id: 'event-' + e.id + '-' + e.starts_at, icon: '◷', tone: 'sky', title: e.title || 'Compromisso', text: relTime(d) + ' · ' + d.toLocaleString('pt-BR', { weekday: 'short', day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' }) + (e.location ? ' · ' + e.location : ''), page: 'agenda', cta: 'Ver agenda' });
      });

    try {
      if (typeof shemaReadingPlanData === 'function') {
        const plan = shemaReadingPlanData().active;
        if (plan && plan.status !== 'completed') {
          const c = typeof shemaPlanCounts === 'function' ? shemaPlanCounts(plan) : null;
          items.push({ id: 'plan-' + plan.id + '-' + dayKey(), icon: '❖', tone: 'gold', title: 'Leitura de hoje · ' + plan.title, text: c ? c.done + ' de ' + c.total + ' capítulos concluídos (' + c.percent + '%). Continue de onde parou.' : 'Continue de onde parou.', page: 'biblia', cta: 'Continuar leitura' });
        }
      }
    } catch (_) {}

    const verse = (function () { try { return JSON.parse(localStorage.getItem('shema-daily-verse-v1') || 'null'); } catch (_) { return null; } })();
    items.push({ id: 'verse-' + dayKey(), icon: '✦', tone: 'gold', title: 'Versículo do dia' + (verse && verse.reference ? ' · ' + verse.reference : ''), text: verse && verse.text ? verse.text : 'Uma passagem nova espera por você na tela inicial.', page: 'inicio', cta: 'Abrir' });

    const stale = allSermons.filter(function (s) {
      const st = String(s.status || '');
      const d = new Date(s.updated_at || s.created_at || s.date || 0);
      return /construção|rascunho/i.test(st) && d.getTime() && (now - d) > 10 * 864e5;
    }).slice(0, 2);
    stale.forEach(function (s) { items.push({ id: 'stale-' + s.id + '-' + dayKey(), icon: '✎', tone: 'sky', title: 'Mensagem parada: ' + (s.title || 'sem título'), text: 'Está em "' + s.status + '" há mais de 10 dias.', sermon: s.id, cta: 'Retomar' }); });

    return items;
  }

  let panel = null;
  function build() {
    panel = document.createElement('section');
    panel.className = 'aur-notify';
    panel.setAttribute('role', 'dialog');
    panel.setAttribute('aria-label', 'Notificações');
    panel.hidden = true;
    document.body.appendChild(panel);
    panel.addEventListener('click', function (e) {
      const b = e.target.closest('[data-n-go]');
      if (e.target.closest('[data-n-read-all]')) { markSeen(collect().map(function (x) { return x.id; })); render(); updateDot(); return; }
      if (!b) return;
      const it = collect().find(function (x) { return x.id === b.dataset.nGo; });
      close();
      if (!it) return;
      markSeen([it.id]); updateDot();
      if (it.action === 'signin') window.SHEMA_AUTH_OPEN && window.SHEMA_AUTH_OPEN();
      else if (it.sermon) { window.renderPage('sermoes'); setTimeout(function () { const btn = document.querySelector('[data-action="open-sermon"][data-id="' + CSS.escape(String(it.sermon)) + '"]'); if (btn) btn.click(); }, 120); }
      else if (it.page) window.renderPage(it.page);
    });
  }
  function render() {
    const items = collect(), s = seen();
    const unread = items.filter(function (x) { return s.indexOf(x.id) < 0; }).length;
    panel.innerHTML =
      '<header><div><span class="eyebrow">CENTRAL</span><h3>Notificações</h3></div>' +
      (unread ? '<button type="button" class="text-link" data-n-read-all>Marcar como lidas</button>' : '<small>Tudo em dia</small>') + '</header>' +
      '<ul>' + items.map(function (it, i) {
        const isNew = s.indexOf(it.id) < 0;
        return '<li class="' + (isNew ? 'is-new' : '') + '" style="--i:' + i + '"><button type="button" data-n-go="' + esc(it.id) + '">' +
          '<span class="aur-n-ico ' + it.tone + '">' + it.icon + '</span>' +
          '<span class="aur-n-body"><strong>' + esc(it.title) + '</strong><small>' + esc(it.text) + '</small><em>' + esc(it.cta) + ' →</em></span>' +
          (isNew ? '<i class="aur-n-dot" aria-label="Nova"></i>' : '') + '</button></li>';
      }).join('') + '</ul>';
  }
  function position() {
    const r = bell.getBoundingClientRect(), w = Math.min(380, innerWidth - 24);
    panel.style.width = w + 'px';
    panel.style.top = (r.bottom + 12) + 'px';
    panel.style.left = Math.max(12, Math.min(innerWidth - w - 12, r.right - w)) + 'px';
  }
  function open() { if (!panel) build(); render(); position(); panel.hidden = false; bell.setAttribute('aria-expanded', 'true'); requestAnimationFrame(function () { panel.classList.add('is-open'); }); }
  function close() { if (!panel || panel.hidden) return; panel.classList.remove('is-open'); panel.hidden = true; bell.setAttribute('aria-expanded', 'false'); }
  function updateDot() {
    const s = seen(), n = collect().filter(function (x) { return s.indexOf(x.id) < 0; }).length;
    const dot = bell.querySelector('i');
    if (dot) dot.style.display = n ? '' : 'none';
    bell.dataset.count = n ? String(n) : '';
  }

  bell.addEventListener('click', function (e) { e.stopPropagation(); if (panel && !panel.hidden) close(); else open(); });
  document.addEventListener('pointerdown', function (e) { if (panel && !panel.hidden && !panel.contains(e.target) && !bell.contains(e.target)) close(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
  window.addEventListener('resize', function () { if (panel && !panel.hidden) position(); });
  window.addEventListener('shema:auth-updated', function () { setTimeout(updateDot, 400); });
  setTimeout(updateDot, 1500);
  setInterval(updateDot, 60000);
})();
