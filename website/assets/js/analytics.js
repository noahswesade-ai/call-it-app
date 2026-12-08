/*
 * Google Analytics 4 with a cookie banner.
 *
 * EU law (GDPR and the ePrivacy rules; the Spanish regulator AEPD enforces it) requires
 * consent before analytics cookies are set. So Google's script is NOT loaded at all until
 * the visitor clicks "Accept". "Decline" means nothing is loaded. The choice is remembered
 * on this device, and "Cookie settings" in the footer reopens the banner.
 *
 * Settings: gaMeasurementId in config.js. An empty id switches analytics (and the banner) off.
 *
 * Other scripts record events with window.udTrack('event_name', { …params }). These are
 * only sent if the visitor accepted.
 */
(function () {
  const cfg = window.UNDERDOG || {};
  const ID = cfg.gaMeasurementId;
  const KEY = 'underdogCookieConsent'; // 'granted' | 'denied'
  let loaded = false;

  window.dataLayer = window.dataLayer || [];
  function gtag() {
    window.dataLayer.push(arguments);
  }

  function load() {
    if (loaded || !ID) return;
    loaded = true;
    window.gtag = gtag;
    gtag('consent', 'default', { analytics_storage: 'granted', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' });
    gtag('js', new Date());
    gtag('config', ID, { anonymize_ip: true });
    const s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(ID);
    document.head.appendChild(s);
  }

  window.udTrack = function (name, params) {
    if (loaded) gtag('event', name, params || {});
  };

  function choose(value) {
    try {
      localStorage.setItem(KEY, value);
    } catch (e) {}
    if (value === 'granted') load();
    // If someone withdraws consent after accepting, reload so the script is gone.
    else if (loaded) location.reload();
    hide();
  }

  let banner;
  function hide() {
    if (banner) banner.hidden = true;
  }
  function show() {
    if (!ID) return;
    if (!banner) {
      banner = document.createElement('div');
      banner.className = 'cookie-banner';
      banner.setAttribute('role', 'dialog');
      banner.setAttribute('aria-label', 'Cookies');
      banner.innerHTML =
        '<p><strong>Cookies?</strong> 🍪 We\'d like to use Google Analytics cookies to see how people find Underdog and which pages they use. No ads, no selling your data.</p>' +
        '<div class="cookie-actions"><button type="button" class="btn btn-sm btn-ghost" data-c="denied">Decline</button>' +
        '<button type="button" class="btn btn-sm" data-c="granted">Accept</button></div>';
      banner.querySelectorAll('[data-c]').forEach((b) => b.addEventListener('click', () => choose(b.dataset.c)));
      document.body.appendChild(banner);
    }
    banner.hidden = false;
  }

  // "Cookie settings" links reopen the banner.
  document.querySelectorAll('[data-cookie-settings]').forEach((a) => {
    if (!ID) return a.closest('li, span')?.remove();
    a.addEventListener('click', (e) => {
      e.preventDefault();
      show();
    });
  });

  let saved = null;
  try {
    saved = localStorage.getItem(KEY);
  } catch (e) {}
  if (saved === 'granted') load();
  else if (saved !== 'denied') show();

  // ----- Events worth knowing about (only sent after consent) -----
  document.addEventListener('click', (e) => {
    const a = e.target.closest && e.target.closest('a, button');
    if (!a) return;
    if (a.dataset.store) window.udTrack(a.dataset.store === 'ios' ? 'click_app_store' : 'click_google_play', { location: location.pathname });
    else if (a.matches('[data-apply]')) window.udTrack('creator_apply_open');
    else if (a.getAttribute('href') && /(^|\/)play\/?$/.test(a.getAttribute('href'))) window.udTrack('click_play_online', { location: location.pathname });
  });
})();
