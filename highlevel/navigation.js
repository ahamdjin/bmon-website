const uiCopy = JSON.parse(document.querySelector('#bmon-ui-copy')?.textContent || '{}');
const mast = document.querySelector('.bmon-site-header');
const toggle = mast.querySelector('.mast-toggle, .bmon-nav-toggle');
const menu = mast.querySelector('nav');
const mobile = matchMedia(mast.querySelector('.mast-row') ? '(max-width: 1200px)' : '(max-width: 710px)');
const calendar = document.querySelector('.contact-calendar-dialog');
const industriesMenu = mast.querySelector('.mast-industries');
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
  if (!open && industriesMenu) industriesMenu.open = false;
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
  if(event.key === 'Escape' && industriesMenu?.open) {
    industriesMenu.open = false;
    industriesMenu.querySelector('summary').focus();
    return;
  }
  if(event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') { setMenu(false); toggle.focus(); }
});
document.addEventListener('pointerdown', event=>{
  if(industriesMenu?.open && !industriesMenu.contains(event.target)) industriesMenu.open=false;
});
if (industriesMenu) {
  const summary = industriesMenu.querySelector('summary');
  let closeTimer;
  let openedByHover = false;
  industriesMenu.addEventListener('pointerenter', event => {
    if (mobile.matches || event.pointerType !== 'mouse') return;
    clearTimeout(closeTimer);
    if (!industriesMenu.open) {
      industriesMenu.open = true;
      openedByHover = true;
    }
  });
  industriesMenu.addEventListener('pointerleave', event => {
    if (mobile.matches || event.pointerType !== 'mouse') return;
    closeTimer = setTimeout(() => {
      if (!industriesMenu.querySelector('.mast-panel :focus')) industriesMenu.open = false;
    }, 180);
  });
  summary.addEventListener('click', event => {
    if (!mobile.matches && event.detail && openedByHover && industriesMenu.open) event.preventDefault();
    openedByHover = false;
  });
  industriesMenu.addEventListener('toggle', () => {
    if (!industriesMenu.open) openedByHover = false;
  });
}
industriesMenu?.addEventListener('focusout', event=>{
  if(event.relatedTarget && !industriesMenu.contains(event.relatedTarget)) industriesMenu.open=false;
});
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
