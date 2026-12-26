const backToTop = document.getElementById('up');

backToTop?.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

document.querySelectorAll('.bars').forEach((card) => {
  const image = card.querySelector('.im');
  const info = card.querySelector('.inf');
  if (!image || !info) return;

  const showInfo = () => {
    image.classList.replace('show', 'hide');
    info.classList.replace('hide', 'show');
  };
  const showImage = () => {
    info.classList.replace('show', 'hide');
    image.classList.replace('hide', 'show');
  };

  card.addEventListener('mouseenter', showInfo);
  card.addEventListener('mouseleave', showImage);
  card.addEventListener('focusin', showInfo);
  card.addEventListener('focusout', (event) => {
    if (!card.contains(event.relatedTarget)) showImage();
  });
  card.tabIndex = 0;
  card.setAttribute('role', 'group');
});

const revealTargets = [
  document.querySelector('.container2'),
  document.querySelector('.container3'),
  document.querySelector('footer'),
].filter(Boolean);

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.replace('hide', 'show');
      currentObserver.unobserve(entry.target);
    });
  }, { threshold: 0.12 });

  revealTargets.forEach((element) => observer.observe(element));
} else {
  revealTargets.forEach((element) => element.classList.replace('hide', 'show'));
}
