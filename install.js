// CozyNest Finds — PWA install system
// Inside the installed app (APK shell adds .ssapp, PWA is standalone) the
// Install button is pointless — hide it.
if (window.matchMedia('(display-mode: standalone)').matches || /; wv\)/.test(navigator.userAgent)) {
  document.documentElement.classList.add('ssapp');
}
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
