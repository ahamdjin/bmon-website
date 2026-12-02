// The saved page contains the rendered navigation and native FAQ disclosures.
const burger = document.querySelector('.nav-burger');
const mobileMenu = document.querySelector('header dialog');
burger?.addEventListener('click', () => {
  if (mobileMenu.open) mobileMenu.close();
  else mobileMenu.show();
  burger.setAttribute('aria-expanded', String(mobileMenu.open));
});
mobileMenu?.addEventListener('close', () => burger.setAttribute('aria-expanded', 'false'));

for (const group of document.querySelectorAll('.dropdown-container')) {
  const button = group.querySelector('button.nav-link');
  const menu = group.querySelector('.v11-nav-drop');
  if (!button || !menu) continue;
  function toggle(open) {
    menu.classList.toggle('is-open', open);
    button.setAttribute('aria-expanded', String(open));
  }
  group.addEventListener('pointerenter', event => { if (event.pointerType === 'mouse') toggle(true); });
  group.addEventListener('pointerleave', () => toggle(false));
  button.addEventListener('click', () => toggle(true));
  group.addEventListener('focusout', event => { if (!group.contains(event.relatedTarget)) toggle(false); });
  group.addEventListener('keydown', event => {
    if (event.key === 'Escape') { toggle(false); button.focus(); }
  });
}

for (const group of document.querySelectorAll('.v11-nav-phone-group')) {
  const button = group.querySelector('button');
  const source = [...document.querySelectorAll('.v11-nav-drop')].find(menu => menu.getAttribute('aria-label') === button.textContent.trim());
  if (!source) continue;
  button.addEventListener('click', () => {
    const open = button.getAttribute('aria-expanded') === 'true';
    group.querySelector('.v11-nav-groups')?.remove();
    if (!open) group.append(source.querySelector('.v11-nav-groups').cloneNode(true));
    button.setAttribute('aria-expanded', String(!open));
  });
}

// Keep the source calendar destination and display it only on request.
const modal = document.createElement('dialog');
modal.className = 'contact-calendar-dialog';
modal.setAttribute('aria-label', 'Book an intro call');
const close = document.createElement('button');
close.type = 'button';
close.setAttribute('aria-label', 'Close');
close.textContent = '×';
close.addEventListener('click', () => modal.close());
const calendar = document.createElement('iframe');
calendar.title = 'Book an intro call';
modal.append(close, calendar);
document.body.append(modal);
document.addEventListener('click', event => {
  if (event.target.closest('[data-cal-trigger],a[href$="#book-modal"]')) {
    event.preventDefault();
    mobileMenu?.close();
    calendar.src ||= 'https://link.bmon.ai/widget/booking/abCEzCXws4uOfmrSurol';
    modal.showModal();
    close.focus();
  }
  if (event.target === modal) modal.close();
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') mobileMenu?.close();
});
