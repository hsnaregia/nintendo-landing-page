const backToTop = document.getElementById('up');

backToTop?.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

document.querySelectorAll('.bars').forEach((card) => {
  const image = card.querySelector('.im');
  const info = card.querySelector('.inf');
  if (!image || !info) return;

  const canHover = window.matchMedia?.('(hover: hover) and (pointer: fine)').matches ?? false;

  const showInfo = () => {
    image.classList.replace('show', 'hide');
    info.classList.replace('hide', 'show');
    card.setAttribute('aria-expanded', 'true');
  };
  const showImage = () => {
    info.classList.replace('show', 'hide');
    image.classList.replace('hide', 'show');
    card.setAttribute('aria-expanded', 'false');
  };

  card.tabIndex = 0;
  card.setAttribute('role', canHover ? 'group' : 'button');
  card.setAttribute('aria-expanded', 'false');

  if (canHover) {
    card.addEventListener('mouseenter', showInfo);
    card.addEventListener('mouseleave', showImage);
  } else {
    const toggleInfo = () => {
      const isVisible = info.classList.contains('show');
      if (isVisible) showImage();
      else showInfo();
    };

    card.addEventListener('click', toggleInfo);
    card.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        toggleInfo();
      }
    });
  }

  card.addEventListener('focusin', showInfo);
  card.addEventListener('focusout', (event) => {
    if (!card.contains(event.relatedTarget)) showImage();
  });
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
