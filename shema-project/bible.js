/* Shema Bible Reader — open translations via Midvash Bible API */
(function () {
  'use strict';

  const API = 'https://api.midvash.com/v1';
  const CACHE_KEY = 'shema-bible-chapters-v1';
  const DEFAULT_VERSION = 'almeida-livre';
  const state = {
    versions: [],
    books: [],
    version: DEFAULT_VERSION,
    book: 'luke',
    chapter: 24,
    verses: [],
    copyright: '',
    selectedVerse: null,
    loading: false,
    error: '',
    notice: '',
    search: '',
    initialized: false,
    initPromise: null
  };

  function escape(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, function (char) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char];
    });
  }

  function cacheRead() {
    try { return JSON.parse(localStorage.getItem(CACHE_KEY) || '{}'); }
    catch (_) { return {}; }
  }

  function cacheWrite(key, value) {
    try {
      const cache = cacheRead();
      cache[key] = value;
      const keys = Object.keys(cache);
      while (keys.length > 8) delete cache[keys.shift()];
      localStorage.setItem(CACHE_KEY, JSON.stringify(cache));
    } catch (_) { /* armazenamento local pode estar indisponível */ }
  }

  async function getJSON(url) {
    const response = await fetch(url, { method: 'GET', headers: { Accept: 'application/json' } });
    if (!response.ok) throw new Error('A fonte bíblica respondeu com HTTP ' + response.status + '.');
    const body = await response.json();
    if (body && body.error) throw new Error(body.error.message || 'Não foi possível consultar a fonte bíblica.');
    return body;
  }

  function versionName(version) {
    return version.localizedNames && (version.localizedNames['pt-br'] || version.localizedNames.pt) ||
      version.name || version.shortName || version.slug;
  }

  function selectedBook() {
    return state.books.find(function (book) {
      return book.slug && (book.slug.en === state.book || book.slug['pt-br'] === state.book);
    }) || state.books[0] || null;
  }

  function chapterCacheKey() {
    const book = selectedBook();
    return state.version + ':' + (book && book.slug ? book.slug.en : state.book) + ':' + state.chapter;
  }

  function renderVerseList() {
    const filtered = state.verses.map(function (text, index) {
      return { text: text, number: index + 1 };
    }).filter(function (verse) {
      return !state.search || verse.text.toLocaleLowerCase('pt-BR').includes(state.search.toLocaleLowerCase('pt-BR'));
    });

    if (!filtered.length) {
      return '<div class="bible-empty">Nenhum versículo corresponde à busca neste capítulo.</div>';
    }

    return filtered.map(function (verse) {
      const active = state.selectedVerse === verse.number;
      return '<button type="button" class="bible-verse' + (active ? ' selected' : '') + '" data-bible-verse="' + verse.number + '">' +
        '<span class="bible-verse-number">' + verse.number + '</span>' +
        '<span class="bible-verse-text">' + escape(verse.text) + '</span>' +
        '</button>';
    }).join('');
  }

  function renderReader() {
    const root = document.getElementById('bibleReader');
    if (!root) return;
    const book = selectedBook();
    const currentVersion = state.versions.find(function (item) { return item.slug === state.version; });
    const selectedText = state.selectedVerse && state.verses[state.selectedVerse - 1];
    const title = book ? ((book.name && (book.name['pt-br'] || book.name.pt || book.name.en)) || book.slug.en) : 'Bíblia';
    const chapterButtons = book ? Array.from({ length: book.chapters }, function (_, index) {
      const chapter = index + 1;
      return '<button type="button" class="' + (chapter === state.chapter ? 'active' : '') + '" data-bible-chapter="' + chapter + '">' + chapter + '</button>';
    }).join('') : '';

    let status = '';
    if (state.notice) status = '<div class="bible-notice">' + escape(state.notice) + '</div>';
    if (state.loading) status = '<div class="bible-state"><span class="loading-dots"><i></i><i></i><i></i></span> Carregando capítulo...</div>';
    else if (state.error) status = '<div class="bible-state bible-error">' + escape(state.error) + '<button type="button" class="btn btn-ghost btn-small" data-bible-action="retry">Tentar novamente</button></div>';
    else if (!state.verses.length) status = '<div class="bible-state">Selecione um livro e capítulo para começar a leitura.</div>';

    root.innerHTML =
      '<div class="bible-reader-toolbar">' +
        '<label class="bible-control"><span>Tradução</span><select id="bibleVersion" class="field">' +
          state.versions.map(function (version) {
            return '<option value="' + escape(version.slug) + '"' + (version.slug === state.version ? ' selected' : '') + '>' +
              escape(version.shortName ? version.shortName + ' — ' + versionName(version) : versionName(version)) + '</option>';
          }).join('') +
        '</select></label>' +
        '<label class="bible-control"><span>Livro</span><select id="bibleBook" class="field">' +
          state.books.map(function (item) {
            const name = item.name && (item.name['pt-br'] || item.name.pt || item.name.en) || item.slug.en;
            return '<option value="' + escape(item.slug.en) + '"' + (item.slug.en === state.book ? ' selected' : '') + '>' +
              (item.testament === 'old' ? 'AT · ' : 'NT · ') + escape(name) + '</option>';
          }).join('') +
        '</select></label>' +
        '<form id="bibleReferenceForm" class="bible-reference-form"><label class="bible-control"><span>Ir para referência</span><div class="bible-reference-input"><input id="bibleReference" placeholder="Ex.: João 3:16" autocomplete="off"><button type="submit" aria-label="Abrir referência">Ir</button></div></label></form>' +
      '</div>' +
      '<div class="bible-reading-layout">' +
        '<section class="bible-reading-main">' +
          '<div class="bible-chapter-heading"><div><span class="eyebrow">LEITURA BÍBLICA</span><h2>' + escape(title) + ' ' + state.chapter + '</h2><small>' + escape(currentVersion ? versionName(currentVersion) : state.version) + '</small></div>' +
            '<div class="bible-chapter-actions"><button type="button" class="btn btn-ghost btn-small" data-bible-action="previous" ' + (state.loading ? 'disabled' : '') + '>← Anterior</button><button type="button" class="btn btn-ghost btn-small" data-bible-action="next" ' + (state.loading ? 'disabled' : '') + '>Próximo →</button></div>' +
          '</div>' +
          '<div class="chapter-grid bible-chapter-grid">' + chapterButtons + '</div>' +
          '<div class="bible-text-toolbar"><span>' + (state.verses.length ? state.verses.length + ' versículos' : '') + '</span><input id="bibleTextSearch" type="search" placeholder="Buscar neste capítulo..." value="' + escape(state.search) + '"><button type="button" class="btn btn-ghost btn-small" data-bible-action="copy" ' + (!selectedText ? 'disabled' : '') + '>Copiar versículo</button></div>' +
          status +
          '<div class="bible-verses" id="bibleVerses">' + (state.loading || state.error ? '' : renderVerseList()) + '</div>' +
          (state.copyright ? '<div class="bible-copyright">' + escape(state.copyright) + '</div>' : '') +
          '<div class="bible-reader-footnote">Os textos são fornecidos por uma fonte bíblica aberta. A atribuição de cada tradução é exibida junto ao capítulo, conforme sua licença.</div>' +
        '</section>' +
        '<aside class="bible-side-panel">' +
          '<div class="bible-side-card"><span class="eyebrow">VERSÍCULO SELECIONADO</span>' +
            (selectedText ? '<h3>' + escape(title) + ' ' + state.chapter + ':' + state.selectedVerse + '</h3><p>“' + escape(selectedText) + '”</p><button type="button" class="btn btn-primary btn-small" data-bible-action="copy">Copiar texto</button>' : '<p class="bible-side-muted">Selecione um versículo no texto para visualizá-lo aqui e copiá-lo.</p>') +
          '</div>' +
          '<div class="bible-side-card"><span class="eyebrow">NAVEGAÇÃO</span><p class="bible-side-muted">Escolha qualquer livro e capítulo. A lista de capítulos acompanha automaticamente o livro selecionado.</p><div class="bible-testament-label">ANTIGO TESTAMENTO</div><div class="bible-book-count">' + state.books.filter(function (item) { return item.testament === 'old'; }).length + ' livros</div><div class="bible-testament-label">NOVO TESTAMENTO</div><div class="bible-book-count">' + state.books.filter(function (item) { return item.testament === 'new'; }).length + ' livros</div></div>' +
        '</aside>' +
      '</div>';
  }

  async function loadCatalog() {
    const results = await Promise.all([
      getJSON(API + '/versions?language=pt-br'),
      getJSON(API + '/books')
    ]);
    state.versions = (results[0].data || []).filter(function (item) {
      return item.language === 'pt-br' && item.hasOldTestament && item.hasNewTestament && !item.restricted;
    });
    state.books = (results[1].data || []).filter(function (item) {
      return item.slug && item.slug.en && item.chapters > 0;
    });
    if (!state.versions.length) throw new Error('A fonte não retornou traduções em português disponíveis para leitura.');
    if (!state.versions.some(function (item) { return item.slug === state.version; })) {
      state.version = state.versions[0].slug;
    }
    if (!selectedBook()) state.book = 'luke';
  }

  async function loadChapter() {
    const book = selectedBook();
    if (!book) throw new Error('Não foi possível localizar o livro selecionado.');
    const key = chapterCacheKey();
    try {
      localStorage.setItem('shema-bible-version', state.version);
      localStorage.setItem('shema-bible-location', JSON.stringify({ book: book.slug.en, chapter: state.chapter }));
    } catch (_) { /* preferências locais opcionais */ }
    state.loading = true;
    state.error = '';
    state.notice = '';
    state.selectedVerse = null;
    renderReader();

    const cached = cacheRead()[key];
    if (cached && Array.isArray(cached.verses) && cached.verses.length) {
      state.verses = cached.verses;
      state.copyright = cached.copyright || '';
      state.loading = false;
      renderReader();
      return;
    }

    try {
      const result = await getJSON(API + '/' + encodeURIComponent(state.version) + '/' +
        encodeURIComponent(book.slug.en) + '/' + state.chapter + '?locale=pt-br');
      if (!result.data || !Array.isArray(result.data.verses)) {
        throw new Error('A resposta da fonte bíblica veio em um formato inesperado.');
      }
      state.verses = result.data.verses;
      state.copyright = result.meta && result.meta.copyright || '';
      cacheWrite(key, { verses: state.verses, copyright: state.copyright, savedAt: Date.now() });
      state.loading = false;
      renderReader();
    } catch (error) {
      state.loading = false;
      if (cached && Array.isArray(cached.verses)) {
        state.verses = cached.verses;
        state.copyright = cached.copyright || '';
        state.notice = 'Sem conexão. Exibindo a cópia salva anteriormente neste dispositivo.';
      } else {
        state.verses = [];
        state.copyright = '';
        state.error = error && error.message ? error.message : 'Não foi possível carregar este capítulo.';
      }
      renderReader();
    }
  }

  async function initialize() {
    if (state.initialized) return;
    if (state.initPromise) return state.initPromise;
    state.initPromise = (async function () {
      try {
        await loadCatalog();
        try {
          const preferredVersion = localStorage.getItem('shema-bible-version');
          if (preferredVersion && state.versions.some(function (item) { return item.slug === preferredVersion; })) state.version = preferredVersion;
          const lastLocation = JSON.parse(localStorage.getItem('shema-bible-location') || 'null');
          if (lastLocation && Number.isInteger(lastLocation.chapter) && lastLocation.chapter > 0) {
            const rememberedBook = state.books.find(function (item) { return item.slug.en === lastLocation.book; });
            if (rememberedBook && lastLocation.chapter <= rememberedBook.chapters) {
              state.book = rememberedBook.slug.en;
              state.chapter = lastLocation.chapter;
            }
          }
        } catch (_) { /* preferências locais opcionais */ }
        state.initialized = true;
        await loadChapter();
      } catch (error) {
        state.error = error && error.message ? error.message : 'Não foi possível iniciar o leitor bíblico.';
        state.loading = false;
        state.initPromise = null;
        renderReader();
      }
    })();
    return state.initPromise;
  }

  function moveChapter(direction) {
    const book = selectedBook();
    if (!book) return;
    if (direction > 0 && state.chapter < book.chapters) state.chapter += 1;
    else if (direction < 0 && state.chapter > 1) state.chapter -= 1;
    else {
      const index = state.books.findIndex(function (item) { return item.id === book.id; });
      const next = state.books[index + direction];
      if (!next) return;
      state.book = next.slug.en;
      state.chapter = direction > 0 ? 1 : next.chapters;
    }
    state.search = '';
    loadChapter();
  }

  function render() {
    return '<div class="page-heading"><div><h1>Bíblia</h1><p>Leia e navegue por traduções bíblicas com acesso ao texto por capítulo e versículo.</p></div><span class="status-badge">Leitor conectado</span></div>' +
      '<section class="panel bible-reader-panel"><div id="bibleReader"><div class="bible-state"><span class="loading-dots"><i></i><i></i><i></i></span> Conectando ao catálogo de traduções...</div></div></section>';
  }

  document.addEventListener('change', function (event) {
    if (event.target.id === 'bibleVersion') {
      state.version = event.target.value;
      loadChapter();
    } else if (event.target.id === 'bibleBook') {
      state.book = event.target.value;
      state.chapter = 1;
      state.search = '';
      loadChapter();
    }
  });

  document.addEventListener('input', function (event) {
    if (event.target.id === 'bibleTextSearch') {
      state.search = event.target.value;
      const list = document.getElementById('bibleVerses');
      if (list) list.innerHTML = renderVerseList();
    }
  });

  document.addEventListener('submit', async function (event) {
    if (event.target.id !== 'bibleReferenceForm') return;
    event.preventDefault();
    const input = document.getElementById('bibleReference');
    const query = input && input.value.trim();
    if (!query) return;
    try {
      const result = await getJSON(API + '/parse?q=' + encodeURIComponent(query) + '&version=' + encodeURIComponent(state.version) + '&locale=pt-br');
      const parsed = result.data;
      const book = state.books.find(function (item) { return item.id === parsed.bookId; });
      if (!book) throw new Error('O livro desta referência não está disponível.');
      state.book = book.slug.en;
      state.chapter = parsed.chapter;
      state.search = '';
      await loadChapter();
      if (parsed.verse_start) {
        state.selectedVerse = parsed.verse_start;
        renderReader();
        const verse = document.querySelector('[data-bible-verse="' + parsed.verse_start + '"]');
        if (verse) verse.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    } catch (error) {
      state.error = error && error.message ? error.message : 'Não foi possível interpretar esta referência.';
      renderReader();
    }
  });

  document.addEventListener('click', function (event) {
    const verseButton = event.target.closest('[data-bible-verse]');
    if (verseButton) {
      state.selectedVerse = Number(verseButton.dataset.bibleVerse);
      renderReader();
      return;
    }
    const chapterButton = event.target.closest('[data-bible-chapter]');
    if (chapterButton) {
      state.chapter = Number(chapterButton.dataset.bibleChapter);
      state.search = '';
      loadChapter();
      return;
    }
    const action = event.target.closest('[data-bible-action]');
    if (!action) return;
    const command = action.dataset.bibleAction;
    if (command === 'previous') moveChapter(-1);
    else if (command === 'next') moveChapter(1);
    else if (command === 'retry') { if (state.initialized) loadChapter(); else initialize(); }
    else if (command === 'copy') {
      const text = state.selectedVerse && state.verses[state.selectedVerse - 1];
      if (!text) return;
      const book = selectedBook();
      const name = book && book.name && (book.name['pt-br'] || book.name.pt || book.name.en) || 'Bíblia';
      const value = name + ' ' + state.chapter + ':' + state.selectedVerse + ' — ' + text;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(value).then(function () {
          if (typeof toast === 'function') toast('Versículo copiado.');
        }).catch(function () {
          if (typeof toast === 'function') toast('Não foi possível copiar automaticamente neste navegador.');
        });
      } else if (typeof toast === 'function') {
        toast('A cópia automática não está disponível neste navegador.');
      }
    }
  });

  window.SHEMA_BIBLE = { render: render, initialize: initialize };
})();
