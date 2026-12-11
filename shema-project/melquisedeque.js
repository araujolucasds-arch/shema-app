/* ==========================================================================
   Melquisedeque — avatar do Shema
   Um senhor sábio e bem-humorado que acompanha o usuário em todo o app:
   rosto animado (piscar, olhar, respirar, boca sincronizada com a fala),
   comandos por voz (Web Speech API, pt-BR), fala (speechSynthesis) e
   conversa com o assistente de IA usando a persona "melquisedeque".
   ========================================================================== */
(function () {
  'use strict';
  if (window.SHEMA_MELQUI) return;
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  const synth = window.speechSynthesis;
  const PREF_KEY = 'shema-melqui-prefs-v1';
  const HIST_KEY = 'shema-melqui-history-v1';
  const prefs = Object.assign({ voice: true, greeted: '' }, read(PREF_KEY, {}));
  let history = read(HIST_KEY, []);
  let state = 'idle'; // idle | listening | thinking | speaking
  let busy = false;

  function read(k, d) { try { return JSON.parse(localStorage.getItem(k) || 'null') || d; } catch (_) { return d; } }
  function save() { try { localStorage.setItem(PREF_KEY, JSON.stringify(prefs)); localStorage.setItem(HIST_KEY, JSON.stringify(history.slice(-20))); } catch (_) {} }
  const esc = function (v) { return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  const norm = function (t) { return String(t || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^\w\s:]/g, ' ').replace(/\s+/g, ' ').trim(); };
  const firstName = function () {
    const u = typeof activeUser !== 'undefined' ? activeUser : null;
    const n = u && (u.user_metadata && u.user_metadata.display_name || (u.email || '').split('@')[0]);
    return n ? String(n).split(/\s+/)[0].replace(/^./, function (c) { return c.toUpperCase(); }) : '';
  };

  /* ---------- Rosto ---------- */
  function face(id) {
    return '<svg class="mq-face" viewBox="0 0 160 160" aria-hidden="true">' +
      '<defs>' +
      '<radialGradient id="' + id + 'bg" cx="50%" cy="35%" r="70%"><stop offset="0" stop-color="#cfe6ee"/><stop offset=".6" stop-color="#7fb0c4"/><stop offset="1" stop-color="#2b6f84"/></radialGradient>' +
      '<linearGradient id="' + id + 'skin" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6d2b4"/><stop offset="1" stop-color="#e3ae8c"/></linearGradient>' +
      '<linearGradient id="' + id + 'beard" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#dfe7ea"/></linearGradient>' +
      '<linearGradient id="' + id + 'robe" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0d3d4c"/><stop offset="1" stop-color="#04202a"/></linearGradient>' +
      '<clipPath id="' + id + 'clip"><circle cx="80" cy="80" r="78"/></clipPath>' +
      '</defs>' +
      '<g clip-path="url(#' + id + 'clip)">' +
      '<circle cx="80" cy="80" r="80" fill="url(#' + id + 'bg)"/>' +
      '<g class="mq-body">' +
      '<path d="M18 168c4-34 28-50 62-50s58 16 62 50z" fill="url(#' + id + 'robe)"/>' +
      '<path d="M62 120l18 22 18-22" fill="none" stroke="#c8a464" stroke-width="3" stroke-linecap="round"/>' +
      '<g class="mq-head">' +
      '<ellipse cx="40" cy="80" rx="8" ry="11" fill="#e8b493"/><ellipse cx="120" cy="80" rx="8" ry="11" fill="#e8b493"/>' +
      '<path d="M44 74c0-26 16-44 36-44s36 18 36 44v10c0 24-16 40-36 40S44 108 44 84z" fill="url(#' + id + 'skin)"/>' +
      '<ellipse cx="68" cy="44" rx="10" ry="5" fill="#fff" opacity=".35" transform="rotate(-20 68 44)"/>' +
      '<path d="M42 78c-6-14-2-28 8-32-2 8 0 14 4 18-6 2-10 8-12 14zM118 78c6-14 2-28-8-32 2 8 0 14-4 18 6 2 10 8 12 14z" fill="#f4f6f7"/>' +
      '<g class="mq-brows"><path d="M56 62c5-6 13-6 18-2" fill="none" stroke="#f4f6f7" stroke-width="5" stroke-linecap="round"/><path d="M86 60c5-4 13-4 18 2" fill="none" stroke="#f4f6f7" stroke-width="5" stroke-linecap="round"/></g>' +
      '<g class="mq-eyes"><g class="mq-eye"><ellipse cx="65" cy="74" rx="5.2" ry="5.8" fill="#fff"/><circle class="mq-pupil" cx="65" cy="75" r="3" fill="#2a2420"/><circle cx="66.2" cy="73.6" r="1" fill="#fff"/></g>' +
      '<g class="mq-eye"><ellipse cx="95" cy="74" rx="5.2" ry="5.8" fill="#fff"/><circle class="mq-pupil" cx="95" cy="75" r="3" fill="#2a2420"/><circle cx="96.2" cy="73.6" r="1" fill="#fff"/></g></g>' +
      '<g fill="none" stroke="#3a2d26" stroke-width="2.4"><circle cx="65" cy="75" r="11"/><circle cx="95" cy="75" r="11"/><path d="M76 74c3-2 5-2 8 0M54 73l-9-3M106 73l9-3"/></g>' +
      '<path d="M80 78c-3 8-5 13-2 15 2 1 5 1 7-1" fill="none" stroke="#c98c6a" stroke-width="2.4" stroke-linecap="round"/>' +
      '<ellipse cx="56" cy="92" rx="6" ry="4" fill="#ef9a86" opacity=".35"/><ellipse cx="104" cy="92" rx="6" ry="4" fill="#ef9a86" opacity=".35"/>' +
      '<path d="M48 96c4 30 16 52 32 52s28-22 32-52c-8 8-18 10-32 10s-24-2-32-10z" fill="url(#' + id + 'beard)"/>' +
      '<g class="mq-mouth"><ellipse cx="80" cy="104" rx="7" ry="2.2" fill="#5a2e25"/><ellipse cx="80" cy="106" rx="4.5" ry="1.2" fill="#d9776a" class="mq-tongue"/></g>' +
      '<path d="M60 100c6-6 14-6 20-2 6-4 14-4 20 2-6 2-12 4-20 2-8 2-14 0-20-2z" fill="#fff"/>' +
      '</g></g></g>' +
      '<circle cx="80" cy="80" r="78" fill="none" stroke="rgba(255,255,255,.55)" stroke-width="2"/>' +
      '</svg>';
  }

  /* ---------- Estrutura ---------- */
  const root = document.createElement('div');
  root.className = 'mq';
  root.innerHTML =
    '<div class="mq-bubble" role="status" aria-live="polite" hidden></div>' +
    '<section class="mq-panel" role="dialog" aria-label="Conversa com Melquisedeque" hidden>' +
      '<header class="mq-head-bar">' +
        '<div class="mq-mini">' + face('mqm') + '</div>' +
        '<div class="mq-title"><strong>Melquisedeque</strong><small class="mq-status">Pronto para conversar</small></div>' +
        '<button type="button" class="mq-icon" data-mq-voicepick title="Trocar a voz do Melquisedeque" aria-label="Trocar voz">🎙️</button>' +
        '<button type="button" class="mq-icon" data-mq-voice title="Voz ligada" aria-pressed="true">🔊</button>' +
        '<button type="button" class="mq-icon" data-mq-close aria-label="Fechar">✕</button>' +
      '</header>' +
      '<div class="mq-log" role="log" aria-live="polite"></div>' +
      '<div class="mq-chips"></div>' +
      '<form class="mq-input"><button type="button" class="mq-mic" data-mq-mic aria-label="Falar com Melquisedeque" title="Falar (Alt+M)"><span></span></button>' +
      '<input type="text" maxlength="2000" placeholder="Pergunte ou dê um comando…" autocomplete="off">' +
      '<button type="submit" class="mq-send" aria-label="Enviar">➤</button></form>' +
    '</section>' +
    '<button type="button" class="mq-avatar" aria-label="Abrir Melquisedeque" title="Melquisedeque (Alt+M para falar)">' + face('mqa') + '<span class="mq-ring"></span><span class="mq-tag">Melquisedeque</span></button>';
  document.body.appendChild(root);

  const avatarBtn = root.querySelector('.mq-avatar');
  const panel = root.querySelector('.mq-panel');
  const log = root.querySelector('.mq-log');
  const bubble = root.querySelector('.mq-bubble');
  const input = root.querySelector('.mq-input input');
  const statusEl = root.querySelector('.mq-status');
  const chips = root.querySelector('.mq-chips');
  const voiceBtn = root.querySelector('[data-mq-voice]');
  const micBtn = root.querySelector('[data-mq-mic]');

  const STATUS = { idle: 'Pronto para conversar', listening: 'Ouvindo… pode falar', thinking: 'Pensando com calma…', speaking: 'Falando' };
  function setState(s) { state = s; root.dataset.state = s; statusEl.textContent = STATUS[s] || ''; }
  setState('idle');

  function updateVoiceBtn() { voiceBtn.textContent = prefs.voice ? '🔊' : '🔇'; voiceBtn.setAttribute('aria-pressed', String(prefs.voice)); voiceBtn.title = prefs.voice ? 'Voz ligada' : 'Voz desligada'; }
  updateVoiceBtn();

  /* ---------- Vida no rosto: piscar, olhar, respirar ---------- */
  function blink() {
    if (reduce) return;
    root.classList.add('mq-blink');
    setTimeout(function () { root.classList.remove('mq-blink'); }, 140);
    setTimeout(blink, 2600 + Math.random() * 3800);
  }
  setTimeout(blink, 1800);
  let lookRaf = 0;
  document.addEventListener('pointermove', function (e) {
    if (reduce || lookRaf) return;
    lookRaf = requestAnimationFrame(function () {
      lookRaf = 0;
      root.querySelectorAll('.mq-face').forEach(function (svg) {
        const r = svg.getBoundingClientRect(); if (!r.width) return;
        const dx = Math.max(-1, Math.min(1, (e.clientX - (r.left + r.width / 2)) / 400));
        const dy = Math.max(-1, Math.min(1, (e.clientY - (r.top + r.height / 2)) / 400));
        svg.style.setProperty('--lx', (dx * 2.2).toFixed(2) + 'px');
        svg.style.setProperty('--ly', (dy * 1.8).toFixed(2) + 'px');
        svg.style.setProperty('--hx', (dx * 3).toFixed(2) + 'deg');
      });
    });
  }, { passive: true });

  function mouth(open) { root.style.setProperty('--mouth', open.toFixed(2)); }
  mouth(0);

  /* ---------- Fala ---------- */
  let voicePick = null;
  /* Vozes masculinas conhecidas em português (Windows, Edge, Chrome, Apple). Atenção: "female" contém "male". */
  const MALE = /\b(antonio|ant[oô]nio|daniel|donato|fabio|f[aá]bio|humberto|julio|j[uú]lio|nicolau|valerio|val[eé]rio|felipe|ricardo|duarte|cristiano|eddy|reed|rocko|grandpa|vov[oô]|jorge|male|masculin[oa]?)\b/i;
  const FEMALE = /female|feminin|maria|francisca|thalita|brenda|elza|giovanna|leila|leticia|let[ií]cia|manuela|yara|luciana|joana|catarina|fernanda|raquel|helena|camila|vit[oó]ria|sandy|shelley|grandma|vov[oó]\b/i;
  function ptVoices() {
    if (!synth) return [];
    return synth.getVoices().filter(function (v) { return /^pt([-_]|$)/i.test(v.lang); });
  }
  function isMale(v) { return !!v && MALE.test(v.name) && !FEMALE.test(v.name.replace(MALE, '')); }
  function pickVoice() {
    const vs = ptVoices();
    if (!vs.length) return null;
    if (prefs.voiceName) { const saved = vs.find(function (v) { return v.name === prefs.voiceName; }); if (saved) return saved; }
    const br = function (v) { return /br/i.test(v.lang); };
    const natural = function (v) { return /natural|online|neural|premium|enhanced/i.test(v.name); };
    return vs.find(function (v) { return isMale(v) && br(v) && natural(v); }) ||
      vs.find(function (v) { return isMale(v) && br(v); }) ||
      vs.find(function (v) { return isMale(v); }) ||
      vs.find(br) || vs[0];
  }
  if (synth) { voicePick = pickVoice(); synth.onvoiceschanged = function () { voicePick = pickVoice(); }; }
  /* Troca para a próxima voz em português disponível no aparelho (masculinas primeiro) e guarda a escolha. */
  function cycleVoice() {
    const vs = ptVoices().slice().sort(function (a, b) { return (isMale(b) ? 1 : 0) - (isMale(a) ? 1 : 0); });
    if (!vs.length) { say('Este aparelho não tem vozes em português instaladas.', { voice: false }); return; }
    const i = voicePick ? vs.findIndex(function (v) { return v.name === voicePick.name; }) : -1;
    voicePick = vs[(i + 1) % vs.length];
    prefs.voiceName = voicePick.name; save();
    const nome = voicePick.name.replace(/^(Microsoft|Google|Apple)\s+/i, '').replace(/\s*[-–(].*$/, '');
    say('Agora falo com a voz ' + nome + (isMale(voicePick) ? '.' : '. Esta voz é feminina; deixei o tom mais grave.') + ' Toque em 🎙️ de novo para trocar.');
  }
  function voicePitch() { return voicePick && !isMale(voicePick) ? 0.55 : 0.82; }
  function plain(md) {
    return String(md || '').replace(/```[\s\S]*?```/g, ' ').replace(/^#{1,6}\s*/gm, '').replace(/[*_`>|#]/g, '')
      .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/^\s*[-•]\s+/gm, '').replace(/\n{2,}/g, '. ').replace(/\n/g, ' ').replace(/\s+/g, ' ').trim();
  }
  let mouthTimer = 0;
  function speak(text) {
    if (!prefs.voice || !synth) return Promise.resolve();
    const clean = plain(text);
    if (!clean) return Promise.resolve();
    synth.cancel();
    const short = clean.length > 700 ? clean.slice(0, 700).replace(/[^.!?]*$/, '') + ' O restante está escrito aqui no painel.' : clean;
    return new Promise(function (resolve) {
      const u = new SpeechSynthesisUtterance(short);
      u.lang = 'pt-BR'; if (voicePick) u.voice = voicePick;
      u.rate = 0.98; u.pitch = voicePitch();
      let last = 0;
      u.onstart = function () {
        setState('speaking');
        clearInterval(mouthTimer);
        mouthTimer = setInterval(function () { if (performance.now() - last > 120) mouth(0.25 + Math.random() * 0.55); }, 110);
      };
      u.onboundary = function () { last = performance.now(); mouth(0.55 + Math.random() * 0.45); setTimeout(function () { mouth(0.15); }, 90); };
      const done = function () { clearInterval(mouthTimer); mouth(0); if (state === 'speaking') setState('idle'); resolve(); };
      u.onend = done; u.onerror = done;
      synth.speak(u);
    });
  }
  function hush() { if (synth) synth.cancel(); clearInterval(mouthTimer); mouth(0); if (state === 'speaking') setState('idle'); }

  /* ---------- Mensagens ---------- */
  function md(text) {
    if (typeof renderAssistantMarkdown === 'function') { try { return renderAssistantMarkdown(text); } catch (_) {} }
    return '<p>' + esc(text).replace(/\n{2,}/g, '</p><p>').replace(/\n/g, '<br>') + '</p>';
  }
  function add(role, text, opts) {
    const el = document.createElement('div');
    el.className = 'mq-msg ' + role + (opts && opts.cls ? ' ' + opts.cls : '');
    el.innerHTML = role === 'bot' ? md(text) : esc(text);
    log.appendChild(el);
    log.scrollTop = log.scrollHeight;
    return el;
  }
  function say(text, opts) {
    const el = add('bot', text, opts);
    if (!opts || opts.history !== false) { history.push({ role: 'assistant', content: text }); save(); }
    if (!opts || opts.voice !== false) speak(text);
    return el;
  }
  function pop(text, ms) {
    bubble.textContent = text; bubble.hidden = false;
    requestAnimationFrame(function () { bubble.classList.add('show'); });
    clearTimeout(pop.t);
    pop.t = setTimeout(function () { bubble.classList.remove('show'); setTimeout(function () { bubble.hidden = true; }, 400); }, ms || 6000);
  }

  const QUIPS = [
    'Minha barba é mais antiga que alguns pergaminhos, mas a memória ainda funciona. Quase sempre.',
    'Se precisar de mim, é só chamar. Ou apertar Alt+M, que é mais moderno.',
    'Café, Bíblia aberta e uma boa pergunta: a receita de um bom estudo.',
    'Já fiz muita exegese à luz de lamparina. Essa tela é um luxo!',
    'Pergunte com calma. Na minha idade, pressa só para chegar no culto.'
  ];

  function suggestions() {
    const page = typeof currentPage !== 'undefined' ? currentPage : 'inicio';
    const base = {
      biblia: ['Explique o contexto deste capítulo', 'Leia o capítulo em voz alta', 'Abrir João 3'],
      sermoes: ['Novo sermão', 'Como estruturar um sermão expositivo?', 'Abrir agenda'],
      estudo: ['Nova pesquisa', 'Como fazer exegese de uma narrativa?', 'Abrir Bíblia'],
      agenda: ['Novo compromisso', 'Abrir sermões', 'Versículo do dia'],
      inicio: ['Versículo do dia', 'Abrir Gênesis 1', 'O que você sabe fazer?']
    };
    const list = base[page] || ['Abrir Bíblia', 'Versículo do dia', 'O que você sabe fazer?'];
    chips.innerHTML = list.map(function (t) { return '<button type="button" data-mq-chip>' + esc(t) + '</button>'; }).join('');
  }

  /* ---------- Comandos ---------- */
  const PAGES = [
    [/^(inicio|tela inicial|home|comeco)$/, 'inicio'], [/^(biblia|leitor|escrituras)$/, 'biblia'],
    [/^(estudo|estudos|estudo biblico|laboratorio|pesquisa|pesquisas)$/, 'estudo'], [/^(sermao|sermoes|mensagem|mensagens|meus sermoes)$/, 'sermoes'],
    [/^(biblioteca|acervo)$/, 'biblioteca'], [/^(agenda|calendario|compromissos)$/, 'agenda'],
    [/^(assistente|chat|conversa)$/, 'assistente'], [/^(conteudo|estudio|estudio de conteudo)$/, 'conteudo'],
    [/^(ensino|discipulado|aulas|trilhas)$/, 'ensino'], [/^(diario|diario espiritual|devocional|devocionais|oracoes)$/, 'diario'],
    [/^(configuracoes|configuracao|ajustes|conta)$/, 'configuracoes']
  ];
  const BOOKS = ['genesis', 'exodo', 'levitico', 'numeros', 'deuteronomio', 'josue', 'juizes', 'rute', '1 samuel', '2 samuel', '1 reis', '2 reis', '1 cronicas', '2 cronicas', 'esdras', 'neemias', 'ester', 'jo', 'salmos', 'salmo', 'proverbios', 'eclesiastes', 'cantares', 'cantico dos canticos', 'isaias', 'jeremias', 'lamentacoes', 'ezequiel', 'daniel', 'oseias', 'joel', 'amos', 'obadias', 'jonas', 'miqueias', 'naum', 'habacuque', 'sofonias', 'ageu', 'zacarias', 'malaquias', 'mateus', 'marcos', 'lucas', 'joao', 'atos', 'romanos', '1 corintios', '2 corintios', 'galatas', 'efesios', 'filipenses', 'colossenses', '1 tessalonicenses', '2 tessalonicenses', '1 timoteo', '2 timoteo', 'tito', 'filemom', 'hebreus', 'tiago', '1 pedro', '2 pedro', '1 joao', '2 joao', '3 joao', 'judas', 'apocalipse'];
  const ORD = { primeiro: '1', primeira: '1', segundo: '2', segunda: '2', terceiro: '3', terceira: '3' };
  const NUM = { um: 1, uma: 1, dois: 2, duas: 2, tres: 3, quatro: 4, cinco: 5, seis: 6, sete: 7, oito: 8, nove: 9, dez: 10, onze: 11, doze: 12, treze: 13, quatorze: 14, catorze: 14, quinze: 15, dezesseis: 16, dezessete: 17, dezoito: 18, dezenove: 19, vinte: 20 };

  function findReference(t) {
    let s = ' ' + t.replace(/\b(primeiro|primeira|segundo|segunda|terceiro|terceira)\b/g, function (w) { return ORD[w]; })
      .replace(/\b(capitulo|cap|versiculo|verso)\b/g, ' ').replace(/\b(um|uma|dois|duas|tres|quatro|cinco|seis|sete|oito|nove|dez|onze|doze|treze|quatorze|catorze|quinze|dezesseis|dezessete|dezoito|dezenove|vinte)\b/g, function (w) { return NUM[w]; }) + ' ';
    s = s.replace(/\s+/g, ' ');
    const sorted = BOOKS.slice().sort(function (a, b) { return b.length - a.length; });
    for (let i = 0; i < sorted.length; i++) {
      const b = sorted[i];
      const m = s.match(new RegExp('\\s' + b.replace(' ', '\\s?') + '\\s+(\\d{1,3})(?:\\s*[:e ]\\s*(\\d{1,3}))?\\b'));
      if (m) {
        const pretty = b.replace(/^(\d) /, '$1 ').replace(/\b\w/g, function (c) { return c.toUpperCase(); })
          .replace('Genesis', 'Gênesis').replace('Exodo', 'Êxodo').replace('Levitico', 'Levítico').replace('Numeros', 'Números').replace('Deuteronomio', 'Deuteronômio').replace('Josue', 'Josué').replace('Juizes', 'Juízes').replace('Cronicas', 'Crônicas').replace(/^Jo$/, 'Jó').replace('Proverbios', 'Provérbios').replace('Isaias', 'Isaías').replace('Lamentacoes', 'Lamentações').replace('Oseias', 'Oséias').replace('Amos', 'Amós').replace('Miqueias', 'Miquéias').replace('Joao', 'João').replace('Corintios', 'Coríntios').replace('Galatas', 'Gálatas').replace('Efesios', 'Efésios').replace('Tessalonicenses', 'Tessalonicenses').replace('Timoteo', 'Timóteo');
        return pretty + ' ' + m[1] + (m[2] ? ':' + m[2] : '');
      }
    }
    return null;
  }
  function goBible(ref) {
    window.renderPage('biblia');
    let tries = 0;
    (function attempt() {
      const field = document.getElementById('bibleReference'), form = document.getElementById('bibleReferenceForm');
      if (field && form) { field.value = ref; form.requestSubmit ? form.requestSubmit() : form.dispatchEvent(new Event('submit', { cancelable: true, bubbles: true })); return; }
      if (tries++ < 30) setTimeout(attempt, 150);
    })();
  }
  function readChapter() {
    const verses = Array.from(document.querySelectorAll('.bible-verse-text')).slice(0, 12).map(function (v) { return v.textContent.trim(); });
    if (!verses.length) return false;
    const title = (document.querySelector('.bible-chapter-heading h2') || {}).textContent || 'este capítulo';
    say('Vou ler ' + title.trim() + ' para você.', { history: false, voice: false });
    speak(title + '. ' + verses.join(' '));
    return true;
  }

  function handleCommand(raw) {
    const t = norm(raw);
    if (!t) return true;
    if (/^(para|pare|parar|silencio|chega|cala|quieto|stop)\b/.test(t)) { hush(); return true; }
    if (/^(fechar|feche|tchau|ate logo|sair)\b/.test(t)) { say('Até logo! Estarei por aqui, cochilando de olho aberto.'); setTimeout(close, 1800); return true; }
    if (/(o que voce (sabe|pode) fazer|ajuda|comandos|como funciona)/.test(t)) {
      say('Posso levar você a qualquer tela ("abrir agenda"), abrir passagens ("ler Romanos 8"), criar coisas ("novo sermão", "nova pesquisa", "novo compromisso"), pesquisar ("pesquisar graça") e ler em voz alta ("leia o capítulo", "versículo do dia"). E, claro, conversar sobre a Bíblia com toda a calma do mundo. Diga "silêncio" para eu parar de falar.');
      return true;
    }
    if (/(versiculo do dia|palavra do dia)/.test(t)) {
      const v = read('shema-daily-verse-v1', null);
      if (v && v.text) say('O versículo de hoje é ' + v.reference + ': ' + v.text);
      else { window.renderPage('inicio'); say('O versículo do dia está na tela inicial. Acabei de abrir para você.'); }
      return true;
    }
    if (/^(leia|ler|le) (o |este |esse )?capitulo|leia (em voz alta|pra mim|para mim)/.test(t)) {
      if (typeof currentPage !== 'undefined' && currentPage === 'biblia' && readChapter()) return true;
      window.renderPage('biblia'); setTimeout(readChapter, 1200); say('Abrindo a Bíblia para ler com você.', { history: false }); return true;
    }
    if (/(novo|nova|criar|cria|comecar) (sermao|mensagem)/.test(t)) { window.renderPage('sermoes'); setTimeout(function () { typeof openSermonModal === 'function' && openSermonModal(); }, 200); say('Vamos preparar uma mensagem. Abri o editor de sermão.'); return true; }
    if (/(novo|nova|criar|cria|comecar) (pesquisa|estudo)/.test(t)) { window.renderPage('estudo'); setTimeout(function () { typeof openStudyModal === 'function' && openStudyModal(); }, 200); say('Ótimo, um estudo novo! Abri o laboratório.'); return true; }
    if (/(novo|nova|criar|agendar|marcar) (compromisso|evento|reuniao)/.test(t)) { window.renderPage('agenda'); setTimeout(function () { typeof openEventModal === 'function' && openEventModal(); }, 200); say('Abri a agenda para o novo compromisso.'); return true; }
    if (/(trocar|mudar|outra) (a )?voz|voz (masculina|de homem)/.test(t)) { cycleVoice(); return true; }
    if (/^(notificacoes|avisos)$|abrir (as )?notificacoes/.test(t)) { const b = document.querySelector('.notification-button'); b && b.click(); say('Aqui estão seus avisos.', { voice: false }); return true; }
    const search = t.match(/^(pesquisar|pesquise|buscar|busque|procurar|procure) (por |sobre )?(.+)$/);
    if (search && window.SHEMA_RESEARCH && window.SHEMA_RESEARCH.open) { window.SHEMA_RESEARCH.open(raw.replace(/^\s*\S+\s+(por |sobre )?/i, '')); say('Procurando "' + search[3] + '" no seu acervo.', { voice: false }); return true; }
    const nav = t.match(/^(abr[ae]|abrir|ir para|vai para|va para|vamos para|mostr[ae]|mostrar|me leva para|leva para|entrar em|ir pra|vai pra)\s+(o |a |os |as |meu |minha |meus |minhas )?(.+)$/);
    const ref = findReference(t);
    if (ref && (nav || /^(ler|leia|abrir|abre|mostrar|ir para)\b/.test(t) || norm(raw).split(' ').length <= 4)) {
      goBible(ref); say('Abrindo ' + ref + '. Boa leitura!'); return true;
    }
    if (nav) {
      const target = nav[3].replace(/^(tela|pagina|aba) (de |do |da )?/, '').trim();
      for (let i = 0; i < PAGES.length; i++) if (PAGES[i][0].test(target)) {
        window.renderPage(PAGES[i][1]);
        const names = { inicio: 'a tela inicial', biblia: 'a Bíblia', estudo: 'o laboratório bíblico', sermoes: 'seus sermões', biblioteca: 'a biblioteca', agenda: 'a agenda', assistente: 'nossa sala de conversa', conteudo: 'o estúdio de conteúdo', ensino: 'o ensino', diario: 'o diário espiritual', configuracoes: 'as configurações' };
        say('Pronto, abri ' + names[PAGES[i][1]] + '.'); return true;
      }
    }
    return false;
  }

  /* ---------- Conversa com a IA ---------- */
  function withTimeout(p, ms) { return Promise.race([p, new Promise(function (_, rej) { setTimeout(function () { rej(new Error('TIMEOUT')); }, ms); })]); }
  async function ask(text) {
    const user = typeof activeUser !== 'undefined' ? activeUser : null;
    if (!user) { say('Adoraria conversar sobre isso! Mas antes preciso que você entre na sua conta — é lá que guardo nossas conversas. Os comandos de navegação funcionam mesmo sem conta.'); setTimeout(function () { window.SHEMA_AUTH_OPEN && window.SHEMA_AUTH_OPEN(); }, 1200); return; }
    if (busy) { pop('Calma, ainda estou pensando na pergunta anterior.'); return; }
    busy = true; setState('thinking');
    const wait = add('bot', /(estud|detalh|aprofund|explic|anali|exeg)/i.test(text) ? 'Vou preparar um estudo completo. Isso leva uns segundos, como um bom chá' : 'Deixa eu pensar com calma', { cls: 'mq-wait' });
    const ctx = {};
    const heading = document.querySelector('.bible-chapter-heading h2');
    if (typeof currentPage !== 'undefined' && currentPage === 'biblia' && heading) ctx.passageReference = heading.textContent.trim();
    try {
      const res = await withTimeout(window.SHEMA_DB.askAssistant({ prompt: text, taskType: 'assist', history: history.slice(-6), context: ctx, persona: 'melquisedeque' }), 110000);
      wait.remove();
      const answer = res && res.answer ? res.answer : 'Hum, perdi o fio da meada. Pode repetir?';
      say(answer);
    } catch (err) {
      wait.remove();
      const m = err && err.message === 'TIMEOUT'
        ? 'Essa demorou mais do que meu café para esfriar. O serviço de IA não respondeu a tempo; tente de novo em instantes.'
        : 'Não consegui responder agora: ' + (err && err.message ? err.message : 'erro desconhecido') + '.';
      say(m, { history: false });
      setState('idle');
    } finally { busy = false; if (state === 'thinking') setState('idle'); }
  }

  async function submit(text) {
    text = String(text || '').trim();
    if (!text) return;
    hush();
    add('user', text);
    history.push({ role: 'user', content: text }); save();
    if (!handleCommand(text)) await ask(text);
    suggestions();
  }

  /* ---------- Escuta por voz ---------- */
  let rec = null;
  // No app desktop (Electron) e em navegadores sem reconhecimento de fala,
  // gravamos o áudio e transcrevemos no servidor (função shema-transcribe).
  const IS_IOS = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  // No iPhone o reconhecimento do Safari trava no app instalado: lá usamos sempre a transcrição no servidor.
  let cloudSTT = !SR || IS_IOS || /Electron/i.test(navigator.userAgent);
  let capture = null;
  function encodeWav(chunks, inRate) {
    const outRate = 16000, ratio = inRate / outRate;
    let total = 0; chunks.forEach(function (c) { total += c.length; });
    const outLen = Math.floor(total / ratio), pcm = new Int16Array(outLen);
    const flat = new Float32Array(total); let o = 0; chunks.forEach(function (c) { flat.set(c, o); o += c.length; });
    for (let i = 0; i < outLen; i++) { const s = Math.max(-1, Math.min(1, flat[Math.floor(i * ratio)] || 0)); pcm[i] = s < 0 ? s * 0x8000 : s * 0x7fff; }
    const buf = new ArrayBuffer(44 + pcm.length * 2), v = new DataView(buf);
    const w = function (off, str) { for (let i = 0; i < str.length; i++) v.setUint8(off + i, str.charCodeAt(i)); };
    w(0, 'RIFF'); v.setUint32(4, 36 + pcm.length * 2, true); w(8, 'WAVE'); w(12, 'fmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true);
    v.setUint32(24, outRate, true); v.setUint32(28, outRate * 2, true); v.setUint16(32, 2, true); v.setUint16(34, 16, true); w(36, 'data'); v.setUint32(40, pcm.length * 2, true);
    new Int16Array(buf, 44).set(pcm);
    let bin = ''; const u8 = new Uint8Array(buf);
    for (let i = 0; i < u8.length; i += 8192) bin += String.fromCharCode.apply(null, u8.subarray(i, i + 8192));
    return btoa(bin);
  }
  async function transcribe(b64) {
    const client = window.SHEMA_DB && window.SHEMA_DB.client;
    if (!client || !client.functions) throw new Error('Conexão indisponível.');
    const { data, error } = await client.functions.invoke('shema-transcribe', { body: { audio: b64, mimeType: 'audio/wav' } });
    if (error) {
      let msg = error.message || 'Falha na transcrição.';
      try { if (error.context && error.context.json) { const b = await error.context.clone().json(); msg = b.error || msg; } } catch (_) {}
      throw new Error(msg);
    }
    return (data && data.text) || '';
  }
  async function listenCloud() {
    if (capture) { capture.stop(); return; }
    const user = typeof activeUser !== 'undefined' ? activeUser : null;
    if (!user) { open(); say('Para eu ouvir sua voz aqui, preciso que você entre na sua conta. Enquanto isso, pode escrever!', { history: false }); return; }
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) { open(); pop('Este aparelho não liberou o microfone para o app. Pode escrever para mim!', 7000); return; }
    hush(); open();
    // O iOS só libera o áudio se ele for criado no próprio toque, antes de qualquer espera.
    const AC = window.AudioContext || window.webkitAudioContext;
    const ctx = new AC();
    const resumed = ctx.resume ? ctx.resume().catch(function () {}) : Promise.resolve();
    setState('listening'); statusEl.textContent = 'Pedindo o microfone…';
    let stream;
    try { stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true } }); }
    catch (_) { try { ctx.close(); } catch (e) {} setState('idle'); pop('Preciso da permissão do microfone para ouvir você. No iPhone: Ajustes › Safari › Microfone.', 8000); return; }
    await resumed;
    const src = ctx.createMediaStreamSource(stream);
    const proc = ctx.createScriptProcessor(4096, 1, 1);
    const chunks = []; let speech = 0, silence = 0, heard = false, stopped = false; let guardNoSpeech = 0, guardMax = 0;
    const t0 = performance.now(); let noise = 0.008;
    setState('listening'); statusEl.textContent = STATUS.listening; input.placeholder = 'Ouvindo… fale e faça uma pausa ao terminar';
    function stop(send) {
      if (stopped) return; stopped = true; capture = null;
      clearTimeout(guardNoSpeech); clearTimeout(guardMax);
      try { proc.disconnect(); src.disconnect(); } catch (_) {}
      stream.getTracks().forEach(function (t) { t.stop(); });
      const rate = ctx.sampleRate; try { ctx.close(); } catch (_) {}
      input.placeholder = 'Pergunte ou dê um comando…';
      if (!send || !heard) { setState('idle'); if (send) pop('Não ouvi nada. Fale um pouco mais perto — na minha idade, ajuda!'); return; }
      setState('thinking'); statusEl.textContent = 'Entendendo o que você disse…';
      transcribe(encodeWav(chunks, rate)).then(function (text) {
        setState('idle');
        if (text) submit(text); else pop('Não consegui entender. Pode repetir mais devagar?');
      }).catch(function (e) { setState('idle'); pop('Não consegui ouvir agora: ' + e.message, 7000); });
    }
    proc.onaudioprocess = function (e) {
      const data = e.inputBuffer.getChannelData(0);
      chunks.push(new Float32Array(data));
      let sum = 0; for (let i = 0; i < data.length; i++) sum += data[i] * data[i];
      const rms = Math.sqrt(sum / data.length), ms = data.length / ctx.sampleRate * 1000;
      if (!heard && performance.now() - t0 < 400) noise = Math.max(noise, rms * 1.6);
      const loud = rms > Math.max(0.018, noise);
      if (loud) { speech += ms; silence = 0; if (speech > 220) heard = true; } else { silence += ms; }
      root.classList.toggle('mq-hearing', loud);
      const elapsed = performance.now() - t0;
      if (heard && silence > 1300) stop(true);
      else if (!heard && elapsed > 7000) stop(true);
      else if (elapsed > 25000) stop(true);
    };
    src.connect(proc); proc.connect(ctx.destination);
    capture = { stop: function () { stop(true); } };
    // Segurança: mesmo que o áudio não chegue, a escuta sempre termina.
    guardNoSpeech = setTimeout(function () { if (!heard) stop(true); }, 8000);
    guardMax = setTimeout(function () { stop(true); }, 26000);
    if (ctx.state !== 'running') setTimeout(function () { if (!chunks.length) { stop(false); pop('O áudio não iniciou. Toque no microfone de novo.', 6000); } }, 2500);
  }
  function listen() {
    if (cloudSTT) { listenCloud(); return; }
    if (rec) { rec.stop(); return; }
    hush();
    open();
    rec = new SR();
    rec.lang = 'pt-BR'; rec.interimResults = true; rec.continuous = false; rec.maxAlternatives = 1;
    let finalText = '';
    setState('listening');
    rec.onresult = function (e) {
      let interim = '';
      for (let i = e.resultIndex; i < e.results.length; i++) {
        const r = e.results[i];
        if (r.isFinal) finalText += r[0].transcript; else interim += r[0].transcript;
      }
      input.value = (finalText + ' ' + interim).trim();
    };
    rec.onerror = function (e) {
      if (e.error === 'network' || e.error === 'service-not-allowed' || e.error === 'language-not-supported') { cloudSTT = true; finalText = ''; setTimeout(listenCloud, 150); return; }
      if (e.error === 'not-allowed') pop('Preciso da sua permissão para usar o microfone. Libere no ícone ao lado do endereço do site.', 8000);
      else if (e.error === 'no-speech') pop('Não ouvi nada. Fale um pouco mais perto — na minha idade, ajuda!');
    };
    rec.onend = function () {
      rec = null;
      if (state === 'listening') setState('idle');
      const t = (finalText || input.value).trim();
      input.value = '';
      if (t) submit(t);
    };
    let watchdog = setTimeout(function () { if (rec) { try { rec.abort(); } catch (_) {} rec = null; setState('idle'); cloudSTT = true; pop('Vou usar outro jeito de ouvir. Toque no microfone de novo.', 6000); } }, 12000);
    const origResult = rec.onresult; rec.onresult = function (e) { clearTimeout(watchdog); watchdog = setTimeout(function () { if (rec) rec.stop(); }, 8000); origResult(e); };
    const origEnd = rec.onend; rec.onend = function () { clearTimeout(watchdog); origEnd(); };
    try { rec.start(); } catch (_) { clearTimeout(watchdog); rec = null; setState('idle'); }
  }

  /* ---------- Abrir / fechar ---------- */
  function open() {
    if (!panel.hidden) return;
    panel.hidden = false; root.classList.add('is-open');
    bubble.hidden = true;
    suggestions();
    if (!log.children.length) {
      history.slice(-6).forEach(function (m) { add(m.role === 'user' ? 'user' : 'bot', m.content); });
      const name = firstName();
      const today = new Date().toDateString();
      if (prefs.greeted !== today) {
        prefs.greeted = today; save();
        say('Shalom' + (name ? ', ' + name : '') + '! Sou Melquisedeque. ' + QUIPS[Math.floor(Math.random() * QUIPS.length)] + ' Em que posso ajudar hoje?', { history: false });
      } else if (!history.length) {
        say('Em que posso ajudar' + (name ? ', ' + name : '') + '?', { history: false, voice: false });
      }
    }
    setTimeout(function () { input.focus(); }, 80);
  }
  function close() { panel.hidden = true; root.classList.remove('is-open'); hush(); if (rec) rec.stop(); }

  let speechUnlocked = false;
  function unlockSpeech() {
    if (speechUnlocked || !synth || !IS_IOS) return; speechUnlocked = true;
    try { const u = new SpeechSynthesisUtterance(' '); u.volume = 0; synth.speak(u); } catch (_) {}
  }
  document.addEventListener('touchend', unlockSpeech, { once: true, passive: true });
  avatarBtn.addEventListener('click', function () { unlockSpeech(); panel.hidden ? open() : close(); });
  root.querySelector('[data-mq-close]').addEventListener('click', close);
  root.querySelector('[data-mq-voicepick]').addEventListener('click', function () { if (!prefs.voice) { prefs.voice = true; save(); updateVoiceBtn(); } cycleVoice(); });
  voiceBtn.addEventListener('click', function () { prefs.voice = !prefs.voice; save(); updateVoiceBtn(); if (!prefs.voice) hush(); });
  micBtn.addEventListener('click', listen);
  root.querySelector('.mq-input').addEventListener('submit', function (e) { e.preventDefault(); const v = input.value; input.value = ''; submit(v); });
  chips.addEventListener('click', function (e) { const b = e.target.closest('[data-mq-chip]'); if (b) submit(b.textContent); });
  document.addEventListener('keydown', function (e) {
    if (e.altKey && !e.ctrlKey && !e.metaKey && (e.key === 'm' || e.key === 'M')) { e.preventDefault(); listen(); }
    if (e.key === 'Escape' && !panel.hidden) { close(); }
  });

  /* Uma saudação discreta de vez em quando, sem incomodar */
  setTimeout(function () {
    if (!panel.hidden) return;
    const today = new Date().toDateString();
    if (prefs.greeted === today) return;
    const touch = window.matchMedia && window.matchMedia('(hover: none)').matches;
    pop('Shalom' + (firstName() ? ', ' + firstName() : '') + '! Sou Melquisedeque. ' + (touch ? 'Toque em mim para conversar.' : 'Clique em mim ou aperte Alt+M para falar.'), 7000);
  }, 3500);
  window.addEventListener('shema:auth-updated', function () { suggestions(); });

  window.SHEMA_MELQUI = { open: open, close: close, ask: submit, speak: speak, listen: listen, face: face };
  if (typeof currentPage !== 'undefined' && currentPage === 'assistente' && typeof renderPage === 'function') renderPage('assistente');
})();
