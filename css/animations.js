import { animate, inView } from 'https://cdn.jsdelivr.net/npm/motion@12.23.12/+esm';

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const easeOut = [0.22, 1, 0.36, 1];

const reveal = (target, {
  y = 24,
  amount = 0.15,
  delay = 0
} = {}) => {
  inView(target, element => {
    if (prefersReducedMotion) return;

    animate(element, {
      opacity: [0, 1],
      y: [y, 0],
      scale: [0.985, 1],
      filter: ['blur(6px)', 'blur(0px)']
    }, {
      duration: 0.8,
      delay,
      ease: easeOut
    });
  }, { amount });
};

if (!prefersReducedMotion && window.gsap && document.querySelector('.hero')) {
  const { gsap } = window;
  gsap.timeline({ defaults: { ease: 'power3.out' } })
    .from('.hero__label', { opacity: 0, y: 18, duration: 0.6 })
    .from('.hero__title', { opacity: 0, y: 24, duration: 0.75 }, '-=0.3')
    .from('.hero__accent', { scaleX: 0, duration: 0.55 }, '-=0.25')
    .from('.hero__description, .hero__actions', {
      opacity: 0,
      y: 18,
      duration: 0.6,
      stagger: 0.12
    }, '-=0.2');
}

const scrollRevealRules = [
  { selector: '.about__content' },
  { selector: '.skills__category', stagger: 0.1 },
  { selector: '.projects__header' },
  { selector: '.project-card', amount: 0.2, stagger: 0.12 },
  { selector: '.initiative-card__header' },
  { selector: '.initiative-card__content' },
  { selector: '.initiative-card__footer' },
  { selector: '#education .education__item' },
  { selector: '.achievement__item' },
  { selector: '.certification__item' },
  { selector: '.contact__content' },
  { selector: '.project-page__back' },
  { selector: '.project-page__header' },
  { selector: '.project-page__image-wrapper' },
  { selector: '.project-page__section' }
];

scrollRevealRules.forEach(({ selector, amount = 0.15, stagger = 0 }) => {
  document.querySelectorAll(selector).forEach((element, index) => {
    reveal(element, {
      y: 36,
      amount,
      delay: index * stagger
    });
  });
});

const projectGrid = document.querySelector('.projects__grid');
const carouselControls = document.querySelector('.projects__carousel-controls');
const carouselStatus = document.querySelector('.projects__carousel-status');
const carouselQuery = window.matchMedia('(max-width: 767px)');

if (projectGrid && carouselControls && carouselStatus) {
  const cards = [...projectGrid.querySelectorAll('.project-card')];
  const buttons = carouselControls.querySelectorAll('[data-project-direction]');
  let autoAdvance;
  let resumeAfterTouch;
  let isInView = false;

  const getCurrentIndex = () => {
    const left = projectGrid.getBoundingClientRect().left;
    return cards.reduce((closestIndex, card, index) => {
      const closestDistance = Math.abs(cards[closestIndex].getBoundingClientRect().left - left);
      const distance = Math.abs(card.getBoundingClientRect().left - left);
      return distance < closestDistance ? index : closestIndex;
    }, 0);
  };

  const goToCard = index => {
    const nextIndex = (index + cards.length) % cards.length;
    projectGrid.scrollTo({
      left: projectGrid.scrollLeft +
        cards[nextIndex].getBoundingClientRect().left -
        cards[0].getBoundingClientRect().left,
      behavior: prefersReducedMotion ? 'auto' : 'smooth'
    });
  };

  const updateStatus = () => {
    const current = getCurrentIndex() + 1;
    carouselStatus.textContent = `${String(current).padStart(2, '0')} / ${String(cards.length).padStart(2, '0')}`;
  };

  const startAutoAdvance = () => {
    if (!carouselQuery.matches || prefersReducedMotion || !isInView || autoAdvance) return;
    autoAdvance = window.setInterval(() => {
      if (document.visibilityState === 'visible' && !projectGrid.matches(':hover') &&
          !projectGrid.contains(document.activeElement)) {
        goToCard((getCurrentIndex() + 1) % cards.length);
      }
    }, 3500);
  };

  const stopAutoAdvance = () => {
    window.clearInterval(autoAdvance);
    autoAdvance = undefined;
  };

  const pauseForTouch = () => {
    stopAutoAdvance();
    window.clearTimeout(resumeAfterTouch);
    resumeAfterTouch = window.setTimeout(startAutoAdvance, 3500);
  };

  const updateCarouselMode = () => {
    stopAutoAdvance();
    if (!cards.length) {
      carouselControls.hidden = true;
      return;
    }

    projectGrid.setAttribute('role', 'region');
    projectGrid.setAttribute('aria-label', 'Proyek pilihan');
    projectGrid.setAttribute('aria-roledescription', 'carousel');
    cards.forEach((card, index) => {
      card.setAttribute('role', 'group');
      card.setAttribute('aria-roledescription', 'slide');
      card.setAttribute('aria-label', `${index + 1} dari ${cards.length}`);
    });
    carouselControls.hidden = false;
    updateStatus();
    startAutoAdvance();
  };

  buttons.forEach(button => {
    button.addEventListener('click', () => {
      const direction = Number(button.dataset.projectDirection);
      goToCard(getCurrentIndex() + direction);
    });
  });

  projectGrid.addEventListener('scroll', updateStatus, { passive: true });
  projectGrid.addEventListener('mouseenter', stopAutoAdvance);
  projectGrid.addEventListener('mouseleave', startAutoAdvance);
  projectGrid.addEventListener('touchstart', pauseForTouch, { passive: true });
  projectGrid.addEventListener('touchend', pauseForTouch, { passive: true });
  projectGrid.addEventListener('focusin', stopAutoAdvance);
  projectGrid.addEventListener('focusout', event => {
    if (!projectGrid.contains(event.relatedTarget)) startAutoAdvance();
  });

  inView(projectGrid, () => {
    isInView = true;
    startAutoAdvance();
    return () => {
      isInView = false;
      stopAutoAdvance();
    };
  }, { amount: 0.1 });

  carouselQuery.addEventListener('change', updateCarouselMode);
  updateCarouselMode();
}
