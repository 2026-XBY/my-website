/* 一澄 YICHENG · 交互脚本（无需修改） */
(function () {
  "use strict";

  var topBar = document.getElementById("siteTop");
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");
  var backdrop = document.querySelector(".nav-backdrop");
  var yearEl = document.getElementById("year");

  /* 1. 滚动后导航变浅色 */
  function onScroll() {
    if (!topBar) return;
    topBar.classList.toggle("scrolled", window.scrollY > 24);
  }
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* 2. 移动端菜单 */
  function setMenu(open) {
    if (!topBar || !toggle || !nav) return;
    topBar.classList.toggle("menu-open", open);
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    toggle.setAttribute("aria-label", open ? "关闭导航菜单" : "打开导航菜单");
    document.body.style.overflow = open ? "hidden" : "";
  }

  function closeMenu() {
    setMenu(false);
  }

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      setMenu(!topBar.classList.contains("menu-open"));
    });

    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", closeMenu);
    });

    if (backdrop) {
      backdrop.addEventListener("click", closeMenu);
    }

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") closeMenu();
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 860) closeMenu();
    });
  }

  /* 3. 滚动显现动画 */
  var revealEls = document.querySelectorAll(".reveal");
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if ("IntersectionObserver" in window && !reduceMotion) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );
    revealEls.forEach(function (el) {
      observer.observe(el);
    });
  } else {
    revealEls.forEach(function (el) {
      el.classList.add("is-visible");
    });
  }

  /* 4. 页脚年份自动更新 */
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();
