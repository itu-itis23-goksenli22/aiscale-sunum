// AI Scale App - Oto Seminer Presentation Logic

document.addEventListener('DOMContentLoaded', function() {
  // Initialize Reveal.js
  Reveal.initialize({
    autoSlide: 15000,
    autoSlideStoppable: true,
    loop: false,
    transition: 'slide',
    transitionSpeed: 'slow',
    autoAnimateEasing: 'cubic-bezier(0.25, 0.1, 0.25, 1)',
    autoAnimateDuration: 1.0,
    autoAnimateUnmatched: false,
    controls: false,
    progress: true,
    slideNumber: false,
    hash: true,
    width: 1920,
    height: 1080,
    margin: 0,
    minScale: 0.2,
    maxScale: 1.5,
    center: false,
    backgroundTransition: 'fade'
  });

  // Initialize particles
  if (typeof initParticles === 'function') {
    initParticles();
  }

  // ===== COUNTER ANIMATION =====
  function animateCounter(element) {
    const target = parseFloat(element.dataset.countTo);
    const prefix = element.dataset.prefix || '';
    const suffix = element.dataset.suffix || '';
    const duration = parseFloat(element.dataset.duration) || 2.5;

    gsap.fromTo(element,
      { innerText: 0 },
      {
        innerText: target,
        duration: duration,
        ease: 'power2.out',
        snap: { innerText: 1 },
        onUpdate: function() {
          const val = Math.round(this.targets()[0].innerText);
          element.textContent = prefix + val.toLocaleString('en-US') + suffix;
        }
      }
    );
  }

  // ===== CHECKLIST ANIMATION =====
  function animateChecklist(slide) {
    const items = slide.querySelectorAll('.check-list li');
    items.forEach((item, i) => {
      setTimeout(() => {
        item.classList.add('visible');
      }, 800 + (i * 1500));
    });
  }

  // ===== CHART INITIALIZATION =====
  let chartsInitialized = {};

  function initEarningsChart(canvas) {
    if (chartsInitialized[canvas.id]) return;
    chartsInitialized[canvas.id] = true;

    new Chart(canvas, {
      type: 'bar',
      data: {
        labels: [
          'Sipariş/Stok Otomasyon',
          'Onboarding & Faturalama',
          'Uyumluluk & Denetim',
          'Sesli AI + n8n',
          'Lead Generation'
        ],
        datasets: [{
          data: [5000, 4000, 7500, 3500, 3000],
          backgroundColor: [
            'rgba(55, 202, 55, 0.7)',
            'rgba(55, 202, 55, 0.6)',
            'rgba(55, 202, 55, 0.8)',
            'rgba(55, 202, 55, 0.55)',
            'rgba(55, 202, 55, 0.5)'
          ],
          borderColor: '#37ca37',
          borderWidth: 1,
          borderRadius: 8,
          barPercentage: 0.7
        }]
      },
      options: {
        indexAxis: 'y',
        responsive: true,
        maintainAspectRatio: false,
        animation: { duration: 2000, easing: 'easeOutQuart' },
        scales: {
          x: {
            ticks: { color: 'rgba(255,255,255,0.5)', font: { size: 14 },
              callback: function(value) { return '$' + value.toLocaleString(); }
            },
            grid: { color: 'rgba(255,255,255,0.05)' },
            max: 12000
          },
          y: {
            ticks: { color: 'rgba(255,255,255,0.8)', font: { size: 14 } },
            grid: { display: false }
          }
        },
        plugins: {
          legend: { display: false },
          tooltip: {
            callbacks: {
              label: function(ctx) {
                return '$' + ctx.raw.toLocaleString() + '+';
              }
            }
          }
        }
      }
    });
  }

  // ===== CTA FOOTER VISIBILITY =====
  const CTA_START_INDEX = 34; // Show from Dashboard slide onwards (updated after adding 4 YouTube slides)
  const ctaFooter = document.getElementById('cta-footer');

  function updateCtaFooter() {
    if (!ctaFooter) return;
    const idx = Reveal.getIndices().h;
    if (idx >= CTA_START_INDEX) {
      ctaFooter.classList.remove('cta-hidden');
    } else {
      ctaFooter.classList.add('cta-hidden');
    }
  }

  // ===== SLIDE CHANGE HANDLER =====
  Reveal.on('slidechanged', event => {
    const slide = event.currentSlide;

    // Update CTA footer visibility
    updateCtaFooter();

    // Animate counters
    const counters = slide.querySelectorAll('[data-count-to]');
    counters.forEach(counter => {
      animateCounter(counter);
    });

    // Animate checklists
    if (slide.querySelector('.check-list')) {
      animateChecklist(slide);
    }

    // Initialize charts
    const charts = slide.querySelectorAll('canvas[data-chart]');
    charts.forEach(canvas => {
      if (canvas.dataset.chart === 'earnings') {
        initEarningsChart(canvas);
      }
    });

    // Animate accent lines
    const lines = slide.querySelectorAll('.accent-line');
    lines.forEach(line => line.classList.add('animate'));

    // Price reveal animation
    const priceEl = slide.querySelector('.price-blur');
    if (priceEl) {
      setTimeout(() => {
        priceEl.classList.remove('price-blur');
        priceEl.classList.add('price-reveal');
      }, 1500);
    }
  });

  // Trigger animations for the first slide
  Reveal.on('ready', event => {
    const slide = event.currentSlide;
    const counters = slide.querySelectorAll('[data-count-to]');
    counters.forEach(counter => animateCounter(counter));

    // Check CTA footer on initial load
    updateCtaFooter();
  });
});
