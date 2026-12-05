/* Allied Electrical & Gift Centre — motion layer
   Hero entrance once on load · scroll reveals · count-up specs ·
   catalog filters · phone bar. All rest under prefers-reduced-motion. */

(function () {
  "use strict";

  var root = document.documentElement;
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ── hero entrance: play once, then the page is at rest ── */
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

  /* ── scroll reveals, staggered inside each section ── */
  var revealEls = Array.prototype.slice.call(document.querySelectorAll("[data-reveal]"));

  // stagger siblings that share a parent section
  var bySection = {};
  revealEls.forEach(function (el) {
    var section = el.closest("section") || document.body;
    (bySection[section.className] = bySection[section.className] || []).push(el);
  });
  Object.keys(bySection).forEach(function (key) {
    bySection[key].forEach(function (el, i) {
      el.style.setProperty("--d", Math.min(i * 90, 450) + "ms");
    });
  });

  if ("IntersectionObserver" in window && !reduceMotion) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: "0px 0px -6% 0px" });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("in"); });
  }

  /* ── count-up specs, once each ── */
  var counters = document.querySelectorAll("[data-count]");
  function animateCount(el) {
    var target = parseInt(el.getAttribute("data-count"), 10);
    var suffix = el.getAttribute("data-suffix") || "";
    if (reduceMotion || !("requestAnimationFrame" in window)) {
      el.textContent = target + suffix.replace("&nbsp;", "\u00a0");
      return;
    }
    var DURATION = 1400;
    var start = null;
    function frame(ts) {
      if (start === null) start = ts;
      var p = Math.min((ts - start) / DURATION, 1);
      var eased = 1 - Math.pow(1 - p, 4); // exponential ease-out
      el.textContent = Math.round(target * eased) + suffix.replace("&nbsp;", "\u00a0");
      if (p < 1) requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }
  if ("IntersectionObserver" in window) {
    var cio = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animateCount(entry.target);
          cio.unobserve(entry.target);
        }
      });
    }, { threshold: 0.6 });
    counters.forEach(function (el) { cio.observe(el); });
  } else {
    counters.forEach(animateCount);
  }

  /* ── catalog filters ── */
  var chips = document.querySelectorAll(".chip[data-filter]");
  var cards = document.querySelectorAll(".pcard[data-cat]");

  chips.forEach(function (chip) {
    chip.addEventListener("click", function () {
      var filter = chip.getAttribute("data-filter");
      chips.forEach(function (c) { c.classList.toggle("is-on", c === chip); });

      cards.forEach(function (card, i) {
        var match = filter === "all" || card.getAttribute("data-cat") === filter;
        if (match) {
          card.classList.remove("is-gone");
          requestAnimationFrame(function () {
            requestAnimationFrame(function () {
              card.classList.remove("is-hidden");
              card.style.transitionDelay = reduceMotion ? "0ms" : Math.min(i * 40, 280) + "ms";
            });
          });
        } else {
          card.style.transitionDelay = "0ms";
          card.classList.add("is-hidden");
          window.setTimeout(function () {
            if (card.classList.contains("is-hidden")) card.classList.add("is-gone");
          }, reduceMotion ? 0 : 340);
        }
      });
    });
  });

  /* ── phone bar: after the hero, hidden where a call action is already on screen ── */
  var bar = document.querySelector("[data-actionbar]");
  var hero = document.querySelector(".hero");
  var hideZone = document.querySelector(".visit");

  function onScroll() {
    if (!bar || !hero) return;
    var y = window.scrollY || window.pageYOffset;
    var heroEnd = hero.offsetTop + hero.offsetHeight - 140;
    var show = y > heroEnd;

    if (show && hideZone) {
      var rect = hideZone.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.7 && rect.bottom > 0) show = false; // contact rows already visible
    }
    bar.classList.toggle("show", show);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  onScroll();

  /* ── year ── */
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
})();
