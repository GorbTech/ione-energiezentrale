/* ============================================================
   iONE EnergieZentrale — locale resolution.

   Adding German: create content/de.js exporting window.EZ_CONTENT_DE
   with the same keys, load it in index.html before this file, and add
   it to LOCALES below. Everything else already reads from here.
   ============================================================ */

(function () {
  'use strict';

  var LOCALES = {
    en: window.EZ_CONTENT_EN,
    // de: window.EZ_CONTENT_DE,
  };

  var DEFAULT_LOCALE = 'en';

  /**
   * `?lang=` wins, then the <html lang> attribute, then the default.
   * @returns {string}
   */
  function detect() {
    var requested = new URLSearchParams(window.location.search).get('lang');
    var candidates = [requested, document.documentElement.lang, DEFAULT_LOCALE];
    for (var i = 0; i < candidates.length; i++) {
      var code = (candidates[i] || '').slice(0, 2).toLowerCase();
      if (LOCALES[code]) return code;
    }
    return DEFAULT_LOCALE;
  }

  /**
   * @param {string} [locale]
   * @returns {object} the content tree for that locale
   */
  function content(locale) {
    return LOCALES[locale || detect()] || LOCALES[DEFAULT_LOCALE];
  }

  window.EZI18n = {
    locales: LOCALES,
    defaultLocale: DEFAULT_LOCALE,
    detect: detect,
    content: content,
    /** Available locale codes, for a future language switcher. */
    available: Object.keys(LOCALES).filter(function (k) {
      return Boolean(LOCALES[k]);
    }),
  };
})();
