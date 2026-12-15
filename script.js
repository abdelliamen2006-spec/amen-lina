const curtain = document.querySelector('.transition-screen');
document.querySelectorAll('a[href$=".html"]').forEach(link => {
  link.addEventListener('click', event => {
    const target = link.getAttribute('href');
    if (!target || target === window.location.pathname.split('/').pop()) return;
    event.preventDefault();
    curtain.classList.remove('leave');
    curtain.classList.add('enter');
    window.setTimeout(() => { window.location.href = target; }, 520);
  });
});
window.addEventListener('pageshow', () => {
  if (curtain) {
    curtain.classList.remove('enter');
    curtain.classList.add('leave');
  }
});
