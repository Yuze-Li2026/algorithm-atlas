'use strict';

const isNativeApp = Boolean(window.DivConAndroid || window.chrome?.webview);

if (!isNativeApp && (location.protocol === 'https:' || location.protocol === 'http:')) {
  const dialog = document.getElementById('install-dialog');
  const displayMode = window.matchMedia('(display-mode: standalone)');
  let installPrompt;

  function showInstallControl() {
    const standalone = displayMode.matches || navigator.standalone === true;
    document.documentElement.classList.toggle('atlas-installable', !standalone);
  }

  showInstallControl();
  if (displayMode.addEventListener) displayMode.addEventListener('change', showInstallControl);
  else displayMode.addListener(showInstallControl);
  window.addEventListener('beforeinstallprompt', event => {
    event.preventDefault();
    installPrompt = event;
  });
  window.addEventListener('appinstalled', () => {
    installPrompt = null;
    document.documentElement.classList.remove('atlas-installable');
  });
  document.addEventListener('click', async event => {
    if (!event.target.closest('[data-install-app]')) return;
    if (installPrompt) {
      const prompt = installPrompt;
      installPrompt = null;
      try {
        await prompt.prompt();
        return;
      } catch {
        // The browser menu remains available after an expired prompt.
      }
    }
    if (!dialog.open) dialog.showModal();
  });
}

if (!isNativeApp && window.isSecureContext && location.protocol !== 'file:' && 'serviceWorker' in navigator) {
  const serviceWorker = navigator.serviceWorker;
  const offlineStatus = document.getElementById('offline-status');
  const updateNotice = document.getElementById('app-update');
  const updateButton = document.getElementById('apply-app-update');
  let registration;
  let reloadOnUpdate = false;

  function showAppStatus() {
    const online = navigator.onLine;
    offlineStatus.hidden = online || !serviceWorker.controller;
    updateNotice.hidden = !online || !registration?.waiting || !serviceWorker.controller;
    updateButton.disabled = reloadOnUpdate;
  }

  showAppStatus();
  window.addEventListener('online', showAppStatus);
  window.addEventListener('offline', showAppStatus);
  updateButton.addEventListener('click', () => {
    const waiting = registration?.waiting;
    if (!waiting) {
      showAppStatus();
      return;
    }
    reloadOnUpdate = true;
    updateButton.disabled = true;
    waiting.postMessage('activate-atlas-update');
  });
  serviceWorker.addEventListener('controllerchange', () => {
    if (reloadOnUpdate) location.reload();
    else showAppStatus();
  });
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible' && navigator.onLine) registration?.update().catch(() => {});
  });

  serviceWorker.register('sw.js', { updateViaCache: 'none' }).then(result => {
    registration = result;
    const observeWorker = worker => worker?.addEventListener('statechange', showAppStatus);
    observeWorker(registration.installing);
    registration.addEventListener('updatefound', () => observeWorker(registration.installing));
    showAppStatus();
  }).catch(error => console.warn('DivCon offline setup failed:', error));
}
