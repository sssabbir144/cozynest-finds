// CozyNest Finds — PWA install system
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
}
let deferredPrompt = null;
window.addEventListener('beforeinstallprompt', e => {
  e.preventDefault();
  deferredPrompt = e;
  document.querySelectorAll('.install-btn').forEach(b => { b.hidden = false; });
});
document.addEventListener('click', async e => {
  const btn = e.target.closest('.install-btn');
  if (!btn) return;
  if (deferredPrompt) {
    deferredPrompt.prompt();
    await deferredPrompt.userChoice;
    deferredPrompt = null;
  } else {
    alert('To install: open your browser menu (⋮) and tap "Install app" or "Add to Home screen".');
  }
});
window.addEventListener('appinstalled', () => {
  document.querySelectorAll('.install-btn').forEach(b => { b.hidden = true; });
});
