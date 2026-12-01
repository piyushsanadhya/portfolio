/* ==========================================================================
   Piyush Sanadhya — Portfolio Interactive Logic (GSAP, Lenis, Particles)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

  // ------------------------------------------------------------------------
  // 1. Lenis Smooth Scroll + GSAP ScrollTrigger Sync
  // ------------------------------------------------------------------------
  let lenis = null;
  if (typeof Lenis !== 'undefined') {
    lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });
    gsap.ticker.lagSmoothing(0);
  }

  // Smooth scroll helper for nav links & buttons
  function scrollToSection(targetSelector) {
    const target = document.querySelector(targetSelector);
    if (!target) return;
    if (lenis) {
      lenis.scrollTo(target, { offset: -70 });
    } else {
      gsap.to(window, { duration: 1, scrollTo: { y: target, offsetY: 70 }, ease: 'power3.out' });
    }
  }

  document.querySelectorAll('[data-scroll-to]').forEach((el) => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      const target = el.getAttribute('data-scroll-to');
      scrollToSection(target);
      // Close mobile menu if open
      const mobileMenu = document.getElementById('mobile-menu');
      if (mobileMenu && !mobileMenu.classList.contains('hidden')) {
        mobileMenu.classList.add('hidden');
      }
    });
  });

  // Mobile Menu Toggle
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', () => {
      mobileMenu.classList.toggle('hidden');
    });
  }

  // ------------------------------------------------------------------------
  // 2. Scroll Progress Bar & Active Nav Highlighting
  // ------------------------------------------------------------------------
  const progressBar = document.getElementById('scroll-progress');
  window.addEventListener('scroll', () => {
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrolled = docHeight > 0 ? (window.scrollY / docHeight) * 100 : 0;
    if (progressBar) progressBar.style.width = `${scrolled}%`;
  }, { passive: true });

  const sections = document.querySelectorAll('main section[id]');
  const navLinks = document.querySelectorAll('.nav-link-item');
  sections.forEach((sec) => {
    ScrollTrigger.create({
      trigger: sec,
      start: 'top 45%',
      end: 'bottom 45%',
      onEnter: () => setActiveNav(sec.id),
      onEnterBack: () => setActiveNav(sec.id),
    });
  });

  function setActiveNav(id) {
    navLinks.forEach((link) => {
      const target = link.getAttribute('href');
      link.classList.toggle('active', target === `#${id}`);
    });
  }

  // ------------------------------------------------------------------------
  // 3. GSAP Hero & Scroll Choreography
  // ------------------------------------------------------------------------
  gsap.from('.hero-stagger', {
    y: 28,
    opacity: 0,
    duration: 0.9,
    stagger: 0.12,
    ease: 'power3.out',
    clearProps: 'transform'
  });

  // Subtle reveal for sections
  gsap.utils.toArray('.reveal-up').forEach((el) => {
    gsap.from(el, {
      scrollTrigger: {
        trigger: el,
        start: 'top 85%',
        once: true,
      },
      y: 30,
      opacity: 0,
      duration: 0.75,
      ease: 'power2.out',
      clearProps: 'transform'
    });
  });

  // Bento cards stagger
  gsap.from('.bento-card', {
    scrollTrigger: {
      trigger: '#impact',
      start: 'top 75%',
      once: true,
    },
    y: 30,
    opacity: 0,
    duration: 0.65,
    stagger: 0.08,
    ease: 'power2.out',
    clearProps: 'transform'
  });

  // Timeline items reveal
  gsap.utils.toArray('.timeline-item').forEach((item) => {
    gsap.from(item, {
      scrollTrigger: {
        trigger: item,
        start: 'top 85%',
        once: true,
      },
      x: -24,
      opacity: 0,
      duration: 0.7,
      ease: 'power2.out',
      clearProps: 'transform'
    });
  });

  // Stat Counters
  document.querySelectorAll('.stat-counter').forEach((counter) => {
    const target = parseInt(counter.getAttribute('data-target'), 10) || 0;
    const obj = { val: 0 };
    gsap.to(obj, {
      val: target,
      duration: 1.6,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: counter,
        start: 'top 90%',
        once: true,
      },
      onUpdate: () => {
        counter.textContent = Math.round(obj.val);
      }
    });
  });

  // ------------------------------------------------------------------------
  // 4. Typed.js Dynamic Role Subtitle
  // ------------------------------------------------------------------------
  if (typeof Typed !== 'undefined' && document.getElementById('typed-roles')) {
    new Typed('#typed-roles', {
      strings: [
        'Staff Software Engineer',
        'Distributed Systems &amp; .NET 10 Architect',
        'Kubernetes &amp; CI/CD Automation Builder',
        'AI-Assisted Engineering Champion',
        'Programmer | Gamer | Thinker',
      ],
      typeSpeed: 42,
      backSpeed: 24,
      backDelay: 1800,
      loop: true,
      smartBackspace: true,
    });
  }

  // ------------------------------------------------------------------------
  // 5. tsParticles Interactive Distributed-Node Network
  // ------------------------------------------------------------------------
  if (typeof tsParticles !== 'undefined' && document.getElementById('tsparticles')) {
    tsParticles.load('tsparticles', {
      fullScreen: { enable: false },
      background: { color: { value: 'transparent' } },
      fpsLimit: 60,
      interactivity: {
        events: {
          onHover: { enable: true, mode: 'grab' },
          onClick: { enable: true, mode: 'push' },
          resize: true,
        },
        modes: {
          grab: { distance: 150, links: { opacity: 0.55 } },
          push: { quantity: 2 },
        },
      },
      particles: {
        color: { value: ['#22d3ee', '#818cf8', '#34d399'] },
        links: {
          color: '#38bdf8',
          distance: 145,
          enable: true,
          opacity: 0.2,
          width: 1,
        },
        move: {
          enable: true,
          speed: 0.9,
          direction: 'none',
          random: false,
          straight: false,
          outModes: { default: 'bounce' },
        },
        number: {
          density: { enable: true, area: 900 },
          value: 48,
        },
        opacity: { value: 0.45 },
        shape: { type: 'circle' },
        size: { value: { min: 1.5, max: 3 } },
      },
      detectRetina: true,
    });
  }

  // ------------------------------------------------------------------------
  // 6. Interactive Skills Filter & Search
  // ------------------------------------------------------------------------
  const filterButtons = document.querySelectorAll('#skill-filters .filter-tab');
  const skillGroups = document.querySelectorAll('#skills-grid .skill-group');
  const skillSearch = document.getElementById('skill-search');
  let activeCategory = 'all';

  function filterSkills() {
    const query = (skillSearch ? skillSearch.value : '').trim().toLowerCase();

    skillGroups.forEach((group) => {
      const cat = group.getAttribute('data-category');
      const catMatch = activeCategory === 'all' || cat === activeCategory;
      const pills = group.querySelectorAll('.skill-pill');
      let anyPillVisible = false;

      pills.forEach((pill) => {
        const text = pill.textContent.toLowerCase();
        const textMatch = !query || text.includes(query);
        pill.style.display = textMatch ? 'inline-flex' : 'none';
        if (textMatch) anyPillVisible = true;
      });

      group.style.display = catMatch && anyPillVisible ? 'block' : 'none';
    });
  }

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterButtons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      activeCategory = btn.getAttribute('data-filter');
      filterSkills();
    });
  });

  if (skillSearch) {
    skillSearch.addEventListener('input', filterSkills);
  }

  // ------------------------------------------------------------------------
  // 7. Copy to Clipboard & Toast
  // ------------------------------------------------------------------------
  const toast = document.getElementById('toast');
  const toastMsg = document.getElementById('toast-msg');
  let toastTimeout;

  function showToast(message) {
    if (!toast || !toastMsg) return;
    toastMsg.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      toast.classList.remove('show');
    }, 2400);
  }

  async function copyText(text) {
    try {
      await navigator.clipboard.writeText(text);
      showToast(`Copied "${text}" to clipboard!`);
    } catch {
      showToast(text);
    }
  }

  document.querySelectorAll('[data-copy]').forEach((el) => {
    el.addEventListener('click', () => {
      const val = el.getAttribute('data-copy');
      if (val) copyText(val);
    });
  });

  // ------------------------------------------------------------------------
  // 8. Command Palette (Ctrl+K / Cmd+K)
  // ------------------------------------------------------------------------
  const cmdBackdrop = document.getElementById('cmd-palette-backdrop');
  const cmdInput = document.getElementById('cmd-input');
  const openCmdBtn = document.getElementById('open-cmd-palette');
  const closeCmdBtn = document.getElementById('close-cmd-palette');
  const cmdItems = document.querySelectorAll('#cmd-list .cmd-item');

  function openCmdPalette() {
    if (!cmdBackdrop) return;
    cmdBackdrop.classList.remove('hidden');
    if (cmdInput) {
      cmdInput.value = '';
      filterCmdItems('');
      setTimeout(() => cmdInput.focus(), 50);
    }
  }

  function closeCmdPalette() {
    if (!cmdBackdrop) return;
    cmdBackdrop.classList.add('hidden');
  }

  function filterCmdItems(query) {
    const q = query.trim().toLowerCase();
    cmdItems.forEach((item) => {
      const text = item.textContent.toLowerCase();
      item.style.display = !q || text.includes(q) ? 'flex' : 'none';
    });
  }

  if (openCmdBtn) openCmdBtn.addEventListener('click', openCmdPalette);
  if (closeCmdBtn) closeCmdBtn.addEventListener('click', closeCmdPalette);
  if (cmdBackdrop) {
    cmdBackdrop.addEventListener('click', (e) => {
      if (e.target === cmdBackdrop) closeCmdPalette();
    });
  }
  if (cmdInput) {
    cmdInput.addEventListener('input', (e) => filterCmdItems(e.target.value));
  }

  cmdItems.forEach((item) => {
    item.addEventListener('click', () => {
      const action = item.getAttribute('data-action');
      if (action === 'scroll') {
        const target = item.getAttribute('data-target');
        closeCmdPalette();
        scrollToSection(target);
      } else if (action === 'copy') {
        const val = item.getAttribute('data-value');
        closeCmdPalette();
        copyText(val);
      } else {
        closeCmdPalette();
      }
    });
  });

  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (cmdBackdrop && cmdBackdrop.classList.contains('hidden')) {
        openCmdPalette();
      } else {
        closeCmdPalette();
      }
    } else if (e.key === 'Escape') {
      closeCmdPalette();
    }
  });
});
