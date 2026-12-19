// Use the site totals from Busuanzi without sharing query strings or referring pages.
(async () => {
  const stats = document.querySelector('.site-stats');
  if (!stats || location.hostname !== 'burger-hub.github.io') return;

  try {
    const response = await fetch('https://cdn.busuanzi.cc/api.php', {
      method: 'POST',
      credentials: 'omit',
      referrerPolicy: 'origin',
      body: JSON.stringify({ url: location.origin + location.pathname, referrer: '' })
    });
    if (!response.ok) return;

    const { busuanzi_site_pv: pv, busuanzi_site_uv: uv } = await response.json();
    if (![pv, uv].every(n => Number.isSafeInteger(n) && n >= 0)) return;
    document.getElementById('site-pv').textContent = pv.toLocaleString('en-US');
    document.getElementById('site-uv').textContent = uv.toLocaleString('en-US');
    stats.hidden = false;
  } catch {
    // Leave both counts hidden if the service is blocked or unavailable.
  }
})();
