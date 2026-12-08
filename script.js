/* =====================================================================
   script.js — mobile menu button only.

   The site works without JavaScript: if this file doesn't load, the
   full menu simply stays visible on small screens. You shouldn't need
   to edit anything here.
   ===================================================================== */

(function () {
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('site-nav');
  if (!toggle || !nav) return;

  function setOpen(isOpen) {
    toggle.setAttribute('aria-expanded', String(isOpen));
    nav.classList.toggle('is-open', isOpen);
  }

  // Open or close the menu when the button is pressed
  toggle.addEventListener('click', function () {
    setOpen(toggle.getAttribute('aria-expanded') !== 'true');
  });

  // Close the menu with the Escape key and return focus to the button
  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
      setOpen(false);
      toggle.focus();
    }
  });

  // Close the menu after choosing a link (helpful for the "Contact" link)
  nav.addEventListener('click', function (event) {
    if (event.target.closest('a')) setOpen(false);
  });

  // If the window is resized to desktop width, reset the menu
  var desktop = window.matchMedia('(min-width: 56.0625rem)');
  function handleWidth(e) { if (e.matches) setOpen(false); }
  if (desktop.addEventListener) desktop.addEventListener('change', handleWidth);
})();

/* Open an expandable section when a link points to it
   (for example, resources.html#financial). Without JavaScript,
   the link still scrolls to the section's heading. */
(function () {
  function openTarget() {
    if (!location.hash) return;
    var el = document.getElementById(location.hash.slice(1));
    if (el && el.tagName === 'DETAILS') el.open = true;
  }
  openTarget();
  window.addEventListener('hashchange', openTarget);
})();
