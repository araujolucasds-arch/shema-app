/* Shema no iOS: ensina a instalar na Tela de Início e ajusta o comportamento do app instalado */
(function () {
  'use strict';
  const ua = navigator.userAgent || '';
  const isIOS = /iPhone|iPad|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const standalone = window.navigator.standalone === true || (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches);
  if (standalone) document.documentElement.classList.add('is-standalone');
  if (isIOS) document.documentElement.classList.add('is-ios');

  // Links externos no app instalado abrem no Safari, sem prender o usuário fora do Shema
  if (isIOS && standalone) {
    document.addEventListener('click', function (e) {
      const a = e.target.closest && e.target.closest('a[href^="http"]');
      if (a && new URL(a.href).origin !== location.origin && !a.target) a.target = '_blank';
    }, true);
  }

  // Aviso de instalação: só no Safari do iPhone/iPad, fora do app instalado, no máximo a cada 7 dias
  const KEY = 'shema-ios-install-hint';
  const isSafari = /Safari/.test(ua) && !/CriOS|FxiOS|EdgiOS|OPiOS/.test(ua);
  let last = 0; try { last = Number(localStorage.getItem(KEY) || 0); } catch (_) {}
  if (!isIOS || standalone || !isSafari || Date.now() - last < 7 * 864e5) return;
  setTimeout(function () {
    const el = document.createElement('div');
    el.className = 'ios-install'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-label', 'Instalar o Shema');
    el.innerHTML = '<img src="assets/ios/apple-touch-icon.png" alt="">' +
      '<div><strong>Instale o Shema no seu iPhone</strong><p>Toque em <span class="share"><svg viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round"><path d="M12 15V3M8 7l4-4 4 4M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7"/></svg></span> Compartilhar e depois em <b>Adicionar à Tela de Início</b>. Ele abre em tela cheia, como um app.</p></div>' +
      '<button type="button" aria-label="Fechar">✕</button>';
    document.body.appendChild(el);
    el.querySelector('button').addEventListener('click', function () { el.remove(); try { localStorage.setItem(KEY, String(Date.now())); } catch (_) {} });
  }, 2500);
})();
