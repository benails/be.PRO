document.addEventListener('DOMContentLoaded', () => {
  /* ===== 1. Липкий header и мобильное меню ===== */
  const header = document.getElementById('header');
  const burger = document.getElementById('burger');
  const nav = document.getElementById('nav');

  const updateHeader = () => {
    header.classList.toggle('is-scrolled', window.scrollY > 30);
  };
  updateHeader();

  burger.addEventListener('click', () => {
    nav.classList.toggle('is-open');
  });

  nav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => nav.classList.remove('is-open'));
  });

  /* ===== 2. Параллакс-скроллинг на чистом JS ===== */
  const parallaxElements = document.querySelectorAll('[data-parallax]');
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let ticking = false;

  const updateParallax = () => {
    if (prefersReducedMotion) return;

    const scrollY = window.scrollY;
    const viewportHeight = window.innerHeight;
    // На мобильных уменьшаем амплитуду, чтобы всё выглядело аккуратно
    const mobileFactor = window.innerWidth < 768 ? 0.45 : 1;

    parallaxElements.forEach((el) => {
      const speed = parseFloat(el.dataset.parallax) * mobileFactor;
      const rect = el.getBoundingClientRect();

      // Для первого экрана считаем смещение от верха страницы
      if (el.closest('#hero')) {
        const offset = scrollY * speed;
        el.style.transform = `translate3d(0, ${offset.toFixed(2)}px, 0)`;
      } else {
        // Для остальных блоков — относительно центра видимой области
        const elementCenter = rect.top + rect.height / 2;
        const distanceFromCenter = elementCenter - viewportHeight / 2;
        const offset = distanceFromCenter * speed;
        el.style.transform = `translate3d(0, ${offset.toFixed(2)}px, 0)`;
      }
    });

    ticking = false;
  };

  window.addEventListener(
    'scroll',
    () => {
      updateHeader();
      if (!ticking) {
        window.requestAnimationFrame(updateParallax);
        ticking = true;
      }
    },
    { passive: true }
  );

  updateParallax();

  /* ===== 3. Плавное появление элементов при скролле ===== */
  const revealItems = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  revealItems.forEach((item) => revealObserver.observe(item));

  /* ===== 4. Интерактивные слайдеры «До / После» ===== */
  document.querySelectorAll('[data-compare]').forEach((slider) => {
    const range = slider.querySelector('.compare-range');
    const setPosition = (value) => {
      slider.style.setProperty('--pos', `${value}%`);
    };

    range.addEventListener('input', (e) => {
      setPosition(e.target.value);
    });
  });

  /* ===== 5. Фильтрация галереи ===== */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const galleryCards = document.querySelectorAll('.gallery-card');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;

      filterBtns.forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');

      galleryCards.forEach((card) => {
        const match = filter === 'all' || card.dataset.category === filter;
        card.classList.toggle('is-hidden', !match);
      });
    });
  });
});