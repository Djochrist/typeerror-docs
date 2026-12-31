(() => {
  if (navigator.doNotTrack === '1' || navigator.globalPrivacyControl ||
      location.hostname !== 'djochrist.github.io' || document.querySelector('script[data-goatcounter]')) return;
  const site = document.currentScript.dataset.site;
  if (!/^[a-z0-9][a-z0-9-]{0,61}[a-z0-9]$/.test(site)) return;
  const script = document.createElement('script');
  script.dataset.goatcounter = 'https://' + site + '.goatcounter.com/count';
  script.dataset.goatcounterSettings = JSON.stringify({ no_onload: true, no_events: true });
  script.async = true;
  script.referrerPolicy = 'no-referrer';
  script.src = 'https://gc.zgo.at/count.js';
  script.onload = () => {
    const gc = window.goatcounter;
    if (!gc?.get_data || !gc.count) return;
    // Strip query strings and external referrers before building the beacon.
    const getData = gc.get_data;
    gc.get_data = vars => ({ ...getData(vars), q: '', r: '' });
    const view = () => {
      if (document.visibilityState !== 'visible') return;
      document.removeEventListener('visibilitychange', view);
      gc.count({ path: location.pathname });
    };
    document.addEventListener('visibilitychange', view);
    view();
    document.addEventListener('click', e => {
      const link = e.target.closest?.('a[href]');
      if (link?.href === 'https://typeerror.en.uptodown.com/windows/download')
        gc.count({ path: 'click-uptodown', event: true });
      if (link?.hostname === 'github.com' && /^\/Djochrist\/software-releases\/releases\/download\/typeerror-uptodown-v[0-9.]+\/typeerror-uptodown-v[0-9.]+-windows-x64-10\.exe$/.test(link.pathname))
        gc.count({ path: 'download-windows', event: true });
      if (link?.hostname === 'github.com' && link.pathname.startsWith('/Djochrist/software-releases/releases/download/typeerror-linux-v'))
        gc.count({ path: 'download-linux', event: true });
    });
  };
  document.head.append(script);
})();
