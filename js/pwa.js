(() => {
  'use strict';

  if (!('serviceWorker' in navigator)) return;

  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./service-worker.js')
      .catch(error => console.warn('The offline app could not be enabled:', error));
  });

  let installPrompt = null;
  window.addEventListener('beforeinstallprompt', event => {
    event.preventDefault();
    installPrompt = event;
    if (document.getElementById('pwa-install-button')) return;

    const button = document.createElement('button');
    button.id = 'pwa-install-button';
    button.type = 'button';
    button.textContent = 'install this letter';
    button.setAttribute('aria-label', 'Install this letter as an app');
    button.style.cssText = [
      'position:fixed','z-index:999','left:16px','bottom:16px',
      'border:1px solid #d5c4b4','border-radius:30px','padding:11px 16px',
      'color:#fffaf4','background:#80565a','box-shadow:0 4px 18px rgba(54,39,30,.16)',
      "font:12px 'DM Sans',sans-serif",'cursor:pointer'
    ].join(';');

    button.addEventListener('click', async () => {
      if (!installPrompt) return;
      installPrompt.prompt();
      await installPrompt.userChoice;
      installPrompt = null;
      button.remove();
    });
    document.body.appendChild(button);
  });

  window.addEventListener('appinstalled', () => {
    const button = document.getElementById('pwa-install-button');
    if (button) button.remove();
    installPrompt = null;
  });
})();
