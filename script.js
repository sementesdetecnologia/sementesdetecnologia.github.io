document.addEventListener('DOMContentLoaded', () => {
  const initialContent = document.getElementById('initial-content');
  const alternateContent = document.getElementById('alternate-content');
  const backButton = document.getElementById('back-button');

  const triggers = document.querySelectorAll('.clickable');

  let isTransitioning = false;

  function animateToAlternate() {
    if (isTransitioning) return;
    isTransitioning = true;

    initialContent.classList.add('transition-out');

    const lastImg = initialContent.querySelector('.header-image:last-of-type');
    if (!lastImg) {
      swapToAlternate();
      return;
    }

    lastImg.addEventListener('animationend', () => {
      swapToAlternate();
    }, { once: true });
  }

  function swapToAlternate() {
    initialContent.classList.add('hidden');
    initialContent.setAttribute('aria-hidden', 'true');

    alternateContent.classList.remove('hidden');
    alternateContent.classList.add('animate-in');
    alternateContent.setAttribute('aria-hidden', 'false');

    const focusTarget = alternateContent.querySelector('h2') || backButton;
    focusTarget?.focus?.();

    isTransitioning = false;
  }

  function animateBackToInitial() {
    if (!backButton) {

      alternateContent.classList.add('hidden');
      alternateContent.classList.remove('animate-in', 'animate-out');
      initialContent.classList.remove('hidden', 'transition-out');
      initialContent.setAttribute('aria-hidden', 'false');
      return;
    }

    alternateContent.classList.add('animate-out');

    alternateContent.addEventListener('animationend', () => {
      alternateContent.classList.add('hidden');
      alternateContent.classList.remove('animate-in', 'animate-out');
      alternateContent.setAttribute('aria-hidden', 'true');

      initialContent.classList.remove('hidden', 'transition-out');
      initialContent.setAttribute('aria-hidden', 'false');

      const caption = initialContent.querySelector('.caption');
      caption?.focus?.();
    }, { once: true });
  }

  triggers.forEach(el => {
    el.addEventListener('click', animateToAlternate);

    el.addEventListener('keydown', (e) => {
      const isEnter = e.key === 'Enter';
      const isSpace = e.key === ' ' || e.code === 'Space';
      if (isEnter || isSpace) {
        e.preventDefault();
        animateToAlternate();
      }
    });
  });

  if (backButton) {
    backButton.addEventListener('click', animateBackToInitial);
  }
});
