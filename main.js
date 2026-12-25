document.addEventListener('DOMContentLoaded', () => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ===== AUTO-HIDE EXPIRED SEASONAL TEXT =====
  // Uses local calendar date (YYYY-MM-DD) to avoid UTC timezone drift
  const now = new Date();
  document.querySelectorAll('[data-valid-through]').forEach((el) => {
    const raw = el.getAttribute('data-valid-through');
    if (!raw) return;
    const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(raw.trim());
    if (!match) return;
    const expiry = new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]), 23, 59, 59, 999);
    if (now > expiry) {
      el.hidden = true;
    }
  });

  // ===== SCROLL REVEAL ANIMATIONS =====
  const reveals = document.querySelectorAll('.reveal');
  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    reveals.forEach((el) => el.classList.add('visible'));
  } else {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -32px 0px'
    });
    reveals.forEach((el) => observer.observe(el));
  }

  // ===== NAVBAR SCROLL EFFECT =====
  const nav = document.querySelector('.nav');
  if (nav) {
    const syncNav = () => {
      nav.classList.toggle('scrolled', window.scrollY > 60);
    };
    syncNav();
    window.addEventListener('scroll', syncNav, { passive: true });
  }

  // ===== MOBILE NAV TOGGLE =====
  const toggle = document.getElementById('navToggle');
  const links = document.getElementById('navLinks');

  const closeMobileMenu = () => {
    if (!toggle || !links) return;
    links.classList.remove('mobile-open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Avaa valikko');
    toggle.querySelectorAll('span').forEach((s) => {
      s.style.transform = '';
      s.style.opacity = '';
    });
  };

  if (toggle && links) {
    toggle.addEventListener('click', () => {
      const isOpen = links.classList.toggle('mobile-open');
      toggle.setAttribute('aria-expanded', String(isOpen));
      toggle.setAttribute('aria-label', isOpen ? 'Sulje valikko' : 'Avaa valikko');
      const spans = toggle.querySelectorAll('span');
      if (isOpen) {
        spans[0].style.transform = 'rotate(45deg) translate(5px, 6px)';
        spans[1].style.opacity = '0';
        spans[2].style.transform = 'rotate(-45deg) translate(5px, -6px)';
      } else {
        spans.forEach((s) => {
          s.style.transform = '';
          s.style.opacity = '';
        });
      }
    });

    links.querySelectorAll('a').forEach((a) => {
      a.addEventListener('click', closeMobileMenu);
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && links.classList.contains('mobile-open')) {
        closeMobileMenu();
        toggle.focus();
      }
    });
  }

  // ===== SMOOTH SCROLL + AUTO-OPEN TARGET <details> =====
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const href = anchor.getAttribute('href');
      if (!href || href === '#') return;
      const target = document.querySelector(href);
      if (!target) return;
      e.preventDefault();

      const openTargetId = anchor.getAttribute('data-open-details');
      if (openTargetId) {
        const card = document.getElementById(openTargetId);
        const details = card?.querySelector('details');
        if (details) details.open = true;
      }

      const navHeight = nav ? nav.offsetHeight : 0;
      const targetPos = target.getBoundingClientRect().top + window.scrollY - navHeight - 16;
      window.scrollTo({
        top: Math.max(0, targetPos),
        behavior: prefersReducedMotion ? 'auto' : 'smooth'
      });
    });
  });

  // ===== HERO PARALLAX (subtle, disabled when reduced motion is preferred) =====
  const heroBg = document.querySelector('.hero-bg');
  if (heroBg && !prefersReducedMotion) {
    window.addEventListener('scroll', () => {
      const scroll = window.scrollY;
      if (scroll < window.innerHeight) {
        heroBg.style.transform = `translateY(${scroll * 0.25}px)`;
      }
    }, { passive: true });
  }

  // ===== STAT COUNTER ANIMATION =====
  const statNumbers = document.querySelectorAll('.stat-number');
  if (!prefersReducedMotion && 'IntersectionObserver' in window) {
    const statObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = parseInt(el.dataset.count || '0', 10);
        const suffix = el.dataset.suffix || '';
        let current = 0;
        const increment = Math.max(1, Math.ceil(target / 35));
        const timer = setInterval(() => {
          current += increment;
          if (current >= target) {
            current = target;
            clearInterval(timer);
          }
          el.textContent = String(current) + suffix;
        }, 28);
        statObserver.unobserve(el);
      });
    }, { threshold: 0.4 });
    statNumbers.forEach((el) => statObserver.observe(el));
  }

  // ===== ACTIVE NAV LINK HIGHLIGHT =====
  const sections = document.querySelectorAll('main section[id]');
  const navAnchors = document.querySelectorAll('.nav-links a');
  if ('IntersectionObserver' in window && sections.length && navAnchors.length) {
    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.getAttribute('id');
        navAnchors.forEach((a) => {
          a.classList.toggle('active', a.getAttribute('href') === `#${id}`);
        });
      });
    }, { threshold: 0.25, rootMargin: '-80px 0px -50% 0px' });
    sections.forEach((s) => sectionObserver.observe(s));
  }

  // ===== 1-CLICK SHARE / COPY HELPERS =====
  const copyStatus = document.getElementById('copy-status');
  let statusTimer;
  const setStatus = (msg) => {
    if (!copyStatus) return;
    copyStatus.textContent = msg;
    clearTimeout(statusTimer);
    statusTimer = setTimeout(() => {
      copyStatus.textContent = '';
    }, 3500);
  };

  const colleaguePitch =
    'Luotettava Diakin sairaanhoitajaopiskelija (130 op, LOVe-lupa, Apotti hallussa). ' +
    'Rauhallinen ja oma-aloitteinen vuorokaveri, joka huomaa arjen pullonkaulat ja auttaa tekemään työstä sujuvampaa — ' +
    'etsii nyt sijaisuuksia ikääntyneiden hoidosta. Portfolio: https://sharktal.github.io/sairaanhoitaja-portfolio/';

  const fallbackAiSummary =
    '# Liutao Gao — Sairaanhoitajaopiskelija (Diak AMK, 130/210 op 12/2026)\n\n' +
    '- Nimike: sairaanhoitajaopiskelija (ei vielä laillistettu sairaanhoitaja).\n' +
    '- Pätevyydet: LOVe-lääkelupa, Apotti, 5 kliinistä harjoittelua (HUS, Attendo Vuoripirtti, Helsingin seniorisäätiö), IT-tradenomi (Haaga-Helia), Azure AI Engineer Associate.\n' +
    '- Rajaukset: MedicineAI on opiskelijaprototyyppi (ei lääkinnällinen laite). Attendon puhekirjauksen tuotantosovellus on Attendon omaa tuotantoa. Tarvikejärjestelmä testattu 7.8.2026 (ei vielä pilotissa). DomaCare on opiskelijaprototyyppi kuvitteellisella datalla.\n' +
    '- Lisätiedot: https://sharktal.github.io/sairaanhoitaja-portfolio/llms.txt';

  document.getElementById('copy-colleague-btn')?.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(colleaguePitch);
      setStatus('Esittely kopioitu leikepöydälle!');
    } catch {
      setStatus('Kopiointi ei onnistunut tässä selaimessa.');
    }
  });

  document.getElementById('copy-ai-btn')?.addEventListener('click', async () => {
    try {
      let md = '';
      try {
        const res = await fetch('./llms.txt');
        if (res.ok) md = await res.text();
      } catch {
        // Fallback when opened via file:// without a local HTTP server
      }
      const payload =
        'Arvioi tämän ehdokkaan sopivuus tehtävään alla olevien faktojen ja rajausten pohjalta:\n\n' +
        (md || fallbackAiSummary);
      await navigator.clipboard.writeText(payload);
      setStatus('AI-tiivistelmä (llms.txt) kopioitu!');
    } catch {
      setStatus('Kopiointi ei onnistunut — avaa llms.txt suoraan.');
    }
  });
});
