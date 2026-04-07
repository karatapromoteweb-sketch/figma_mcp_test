/* ===== Scroll Reveal Animations ===== */
(function () {
  const animElements = document.querySelectorAll(
    '.anim-fade-down, .anim-slide-up, .anim-slide-right, .anim-slide-left, .anim-zoom-in, .anim-scale-in'
  );

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  animElements.forEach((el) => observer.observe(el));

  /* ===== Parallax on background images ===== */
  const parallaxSections = document.querySelectorAll(
    '.hero, .site-footer, .stride, .split__left'
  );

  function updateParallax() {
    const scrollY = window.scrollY;
    const windowH = window.innerHeight;

    parallaxSections.forEach((section) => {
      const rect = section.getBoundingClientRect();
      const sectionTop = rect.top + scrollY;
      const sectionH = rect.height;

      // Only compute when section is near viewport
      if (
        scrollY + windowH > sectionTop &&
        scrollY < sectionTop + sectionH
      ) {
        const progress =
          (scrollY + windowH - sectionTop) / (windowH + sectionH);
        const offset = (progress - 0.5) * 60; // max ±30px shift
        const img = section.querySelector(
          '.hero__bg img, .site-footer__bg img, .stride__bg img, .split__left-bg img'
        );
        if (img) {
          img.style.transform = `translateY(${offset}px) scale(1.08)`;
        }
      }
    });
  }

  /* ===== Counter animation for 30K ===== */
  function animateCounter() {
    const headings = document.querySelectorAll('.split__heading');
    headings.forEach((heading) => {
      if (heading.textContent.includes('30K')) {
        const counterObserver = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                let current = 0;
                const target = 30;
                const duration = 1500;
                const startTime = performance.now();

                function step(timestamp) {
                  const elapsed = timestamp - startTime;
                  const progress = Math.min(elapsed / duration, 1);
                  // easeOutExpo
                  const eased =
                    progress === 1
                      ? 1
                      : 1 - Math.pow(2, -10 * progress);
                  current = Math.round(eased * target);
                  heading.textContent = current + 'K Raised';

                  if (progress < 1) {
                    requestAnimationFrame(step);
                  }
                }

                requestAnimationFrame(step);
                counterObserver.unobserve(entry.target);
              }
            });
          },
          { threshold: 0.3 }
        );
        counterObserver.observe(heading);
      }
    });
  }

  animateCounter();

  /* ===== Smooth letter stagger for headline ===== */
  function staggerHeadline() {
    const headline = document.querySelector('.site-footer__headline');
    if (!headline) return;

    const text = headline.textContent;
    headline.textContent = '';
    headline.style.opacity = '1';

    text.split('').forEach((char, i) => {
      const span = document.createElement('span');
      span.textContent = char === ' ' ? '\u00A0' : char;
      span.style.display = 'inline-block';
      span.style.opacity = '0';
      span.style.transform = 'translateY(40px)';
      span.style.transition = `opacity 0.4s ease ${i * 0.03}s, transform 0.5s cubic-bezier(0.22,1,0.36,1) ${i * 0.03}s`;
      headline.appendChild(span);
    });

    const headlineObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const spans = headline.querySelectorAll('span');
            spans.forEach((span) => {
              span.style.opacity = '1';
              span.style.transform = 'translateY(0)';
            });
            headlineObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );
    headlineObserver.observe(headline);
  }

  staggerHeadline();

  /* ===== Magnetic button hover effect ===== */
  document.querySelectorAll('.btn').forEach((btn) => {
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      btn.style.transform = `translate(${x * 0.15}px, ${y * 0.15}px)`;
    });

    btn.addEventListener('mouseleave', () => {
      btn.style.transform = '';
    });
  });

  /* ===== Throttled scroll handler ===== */
  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        updateParallax();
        ticking = false;
      });
      ticking = true;
    }
  });

  // Initial parallax position
  updateParallax();
})();
