(function () {
  'use strict';

  const photos = Array.isArray(window.PORTFOLIO_PHOTOS) ? window.PORTFOLIO_PHOTOS : [];

  // Configuração de contato (edite aqui com seus dados reais quando quiser publicar)
  const CONTACT_CONFIG = {
    photographer: 'Lucas Rocha',
    email: 'lucassanrocha@gmail.com',
    instagram: 'lucasrochaphotos',
    whatsappNumber: '5511941062962' // Ex: '5511999999999'
  };

  const SERIES_META = [
    {
      id: 'newborn',
      title: 'Newborn & Família',
      subtitle: 'Newborn Ravy & Rael · Chá Revelação',
      desc: 'Delicadeza, luz natural suave e a emoção completa — da descoberta no parque aos primeiros dias de vida dos gêmeos.',
      cover: 'assets/photos/thumb/nb-01.jpg',
      featuredSpan: true
    },
    {
      id: 'esportes',
      title: 'Esporte & Ação',
      subtitle: 'Bravus Race · Acampa 2026',
      desc: 'Energia, lama, superação e luz de fim de tarde congelados no ápice do movimento.',
      cover: 'assets/photos/thumb/esp-01.jpg'
    },
    {
      id: 'eventos',
      title: 'Eventos & Adoração',
      subtitle: 'Congresso 2025 · Acampa 2026',
      desc: 'Emoção autêntica, louvor, abraços e momentos coletivos registrados com sensibilidade documental.',
      cover: 'assets/photos/thumb/evt-01.jpg'
    },
    {
      id: 'celebracoes',
      title: 'Celebrações & Retratos',
      subtitle: 'Chás · Ensaio Vitória · Família',
      desc: 'Sorrisos verdadeiros, detalhes cuidadosamente compostos e atmosfera acolhedora.',
      cover: 'assets/photos/thumb/cel-01.jpg'
    },
    {
      id: 'natureza',
      title: 'Natureza & Vida Selvagem',
      subtitle: 'ZooPark',
      desc: 'Cores vibrantes, texturas e retratos serenos da fauna em harmonia com a mata.',
      cover: 'assets/photos/thumb/nat-01.jpg'
    }
  ];

  const FILTERS = [
    { id: 'all', label: 'Todas' },
    { id: 'featured', label: 'Destaques' },
    { id: 'newborn', label: 'Newborn & Família' },
    { id: 'esportes', label: 'Esporte & Ação' },
    { id: 'eventos', label: 'Eventos & Adoração' },
    { id: 'celebracoes', label: 'Celebrações & Retratos' },
    { id: 'natureza', label: 'Natureza' }
  ];

  let activeFilter = 'all';
  let filteredPhotos = [...photos];
  let currentLightboxIndex = 0;
  let slideshowTimer = null;

  // ---------- Header & Mobile Menu ----------
  const header = document.getElementById('siteHeader');
  const menuToggle = document.getElementById('menuToggle');
  const mainNav = document.getElementById('mainNav');

  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 36);
  }, { passive: true });

  menuToggle.addEventListener('click', () => {
    const open = mainNav.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(open));
  });

  mainNav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      mainNav.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
    });
  });

  // ---------- Hero Slideshow ----------
  const heroPhotos = photos.filter(p => p.hero);
  const heroSlidesEl = document.getElementById('heroSlides');
  const heroControlsEl = document.getElementById('heroControls');
  const heroCaptionCat = document.getElementById('heroCaptionCat');
  const heroCaptionTitle = document.getElementById('heroCaptionTitle');
  const heroCaptionShoot = document.getElementById('heroCaptionShoot');
  let heroIdx = 0;
  let heroInterval = null;

  function renderHero() {
    if (!heroPhotos.length) return;
    heroSlidesEl.innerHTML = heroPhotos.map((p, i) => `
      <div class="hero-slide ${i === 0 ? 'active' : ''}" data-index="${i}">
        <img src="${p.full}" alt="${p.title} — ${p.shoot}" ${i === 0 ? 'fetchpriority="high"' : 'loading="lazy"'} />
      </div>
    `).join('');

    heroControlsEl.innerHTML = heroPhotos.map((p, i) => `
      <button class="hero-dot ${i === 0 ? 'active' : ''}" data-index="${i}" role="tab" aria-selected="${i === 0}" aria-label="Slide ${i + 1}: ${p.title}">
        <span>0${i + 1}</span>
        <span class="hero-dot-bar"></span>
      </button>
    `).join('');

    heroControlsEl.querySelectorAll('.hero-dot').forEach(btn => {
      btn.addEventListener('click', () => {
        setHeroSlide(Number(btn.dataset.index));
        restartHeroTimer();
      });
    });

    updateHeroCaption(0);
    restartHeroTimer();
  }

  function updateHeroCaption(index) {
    const p = heroPhotos[index];
    if (!p) return;
    heroCaptionCat.textContent = p.categoryLabel;
    heroCaptionTitle.textContent = p.title;
    heroCaptionShoot.textContent = `${p.shoot} · ${p.year}`;
  }

  function setHeroSlide(index) {
    heroIdx = (index + heroPhotos.length) % heroPhotos.length;
    heroSlidesEl.querySelectorAll('.hero-slide').forEach((el, i) => {
      el.classList.toggle('active', i === heroIdx);
    });
    heroControlsEl.querySelectorAll('.hero-dot').forEach((el, i) => {
      el.classList.toggle('active', i === heroIdx);
      el.setAttribute('aria-selected', String(i === heroIdx));
    });
    updateHeroCaption(heroIdx);
  }

  function restartHeroTimer() {
    if (heroInterval) clearInterval(heroInterval);
    heroInterval = setInterval(() => setHeroSlide(heroIdx + 1), 6500);
  }

  // ---------- Filters & Gallery ----------
  const filterPillsEl = document.getElementById('filterPills');
  const galleryGridEl = document.getElementById('galleryGrid');
  const showingCountEl = document.getElementById('showingCount');
  const statTotalEl = document.getElementById('statTotal');

  if (statTotalEl) statTotalEl.textContent = String(photos.length).padStart(2, '0');

  function getFilteredList(filterId) {
    if (filterId === 'all') return [...photos];
    if (filterId === 'featured') return photos.filter(p => p.featured);
    return photos.filter(p => p.category === filterId);
  }

  function renderFilterPills() {
    filterPillsEl.innerHTML = FILTERS.map(f => {
      const count = getFilteredList(f.id).length;
      return `
        <button class="filter-pill ${f.id === activeFilter ? 'active' : ''}" data-filter="${f.id}" role="tab" aria-selected="${f.id === activeFilter}">
          <span>${f.label}</span>
          <span class="pill-count">${count}</span>
        </button>
      `;
    }).join('');

    filterPillsEl.querySelectorAll('.filter-pill').forEach(btn => {
      btn.addEventListener('click', () => applyFilter(btn.dataset.filter));
    });
  }

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px 40px 0px' });

  function renderGallery() {
    filteredPhotos = getFilteredList(activeFilter);
    showingCountEl.textContent = `${filteredPhotos.length} ${filteredPhotos.length === 1 ? 'foto' : 'fotos'}`;

    galleryGridEl.innerHTML = filteredPhotos.map((p, i) => `
      <article class="photo-card" tabindex="0" data-idx="${i}" role="button" aria-label="Abrir ${p.title} em tela cheia">
        ${p.featured ? '<span class="photo-badge">Destaque</span>' : ''}
        <img src="${p.thumb}" alt="${p.title} — ${p.shoot}" width="${p.width}" height="${p.height}" loading="lazy" />
        <div class="photo-overlay">
          <span class="photo-overlay-cat">${p.categoryLabel}</span>
          <h3 class="photo-overlay-title">${p.title}</h3>
          <div class="photo-overlay-meta">
            <span>${p.shoot} · ${p.year}</span>
            <span>Ampliar ↗</span>
          </div>
        </div>
      </article>
    `).join('');

    galleryGridEl.querySelectorAll('.photo-card').forEach((card, i) => {
      card.style.transitionDelay = `${Math.min(i % 6, 5) * 45}ms`;
      revealObserver.observe(card);
      card.addEventListener('click', () => openLightbox(Number(card.dataset.idx)));
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openLightbox(Number(card.dataset.idx));
        }
      });
    });
  }

  function applyFilter(filterId, scrollToGallery = false) {
    activeFilter = filterId;
    filterPillsEl.querySelectorAll('.filter-pill').forEach(btn => {
      const isAct = btn.dataset.filter === filterId;
      btn.classList.toggle('active', isAct);
      btn.setAttribute('aria-selected', String(isAct));
    });
    renderGallery();
    if (scrollToGallery) {
      document.getElementById('galeria').scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  // Layout switcher
  document.querySelectorAll('.layout-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const mode = btn.dataset.layout;
      document.querySelectorAll('.layout-btn').forEach(b => b.classList.toggle('active', b === btn));
      galleryGridEl.classList.toggle('layout-masonry', mode === 'masonry');
      galleryGridEl.classList.toggle('layout-grid', mode === 'grid');
    });
  });

  // ---------- Series Cards ----------
  const seriesGridEl = document.getElementById('seriesGrid');
  function renderSeries() {
    seriesGridEl.innerHTML = SERIES_META.map(s => {
      const count = photos.filter(p => p.category === s.id).length;
      return `
        <article class="series-card ${s.featuredSpan ? 'series-card-wide' : ''}" data-series="${s.id}" tabindex="0" role="button" aria-label="Filtrar galeria por ${s.title}">
          <img src="${s.cover}" alt="${s.title}" loading="lazy" />
          <div class="series-card-body">
            <div class="series-card-meta">${s.subtitle} · ${count} fotos</div>
            <h3>${s.title}</h3>
            <p>${s.desc}</p>
            <span class="series-card-cta">Ver série completa →</span>
          </div>
        </article>
      `;
    }).join('');

    seriesGridEl.querySelectorAll('.series-card').forEach(card => {
      const go = () => applyFilter(card.dataset.series, true);
      card.addEventListener('click', go);
      card.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          go();
        }
      });
    });
  }

  // ---------- Lightbox ----------
  const lightbox = document.getElementById('lightbox');
  const lbImage = document.getElementById('lbImage');
  const lbCounter = document.getElementById('lbCounter');
  const lbCat = document.getElementById('lbCat');
  const lbTitle = document.getElementById('lbTitle');
  const lbShoot = document.getElementById('lbShoot');
  const lbCamera = document.getElementById('lbCamera');
  const lbExif = document.getElementById('lbExif');
  const lbOriginal = document.getElementById('lbOriginal');
  const lbSlideshow = document.getElementById('lbSlideshow');

  function updateLightboxContent() {
    const p = filteredPhotos[currentLightboxIndex];
    if (!p) return;
    lbImage.style.opacity = '0.35';
    const nextImg = new Image();
    nextImg.onload = () => {
      lbImage.src = p.full;
      lbImage.alt = `${p.title} — ${p.shoot}`;
      lbImage.style.opacity = '1';
    };
    nextImg.src = p.full;

    const cur = String(currentLightboxIndex + 1).padStart(2, '0');
    const tot = String(filteredPhotos.length).padStart(2, '0');
    lbCounter.textContent = `${cur} / ${tot}`;
    lbCat.textContent = p.categoryLabel;
    lbTitle.textContent = p.title;
    lbShoot.textContent = `${p.shoot} · ${p.year}`;
    lbCamera.textContent = p.camera || 'Canon EOS Rebel T6i';
    lbExif.textContent = p.exif || 'Edição Lightroom / Capture One';
    lbOriginal.href = p.originalFile;
  }

  function openLightbox(index) {
    currentLightboxIndex = index;
    updateLightboxContent();
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.classList.add('no-scroll');
  }

  function closeLightbox() {
    stopSlideshow();
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('no-scroll');
  }

  function stepLightbox(delta) {
    currentLightboxIndex = (currentLightboxIndex + delta + filteredPhotos.length) % filteredPhotos.length;
    updateLightboxContent();
  }

  function toggleSlideshow() {
    if (slideshowTimer) {
      stopSlideshow();
    } else {
      lbSlideshow.classList.add('playing');
      slideshowTimer = setInterval(() => stepLightbox(1), 4000);
    }
  }

  function stopSlideshow() {
    if (slideshowTimer) {
      clearInterval(slideshowTimer);
      slideshowTimer = null;
    }
    lbSlideshow.classList.remove('playing');
  }

  document.getElementById('lbClose').addEventListener('click', closeLightbox);
  document.getElementById('lightboxBackdrop').addEventListener('click', closeLightbox);
  document.getElementById('lbPrev').addEventListener('click', () => stepLightbox(-1));
  document.getElementById('lbNext').addEventListener('click', () => stepLightbox(1));
  lbSlideshow.addEventListener('click', toggleSlideshow);

  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('open')) return;
    if (e.key === 'Escape') closeLightbox();
    else if (e.key === 'ArrowRight') stepLightbox(1);
    else if (e.key === 'ArrowLeft') stepLightbox(-1);
    else if (e.key === ' ') {
      e.preventDefault();
      toggleSlideshow();
    }
  });

  // Touch swipe in lightbox
  let touchStartX = 0;
  lightbox.addEventListener('touchstart', e => { touchStartX = e.changedTouches[0].screenX; }, { passive: true });
  lightbox.addEventListener('touchend', e => {
    const dx = e.changedTouches[0].screenX - touchStartX;
    if (Math.abs(dx) > 48) stepLightbox(dx < 0 ? 1 : -1);
  }, { passive: true });

  // ---------- Contact Links & Form ----------
  const contactForm = document.getElementById('contactForm');
  const formFeedback = document.getElementById('formFeedback');
  const instagramLink = document.getElementById('instagramLink');
  const whatsappLink = document.getElementById('whatsappLink');

  if (instagramLink && CONTACT_CONFIG.instagram) {
    instagramLink.href = `https://instagram.com/${CONTACT_CONFIG.instagram.replace(/^@/, '')}`;
    instagramLink.target = '_blank';
    instagramLink.rel = 'noopener';
  }
  if (whatsappLink && CONTACT_CONFIG.whatsappNumber) {
    whatsappLink.href = `https://wa.me/${CONTACT_CONFIG.whatsappNumber}`;
    whatsappLink.target = '_blank';
    whatsappLink.rel = 'noopener';
    const valEl = whatsappLink.querySelector('.chip-value');
    if (valEl) valEl.textContent = `+${CONTACT_CONFIG.whatsappNumber}`;
  }

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('fName').value.trim();
    const type = document.getElementById('fType').value;
    const msg = document.getElementById('fMessage').value.trim();
    const fullText = `Olá Lucas! Meu nome é ${name}. Gostaria de conversar sobre um projeto de ${type}: ${msg}`;

    if (CONTACT_CONFIG.whatsappNumber) {
      window.open(`https://wa.me/${CONTACT_CONFIG.whatsappNumber}?text=${encodeURIComponent(fullText)}`, '_blank', 'noopener');
      formFeedback.textContent = 'Abrindo conversa no WhatsApp...';
    } else {
      const subject = encodeURIComponent(`Orçamento Fotografia — ${type} (${name})`);
      const body = encodeURIComponent(fullText);
      window.location.href = `mailto:${CONTACT_CONFIG.email}?subject=${subject}&body=${body}`;
      formFeedback.textContent = 'Mensagem preparada no seu aplicativo de e-mail!';
    }
  });

  document.getElementById('currentYear').textContent = String(new Date().getFullYear());

  // Init
  renderHero();
  renderFilterPills();
  renderGallery();
  renderSeries();
})();
