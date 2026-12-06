const uiCopy = JSON.parse(document.querySelector('#bmon-ui-copy')?.textContent || '{}');
const mast = document.querySelector('.bmon-site-header');
const toggle = mast.querySelector('.mast-toggle, .bmon-nav-toggle');
const menu = mast.querySelector('nav');
const mobile = matchMedia(mast.querySelector('.mast-row') ? '(max-width: 1200px)' : '(max-width: 710px)');
const calendar = document.querySelector('.contact-calendar-dialog');
const dropdowns = mast.querySelectorAll('.mast-dropdown');
const pickers = mast.querySelectorAll('.language-picker');
for (const picker of pickers) {
  document.addEventListener('pointerdown', event => {
    if (!picker.contains(event.target)) picker.open = false;
  });
  picker.addEventListener('focusout', event => {
    if (!picker.contains(event.relatedTarget)) picker.open = false;
  });
  picker.addEventListener('keydown', event => {
    if (event.key === 'Escape' && picker.open) {
      event.stopPropagation();
      picker.open = false;
      picker.querySelector('summary').focus();
    }
  });
  for (const link of picker.querySelectorAll('a')) {
    link.search = location.search;
    link.hash = location.hash;
  }
}
function setMenu(open) {
  if (!open) dropdowns.forEach(dropdown => { dropdown.open = false; });
  toggle.setAttribute('aria-expanded', String(open));
  const label = open ? 'Close menu' : 'Open menu';
  toggle.setAttribute('aria-label', uiCopy[label] ?? label);
  menu.inert = mobile.matches && !open;
}
toggle.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
mobile.addEventListener('change', () => setMenu(false));
menu.addEventListener('click', event => { if(event.target.closest('a')) setMenu(false); });
mast.addEventListener('focusout', event => { if(event.relatedTarget && !mast.contains(event.relatedTarget)) setMenu(false); });
document.addEventListener('keydown', event => {
  const openDropdown = mast.querySelector('.mast-dropdown[open]');
  if(event.key === 'Escape' && openDropdown) {
    openDropdown.open = false;
    openDropdown.querySelector('summary').focus();
    return;
  }
  if(event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') { setMenu(false); toggle.focus(); }
});
for (const dropdown of dropdowns) {
  document.addEventListener('pointerdown', event => {
    if (!dropdown.contains(event.target)) dropdown.open = false;
  });
  const summary = dropdown.querySelector('summary');
  const previews = dropdown.querySelectorAll('[data-mast-previews] img');
  if (previews.length) {
    const showPreview = index => {
      previews.forEach((image, imageIndex) => { image.hidden = imageIndex !== index; });
    };
    const links = dropdown.querySelectorAll('.mast-industry-links a');
    links.forEach((link, index) => {
      link.addEventListener('pointerenter', event => {
        if (!mobile.matches && event.pointerType === 'mouse') showPreview(index);
      });
      link.addEventListener('focus', () => {
        if (!mobile.matches) showPreview(index);
      });
    });
    dropdown.addEventListener('toggle', () => {
      if (!dropdown.open) showPreview(0);
    });
  }
  let closeTimer;
  let openedByHover = false;
  dropdown.addEventListener('pointerenter', event => {
    if (mobile.matches || event.pointerType !== 'mouse') return;
    clearTimeout(closeTimer);
    if (!dropdown.open) {
      dropdown.open = true;
      openedByHover = true;
    }
  });
  dropdown.addEventListener('pointerleave', event => {
    if (mobile.matches || event.pointerType !== 'mouse') return;
    closeTimer = setTimeout(() => {
      if (!dropdown.querySelector('.mast-panel :focus')) dropdown.open = false;
    }, 180);
  });
  summary.addEventListener('click', event => {
    if (!mobile.matches && event.detail && openedByHover && dropdown.open) event.preventDefault();
    openedByHover = false;
  });
  dropdown.addEventListener('toggle', () => {
    if (!dropdown.open) openedByHover = false;
  });
  dropdown.addEventListener('focusout', event => {
    if (event.relatedTarget && !dropdown.contains(event.relatedTarget)) dropdown.open = false;
  });
}
setMenu(false);
const hero = document.querySelector('.bmon-hero-intro');
if(hero) {
  const update = () => mast.classList.toggle('is-over-dark', hero.getBoundingClientRect().bottom > mast.offsetHeight);
  window.addEventListener('scroll', update, {passive:true});
  update();
}
const actions = document.querySelector('.hero-cta-pair');
if(actions) new IntersectionObserver(([entry]) => mast.classList.toggle('is-past-hero-actions', entry.boundingClientRect.bottom < mast.offsetHeight)).observe(actions);
else mast.classList.add('is-past-hero-actions');
document.addEventListener('click', event => {
  if (calendar && event.target.closest('[data-cal-trigger]') && !event.ctrlKey && !event.metaKey && !event.shiftKey) {
    event.preventDefault();
    const frame = calendar.querySelector('iframe');
    if (!frame.hasAttribute('src')) frame.src = calendar.dataset.calendarUrl;
    calendar.showModal();
  }
});
calendar?.querySelector('button').addEventListener('click', () => calendar.close());
calendar?.addEventListener('click', event => { if (event.target === calendar) calendar.close(); });
