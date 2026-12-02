/* Счётчик посещений Cloudflare Web Analytics.
   Токенов два: старый адрес (netlify) и новый (GitHub Pages).
   Нужный выбирается по домену, на котором открыт сайт, — считаются оба адреса.
   Чтобы отключить счётчик — уберите токен нужного домена из TOKENS.

   ── INP FIX ──────────────────────────────────────────────────────
   Маяк Cloudflare (beacon.min.js) загружается не сразу, а в момент простоя
   браузера (requestIdleCallback), чтобы не мешать пользовательским кликам.
   ───────────────────────────────────────────────────────────────── */
(function () {
  var TOKENS = {
    'alex1ua.netlify.app': 'bf62233926a543dca4df091cf2220d90',
    'alexnesh01.github.io': 'e78f844e8d3445d58bd3a89b27d2af33'
  };
  var token = TOKENS[location.hostname];
  if (!token) return;
  if (location.protocol === 'file:') return;
  if (navigator.doNotTrack === '1') return;

  function loadBeacon() {
    var s = document.createElement('script');
    s.type = 'module';
    s.src = 'https://static.cloudflareinsights.com/beacon.min.js';
    s.setAttribute('data-cf-beacon', JSON.stringify({ token: token }));
    document.head.appendChild(s);
  }

  /* Откладываем загрузку маяка до момента простоя главного потока.
     Если браузер не поддерживает requestIdleCallback — setTimeout 1.5 с. */
  function scheduleBeacon() {
    if ('requestIdleCallback' in window) {
      requestIdleCallback(loadBeacon, { timeout: 3000 });
    } else {
      setTimeout(loadBeacon, 1500);
    }
  }

  if (document.readyState === 'complete') {
    scheduleBeacon();
  } else {
    window.addEventListener('load', scheduleBeacon);
  }
})();
