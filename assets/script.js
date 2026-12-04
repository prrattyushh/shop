/* Allied Electrical & Gift Centre — light interactions */

(function () {
  "use strict";

  // Sticky header state
  var head = document.querySelector(".site-head");
  var mobileCta = document.querySelector(".mobile-cta");
  var hero = document.querySelector(".hero");

  function onScroll() {
    var y = window.scrollY || window.pageYOffset;
    if (head) head.classList.toggle("scrolled", y > 24);

    // show quick-call bar once the hero is behind us
    if (hero && mobileCta) {
      var heroBottom = hero.offsetTop + hero.offsetHeight - 120;
      mobileCta.classList.toggle("show", y > heroBottom);
    }
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Reveal-on-scroll with gentle stagger inside groups
  var staggerGroups = document.querySelectorAll("[data-stagger]");

  var io = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
  );

  staggerGroups.forEach(function (group) {
    var items = group.querySelectorAll(".reveal");
    items.forEach(function (item, i) {
      item.style.transitionDelay = Math.min(i * 70, 420) + "ms";
    });
  });

  document.querySelectorAll(".reveal").forEach(function (el) { io.observe(el); });

  // Current year
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
})();
