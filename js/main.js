'use strict';

// ===============================================
// DARK MODE FUNCTIONALITY
// ===============================================
(function initDarkMode() {
  const themeToggle = document.getElementById('themeToggle');
  const sunIcon = document.querySelector('.sun-icon');
  const moonIcon = document.querySelector('.moon-icon');
  const html = document.documentElement;

  // Check for saved theme preference or default to 'light'
  const currentTheme = localStorage.getItem('theme') || 'light';
  
  // Apply the current theme
  html.setAttribute('data-theme', currentTheme);
  
  // Update icon visibility
  if (currentTheme === 'dark') {
    sunIcon.style.display = 'none';
    moonIcon.style.display = 'block';
  }

  // Toggle theme on button click
  if (themeToggle) {
    themeToggle.addEventListener('click', function() {
      const currentTheme = html.getAttribute('data-theme');
      const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
      
      html.setAttribute('data-theme', newTheme);
      localStorage.setItem('theme', newTheme);
      
      // Toggle icons with animation
      if (newTheme === 'dark') {
        sunIcon.style.display = 'none';
        moonIcon.style.display = 'block';
      } else {
        sunIcon.style.display = 'block';
        moonIcon.style.display = 'none';
      }
    });
  }
})();

// ===============================================
// MOBILE MENU TOGGLE
// ===============================================
(function initMobileMenu() {
  const menuToggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav');
  const navLinks = document.querySelectorAll('.nav a');

  if (!menuToggle || !nav) return;

  menuToggle.addEventListener('click', function() {
    const isExpanded = this.classList.toggle('active');
    nav.classList.toggle('active');
    this.setAttribute('aria-expanded', isExpanded);
    
    // Prevent body scroll when menu is open
    document.body.style.overflow = isExpanded ? 'hidden' : '';
  });

  // Close menu when clicking on a link
  navLinks.forEach(link => {
    link.addEventListener('click', function() {
      menuToggle.classList.remove('active');
      nav.classList.remove('active');
      menuToggle.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    });
  });

  // Close menu when clicking outside
  document.addEventListener('click', function(e) {
    if (!menuToggle.contains(e.target) && !nav.contains(e.target)) {
      menuToggle.classList.remove('active');
      nav.classList.remove('active');
      menuToggle.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    }
  });

  // Close menu on escape key
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && nav.classList.contains('active')) {
      menuToggle.classList.remove('active');
      nav.classList.remove('active');
      menuToggle.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    }
  });
})();

// ===============================================
// HEADER SCROLL EFFECT
// ===============================================
(function initHeaderScroll() {
  const header = document.querySelector('.header');
  if (!header) return;

  let ticking = false;

  function updateHeader() {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
    
    ticking = false;
  }

  window.addEventListener('scroll', function() {
    if (!ticking) {
      window.requestAnimationFrame(updateHeader);
      ticking = true;
    }
  });

  // Initial check
  updateHeader();
})();

// ===============================================
// SMOOTH SCROLL FOR ANCHOR LINKS
// ===============================================
(function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
    anchor.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (href === '#') return;
      
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        const headerOffset = 80;
        const elementPosition = target.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    });
  });
})();

// ===============================================
// INTERSECTION OBSERVER FOR ANIMATIONS
// ===============================================
(function initScrollAnimations() {
  if (!('IntersectionObserver' in window)) return;

  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
  };

  const observer = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate-on-scroll');
        // Optionally unobserve after animation
        // observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Observe elements
  const elementsToAnimate = document.querySelectorAll(`
    .card,
    .mv-card,
    .quality-item,
    .team-card,
    .who-image,
    .who-content,
    .feature-item,
    .stat-box,
    .service-card,
    .product-card
  `);

  elementsToAnimate.forEach(function(el) {
    observer.observe(el);
  });
})();

// ===============================================
// COUNTER ANIMATION
// ===============================================
(function initCounters() {
  const counters = document.querySelectorAll('.stat-number[data-target]');
  
  if (counters.length === 0) return;

  const animateCounter = function(counter) {
    const target = parseInt(counter.getAttribute('data-target'));
    const duration = 2000; // 2 seconds
    const increment = target / (duration / 16); // 60fps
    let current = 0;

    const updateCounter = function() {
      current += increment;
      
      if (current < target) {
        counter.textContent = Math.floor(current).toLocaleString();
        requestAnimationFrame(updateCounter);
      } else {
        counter.textContent = target.toLocaleString() + (target === 30 ? '+' : '');
      }
    };

    updateCounter();
  };

  // Use Intersection Observer to trigger counter when visible
  const counterObserver = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        counterObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(function(counter) {
    counterObserver.observe(counter);
  });
})();

// ===============================================
// PARALLAX IMAGE EFFECT (SUBTLE)
// ===============================================
(function initParallax() {
  const parallaxImage = document.querySelector('.parallax-image');
  
  if (!parallaxImage) return;

  let ticking = false;

  function updateParallax() {
    const scrolled = window.pageYOffset;
    const parallaxSection = document.querySelector('.parallax-section');
    
    if (!parallaxSection) return;
    
    const sectionTop = parallaxSection.offsetTop;
    const sectionHeight = parallaxSection.offsetHeight;
    
    // Only apply parallax when section is in viewport
    if (scrolled > sectionTop - window.innerHeight && scrolled < sectionTop + sectionHeight) {
      const yPos = -(scrolled - sectionTop) * 0.3;
      parallaxImage.style.transform = `translateY(${yPos}px)`;
    }
    
    ticking = false;
  }

  window.addEventListener('scroll', function() {
    if (!ticking) {
      window.requestAnimationFrame(updateParallax);
      ticking = true;
    }
  });
})();

// ===============================================
// FORM VALIDATION (CONTACT PAGE)
// ===============================================
(function initFormValidation() {
  const form = document.querySelector('.enquiry__form');
  
  if (!form) return;

  form.addEventListener('submit', function(e) {
    // Get all required fields
    const requiredFields = form.querySelectorAll('[required]');
    let isValid = true;

    requiredFields.forEach(function(field) {
      if (!field.value.trim()) {
        isValid = false;
        field.style.borderColor = 'red';
        
        // Reset border color after 3 seconds
        setTimeout(function() {
          field.style.borderColor = '';
        }, 3000);
      }
    });

    // Validate email format
    const emailField = form.querySelector('input[type="email"]');
    if (emailField && emailField.value) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(emailField.value)) {
        isValid = false;
        emailField.style.borderColor = 'red';
        alert('Please enter a valid email address.');
        
        setTimeout(function() {
          emailField.style.borderColor = '';
        }, 3000);
      }
    }

    // Validate phone number (basic)
    const phoneField = form.querySelector('input[type="tel"]');
    if (phoneField && phoneField.value) {
      const phoneRegex = /^[0-9]{10,15}$/;
      if (!phoneRegex.test(phoneField.value.replace(/[\s\-\(\)]/g, ''))) {
        isValid = false;
        phoneField.style.borderColor = 'red';
        alert('Please enter a valid phone number.');
        
        setTimeout(function() {
          phoneField.style.borderColor = '';
        }, 3000);
      }
    }

    if (!isValid) {
      e.preventDefault();
    }
  });

  // Add focus/blur effects
  const formInputs = form.querySelectorAll('input, select, textarea');
  formInputs.forEach(function(input) {
    input.addEventListener('focus', function() {
      this.parentElement.classList.add('focused');
    });

    input.addEventListener('blur', function() {
      if (!this.value) {
        this.parentElement.classList.remove('focused');
      }
    });
  });
})();

// ===============================================
// LAZY LOADING FOR IMAGES
// ===============================================
(function initLazyLoading() {
  if (!('IntersectionObserver' in window)) return;

  const lazyImages = document.querySelectorAll('img[data-src]');

  const imageObserver = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        const img = entry.target;
        img.src = img.getAttribute('data-src');
        img.removeAttribute('data-src');
        imageObserver.unobserve(img);
      }
    });
  });

  lazyImages.forEach(function(img) {
    imageObserver.observe(img);
  });
})();

// ===============================================
// VIDEO AUTO-PAUSE WHEN NOT IN VIEW
// ===============================================
(function initVideoControl() {
  const heroVideo = document.querySelector('.hero-video');
  
  if (!heroVideo) return;

  const videoObserver = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        heroVideo.play().catch(function() {
          // Autoplay was prevented
        });
      } else {
        heroVideo.pause();
      }
    });
  }, { threshold: 0.5 });

  videoObserver.observe(heroVideo);
})();

// ===============================================
// BACK TO TOP BUTTON (OPTIONAL)
// ===============================================
(function initBackToTop() {
  // Create back to top button
  const backToTop = document.createElement('button');
  backToTop.innerHTML = '↑';
  backToTop.className = 'back-to-top';
  backToTop.setAttribute('aria-label', 'Back to top');
  backToTop.style.cssText = `
    position: fixed;
    bottom: 30px;
    right: 30px;
    width: 50px;
    height: 50px;
    border-radius: 50%;
    background: linear-gradient(135deg, var(--primary-color), var(--primary-light));
    color: white;
    border: none;
    font-size: 24px;
    cursor: pointer;
    opacity: 0;
    visibility: hidden;
    transition: all 0.3s ease;
    box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
    z-index: 999;
  `;

  document.body.appendChild(backToTop);

  // Show/hide based on scroll
  window.addEventListener('scroll', function() {
    if (window.pageYOffset > 500) {
      backToTop.style.opacity = '1';
      backToTop.style.visibility = 'visible';
    } else {
      backToTop.style.opacity = '0';
      backToTop.style.visibility = 'hidden';
    }
  });

  // Scroll to top on click
  backToTop.addEventListener('click', function() {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });

  // Hover effect
  backToTop.addEventListener('mouseenter', function() {
    this.style.transform = 'translateY(-5px)';
  });

  backToTop.addEventListener('mouseleave', function() {
    this.style.transform = 'translateY(0)';
  });
})();

// ===============================================
// PREVENT FOUC (Flash of Unstyled Content)
// ===============================================
(function preventFOUC() {
  document.documentElement.style.visibility = 'visible';
})();

// ===============================================
// CONSOLE MESSAGE (OPTIONAL)
// ===============================================
console.log('%c🔹 Siloxane Industries', 'font-size: 20px; font-weight: bold; color: #2563eb;');
console.log('%cWebsite developed with modern web technologies', 'font-size: 12px; color: #6b7280;');