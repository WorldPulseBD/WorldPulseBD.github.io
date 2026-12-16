// World Pulse visitor counting: anonymous page views only.
// Stores a random visitor id in the browser, page path, referrer host,
// language, device type and country code. No names, emails or IP addresses
// are stored in our database.
(function () {
  try {
    if (!window.WP_CONFIG) return;
    var vid = localStorage.getItem('wp-visitor');
    if (!vid) {
      vid = 'v' + Math.random().toString(36).slice(2) + Date.now().toString(36);
      localStorage.setItem('wp-visitor', vid);
    }
    var ref = '';
    try { ref = document.referrer ? new URL(document.referrer).hostname : ''; } catch (e) {}
    var ua = navigator.userAgent || '';
    var device = /Mobi|Android|iPhone/i.test(ua) ? 'mobile'
      : (/iPad|Tablet/i.test(ua) ? 'tablet' : 'desktop');
    function send(country) {
      fetch(WP_CONFIG.supabaseUrl + '/rest/v1/pageviews', {
        method: 'POST',
        headers: {
          'apikey': WP_CONFIG.supabasePublishableKey,
          'Authorization': 'Bearer ' + WP_CONFIG.supabasePublishableKey,
          'Content-Type': 'application/json',
          'Prefer': 'return=minimal'
        },
        body: JSON.stringify({
          visitor_id: vid,
          path: location.pathname + location.search,
          title: document.title.slice(0, 200),
          referrer: ref,
          language: (navigator.language || '').slice(0, 20),
          device: device,
          country: country || ''
        })
      }).catch(function () {});
    }
    // Country code only, via Cloudflare trace (loc=XX). Fails silently.
    fetch('https://www.cloudflare.com/cdn-cgi/trace')
      .then(function (r) { return r.text(); })
      .then(function (t) {
        var m = t.match(/loc=([A-Z]{2})/);
        send(m ? m[1] : '');
      })
      .catch(function () { send(''); });
  } catch (e) {}
})();
