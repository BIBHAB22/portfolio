(function () {
  "use strict";

  var header = document.querySelector("[data-header]");
  var menuBtn = document.querySelector("[data-menu-toggle]");
  var mobileMenu = document.querySelector("[data-mobile-menu]");
  var yearEl = document.querySelector("[data-year]");

  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  function setHeaderScrolled() {
    if (!header) return;
    header.setAttribute("data-scrolled", window.scrollY > 8 ? "true" : "false");
  }

  setHeaderScrolled();
  window.addEventListener("scroll", setHeaderScrolled, { passive: true });

  function closeMenu() {
    if (!menuBtn || !mobileMenu) return;
    menuBtn.setAttribute("aria-expanded", "false");
    menuBtn.setAttribute("aria-label", "Open menu");
    mobileMenu.classList.remove("is-open");
    document.body.classList.remove("is-menu-open");
  }

  function openMenu() {
    if (!menuBtn || !mobileMenu) return;
    menuBtn.setAttribute("aria-expanded", "true");
    menuBtn.setAttribute("aria-label", "Close menu");
    mobileMenu.classList.add("is-open");
    document.body.classList.add("is-menu-open");
  }

  function toggleMenu() {
    if (!menuBtn || !mobileMenu) return;
    var isOpen = menuBtn.getAttribute("aria-expanded") === "true";
    if (isOpen) closeMenu();
    else openMenu();
  }

  if (menuBtn) {
    menuBtn.addEventListener("click", toggleMenu);
  }

  if (mobileMenu) {
    mobileMenu.querySelectorAll("a[href^='#']").forEach(function (a) {
      a.addEventListener("click", function () {
        closeMenu();
      });
    });
  }

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeMenu();
  });

  window.addEventListener(
    "resize",
    function () {
      if (window.matchMedia("(min-width: 901px)").matches) closeMenu();
    },
    { passive: true }
  );

  var sections = Array.prototype.slice.call(
    document.querySelectorAll("main section[id]")
  );
  var navLinks = document.querySelectorAll(
    '.nav-link[href^="#"], .mobile-menu__link[href^="#"]'
  );

  function getCurrentSectionId() {
    var y = window.scrollY + 120;
    var current = null;
    for (var i = 0; i < sections.length; i++) {
      var el = sections[i];
      if (el.offsetTop <= y) current = el.id;
    }
    return current;
  }

  function updateNav() {
    var id = getCurrentSectionId();
    navLinks.forEach(function (a) {
      var href = a.getAttribute("href");
      var isActive = id && href === "#" + id;
      if (isActive) a.setAttribute("aria-current", "true");
      else a.removeAttribute("aria-current");
    });
  }

  if (navLinks.length && sections.length) {
    updateNav();
    window.addEventListener("scroll", updateNav, { passive: true });
  }

  /* —— Skills: circular dials (scroll-triggered ring animation) —— */
  (function initSkillsAnimation() {
    var skills = document.getElementById("skills");
    if (!skills) return;

    if (!skills.querySelector(".skill-dial__ring")) return;

    var reducedMql = window.matchMedia("(prefers-reduced-motion: reduce)");

    function run() {
      if (reducedMql.matches) {
        skills.classList.add("skills--animate", "skills--instant");
      } else {
        skills.classList.add("skills--animate");
      }
    }

    if (!("IntersectionObserver" in window)) {
      run();
      return;
    }

    var done = false;
    /* Only animate after the section is scrolled into view — not on load from a loose “peek” */
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (e) {
          if (done || !e.isIntersecting) return;
          if (e.intersectionRatio < 0.22) return;
          done = true;
          run();
          io.disconnect();
        });
      },
      {
        root: null,
        rootMargin: "-14% 0px -18% 0px",
        threshold: [0, 0.05, 0.1, 0.15, 0.2, 0.25, 0.35, 0.5]
      }
    );
    io.observe(skills);
  })();
})();
