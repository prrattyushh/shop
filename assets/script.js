/* Allied Electrical & Gift Centre — motion layer
   Hero entrance once on load; phone bar after the hero; one dealt moment. */

(function () {
  "use strict";

  var root = document.documentElement;

  /* ── hero entrance: play once, then leave the page at rest ── */
  function playEntrance() {
    if (root.classList.contains("enter-play") || root.classList.contains("enter-skip")) return;
    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        root.classList.add("enter-play");
      });
    });
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", playEntrance, { once: true });
  } else {
    playEntrance();
  }

  /* ── phone bar: appears after the hero's button scrolls away,
        hides on screens that already show a call action ─────── */
  var bar = document.querySelector("[data-actionbar]");
  var hero = document.querySelector(".hero");
  var hideZones = document.querySelectorAll(".cta-band, .visit-card");

  function onScroll() {
    if (!bar || !hero) return;
    var y = window.scrollY || window.pageYOffset;
    var heroEnd = hero.offsetTop + hero.offsetHeight - 140;
    var show = y > heroEnd;

    if (show && hideZones.length) {
      hideZones.forEach(function (zone) {
        if (!show) return;
        var rect = zone.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) show = false; // a call action is already on screen
      });
    }
    bar.classList.toggle("show", show);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  onScroll();

  /* ── the dealt moment: the statement lights up, word by word ── */
  var statement = document.getElementById("statement");
  if (statement) {
    var words = statement.querySelectorAll(".w");
    words.forEach(function (w, i) {
      w.style.transitionDelay = Math.min(i * 45, 1200) + "ms";
    });
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            statement.classList.add("lit");
            io.disconnect();
          }
        });
      }, { threshold: 0.5 });
      io.observe(statement);
    } else {
      statement.classList.add("lit");
    }
  }

  /* ── current year ── */
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
})();
