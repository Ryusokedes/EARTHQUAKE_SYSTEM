const themeBtn = document.getElementById('themeBtn');
const loader = document.getElementById('loader');
const links = document.querySelectorAll('.menu a');
const pages = document.querySelectorAll('.page');

links.forEach(a => a.onclick = e => {
  e.preventDefault();
  loader.classList.remove('hide');
  document.body.classList.add('loading');
  setTimeout(() => {
    links.forEach(l => l.classList.toggle('active', l === a));
    pages.forEach(p => p.classList.toggle('show', p.id === a.dataset.page));
    loader.classList.add('hide');
    document.body.classList.remove('loading');
  }, 1200);
});

const setTheme = dark => {
  document.documentElement.classList.toggle('dark', dark);
  themeBtn.textContent = dark ? '☀️' : '🌑';
  localStorage.setItem('dark', dark);
};

themeBtn.onclick = () => setTheme(!document.documentElement.classList.contains('dark'));
setTheme(localStorage.getItem('dark') === 'true');