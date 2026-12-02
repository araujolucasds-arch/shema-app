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
        const result = await window.SHEMA_DB.signUp(email, password, displayName);
        if (result.session) {
          sessionStorage.removeItem('shema-guest-mode');
          close();
          if (typeof toast === 'function') toast('Conta criada. Bem-vindo ao Shema!');
        } else {
          setMessage('Conta criada. Confira seu e-mail para confirmar o cadastro antes de entrar.');
        }
      } else {
        await window.SHEMA_DB.signIn(email, password);
        sessionStorage.removeItem('shema-guest-mode');
        close();
        if (typeof toast === 'function') toast('Acesso realizado com sucesso.');
      }
    } catch (err) {
      setMessage(err?.message || 'Não foi possível concluir o acesso. Verifique os dados e tente novamente.', true);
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
