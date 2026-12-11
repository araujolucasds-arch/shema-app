(() => {
  const backdrop = document.getElementById('authBackdrop');
  const form = document.getElementById('authForm');
  const message = document.getElementById('authMessage');
  const submit = document.getElementById('authSubmit');
  const nameWrap = document.getElementById('authNameWrap');
  const title = document.getElementById('authTitle');
  const description = document.getElementById('authDescription');
  let mode = 'login';
  let busy = false;

  function setMessage(text, isError = false) {
    message.textContent = text;
    message.classList.toggle('error', isError);
  }
  function setMode(next) {
    mode = next;
    document.querySelectorAll('[data-auth-mode]').forEach(b => b.classList.toggle('active', b.dataset.authMode === mode));
    nameWrap.hidden = mode !== 'signup';
    document.getElementById('authName').required = mode === 'signup';
    document.getElementById('authPassword').autocomplete = mode === 'signup' ? 'new-password' : 'current-password';
    title.textContent = mode === 'signup' ? 'Crie sua conta' : 'Acesse seu espaço';
    description.textContent = mode === 'signup' ? 'Crie seu espaço privado para organizar estudos e mensagens.' : 'Entre para sincronizar seus estudos e mensagens com segurança.';
    submit.innerHTML = mode === 'signup' ? 'Criar conta <span data-icon="arrow"></span>' : 'Entrar <span data-icon="arrow"></span>';
    setMessage('');
  }
  function isNetworkError(err) {
    const text = String(err?.message || err || '');
    return err?.name === 'AuthRetryableFetchError' || /failed to fetch|networkerror|load failed|fetch failed/i.test(text) || err?.status === 0 || (err?.status >= 520 && err?.status <= 530);
  }
  async function withNetworkRetry(task) {
    const waits = [1500, 3500];
    for (let attempt = 0; ; attempt++) {
      try { return await task(); }
      catch (err) {
        if (!isNetworkError(err) || attempt >= waits.length) throw err;
        setMessage('Conectando ao servidor de login… nova tentativa em instantes.');
        await new Promise(r => setTimeout(r, waits[attempt]));
      }
    }
  }
  function open() {
    if (!window.SHEMA_DB?.configured) {
      window.SHEMA_TOAST?.('A conexão com o banco ainda não está configurada.');
      return;
    }
    backdrop.hidden = false;
    setMode('login');
    setTimeout(() => document.getElementById('authEmail').focus(), 20);
  }
  function close() { backdrop.hidden = true; }

  window.SHEMA_AUTH_OPEN = open;
  window.SHEMA_AUTH_CLOSE = close;

  document.querySelectorAll('[data-auth-mode]').forEach(b => b.addEventListener('click', () => setMode(b.dataset.authMode)));
  document.getElementById('closeAuth').addEventListener('click', close);
  backdrop.addEventListener('click', e => { if (e.target === backdrop) close(); });
  document.getElementById('guestMode').addEventListener('click', () => {
    sessionStorage.setItem('shema-guest-mode', '1');
    close();
    window.dispatchEvent(new CustomEvent('shema:guest-mode'));
    if (typeof toast === 'function') toast('Você está usando o Shema localmente neste navegador.');
  });

  form.addEventListener('submit', async e => {
    e.preventDefault();
    if (busy) return;
    const email = document.getElementById('authEmail').value.trim();
    const password = document.getElementById('authPassword').value;
    const displayName = document.getElementById('authName').value.trim();
    busy = true;
    submit.disabled = true;
    submit.textContent = mode === 'signup' ? 'Criando...' : 'Entrando...';
    setMessage('');
    try {
      if (mode === 'signup') {
        const result = await withNetworkRetry(() => window.SHEMA_DB.signUp(email, password, displayName));
        if (result.session) {
          sessionStorage.removeItem('shema-guest-mode');
          close();
          if (typeof toast === 'function') toast('Conta criada. Bem-vindo ao Shema!');
        } else {
          setMessage('Conta criada. Confira seu e-mail para confirmar o cadastro antes de entrar.');
        }
      } else {
        await withNetworkRetry(() => window.SHEMA_DB.signIn(email, password));
        sessionStorage.removeItem('shema-guest-mode');
        close();
        if (typeof toast === 'function') toast('Acesso realizado com sucesso.');
      }
    } catch (err) {
      const msg = isNetworkError(err)
        ? 'O servidor de login não respondeu. Ele pode estar despertando após um período sem uso — aguarde alguns segundos e tente novamente.'
        : (err?.message || 'Não foi possível concluir o acesso. Verifique os dados e tente novamente.');
      setMessage(msg, true);
    } finally {
      busy = false;
      submit.disabled = false;
      submit.innerHTML = mode === 'signup' ? 'Criar conta <span data-icon="arrow"></span>' : 'Entrar <span data-icon="arrow"></span>';
    }
  });

  window.addEventListener('shema:auth-updated', e => {
    if (e.detail?.user) {
      close();
      sessionStorage.removeItem('shema-guest-mode');
    } else if (!sessionStorage.getItem('shema-guest-mode')) {
      open();
    }
  });
})();
