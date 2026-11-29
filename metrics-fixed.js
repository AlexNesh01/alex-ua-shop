/* Счётчик посещений Cloudflare Web Analytics.
   Токен выдан в панели Cloudflare для сайта alex1ua.netlify.app.
   Если понадобится отключить счётчик — впишите пустой токен: var token = '';

   ── INP FIX ──────────────────────────────────────────────────────
   Маяк Cloudflare (beacon.min.js) загружался сразу при старте страницы
   и мог добавлять свой обработчик кликов для трекинга исходящих ссылок.
   Теперь загрузка отложена до момента, когда браузер простаивает
   (requestIdleCallback), — маяк не мешает пользовательским кликам.
   ───────────────────────────────────────────────────────────────── */
(function () {
  var token = 'bf62233926a543dca4df091cf2220d90';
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
     Если браузер не поддерживает requestIdleCallback — используем
     setTimeout с задержкой 1.5 секунды после загрузки страницы. */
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
