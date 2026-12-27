// Picks Korean or English before the page renders.
// Order: ?lang= (remembered) > remembered choice > first supported browser language > English.
// This mirrors the app's rule: first supported preferred language, otherwise English.
(function () {
  var supported = ['ko', 'en'];
  var key = 'toktok-lang';
  var lang = null;
  try {
    var param = new URLSearchParams(location.search).get('lang');
    if (supported.indexOf(param) >= 0) {
      lang = param;
      localStorage.setItem(key, lang);
    } else if (supported.indexOf(localStorage.getItem(key)) >= 0) {
      lang = localStorage.getItem(key);
    }
  } catch (e) { /* storage blocked: fall through to browser language */ }
  if (!lang) {
    var prefs = (navigator.languages && navigator.languages.length)
      ? navigator.languages : [navigator.language || ''];
    lang = 'en';
    for (var i = 0; i < prefs.length; i++) {
      var code = String(prefs[i]).toLowerCase().split('-')[0];
      if (supported.indexOf(code) >= 0) { lang = code; break; }
    }
  }
  var root = document.documentElement;
  root.lang = lang;
  root.setAttribute('data-lang', lang);
  var title = root.getAttribute('data-title-' + lang);
  if (title) document.title = title;
})();
