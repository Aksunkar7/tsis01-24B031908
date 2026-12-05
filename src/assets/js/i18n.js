/* Тілді қолдану және ауыстыру / Применение и переключение языка / Apply and switch language */
"use strict";

(function () {
  var DICTS = { kk: kk, ru: ru, en: en };
  var STORAGE_KEY = "lang";
  var LANGS = ["kk", "ru", "en"];

  function normalize(tag) {
    if (!tag) return null;
    var lower = String(tag).toLowerCase();
    if (lower.indexOf("kk") === 0) return "kk";
    if (lower.indexOf("ru") === 0) return "ru";
    if (lower.indexOf("en") === 0) return "en";
    return null;
  }

  function readStored() {
    try {
      return normalize(window.localStorage.getItem(STORAGE_KEY));
    } catch (err) {
      return null;
    }
  }

  function store(lang) {
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch (err) {
      /* Жеке режимте сақтау мүмкін емес / Приватный режим / Private mode */
    }
  }

  function initialLang() {
    return readStored() || normalize(window.navigator.language) || "en";
  }

  function apply(lang) {
    var dict = DICTS[lang];
    if (!dict) return;
    var nodes = document.querySelectorAll("[data-i18n]");
    for (var i = 0; i < nodes.length; i++) {
      var key = nodes[i].getAttribute("data-i18n");
      if (Object.prototype.hasOwnProperty.call(dict, key)) {
        nodes[i].textContent = dict[key];
      }
    }
    document.documentElement.lang = lang;
    /* A page may name its own metadata keys; the home page uses the defaults. */
    var root = document.documentElement;
    var titleKey = root.getAttribute("data-title-key") || "meta.title";
    var descKey = root.getAttribute("data-desc-key") || "meta.description";
    if (dict[titleKey]) document.title = dict[titleKey];
    var meta = document.querySelector('meta[name="description"]');
    if (meta && dict[descKey]) meta.setAttribute("content", dict[descKey]);

    var buttons = document.querySelectorAll("[data-lang-btn]");
    for (var j = 0; j < buttons.length; j++) {
      var active = buttons[j].getAttribute("data-lang-btn") === lang;
      buttons[j].setAttribute("aria-pressed", active ? "true" : "false");
    }
  }

  function setLang(lang, saveChoice) {
    apply(lang);
    if (saveChoice !== false) store(lang);
    if (window.SiteMenu && window.SiteMenu.syncLabels) window.SiteMenu.syncLabels();
  }

  function bindButtons() {
    var buttons = document.querySelectorAll("[data-lang-btn]");
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].addEventListener("click", function (event) {
        var lang = event.currentTarget.getAttribute("data-lang-btn");
        if (LANGS.indexOf(lang) !== -1) setLang(lang, true);
      });
    }
  }

  window.SiteI18n = {
    init: function () {
      bindButtons();
      setLang(initialLang(), false);
    },
    setLang: setLang,
    currentDict: function () {
      return DICTS[document.documentElement.lang] || DICTS.en;
    }
  };
})();
