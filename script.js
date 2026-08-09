/* AgentForge — landing page interactions (no dependencies) */
(function () {
  "use strict";

  document.documentElement.classList.add("js");

  /* ---------- Header scroll state ---------- */
  var header = document.getElementById("site-header");
  function onScroll() {
    header.classList.toggle("is-scrolled", window.scrollY > 8);
  }
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ---------- Mobile nav ---------- */
  var toggle = document.getElementById("nav-toggle");
  var nav = document.getElementById("site-nav");

  function closeNav() {
    nav.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Toggle navigation menu");
  }

  if (toggle) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? "Close navigation menu" : "Toggle navigation menu");
    });

    // Close on link click (mobile) and on Escape
    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) closeNav();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeNav();
    });
  }

  /* ---------- Tabs (accessible) ---------- */
  function initTabs(root) {
    var tabs = Array.prototype.slice.call(root.querySelectorAll('[role="tab"]'));
    var panels = Array.prototype.slice.call(root.querySelectorAll('[role="tabpanel"]'));

    function activate(tab) {
      tabs.forEach(function (t) {
        var selected = t === tab;
        t.setAttribute("aria-selected", selected ? "true" : "false");
        t.tabIndex = selected ? 0 : -1;
      });
      panels.forEach(function (p) {
        var active = p.getAttribute("data-panel") === tab.getAttribute("data-tab");
        p.hidden = !active;
        p.classList.toggle("is-active", active);
      });
    }

    tabs.forEach(function (tab, i) {
      tab.addEventListener("click", function () {
        activate(tab);
        tab.focus();
      });

      tab.addEventListener("keydown", function (e) {
        var idx;
        if (e.key === "ArrowRight" || e.key === "ArrowDown") {
          idx = (i + 1) % tabs.length;
        } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
          idx = (i - 1 + tabs.length) % tabs.length;
        } else {
          return;
        }
        e.preventDefault();
        activate(tabs[idx]);
        tabs[idx].focus();
      });
    });
  }

  document.querySelectorAll("[data-tabs]").forEach(initTabs);

  /* ---------- Scroll reveal ---------- */
  var reveals = Array.prototype.slice.call(document.querySelectorAll(".reveal"));
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function revealAll() {
    reveals.forEach(function (el) { el.classList.add("is-visible"); });
  }

  if (reduceMotion || !("IntersectionObserver" in window)) {
    revealAll();
  } else {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    reveals.forEach(function (el) { io.observe(el); });

    // Safety net: reveal anything at/above the viewport on any scroll
    // (covers instant anchor jumps and find-in-page, where the observer
    // never sees intermediate elements).
    var ticking = false;
    function sweep() {
      ticking = false;
      var viewportBottom = window.innerHeight + 60;
      reveals.forEach(function (el) {
        if (el.classList.contains("is-visible")) return;
        if (el.getBoundingClientRect().top < viewportBottom) {
          el.classList.add("is-visible");
          io.unobserve(el);
        }
      });
    }
    window.addEventListener(
      "scroll",
      function () {
        if (!ticking) {
          ticking = true;
          window.requestAnimationFrame(sweep);
        }
      },
      { passive: true }
    );
    window.addEventListener("hashchange", sweep);
  }
})();
