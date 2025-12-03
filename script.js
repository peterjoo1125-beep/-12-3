// Smooth scroll for nav links
document.querySelectorAll('.nav-links a').forEach((link) => {
  link.addEventListener('click', (e) => {
    const href = link.getAttribute('href');
    if (!href || !href.startsWith('#')) return;
    const target = document.querySelector(href);
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});

// Simple scroll reveal
const revealElements = document.querySelectorAll(
  '.section, .work-card, .hero-card'
);

const onScroll = () => {
  const triggerPoint = window.innerHeight * 0.85;
  revealElements.forEach((el) => {
    const rect = el.getBoundingClientRect();
    if (rect.top < triggerPoint) {
      el.classList.add('visible');
    }
  });
};

// Initial state
revealElements.forEach((el) => el.classList.add('reveal'));

window.addEventListener('scroll', onScroll);
window.addEventListener('load', onScroll);

// Work section arrow carousel (3 items per view)
const workCarousel = document.querySelector('.work-carousel');

if (workCarousel) {
  const track = workCarousel.querySelector('.work-grid');
  const btnRight = workCarousel.querySelector('.work-arrow-right');
  const btnLeft = workCarousel.querySelector('.work-arrow-left');

  if (track) {
    const scrollStep = () => workCarousel.clientWidth;

    const scrollRight = () => {
      track.scrollBy({ left: scrollStep(), behavior: 'smooth' });
    };

    const scrollLeft = () => {
      track.scrollBy({ left: -scrollStep(), behavior: 'smooth' });
    };

    if (btnRight) {
      btnRight.addEventListener('click', scrollRight);
    }

    if (btnLeft) {
      btnLeft.addEventListener('click', scrollLeft);
    }
  }
}


