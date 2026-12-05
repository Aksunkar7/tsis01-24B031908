/* Мобильді мәзір / Мобильное меню / Mobile menu toggle (below 760 px) */
"use strict";

(function () {
  function setToggleLabel(toggle, isOpen) {
    var dict = window.SiteI18n ? window.SiteI18n.currentDict() : null;
    var open = dict ? dict["menu.open"] : "Open menu";
    var close = dict ? dict["menu.close"] : "Close menu";
    var label = isOpen ? close : open;
    /* The visible caption and the accessible name must match: a button that
       reads "Open menu" while announcing "Close menu" fails WCAG 2.5.3. */
    toggle.setAttribute("aria-label", label);
    var caption = toggle.querySelector(".menu-label");
    if (caption) caption.textContent = label;
  }

  window.SiteMenu = {
    init: function () {
      var toggle = document.getElementById("menu-toggle");
      var list = document.getElementById("site-menu");
      if (!toggle || !list) return;

      toggle.addEventListener("click", function () {
        var isOpen = list.classList.toggle("is-open");
        toggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
        setToggleLabel(toggle, isOpen);
      });

      list.addEventListener("click", function (event) {
        var link = event.target.closest("a");
        if (!link) return;
        if (list.classList.contains("is-open")) {
          list.classList.remove("is-open");
          toggle.setAttribute("aria-expanded", "false");
          setToggleLabel(toggle, false);
        }
      });

      document.addEventListener("keydown", function (event) {
        if (event.key === "Escape" && list.classList.contains("is-open")) {
          list.classList.remove("is-open");
          toggle.setAttribute("aria-expanded", "false");
          /* The caption must be reset here too, or Escape leaves the button
             reading "Close menu" over a closed menu (WCAG 4.1.2). */
          setToggleLabel(toggle, false);
          toggle.focus();
        }
      });
    },
    syncLabels: function () {
      var toggle = document.getElementById("menu-toggle");
      var list = document.getElementById("site-menu");
      if (!toggle || !list) return;
      setToggleLabel(toggle, list.classList.contains("is-open"));
    }
  };
})();
