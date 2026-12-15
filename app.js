/* =========================================================
   KRISH KAPOOR — INTERACTIVE PORTFOLIO SCRIPT
   All content sourced faithfully from Canva Portfolio (DAHdyM-_x54)
   ========================================================= */

(() => {
  'use strict';

  // -------------------------------------------------------
  // DATA: PAST EXPERIENCES (Pages 7 - 16)
  // -------------------------------------------------------
  const EXPERIENCES = [
    {
      id: 'travis-scott',
      title: 'Travis Scott — Circus Maximus',
      subtitle: 'International India Show',
      category: 'global',
      catLabel: 'Tours & Global',
      image: 'assets/images/travis.jpg',
      summary:
        'Successfully managed the India show of international superstar Travis Scott, delivering seamless on-ground execution, efficient event operations, and a world-class live entertainment experience.',
      highlights: ['On-Ground Execution', 'Event Operations', 'Stadium Scale', 'International Artist']
    },
    {
      id: 'diljit-dosanjh',
      title: 'Aura India Tour – Diljit Dosanjh',
      subtitle: 'Delhi Leg • Help Desk & Volunteer Operations',
      category: 'punjabi-bolly',
      catLabel: 'Tours & Global',
      image: 'assets/images/diljit.jpg',
      summary:
        "Led the Delhi leg's help desk operations, managing the complete volunteer team and overseeing attendee assistance and on-ground coordination.",
      highlights: ['Delhi Leg', 'Help Desk Operations', 'Volunteer Team Lead', 'Attendee Assistance']
    },
    {
      id: 'karan-aujla',
      title: 'P-Pop Culture – Karan Aujla',
      subtitle: 'Concert Bar Operations & Manpower',
      category: 'punjabi-bolly',
      catLabel: 'Bollywood & Punjabi',
      image: 'assets/images/karan.jpg',
      summary:
        'Managed bar operations and manpower for Karan Aujla’s P-Pop Culture concert. Oversaw on-ground coordination and ensured smooth execution of bar services.',
      highlights: ['Bar Operations', 'Manpower Management', 'On-Ground Coordination', 'Concert Execution']
    },
    {
      id: 'bwf',
      title: 'BWF World Badminton Championship 2026',
      subtitle: 'End-to-End F&B Operations • BAI Coordination',
      category: 'sports-auto',
      catLabel: 'Sports & Lifestyle',
      image: 'assets/images/bwf.jpg',
      summary:
        'Led end-to-end Food & Beverage operations, including inventory management, stock movement, coordination with the BAI team, and on-ground execution.',
      highlights: ['End-to-End F&B Ops', 'Inventory Management', 'Stock Movement', 'BAI Team Coordination']
    },
    {
      id: 'guru-randhawa',
      title: 'Sirra Era Live – Guru Randhawa Tour',
      subtitle: 'Brand Activation • xtreempro Energy Drink',
      category: 'punjabi-bolly',
      catLabel: 'Bollywood & Punjabi',
      image: 'assets/images/guru.jpg',
      summary:
        'Integrated xtreempro Energy Drink as an Energy Drink partner and managed all hydration and energy drink counters across the event. Oversaw counter operations, manpower, and brand visibility to ensure seamless execution.',
      highlights: ['xtreempro Energy Drink', 'Hydration & Energy Counters', 'Counter Operations', 'Brand Visibility']
    },
    {
      id: 'virat-karan',
      title: 'One8 Premier — Virat × Karan',
      subtitle: 'Cricket Royalty Meets Live Music',
      category: 'sports-auto',
      catLabel: 'Sports & Lifestyle',
      image: 'assets/images/virat.jpg',
      summary:
        'Co-executed the high-profile One8 Premier crossover event featuring Virat Kohli and Karan Aujla — uniting sports, lifestyle, and live performance.',
      highlights: ['Virat Kohli × Karan Aujla', 'VIP Hospitality', 'Brand Synergy', 'Premier Launch']
    },
    {
      id: 'whipmantra',
      title: 'Whipmantra 4.0',
      subtitle: 'F&B Buyout Partnership & Manpower',
      category: 'sports-auto',
      catLabel: 'Sports & Lifestyle',
      image: 'assets/images/whipmantra.jpg',
      summary:
        "Closed the complete F&B buyout partnership with the event's food and beverage partner. Supported operational execution and managed manpower deployment.",
      highlights: ['F&B Buyout Partnership', 'Operational Execution', 'Manpower Deployment', 'Automotive Lifestyle']
    },
    {
      id: 'desi-hiphop',
      title: 'Desi Hip-Hop',
      subtitle: 'Live Underground & Mainstream Showcase',
      category: 'hiphop',
      catLabel: 'Hip-Hop',
      image: 'assets/images/desi-hiphop.jpg',
      summary:
        'Curated and executed explosive Desi Hip-Hop concerts bringing together top Indian rap talent, stage production, and electric crowd energy.',
      highlights: ['Desi Hip-Hop', 'Artist Lineup', 'Stage Lighting', 'Youth Culture']
    },
    {
      id: 'bollywood-artists',
      title: 'Bollywood Artists',
      subtitle: 'Iconic Live Playback & Concert Roster',
      category: 'punjabi-bolly',
      catLabel: 'Bollywood & Punjabi',
      image: 'assets/images/bollywood.jpg',
      summary:
        'Collaborated with renowned Bollywood artists including Vishal-Shekhar, Ankit Tiwari, Javed Ali, Himesh Reshammiya, Jubin Nautiyal, Salim-Sulaiman, Mithoon, Shaan, Shreya Ghoshal, and Sonu Nigam, delivering seamless event execution and memorable live entertainment experiences.',
      highlights: ['Vishal-Shekhar', 'Sonu Nigam', 'Shreya Ghoshal', 'Jubin Nautiyal', 'Salim-Sulaiman', 'Mithoon']
    },
    {
      id: 'punjabi-music',
      title: 'Punjabi Music Icons',
      subtitle: 'Chart-Topping Live Concerts',
      category: 'punjabi-bolly',
      catLabel: 'Bollywood & Punjabi',
      image: 'assets/images/punjabi.jpg',
      summary:
        'Worked with leading Punjabi music artists including Yo Yo Honey Singh, AP Dhillon, Talwiinder, Jasmine Sandlas, Mika Singh, Maninder Buttar, Ammy Virk, Garry Sandhu, and many more, delivering exceptional live event experiences with seamless on-ground execution.',
      highlights: ['Yo Yo Honey Singh', 'AP Dhillon', 'Talwiinder', 'Jasmine Sandlas', 'Ammy Virk', 'Mika Singh']
    }
  ];

  // -------------------------------------------------------
  // DATA: BRANDS (Pages 5 & 6)
  // -------------------------------------------------------
  const BRANDS = [
    // F&B & QSR (Page 5)
    { name: 'Amul', cat: 'fb', label: 'F&B', logo: 'assets/brands/amul.png', tone: 'dark' },
    { name: 'Mother Dairy', cat: 'fb', label: 'F&B', logo: 'assets/brands/mother-dairy.png', tone: 'light' },
    { name: 'Starbucks', cat: 'fb', label: 'Cafe', logo: 'assets/brands/starbucks.png', tone: 'dark' },
    { name: "Caleb's Coffee", cat: 'fb', label: 'Cafe', logo: 'assets/brands/calebs-coffee.png', tone: 'dark' },
    { name: 'Wow! China', cat: 'fb', label: 'QSR', logo: 'assets/brands/wow-china.png', tone: 'dark' },
    { name: 'Wow! Momo', cat: 'fb', label: 'QSR', logo: 'assets/brands/wow-momo.png', tone: 'dark' },
    { name: 'Taco Bell', cat: 'fb', label: 'QSR', logo: 'assets/brands/taco-bell.png', tone: 'dark' },
    { name: 'Subway', cat: 'fb', label: 'QSR', logo: 'assets/brands/subway.png', tone: 'dark' },
    { name: 'California Burrito', cat: 'fb', label: 'QSR', logo: 'assets/brands/california-burrito.png', tone: 'dark' },
    { name: 'Popeyes', cat: 'fb', label: 'QSR', logo: 'assets/brands/popeyes.png', tone: 'dark' },
    { name: 'Pizza Hut', cat: 'fb', label: 'QSR', logo: 'assets/brands/pizza-hut.png', tone: 'light' },
    { name: 'Burger King', cat: 'fb', label: 'QSR', logo: 'assets/brands/burger-king.png', tone: 'dark' },
    { name: "Domino's", cat: 'fb', label: 'QSR', logo: 'assets/brands/dominos.png', tone: 'dark' },
    { name: "McDonald's", cat: 'fb', label: 'QSR', logo: 'assets/brands/mcdonalds.png', tone: 'light' },
    { name: "Nirula's", cat: 'fb', label: 'F&B', logo: 'assets/brands/nirulas.png', tone: 'dark' },
    { name: 'Maggi', cat: 'fb', label: 'FMCG', logo: 'assets/brands/maggi.png', tone: 'dark' },
    { name: "Hong's Kitchen", cat: 'fb', label: 'QSR', logo: 'assets/brands/hongs-kitchen.png', tone: 'dark' },
    { name: 'KFC', cat: 'fb', label: 'QSR', logo: 'assets/brands/kfc.png', tone: 'light' },
    { name: "Dunkin'", cat: 'fb', label: 'Cafe', logo: 'assets/brands/dunkin.png', tone: 'dark' },
    // Beverage, Tech & Consumer (Page 6)
    { name: 'Coca-Cola', cat: 'consumer', label: 'Beverage', logo: 'assets/brands/coca-cola.png', tone: 'light' },
    { name: 'Campa', cat: 'consumer', label: 'Beverage', logo: 'assets/brands/campa.png', tone: 'light' },
    { name: 'Red Bull', cat: 'consumer', label: 'Energy', logo: 'assets/brands/red-bull.png', tone: 'light' },
    { name: 'Monster Energy', cat: 'consumer', label: 'Energy', logo: 'assets/brands/monster-energy.png', tone: 'dark' },
    { name: 'Pepsi', cat: 'consumer', label: 'Beverage', logo: 'assets/brands/pepsi.png', tone: 'light' },
    { name: 'Dell', cat: 'consumer', label: 'Tech', logo: 'assets/brands/dell.png', tone: 'light' },
    { name: 'iQOO', cat: 'consumer', label: 'Tech', logo: 'assets/brands/iqoo.png', tone: 'dark' },
    { name: 'Digitek', cat: 'consumer', label: 'Tech', logo: 'assets/brands/digitek.png', tone: 'light' },
    { name: 'Lenovo', cat: 'consumer', label: 'Tech', logo: 'assets/brands/lenovo.png', tone: 'light' },
    { name: 'Max Protein', cat: 'consumer', label: 'Nutrition', logo: 'assets/brands/max-protein.png', tone: 'light' },
    { name: 'Perfetti Van Melle', cat: 'consumer', label: 'FMCG', logo: 'assets/brands/perfetti.png', tone: 'light' },
    { name: 'Physics Wallah (PW)', cat: 'consumer', label: 'EdTech', logo: 'assets/brands/pw.png', tone: 'light' },
    { name: 'VLCC', cat: 'consumer', label: 'Wellness', logo: 'assets/brands/vlcc.png', tone: 'light' },
    { name: 'Realme', cat: 'consumer', label: 'Tech', logo: 'assets/brands/realme.png', tone: 'light' }
  ];

  // -------------------------------------------------------
  // 1. STAGE PARTICLE CANVAS
  // -------------------------------------------------------
  function initHeroCanvas() {
    const canvas = document.getElementById('heroCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = canvas.parentElement.offsetHeight || window.innerHeight);

    const colors = ['rgba(216, 248, 41, 0.55)', 'rgba(96, 168, 229, 0.55)', 'rgba(255, 59, 142, 0.45)'];
    const particles = Array.from({ length: 48 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 2.2 + 0.8,
      vx: (Math.random() - 0.5) * 0.35,
      vy: -Math.random() * 0.45 - 0.15,
      color: colors[Math.floor(Math.random() * colors.length)]
    }));

    window.addEventListener('resize', () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = canvas.parentElement.offsetHeight || window.innerHeight;
    });

    function animate() {
      ctx.clearRect(0, 0, width, height);
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.y < -10) {
          p.y = height + 10;
          p.x = Math.random() * width;
        }
        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.fill();
      }
      requestAnimationFrame(animate);
    }
    animate();
  }

  // -------------------------------------------------------
  // 2. SPOTLIGHT CURSOR + MAGNETIC + 3D PORTRAIT TILT
  // -------------------------------------------------------
  function initPointerFX() {
    const glow = document.getElementById('cursorGlow');
    if (glow && window.matchMedia('(pointer: fine)').matches) {
      window.addEventListener('mousemove', (e) => {
        glow.style.opacity = '1';
        glow.style.left = `${e.clientX}px`;
        glow.style.top = `${e.clientY}px`;
      });
    }

    const portrait = document.getElementById('portraitCard');
    if (portrait && window.matchMedia('(pointer: fine)').matches) {
      portrait.addEventListener('mousemove', (e) => {
        const rect = portrait.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        portrait.style.transform = `rotateY(${x * 12}deg) rotateX(${-y * 10}deg)`;
      });
      portrait.addEventListener('mouseleave', () => {
        portrait.style.transform = 'rotateY(0deg) rotateX(0deg)';
      });
    }

    document.querySelectorAll('.magnetic').forEach((el) => {
      el.addEventListener('mousemove', (e) => {
        const rect = el.getBoundingClientRect();
        const x = (e.clientX - rect.left - rect.width / 2) * 0.16;
        const y = (e.clientY - rect.top - rect.height / 2) * 0.16;
        el.style.transform = `translate(${x}px, ${y}px)`;
      });
      el.addEventListener('mouseleave', () => {
        el.style.transform = '';
      });
    });
  }

  // -------------------------------------------------------
  // 3. TYPING ROLE CYCLER
  // -------------------------------------------------------
  function initTypingRole() {
    const el = document.getElementById('typingRole');
    if (!el) return;
    const roles = [
      'Live Entertainment & Tours',
      'Brand Activations & Sponsorships',
      'Social Media & Content Strategy',
      'Artist & Celebrity Management',
      'End-to-End Event Execution'
    ];
    let idx = 0;
    let charIdx = roles[0].length;
    let deleting = true;

    function tick() {
      const current = roles[idx];
      if (!deleting) {
        charIdx++;
        el.textContent = current.slice(0, charIdx);
        if (charIdx === current.length) {
          deleting = true;
          setTimeout(tick, 1800);
          return;
        }
        setTimeout(tick, 48);
      } else {
        charIdx--;
        el.textContent = current.slice(0, charIdx);
        if (charIdx === 0) {
          deleting = false;
          idx = (idx + 1) % roles.length;
          setTimeout(tick, 320);
          return;
        }
        setTimeout(tick, 26);
      }
    }
    setTimeout(tick, 2000);
  }

  // -------------------------------------------------------
  // 4. SCROLL PROGRESS, NAVBAR & REVEAL + COUNTERS
  // -------------------------------------------------------
  function initScrollAndCounters() {
    const progressBar = document.getElementById('scrollProgress');
    const navbar = document.getElementById('navbar');

    window.addEventListener('scroll', () => {
      const scrollTop = window.scrollY;
      const docH = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docH > 0 ? (scrollTop / docH) * 100 : 0;
      if (progressBar) progressBar.style.width = `${pct}%`;
      if (navbar) navbar.classList.toggle('scrolled', scrollTop > 40);
    }, { passive: true });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            entry.target.querySelectorAll('.counter').forEach(animateCounter);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14 }
    );

    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

    // Active nav link highlight
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    const navObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            navLinks.forEach((lnk) => {
              lnk.classList.toggle('active', lnk.getAttribute('href') === `#${id}`);
            });
          }
        });
      },
      { rootMargin: '-40% 0px -50% 0px' }
    );
    sections.forEach((s) => navObs.observe(s));
  }

  function animateCounter(el) {
    if (el.dataset.done) return;
    el.dataset.done = '1';
    const target = Number(el.dataset.target || 0);
    const duration = 1200;
    const start = performance.now();

    function frame(now) {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(eased * target);
      if (p < 1) requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  // -------------------------------------------------------
  // 5. MOBILE MENU
  // -------------------------------------------------------
  function initMobileMenu() {
    const btn = document.getElementById('menuToggle');
    const drawer = document.getElementById('mobileDrawer');
    if (!btn || !drawer) return;

    btn.addEventListener('click', () => {
      const open = drawer.classList.toggle('open');
      btn.classList.toggle('open', open);
      btn.setAttribute('aria-expanded', String(open));
    });

    drawer.querySelectorAll('a').forEach((a) => {
      a.addEventListener('click', () => {
        drawer.classList.remove('open');
        btn.classList.remove('open');
        btn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // -------------------------------------------------------
  // 6. SKILLS TABS
  // -------------------------------------------------------
  function initSkillsTabs() {
    const tabs = document.querySelectorAll('[data-skill-tab]');
    const panels = document.querySelectorAll('.skill-panel');
    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        const key = tab.dataset.skillTab;
        tabs.forEach((t) => {
          t.classList.toggle('active', t === tab);
          t.setAttribute('aria-selected', String(t === tab));
        });
        panels.forEach((p) => p.classList.toggle('active', p.id === `panel-${key}`));
      });
    });
  }

  // -------------------------------------------------------
  // DATA: ABOUT PHOTO GALLERY
  // -------------------------------------------------------
  const ABOUT_PHOTOS = [
    {
      title: 'Main Stage Production',
      subtitle: 'Live Concert & Crowd Operations',
      catLabel: 'Live Stage',
      image: 'assets/images/about-stage.webp',
      summary:
        'Leading on-ground execution and live stage operations in front of thousands of festival attendees.',
      highlights: ['Main Stage', 'Live Crowd', 'Event Ops', 'Production']
    },
    {
      title: 'Navantra Speaker Session',
      subtitle: 'College President • USAR, GGSIPU EDC',
      catLabel: 'GGSIPU EDC',
      image: 'assets/images/about-event.jpg',
      summary:
        'Moderating and leading flagship campus speaker sessions as College President of the University School of Automation and Robotics (USAR), GGSIPU East Delhi Campus.',
      highlights: ['College President', 'USAR', 'GGSIPU EDC', 'Campus Leadership']
    },
    {
      title: 'BWF World Badminton Championship 2026',
      subtitle: 'New Delhi 2026 • End-to-End F&B Lead',
      catLabel: 'Championship',
      image: 'assets/images/about-bwf.jpg',
      summary:
        'On-ground at the BWF World Badminton Championships New Delhi 2026, leading end-to-end Food & Beverage operations, inventory movement, and BAI team coordination.',
      highlights: ['BWF 2026', 'New Delhi', 'F&B Operations', 'BAI Coordination']
    },
    {
      title: 'Oracle Red Bull Racing Showcase',
      subtitle: 'Brand Partnerships & Night Activations',
      catLabel: 'Brand Activation',
      image: 'assets/images/about-redbull-f1.jpg',
      summary:
        'Collaborating around high-impact experiential brand showcases including Red Bull Racing live vehicle displays.',
      highlights: ['Red Bull Racing', 'Experiential', 'Brand Activation']
    },
    {
      title: 'Festival Backstage & Crew',
      subtitle: 'Behind the Scenes Execution',
      catLabel: 'On-Ground',
      image: 'assets/images/about-backstage.jpg',
      summary:
        'Managing backstage coordination, artist hospitality, and on-ground crew execution during multi-artist live events.',
      highlights: ['Backstage Ops', 'Team Coordination', 'Live Festivals']
    }
  ];

  // -------------------------------------------------------
  // 7. EXPERIENCES GRID + FILTER + MODAL LIGHTBOX
  // -------------------------------------------------------
  let currentFiltered = [...EXPERIENCES];
  let modalItems = [...EXPERIENCES];
  let activeModalIdx = 0;

  function renderExperiences(filterKey = 'all') {
    const grid = document.getElementById('experienceGrid');
    if (!grid) return;

    currentFiltered =
      filterKey === 'all'
        ? [...EXPERIENCES]
        : EXPERIENCES.filter((item) => item.category === filterKey);

    grid.innerHTML = currentFiltered
      .map(
        (item, idx) => `
      <article class="exp-card" tabindex="0" data-exp-idx="${idx}" aria-label="Open details for ${item.title}">
        <div class="exp-media">
          <span class="exp-cat-pill">${item.catLabel}</span>
          <img src="${item.image}" alt="${item.title}" loading="lazy" />
        </div>
        <div class="exp-body">
          <span class="exp-subtitle">${item.subtitle}</span>
          <h3 class="exp-title">${item.title}</h3>
          <p class="exp-summary">${item.summary}</p>
          <div class="exp-footer">
            <span>Inspect Show Details</span>
            <span>&rarr;</span>
          </div>
        </div>
      </article>`
      )
      .join('');

    grid.querySelectorAll('.exp-card').forEach((card) => {
      card.addEventListener('click', () => openModal(Number(card.dataset.expIdx), currentFiltered));
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openModal(Number(card.dataset.expIdx), currentFiltered);
        }
      });
    });
  }

  function initAboutGallery() {
    document.querySelectorAll('#aboutGallery .about-photo-card').forEach((card) => {
      card.addEventListener('click', () => {
        openModal(Number(card.dataset.aboutIdx), ABOUT_PHOTOS);
      });
    });
  }

  function initExperienceFilters() {
    const btns = document.querySelectorAll('.filter-btn');
    btns.forEach((btn) => {
      btn.addEventListener('click', () => {
        btns.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        renderExperiences(btn.dataset.filter);
      });
    });
    renderExperiences('all');
  }

  function openModal(idx, list = modalItems) {
    const modal = document.getElementById('showModal');
    if (!modal || !list.length) return;
    modalItems = list;
    activeModalIdx = (idx + modalItems.length) % modalItems.length;
    const item = modalItems[activeModalIdx];

    document.getElementById('modalImg').src = item.image;
    document.getElementById('modalImg').alt = item.title;
    document.getElementById('modalCat').textContent = item.catLabel;
    document.getElementById('modalTitle').textContent = item.title;
    document.getElementById('modalSubtitle').textContent = item.subtitle;
    document.getElementById('modalDesc').textContent = item.summary;
    document.getElementById('modalHighlights').innerHTML = item.highlights
      .map((h) => `<span>${h}</span>`)
      .join('');
    document.getElementById('modalCounter').textContent = `${activeModalIdx + 1} / ${modalItems.length}`;

    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    const modal = document.getElementById('showModal');
    if (!modal) return;
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  function initModalControls() {
    const modal = document.getElementById('showModal');
    document.getElementById('modalClose')?.addEventListener('click', closeModal);
    document.getElementById('modalPrev')?.addEventListener('click', () => openModal(activeModalIdx - 1));
    document.getElementById('modalNext')?.addEventListener('click', () => openModal(activeModalIdx + 1));

    modal?.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });

    window.addEventListener('keydown', (e) => {
      if (!modal?.classList.contains('open')) return;
      if (e.key === 'Escape') closeModal();
      if (e.key === 'ArrowLeft') openModal(activeModalIdx - 1);
      if (e.key === 'ArrowRight') openModal(activeModalIdx + 1);
    });
  }

  // -------------------------------------------------------
  // 8. BRANDS MARQUEE & FILTER GRID
  // -------------------------------------------------------
  function initBrands() {
    const row1 = document.getElementById('marqueeRow1');
    const row2 = document.getElementById('marqueeRow2');
    const grid = document.getElementById('brandGrid');

    const fb = BRANDS.filter((b) => b.cat === 'fb');
    const consumer = BRANDS.filter((b) => b.cat === 'consumer');

    if (row1) {
      const items = [...fb, ...fb];
      row1.innerHTML = items
        .map(
          (b) => `
          <div class="brand-chip-marquee tone-${b.tone}" title="${b.name}">
            <img src="${b.logo}" alt="${b.name} logo" loading="lazy" />
          </div>`
        )
        .join('');
    }
    if (row2) {
      const items = [...consumer, ...consumer];
      row2.innerHTML = items
        .map(
          (b) => `
          <div class="brand-chip-marquee accent-gold tone-${b.tone}" title="${b.name}">
            <img src="${b.logo}" alt="${b.name} logo" loading="lazy" />
          </div>`
        )
        .join('');
    }

    function renderGrid(cat = 'all') {
      if (!grid) return;
      const list = cat === 'all' ? BRANDS : BRANDS.filter((b) => b.cat === cat);
      grid.innerHTML = list
        .map(
          (b) => `
          <div class="brand-logo-card">
            <div class="brand-logo-box tone-${b.tone}">
              <img src="${b.logo}" alt="${b.name} logo" loading="lazy" />
            </div>
            <div class="brand-logo-meta">
              <span class="brand-logo-name">${b.name}</span>
              <small>${b.label}</small>
            </div>
          </div>`
        )
        .join('');
    }

    document.querySelectorAll('.brand-filter').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.brand-filter').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        renderGrid(btn.dataset.brandCat);
      });
    });

    renderGrid('all');
  }

  // -------------------------------------------------------
  // 9. COPY TO CLIPBOARD + PROJECT BRIEF BUILDER + TOAST
  // -------------------------------------------------------
  let toastTimer = null;
  function showToast(msg) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2500);
  }

  function initContact() {
    document.querySelectorAll('.copy-btn[data-copy]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const text = btn.dataset.copy;
        try {
          await navigator.clipboard.writeText(text);
          showToast(`Copied: ${text}`);
        } catch {
          showToast(`Copy: ${text}`);
        }
      });
    });

    const pills = document.querySelectorAll('#inquiryPills .type-pill');
    const typeInput = document.getElementById('inquiryType');
    pills.forEach((pill) => {
      pill.addEventListener('click', () => {
        pills.forEach((p) => p.classList.remove('active'));
        pill.classList.add('active');
        if (typeInput) typeInput.value = pill.dataset.val;
      });
    });

    const form = document.getElementById('inquiryForm');
    const copyBriefBtn = document.getElementById('copyBriefBtn');

    function buildBriefText() {
      const type = typeInput?.value || 'Collaboration';
      const name = document.getElementById('senderName')?.value.trim() || 'Prospective Partner';
      const msg = document.getElementById('senderMessage')?.value.trim() || '';
      return {
        subject: `[${type}] Collaboration Inquiry — ${name}`,
        body: `Hi Krish,\n\nI'd love to collaborate regarding: ${type}\n\nName / Brand: ${name}\n\nBrief:\n${msg}\n\nLooking forward to connecting!`
      };
    }

    form?.addEventListener('submit', (e) => {
      e.preventDefault();
      const { subject, body } = buildBriefText();
      window.location.href = `mailto:kapoorkrish0711@gmail.com?subject=${encodeURIComponent(
        subject
      )}&body=${encodeURIComponent(body)}`;
      showToast('Opening your email client with the brief!');
    });

    copyBriefBtn?.addEventListener('click', async () => {
      const { subject, body } = buildBriefText();
      const full = `${subject}\n\n${body}`;
      try {
        await navigator.clipboard.writeText(full);
        showToast('Inquiry brief copied to clipboard!');
      } catch {
        showToast('Ready to paste your brief!');
      }
    });

    const yr = document.getElementById('yearNow');
    if (yr) yr.textContent = new Date().getFullYear();
  }

  // -------------------------------------------------------
  // BOOT
  // -------------------------------------------------------
  document.addEventListener('DOMContentLoaded', () => {
    initHeroCanvas();
    initPointerFX();
    initTypingRole();
    initScrollAndCounters();
    initMobileMenu();
    initSkillsTabs();
    initAboutGallery();
    initExperienceFilters();
    initModalControls();
    initBrands();
    initContact();
  });
})();
