'use strict';

const isNativeApp = Boolean(window.DivConAndroid || window.chrome?.webview);
const isWeb = !isNativeApp && (location.protocol === 'https:' || location.protocol === 'http:');
document.documentElement.classList.toggle('atlas-web', isWeb);

if (isWeb && window.isSecureContext && 'serviceWorker' in navigator) {
  const serviceWorker = navigator.serviceWorker;
  const offlineStatus = document.getElementById('offline-status');
  const updateNotice = document.getElementById('app-update');
  const updateButton = document.getElementById('apply-app-update');
  let registration;
  let reloadOnUpdate = false;
  const hadController = Boolean(serviceWorker.controller);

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
    if (hadController && !reloadOnUpdate) {
      reloadOnUpdate = true;
      location.reload();
      return;
    }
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
