const theme = document.querySelector('#theme');
function applyTheme(light) {
  document.body.classList.toggle('light', light);
  theme.textContent = light ? '☾' : '☀';
  theme.setAttribute('aria-label', light ? 'Switch to dark mode' : 'Switch to light mode');
}
try { applyTheme(localStorage.getItem('portfolio-theme') === 'light'); } catch { applyTheme(false); }
theme.addEventListener('click', () => {
  const light = !document.body.classList.contains('light');
  applyTheme(light);
  try { localStorage.setItem('portfolio-theme', light ? 'light' : 'dark'); } catch {}
});
const menu = document.querySelector('#menu');
const links = document.querySelector('#links');
menu.addEventListener('click', () => menu.setAttribute('aria-expanded', String(links.classList.toggle('open'))));
links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => { links.classList.remove('open'); menu.setAttribute('aria-expanded','false'); }));
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); } }), {threshold:0.08});
  document.querySelectorAll('main section:not(.hero)').forEach(section => { section.classList.add('reveal'); observer.observe(section); });
}
document.querySelector('#contact-form').addEventListener('submit', event => {
  event.preventDefault();
  const name = document.querySelector('#name').value;
  const email = document.querySelector('#email').value;
  const message = document.querySelector('#message').value;
  location.href = 'mailto:msivadinesh7@gmail.com?subject=' + encodeURIComponent('Portfolio enquiry from ' + name) + '&body=' + encodeURIComponent(message + '\n\nFrom: ' + name + '\nEmail: ' + email);
  document.querySelector('#status').textContent = 'Please send the draft from your email application. If it did not open, use the email address shown.';
});
document.querySelector('#year').textContent = new Date().getFullYear();
