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
    de: window.EZ_CONTENT_DE,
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
  /**
   * Deep-merge a locale over English. A key the translation has not reached
   * yet falls back to English rather than rendering `undefined`, so a partial
   * language file is usable from its first line — which is what makes adding
   * the next language cheap.
   * @param {*} base @param {*} over
   */
  function merge(base, over) {
    if (over === undefined || over === null) return base;
    if (Array.isArray(base)) {
      if (!Array.isArray(over)) return over;
      return base.map(function (item, index) {
        return index < over.length ? merge(item, over[index]) : item;
      });
    }
    if (typeof base !== 'object' || typeof over !== 'object') return over;
    var out = {};
    Object.keys(base).forEach(function (key) {
      out[key] = merge(base[key], over[key]);
    });
    Object.keys(over).forEach(function (key) {
      if (!(key in out)) out[key] = over[key];
    });
    return out;
  }

  var resolved = {};

  /**
   * @param {string} [locale]
   * @returns {object} the content tree for that locale, English underneath
   */
  function content(locale) {
    var code = locale || detect();
    if (!LOCALES[code]) code = DEFAULT_LOCALE;
    if (!resolved[code]) {
      resolved[code] =
        code === DEFAULT_LOCALE
          ? LOCALES[DEFAULT_LOCALE]
          : merge(LOCALES[DEFAULT_LOCALE], LOCALES[code]);
    }
    return resolved[code];
  }

  window.EZI18n = {
    locales: LOCALES,
    defaultLocale: DEFAULT_LOCALE,
    detect: detect,
    content: content,
    /** Available locale codes, for a future language switcher. */
    merge: merge,
    available: Object.keys(LOCALES).filter(function (k) {
      return Boolean(LOCALES[k]);
    }),
  };
})();
