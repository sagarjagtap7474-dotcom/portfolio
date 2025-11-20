document.getElementById('year').textContent = new Date().getFullYear();

const navToggle = document.getElementById('nav-toggle');
const nav = document.getElementById('nav');

navToggle.addEventListener('click', () => {
  nav.classList.toggle('open');
});

document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
  });
});

const form = document.getElementById('contact-form');
const formMsg = document.getElementById('form-msg');

form.addEventListener('submit', () => {
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();
  if (!name || !email || !message) {
    formMsg.textContent = 'Please fill the form.';
    return;
  }
  formMsg.textContent = 'Message sent — thanks!';
  form.reset();
  setTimeout(() => formMsg.textContent = '', 3500);
});

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') nav.classList.remove('open');
});
