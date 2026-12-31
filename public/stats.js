(() => {
  if (navigator.doNotTrack === '1' || navigator.globalPrivacyControl) return;
  const site = document.currentScript.dataset.site;
  if (!/^[a-z0-9][a-z0-9-]{0,61}[a-z0-9]$/.test(site)) return;
  const count = (path, event = false) => {
    const params = new URLSearchParams({ p: path, r: '' });
    if (event) params.set('e', 'true');
    const beacon = new Image();
    beacon.referrerPolicy = 'no-referrer';
    beacon.src = 'https://' + site + '.goatcounter.com/count?' + params;
  };
  const notice = document.createElement("small");
  notice.textContent = document.documentElement.lang.startsWith("fr")
    ? "GoatCounter mesure les vues et les clics vers Uptodown sans cookies. Do Not Track et Global Privacy Control désactivent cette mesure."
    : "GoatCounter measures page views and clicks to Uptodown without cookies. Do Not Track and Global Privacy Control disable measurement.";
  document.querySelector("footer")?.append(notice);
  count(location.pathname);
  document.addEventListener('click', (e) => {
    const link = e.target.closest?.('a[href]');
    if (link?.hostname.endsWith('.uptodown.com')) count('uptodown-windows', true);
  });
})();
