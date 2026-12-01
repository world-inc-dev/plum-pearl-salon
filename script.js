const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');

function closeMenu() {
  if (!menuButton || !nav) return;
  nav.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.setAttribute('aria-label', 'Open navigation menu');
  menuButton.textContent = '☰';
}

if (menuButton && nav) {
  menuButton.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
    menuButton.textContent = open ? '×' : '☰';
  });
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') closeMenu();
  });
  document.addEventListener('click', event => {
    if (nav.classList.contains('open') && !nav.contains(event.target) && !menuButton.contains(event.target)) closeMenu();
  });
}

const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();

const dateInput = document.querySelector('input[name="date"]');
const today = new Date();
const todayLocal = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().split('T')[0];
if (dateInput) dateInput.min = todayLocal;

const bookingForm = document.getElementById('bookingForm');
if (bookingForm) {
  bookingForm.addEventListener('submit', event => {
    event.preventDefault();
    if (!bookingForm.reportValidity()) return;

    const data = Object.fromEntries(new FormData(bookingForm).entries());
    const status = document.getElementById('formStatus');
    const message = [
      'Hello Plum & Pearl Salon, I would like to request an appointment.',
      'Name: ' + data.name,
      'Phone: ' + data.phone,
      'Service: ' + data.service,
      'Preferred date: ' + data.date,
      'Preferred time: ' + data.time,
      'Notes: ' + (data.notes || 'None')
    ].join('\n');

    const whatsappUrl = 'https://wa.me/256757773547?text=' + encodeURIComponent(message);
    const opened = window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    if (status) {
      status.textContent = opened
        ? 'WhatsApp has opened with your appointment details. Please send the message to complete your request. Your appointment is not confirmed until the salon replies.'
        : 'Your browser blocked the WhatsApp window. Please use the WhatsApp contact link below to send your appointment request.';
    }
  });
}
