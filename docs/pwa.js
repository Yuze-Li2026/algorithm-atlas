'use strict';

if (window.isSecureContext && location.protocol !== 'file:' && 'serviceWorker' in navigator) {
  const serviceWorker = navigator.serviceWorker;
  const dialog = document.getElementById('install-dialog');
  const offlineStatus = document.getElementById('offline-status');
  const updateNotice = document.getElementById('app-update');
  const updateButton = document.getElementById('apply-app-update');
  const displayMode = window.matchMedia('(display-mode: standalone)');
  let installPrompt;
  let registration;
  let reloadOnUpdate = false;

  function showInstallControl() {
    const standalone = displayMode.matches || navigator.standalone === true;
    document.documentElement.classList.toggle('atlas-installable', !standalone);
  }

  function showAppStatus() {
    const online = navigator.onLine;
    offlineStatus.hidden = online || !serviceWorker.controller;
    updateNotice.hidden = !online || !registration?.waiting || !serviceWorker.controller;
    updateButton.disabled = reloadOnUpdate;
  }

  showInstallControl();
  showAppStatus();
  displayMode.addEventListener('change', showInstallControl);
  window.addEventListener('online', showAppStatus);
  window.addEventListener('offline', showAppStatus);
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
  }).catch(error => console.warn('Atlas offline setup failed:', error));
}
