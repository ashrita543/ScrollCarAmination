document.addEventListener('DOMContentLoaded', () => {
  gsap.registerPlugin(ScrollTrigger);

  const car = document.getElementById('heroCar');
  const road = document.getElementById('road');
  const hero = document.getElementById('hero');
  const headlineDisplay = document.getElementById('headlineDisplay');
  const partialText = headlineDisplay.querySelector('.partial');
  const fullText = headlineDisplay.querySelector('.full');
  const metric1 = document.getElementById('metric1');
  const metric2 = document.getElementById('metric2');
  const metric3 = document.getElementById('metric3');
  const metric4 = document.getElementById('metric4');

  let step = 0;
  let scrollAnimationActive = false;
  const getMaxX = () => Math.max(road.offsetWidth - car.offsetWidth - 32, 0);

  const animateCar = (targetX, rotate = 0, duration = 0.75) => {
    gsap.to(car, {
      x: targetX,
      rotation: rotate,
      duration,
      ease: 'power3.out',
      transformOrigin: 'left center',
    });
  };

  const animateRoad = (shift, duration = 0.75) => {
    gsap.to(road.querySelector('.lane-markers'), {
      backgroundPosition: `${shift}px 0`,
      duration,
      ease: 'power3.out',
    });
  };

  const handleFirstClick = () => {
    const firstX = getMaxX() * 0.35;
    animateCar(firstX, 2.5, 0.8);
    animateRoad(-80, 0.8);

    gsap.to(partialText, {
      opacity: 1,
      y: 0,
      duration: 0.7,
      ease: 'power3.out',
    });

    gsap.to(metric1, {
      opacity: 1,
      y: 0,
      duration: 0.65,
      ease: 'power3.out',
    });

    gsap.to(metric3, {
      opacity: 1,
      y: 0,
      duration: 0.65,
      delay: 0.08,
      ease: 'power3.out',
    });

    gsap.to(metric2, {
      opacity: 0.4,
      y: 0,
      duration: 0.65,
      delay: 0.1,
      ease: 'power3.out',
    });
  };

  const handleSecondClick = () => {
    const secondX = getMaxX() - 10;
    animateCar(secondX, -4, 1.2);
    animateRoad(-260, 1.2);

    gsap.to(fullText, {
      opacity: 1,
      y: 0,
      duration: 0.8,
      ease: 'power3.out',
    });

    gsap.to(metric1, {
      opacity: 1,
      y: 0,
      duration: 0.6,
      ease: 'power3.out',
    });

    gsap.to(metric2, {
      opacity: 1,
      y: 0,
      duration: 0.6,
      delay: 0.05,
      ease: 'power3.out',
    });

    gsap.to(metric3, {
      opacity: 1,
      y: 0,
      duration: 0.6,
      delay: 0.1,
      ease: 'power3.out',
    });

    gsap.to(metric4, {
      opacity: 1,
      y: 0,
      duration: 0.6,
      delay: 0.15,
      ease: 'power3.out',
    });

    scrollAnimationActive = true;
  };

  const handleKeyPress = () => {
    if (step === 0) {
      handleFirstClick();
      step = 1;
    } else if (step === 1) {
      handleSecondClick();
      step = 2;
    }
  };

  const resetPage = () => {
    step = 0;
    scrollAnimationActive = false;

    // Kill all tweens
    gsap.killTweensOf([car, partialText, fullText, metric1, metric2, metric3, metric4, road.querySelector('.lane-markers'), headlineDisplay]);

    // Reset car
    gsap.to(car, {
      x: 0,
      rotation: 0,
      duration: 0.5,
      ease: 'power2.out',
    });

    // Reset lane markers
    gsap.to(road.querySelector('.lane-markers'), {
      backgroundPosition: '0 0',
      duration: 0.5,
      ease: 'power2.out',
    });

    // Reset headline text
    gsap.to(partialText, {
      opacity: 0,
      y: 18,
      duration: 0.5,
      ease: 'power2.out',
    });

    gsap.to(fullText, {
      opacity: 0,
      y: 18,
      duration: 0.5,
      ease: 'power2.out',
    });

    gsap.to(headlineDisplay, {
      opacity: 1,
      duration: 0.5,
      ease: 'power2.out',
    });

    // Reset metrics
    gsap.to([metric1, metric2, metric3, metric4], {
      opacity: 0,
      y: 18,
      duration: 0.5,
      ease: 'power2.out',
    });
  };

  // Scroll-based animation
  const setupScrollAnimation = () => {
    gsap.to(car, {
      scrollTrigger: {
        trigger: hero,
        start: 'top top',
        end: 'bottom 80%',
        scrub: 0.6,
        markers: false,
      },
      x: getMaxX(),
      rotation: -6,
      transformOrigin: 'left center',
      ease: 'none',
    });

    gsap.to(road.querySelector('.lane-markers'), {
      scrollTrigger: {
        trigger: hero,
        start: 'top top',
        end: 'bottom 80%',
        scrub: 0.6,
      },
      backgroundPosition: '-500px 0',
      ease: 'none',
    });

    gsap.to(headlineDisplay, {
      scrollTrigger: {
        trigger: hero,
        start: 'top top',
        end: 'top 5%',
        scrub: false,
      },
      opacity: 0,
      ease: 'power1.inOut',
    });
  };

  window.addEventListener('keydown', handleKeyPress);
  window.addEventListener('click', handleKeyPress);

  // Reset page when scrolling back to top
  window.addEventListener('scroll', () => {
    if (window.scrollY < 10) {
      resetPage();
    }
  }, { passive: true });

  // Initialize scroll animation
  setupScrollAnimation();

  // Refresh on window resize
  window.addEventListener('resize', () => {
    ScrollTrigger.refresh();
  });
});
