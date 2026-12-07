document.addEventListener('DOMContentLoaded', () => {

  // ==========================================================================
  // 1. Initialize Lucide Icons
  // ==========================================================================
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }

  // ==========================================================================
  // Background Video Force Play Logic
  // ==========================================================================
  const bgVideo = document.querySelector('.background-video');
  if (bgVideo) {
    const playVideo = () => {
      bgVideo.play().catch(err => {
        console.log('Autoplay prevented or video loading. Retrying on user interaction...', err);
      });
    };

    playVideo();
    document.addEventListener('click', playVideo, { once: true });
    document.addEventListener('touchstart', playVideo, { once: true });
  }

  // ==========================================================================
  // 2. Lenis Smooth Scroll Initialization
  // ==========================================================================
  let lenis;
  if (typeof Lenis !== 'undefined') {
    lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      direction: 'vertical',
      gestureDirection: 'vertical',
      smooth: true,
      mouseMultiplier: 1,
      smoothTouch: false,
      touchMultiplier: 2,
      infinite: false,
    });

    if (typeof ScrollTrigger !== 'undefined') {
      lenis.on('scroll', ScrollTrigger.update);
    }

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);
  }

  // ==========================================================================
  // 3. Header & Floating CTA Scroll Effects
  // ==========================================================================
  const header = document.getElementById('header');
  const floatingCta = document.getElementById('floating-cta');
  const mobileCtaBar = document.getElementById('mobile-cta-bar');

  function handleScroll() {
    const scrollY = window.scrollY;

    if (header) {
      if (scrollY > 80) {
        header.classList.add('scrolled');
        header.classList.remove('py-6');
        header.classList.add('py-4');
      } else {
        header.classList.remove('scrolled');
        header.classList.remove('py-4');
        header.classList.add('py-6');
      }
    }

    if (scrollY > 400) {
      if (floatingCta) {
        floatingCta.classList.remove('opacity-0', 'translate-y-4', 'pointer-events-none');
        floatingCta.classList.add('opacity-100', 'translate-y-0');
      }
      if (mobileCtaBar) {
        mobileCtaBar.classList.remove('translate-y-full');
        mobileCtaBar.classList.add('translate-y-0');
      }
    } else {
      if (floatingCta) {
        floatingCta.classList.add('opacity-0', 'translate-y-4', 'pointer-events-none');
        floatingCta.classList.remove('opacity-100', 'translate-y-0');
      }
      if (mobileCtaBar) {
        mobileCtaBar.classList.add('translate-y-full');
        mobileCtaBar.classList.remove('translate-y-0');
      }
    }
  }

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  // ==========================================================================
  // 4. Fullscreen Overlay Menu
  // ==========================================================================
  const menuBtn = document.querySelector('.mobile-menu-btn');
  const menuOverlay = document.querySelector('.menu-overlay');
  const overlayLinks = document.querySelectorAll('.overlay-nav a');

  if (menuBtn && menuOverlay) {
    function closeMenu() {
      document.body.classList.remove('menu-open');
      document.body.style.overflow = '';
      menuBtn.classList.remove('active');
      menuOverlay.classList.remove('active');
      menuOverlay.classList.add('invisible', 'opacity-0');
      menuBtn.setAttribute('aria-expanded', 'false');
      menuBtn.setAttribute('aria-label', 'メニューを開く');
      if (lenis) lenis.start();
    }

    function openMenu() {
      document.body.classList.add('menu-open');
      document.body.style.overflow = 'hidden';
      menuBtn.classList.add('active');
      menuOverlay.classList.add('active');
      menuOverlay.classList.remove('invisible', 'opacity-0');
      menuBtn.setAttribute('aria-expanded', 'true');
      menuBtn.setAttribute('aria-label', 'メニューを閉じる');
      if (lenis) lenis.stop();
    }

    function toggleMenu() {
      if (document.body.classList.contains('menu-open')) {
        closeMenu();
      } else {
        openMenu();
      }
    }

    menuBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleMenu();
    });

    overlayLinks.forEach(link => {
      link.addEventListener('click', closeMenu);
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && document.body.classList.contains('menu-open')) {
        closeMenu();
      }
    });
  }

  // ==========================================================================
  // 5. GSAP + ScrollTrigger Animations
  // ==========================================================================
  if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);

    // Hero Entry Animation
    gsap.from('.hero-reveal-fade', {
      opacity: 0,
      y: 28,
      duration: 1.1,
      stagger: 0.2,
      ease: 'power3.out',
    });

    // Concept Section Animation
    gsap.from('#about .about-reveal', {
      scrollTrigger: {
        trigger: '#about',
        start: 'top 80%',
      },
      opacity: 0,
      y: 32,
      duration: 0.9,
      stagger: 0.14,
      ease: 'power3.out',
    });

    // Step Cards Cascade Fade-in
    gsap.utils.toArray('#steps .step-card').forEach((card) => {
      gsap.from(card, {
        scrollTrigger: {
          trigger: card,
          start: 'top 86%',
          toggleActions: 'play none none none',
        },
        opacity: 0,
        y: 24,
        duration: 0.75,
        ease: 'power2.out',
      });
    });

    // Before/After Section Animation
    gsap.from('#before-after .ba-reveal', {
      scrollTrigger: {
        trigger: '#before-after',
        start: 'top 80%',
      },
      opacity: 0,
      y: 32,
      duration: 0.9,
      stagger: 0.14,
      ease: 'power3.out',
    });

    gsap.from('#before-after .ba-slider-container', {
      scrollTrigger: {
        trigger: '#before-after',
        start: 'top 78%',
      },
      opacity: 0,
      scale: 0.98,
      duration: 1.0,
      ease: 'power2.out',
    });

    // Menu Cards Fade-in
    gsap.utils.toArray('#services .menu-card').forEach((card) => {
      gsap.from(card, {
        scrollTrigger: {
          trigger: card,
          start: 'top 88%',
          toggleActions: 'play none none none',
        },
        opacity: 0,
        y: 22,
        duration: 0.75,
        ease: 'power2.out',
      });
    });

    // Staff Cards Fade-in
    gsap.utils.toArray('#staff .staff-card').forEach((card) => {
      gsap.from(card, {
        scrollTrigger: {
          trigger: card,
          start: 'top 86%',
          toggleActions: 'play none none none',
        },
        opacity: 0,
        y: 24,
        duration: 0.75,
        ease: 'power2.out',
      });
    });

    // Gallery Cards Fade-in
    gsap.from('.gallery-item', {
      scrollTrigger: {
        trigger: '#gallery',
        start: 'top 80%',
      },
      opacity: 0,
      y: 24,
      duration: 0.75,
      stagger: 0.08,
      ease: 'power2.out',
    });
  }

  // ==========================================================================
  // 6. Before / After Interactive Slider (Vanilla JS)
  // ==========================================================================
  const baContainer = document.getElementById('ba-slider');
  const baHandle    = document.getElementById('ba-handle');
  const imgAfter    = document.getElementById('img-after');
  const afterInner  = document.getElementById('after-inner');

  if (baContainer && baHandle && imgAfter && afterInner) {
    let isDragging = false;

    function updateAfterInnerWidth() {
      afterInner.style.width = baContainer.getBoundingClientRect().width + 'px';
    }

    function setSliderPosition(x) {
      const rect = baContainer.getBoundingClientRect();
      let position = ((x - rect.left) / rect.width) * 100;
      if (position < 5)  position = 5;
      if (position > 95) position = 95;

      imgAfter.style.width = `${100 - position}%`;
      baHandle.style.left  = `${position}%`;
      afterInner.style.width = rect.width + 'px';
    }

    updateAfterInnerWidth();

    baContainer.addEventListener('mousedown', (e) => {
      isDragging = true;
      setSliderPosition(e.clientX);
    });
    window.addEventListener('mouseup', () => { isDragging = false; });
    window.addEventListener('mousemove', (e) => {
      if (!isDragging) return;
      e.preventDefault();
      setSliderPosition(e.clientX);
    });

    baContainer.addEventListener('touchstart', (e) => {
      isDragging = true;
      setSliderPosition(e.touches[0].clientX);
    }, { passive: true });
    window.addEventListener('touchend', () => { isDragging = false; });
    window.addEventListener('touchmove', (e) => {
      if (!isDragging) return;
      setSliderPosition(e.touches[0].clientX);
    }, { passive: false });

    window.addEventListener('resize', () => {
      updateAfterInnerWidth();
      const pos = parseFloat(baHandle.style.left) || 50;
      imgAfter.style.width = `${100 - pos}%`;
      baHandle.style.left  = `${pos}%`;
    });
  }

  // ==========================================================================
  // 7. Swiper Carousel Initializations
  // ==========================================================================
  if (typeof Swiper !== 'undefined') {
    new Swiper('.reviews-swiper', {
      loop: true,
      speed: 900,
      spaceBetween: 32,
      autoplay: {
        delay: 7000,
        disableOnInteraction: false,
      },
      navigation: {
        nextEl: '.reviews-next',
        prevEl: '.reviews-prev',
      },
      pagination: {
        el: '.reviews-pagination',
        clickable: true,
      },
    });
  }

  // ==========================================================================
  // 8. Style Gallery Filtering
  // ==========================================================================
  const filterButtons = document.querySelectorAll('.gallery-tab-btn');
  const galleryItems = document.querySelectorAll('.gallery-item');

  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      filterButtons.forEach(b => {
        b.classList.remove('active', 'bg-theme-dark', 'text-white', 'border-theme-dark');
        b.classList.add('bg-theme-card', 'text-theme-ink', 'border-theme-border');
      });
      btn.classList.add('active', 'bg-theme-dark', 'text-white', 'border-theme-dark');
      btn.classList.remove('bg-theme-card', 'text-theme-ink', 'border-theme-border');

      const filterVal = btn.getAttribute('data-filter');

      galleryItems.forEach(item => {
        const itemCategory = item.getAttribute('data-category');
        const itemMenu = item.getAttribute('data-menu') || '';
        if (
          filterVal === 'all' ||
          itemCategory === filterVal ||
          (filterVal === 'restoration' && (itemCategory === 'restoration' || itemMenu.includes('髪質改善')))
        ) {
          item.classList.remove('hidden');
          if (typeof gsap !== 'undefined') {
            gsap.fromTo(item, { opacity: 0, scale: 0.97 }, { opacity: 1, scale: 1, duration: 0.35 });
          }
        } else {
          item.classList.add('hidden');
        }
      });
    });
  });

  // ==========================================================================
  // 9. Custom Lightbox Modal
  // ==========================================================================
  const lightbox = document.getElementById('lightbox-modal');
  const lightboxImg = lightbox ? lightbox.querySelector('.lightbox-image') : null;
  const lightboxTitle = lightbox ? lightbox.querySelector('.lightbox-title') : null;
  const lightboxDesc = lightbox ? lightbox.querySelector('.lightbox-desc') : null;
  const lightboxMenu = lightbox ? lightbox.querySelector('.lightbox-menu') : null;
  const lightboxStylist = lightbox ? lightbox.querySelector('.lightbox-stylist') : null;
  const lightboxClose = lightbox ? lightbox.querySelector('.lightbox-close') : null;
  const lightboxPrev = lightbox ? lightbox.querySelector('.lightbox-prev') : null;
  const lightboxNext = lightbox ? lightbox.querySelector('.lightbox-next') : null;
  const lightboxBookingBtn = lightbox ? lightbox.querySelector('.lightbox-booking-btn') : null;

  let currentGalleryIndex = 0;
  let activeGalleryItems = [];

  function getActiveGalleryItems() {
    return Array.from(galleryItems).filter(item => !item.classList.contains('hidden'));
  }

  function openLightbox(index) {
    if (!lightbox) return;
    activeGalleryItems = getActiveGalleryItems();
    currentGalleryIndex = index;
    updateLightboxContent();

    lightbox.classList.add('active');
    lightbox.classList.remove('invisible', 'opacity-0');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    if (lenis) lenis.stop();
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove('active');
    lightbox.classList.add('invisible', 'opacity-0');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lenis) lenis.start();
  }

  function updateLightboxContent() {
    const item = activeGalleryItems[currentGalleryIndex];
    if (!item || !lightboxImg) return;

    const src = item.getAttribute('data-src');
    const title = item.getAttribute('data-title');
    const desc = item.getAttribute('data-desc');
    const menuName = item.getAttribute('data-menu');
    const stylistName = item.getAttribute('data-stylist');

    lightboxImg.style.opacity = '0';
    setTimeout(() => {
      lightboxImg.src = src;
      lightboxImg.alt = title;
      if (lightboxTitle) lightboxTitle.textContent = title;
      if (lightboxDesc) lightboxDesc.textContent = desc;
      if (lightboxMenu) lightboxMenu.textContent = menuName;
      if (lightboxStylist) lightboxStylist.textContent = stylistName;
      lightboxImg.style.opacity = '1';
    }, 150);
  }

  function showNextImage() {
    activeGalleryItems = getActiveGalleryItems();
    if (activeGalleryItems.length === 0) return;
    currentGalleryIndex = (currentGalleryIndex + 1) % activeGalleryItems.length;
    updateLightboxContent();
  }

  function showPrevImage() {
    activeGalleryItems = getActiveGalleryItems();
    if (activeGalleryItems.length === 0) return;
    currentGalleryIndex = (currentGalleryIndex - 1 + activeGalleryItems.length) % activeGalleryItems.length;
    updateLightboxContent();
  }

  galleryItems.forEach((item) => {
    item.addEventListener('click', () => {
      activeGalleryItems = getActiveGalleryItems();
      const activeIndex = activeGalleryItems.indexOf(item);
      if (activeIndex !== -1) {
        openLightbox(activeIndex);
      }
    });
  });

  if (lightbox) {
    if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
    if (lightboxNext) lightboxNext.addEventListener('click', showNextImage);
    if (lightboxPrev) lightboxPrev.addEventListener('click', showPrevImage);
    if (lightboxBookingBtn) lightboxBookingBtn.addEventListener('click', closeLightbox);

    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox || e.target.classList.contains('lightbox-modal')) {
        closeLightbox();
      }
    });

    document.addEventListener('keydown', (e) => {
      if (!lightbox.classList.contains('active')) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') showNextImage();
      if (e.key === 'ArrowLeft') showPrevImage();
    });
  }

  // ==========================================================================
  // 10. Interactive FAQ Accordions
  // ==========================================================================
  const accordionTriggers = document.querySelectorAll('.accordion-trigger');

  accordionTriggers.forEach(trigger => {
    trigger.addEventListener('click', () => {
      const content = trigger.nextElementSibling;
      const isOpen = trigger.getAttribute('aria-expanded') === 'true';

      accordionTriggers.forEach(otherTrigger => {
        if (otherTrigger !== trigger && otherTrigger.getAttribute('aria-expanded') === 'true') {
          otherTrigger.setAttribute('aria-expanded', 'false');
          otherTrigger.nextElementSibling.style.maxHeight = '0px';
        }
      });

      if (isOpen) {
        trigger.setAttribute('aria-expanded', 'false');
        content.style.maxHeight = '0px';
      } else {
        trigger.setAttribute('aria-expanded', 'true');
        content.style.maxHeight = content.scrollHeight + 'px';
      }
    });
  });

});
