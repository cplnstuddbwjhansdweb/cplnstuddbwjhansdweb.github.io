'use strict';

const menu = document.querySelector('.menu-toggle');
if (menu) {
  const nav = document.getElementById('site-nav');
  const mobile = matchMedia('(max-width: 48rem)');
  function setMenu(open) {
    menu.setAttribute('aria-expanded', String(open));
    nav.hidden = mobile.matches && !open;
  }
  function syncMenu() {
    menu.hidden = !mobile.matches;
    const focusInNav = nav.contains(document.activeElement);
    const focusOnToggle = document.activeElement === menu;
    setMenu(false);
    if (mobile.matches && focusInNav) menu.focus();
    if (!mobile.matches && focusOnToggle) nav.querySelector('a').focus();
  }
  mobile.addEventListener('change', syncMenu);
  syncMenu();
  menu.addEventListener('click', () => setMenu(nav.hidden));
  menu.closest('header').addEventListener('keydown', event => {
    if (event.key !== 'Escape' || menu.getAttribute('aria-expanded') !== 'true') return;
    setMenu(false);
    menu.focus();
  });
}

const copy = document.getElementById('copy-email');
if (copy) {
  copy.hidden = false;
  const email = document.getElementById('contact-email');
  const status = document.querySelector('.copy-status');
  let reset;
  copy.addEventListener('click', async () => {
    clearTimeout(reset);
    try {
      await navigator.clipboard.writeText(email.textContent);
      copy.textContent = 'Copied';
      status.textContent = 'Email address copied.';
    } catch {
      // Select the address so it can still be copied manually if clipboard access is blocked.
      const selection = window.getSelection();
      const range = document.createRange();
      range.selectNodeContents(email);
      selection.removeAllRanges();
      selection.addRange(range);
      copy.textContent = 'Copy email';
      status.textContent = 'Address selected. Use your device’s copy command.';
    }
    reset = setTimeout(() => { copy.textContent = 'Copy email'; }, 2500);
  });
}

const grid = document.querySelector('.grid-toggle');
if (grid) {
  grid.hidden = false;
  grid.addEventListener('click', () => {
    const enabled = grid.closest('.hero-art').classList.toggle('blueprint');
    grid.setAttribute('aria-pressed', String(enabled));
  });
}
