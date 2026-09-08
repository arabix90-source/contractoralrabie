'use strict';
document.documentElement.classList.add('js');
const menu = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#navigation');
function closeMenu() {
  menu?.setAttribute('aria-expanded', 'false');
  navigation?.classList.remove('is-open');
}
menu?.addEventListener('click', () => {
  const open = menu.getAttribute('aria-expanded') !== 'true';
  menu.setAttribute('aria-expanded', String(open));
  navigation?.classList.toggle('is-open', open);
});
navigation?.addEventListener('click', event => {
  if (event.target.closest('a')) closeMenu();
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu?.getAttribute('aria-expanded') === 'true') {
    closeMenu();
    menu.focus();
  }
});
document.addEventListener('click', event => {
  if (!event.target.closest('.header-inner')) closeMenu();
});
window.matchMedia('(max-width: 760px)').addEventListener('change', closeMenu);
document.querySelectorAll('[data-year]').forEach(element => {
  element.textContent = new Date().getFullYear();
});
const form = document.querySelector('#project-form');
if (form) {
  const service = document.querySelector('#service');
  const requested = new URLSearchParams(window.location.search).get('service');
  if (Array.from(service.options).some(option => option.value === requested)) service.value = requested;
  document.querySelector('#prepare-email').disabled = false;
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const chosen = service.value ? service.options[service.selectedIndex].text : 'Not specified';
    const body = `Name: ${data.get('name').trim()}\nEmail: ${data.get('email').trim()}\nService: ${chosen}\n\nProject details:\n${data.get('message').trim()}`;
    const url = `mailto:info@contractoralrabie.com?subject=${encodeURIComponent('Project inquiry — Al Rabie')}&body=${encodeURIComponent(body)}`;
    document.querySelector('#form-status').textContent = 'Your email draft is ready. Complete sending in your email app; this website has not sent your inquiry. If the app does not open, copy your details and email info@contractoralrabie.com directly.';
    window.location.href = url;
  });
}
