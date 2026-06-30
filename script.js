document.addEventListener("DOMContentLoaded", function () {
  var header = document.querySelector("header");
  var menuBtn = header.querySelector(".menu-btn");
  var nav = document.getElementById("primary-nav");

  if (!header || !menuBtn || !nav) return;

  menuBtn.setAttribute("aria-expanded", "false");
  menuBtn.setAttribute("aria-controls", "primary-nav");

  function openMenu() {
    header.classList.add("nav-open");
    menuBtn.setAttribute("aria-expanded", "true");
    menuBtn.setAttribute("aria-label", "Close menu");
  }

  function closeMenu() {
    header.classList.remove("nav-open");
    menuBtn.setAttribute("aria-expanded", "false");
    menuBtn.setAttribute("aria-label", "Open menu");
  }

  function toggleMenu() {
    if (header.classList.contains("nav-open")) {
      closeMenu();
    } else {
      openMenu();
    }
  }

  menuBtn.addEventListener("click", function (e) {
    e.stopPropagation();
    toggleMenu();
  });

  // Close menu when a nav link is clicked
  nav.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
      closeMenu();
    });
  });

  // Close menu on Escape key
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && header.classList.contains("nav-open")) {
      closeMenu();
      menuBtn.focus();
    }
  });

  // Close menu when clicking outside of it
  document.addEventListener("click", function (e) {
    if (
      header.classList.contains("nav-open") &&
      !nav.contains(e.target) &&
      !menuBtn.contains(e.target)
    ) {
      closeMenu();
    }
  });

  // Close menu if window is resized back to desktop width
  window.addEventListener("resize", function () {
    if (window.innerWidth > 880 && header.classList.contains("nav-open")) {
      closeMenu();
    }
  });
});
