// Navigation bar: click-to-open submenus and a small-screen Menu button.
// Uses the W3C "disclosure navigation" pattern, so Tab and Enter/Space work as usual,
// and Escape closes whatever is open and returns focus to its button.
(function () {
  const header = document.querySelector('.site-header');
  const menuToggle = header.querySelector('.menu-toggle');
  const submenuButtons = Array.from(header.querySelectorAll('button.nav-link'));

  const isOpen = (button) => button.getAttribute('aria-expanded') === 'true';
  const setOpen = (button, open) => button.setAttribute('aria-expanded', String(open));
  const closeSubmenus = (except) =>
    submenuButtons.forEach((button) => { if (button !== except) setOpen(button, false); });

  menuToggle.addEventListener('click', () => {
    setOpen(menuToggle, !isOpen(menuToggle));
    closeSubmenus();
  });

  submenuButtons.forEach((button) => {
    button.addEventListener('click', () => {
      closeSubmenus(button);
      setOpen(button, !isOpen(button));
    });
  });

  header.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;
    const openSubmenu = submenuButtons.find(isOpen);
    if (openSubmenu) {
      setOpen(openSubmenu, false);
      openSubmenu.focus();
    } else if (isOpen(menuToggle)) {
      setOpen(menuToggle, false);
      menuToggle.focus();
    }
  });

  // Close an open submenu when focus or a click moves elsewhere
  document.addEventListener('focusin', (event) => {
    const item = event.target.closest('.nav-item');
    closeSubmenus(item && item.querySelector('button.nav-link'));
  });
  document.addEventListener('click', (event) => {
    if (!event.target.closest('.nav-item')) closeSubmenus();
  });
})();
