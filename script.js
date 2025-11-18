// Simple accessible toggle for the nav menu
document.addEventListener('DOMContentLoaded', function () {
  const toggle = document.querySelector('.nav-toggle');
  const links = document.querySelector('.nav-links');

  if (!toggle || !links) return;

  toggle.addEventListener('click', function () {
    const isOpen = links.classList.toggle('open');
    // accessibility: update aria-expanded
    toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  });
});
