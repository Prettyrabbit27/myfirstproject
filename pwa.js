(() => {
  const button = document.getElementById('installApp');
  if (!button) return;
  let installPrompt = null;
  const isStandalone = window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
  const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent);
  if (isStandalone) return;
  if (isIOS) button.hidden = false;
  window.addEventListener('beforeinstallprompt', event => {
    event.preventDefault(); installPrompt = event; button.hidden = false;
  });
  button.addEventListener('click', async () => {
    if (installPrompt) {
      installPrompt.prompt();
      await installPrompt.userChoice;
      installPrompt = null; button.hidden = true;
    } else if (isIOS) {
      alert('Untuk pasang laman ini: buka dalam Safari, tekan Kongsi, pilih Tambah ke Skrin Utama, kemudian tekan Tambah.');
    } else {
      alert('Buka menu pelayar dan pilih Pasang aplikasi atau Tambah ke Skrin Utama.');
    }
  });
  window.addEventListener('appinstalled', () => { button.hidden = true; });
  if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
    window.addEventListener('load', () => navigator.serviceWorker.register('./service-worker.js', {scope:'./'}).catch(() => {}));
  }
})();
