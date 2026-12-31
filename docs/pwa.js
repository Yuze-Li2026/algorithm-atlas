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
  let activeUpdate = false;
  const hadController = Boolean(serviceWorker.controller);

  function showAppStatus() {
    const online = navigator.onLine;
    offlineStatus.hidden = online || !serviceWorker.controller;
    updateNotice.hidden = !online || (!registration?.waiting && !activeUpdate) || !serviceWorker.controller;
    updateButton.disabled = reloadOnUpdate || Boolean(window.atlasHasUnsavedChanges);
    const message = document.getElementById('update-msg');
    const zh = document.documentElement.lang === 'zh-CN';
    if (message) message.textContent = window.atlasHasUnsavedChanges
      ? (zh ? '新版已准备好。请先保存或导出未保存的草稿。' : 'Update ready. Save or export your unsaved draft before reloading.')
      : (zh ? '新版已准备好。' : 'A new version is ready.');
  }

  showAppStatus();
  window.addEventListener('online', showAppStatus);
  window.addEventListener('offline', showAppStatus);
  window.addEventListener('atlas-draft-state', showAppStatus);
  updateButton.addEventListener('click', () => {
    const waiting = registration?.waiting;
    if (window.atlasHasUnsavedChanges) {
      showAppStatus();
      return;
    }
    if (!waiting) {
      if (activeUpdate) { reloadOnUpdate = true; location.reload(); }
      else showAppStatus();
      return;
    }
    reloadOnUpdate = true;
    updateButton.disabled = true;
    waiting.postMessage('activate-atlas-update');
  });
  serviceWorker.addEventListener('controllerchange', () => {
    if (hadController && !reloadOnUpdate) {
      activeUpdate = true;
      if (!window.atlasHasUnsavedChanges) {
        reloadOnUpdate = true;
        location.reload();
        return;
      }
      showAppStatus();
      return;
    }
    if (reloadOnUpdate) location.reload();
    else showAppStatus();
  });
  const checkUpdate = () => {
    if (navigator.onLine) registration?.update().catch(() => {});
  };
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') checkUpdate();
  });
  window.addEventListener('online', checkUpdate);
  window.addEventListener('pageshow', checkUpdate);
  window.addEventListener('focus', checkUpdate);
  setInterval(checkUpdate, 5 * 60 * 1000);

  serviceWorker.register('sw.js', { updateViaCache: 'none' }).then(result => {
    registration = result;
    const observeWorker = worker => worker?.addEventListener('statechange', showAppStatus);
    observeWorker(registration.installing);
    registration.addEventListener('updatefound', () => observeWorker(registration.installing));
    showAppStatus();
    checkUpdate();
  }).catch(error => console.warn('Algorithm Atlas offline setup failed:', error));
}
