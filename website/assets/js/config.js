/*
 * Underdog website settings: the only file you need to edit when links change.
 * See website/README.md.
 */
window.UNDERDOG = {
  // App Store page of the app. Leave empty until the app is live: the button then says "Coming soon".
  appStoreUrl: '',
  // Google Play page. Empty = "Coming soon".
  googlePlayUrl: '',
  // Set to true once you've put Apple's and Google's official badge images in assets/img/badges/
  // (app-store.svg and google-play.svg). Until then the site draws its own buttons.
  useOfficialBadges: false,
  // Where creator applications are sent (the same Apps Script web app as bug reports).
  formUrl: 'https://script.google.com/macros/s/AKfycbwfnbYwBWbYP5NG3fmd4ljJc2V6g9qsU0Xeatb6cX-8Rb9WWmYdJy7NeuqAYC0EJxZT/exec',
  // Google Analytics 4 Measurement ID (Admin → Data streams → Underdog). Empty = analytics and the cookie banner switched off.
  gaMeasurementId: 'G-QPNVNNVGWX',
  // Support / contact email shown in the footer and the creators page (empty = hidden).
  contactEmail: 'support@playunderdog.online',
};
