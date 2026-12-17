/* ====================================
   ULTRA-PREMIUM WEBSITE - JAVASCRIPT
   Revolutionary interactions & animations
   ==================================== */

'use strict';

// ====================================
// INITIALIZATION
// ====================================

document.addEventListener('DOMContentLoaded', () => {
    initPreloader();
    initNavigation();
    initCookieBanner();
    initContactForm();
    initSmoothScroll();
    initCarousel();
    
    initParticles();
});

// ====================================
// PRELOADER
// ====================================

function initPreloader() {
    const preloader = document.getElementById('preloader');
    if (!preloader) return;

    window.addEventListener('load', () => {
        setTimeout(() => {
            preloader.classList.add('hidden');
        }, 800);
    });
}

// ====================================
// NAVIGATION
// ====================================

function initNavigation() {
    const navbar = document.getElementById('navbar');
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Scroll effect
    let lastScroll = 0;
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;

        if (currentScroll > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        lastScroll = currentScroll;
    });

    // Mobile menu toggle
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            navToggle.classList.toggle('active');
        });
    }

    // Active link on scroll
    const sections = document.querySelectorAll('section[id]');

    function updateActiveLink() {
        const scrollY = window.pageYOffset;

        sections.forEach(section => {
            const sectionHeight = section.offsetHeight;
            const sectionTop = section.offsetTop - 100;
            const sectionId = section.getAttribute('id');
            const link = document.querySelector(`.nav-link[href="#${sectionId}"]`);

            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                navLinks.forEach(l => l.classList.remove('active'));
                link?.classList.add('active');
            }
        });
    }

    window.addEventListener('scroll', updateActiveLink);
}

// ====================================
// COOKIE BANNER (LGPD) - Enhanced with Granular Options
// ====================================

function initCookieBanner() {
    const banner = document.getElementById('cookieBanner');
    const acceptBtn = document.getElementById('cookieAccept');
    const rejectBtn = document.getElementById('cookieReject');
    const settingsBtn = document.getElementById('cookieSettings');
    const saveBtn = document.getElementById('cookieSave');
    const cookieOptions = document.getElementById('cookieOptions');
    const analyticsCheckbox = document.getElementById('cookieAnalytics');
    const marketingCheckbox = document.getElementById('cookieMarketing');

    if (!banner) return;

    // Check if user already made a choice
    const cookieConsent = localStorage.getItem('cookieConsent');

    if (!cookieConsent) {
        setTimeout(() => {
            banner.classList.add('show');
        }, 2000);
    } else {
        // Load saved preferences
        const preferences = JSON.parse(localStorage.getItem('cookiePreferences') || '{}');
        if (analyticsCheckbox) analyticsCheckbox.checked = preferences.analytics || false;
        if (marketingCheckbox) marketingCheckbox.checked = preferences.marketing || false;
    }

    // Accept All
    acceptBtn?.addEventListener('click', () => {
        const preferences = {
            necessary: true,
            analytics: true,
            marketing: true
        };
        localStorage.setItem('cookieConsent', 'accepted');
        localStorage.setItem('cookiePreferences', JSON.stringify(preferences));
        banner.classList.remove('show');
        applyCookiePreferences(preferences);
    });

    // Reject All
    rejectBtn?.addEventListener('click', () => {
        const preferences = {
            necessary: true,
            analytics: false,
            marketing: false
        };
        localStorage.setItem('cookieConsent', 'rejected');
        localStorage.setItem('cookiePreferences', JSON.stringify(preferences));
        banner.classList.remove('show');
        applyCookiePreferences(preferences);
    });

    // Show Settings
    settingsBtn?.addEventListener('click', () => {
        cookieOptions?.classList.toggle('active');
        if (cookieOptions?.classList.contains('active')) {
            settingsBtn.style.display = 'none';
            saveBtn.style.display = 'inline-flex';
        }
    });

    // Save Preferences
    saveBtn?.addEventListener('click', () => {
        const preferences = {
            necessary: true,
            analytics: analyticsCheckbox?.checked || false,
            marketing: marketingCheckbox?.checked || false
        };
        localStorage.setItem('cookieConsent', 'custom');
        localStorage.setItem('cookiePreferences', JSON.stringify(preferences));
        banner.classList.remove('show');
        applyCookiePreferences(preferences);
    });
}

// Apply cookie preferences (enable/disable tracking scripts)
function applyCookiePreferences(preferences) {
    // Analytics (ex: Google Analytics)
    if (preferences.analytics) {
        console.log('Analytics cookies enabled');
        // Enable analytics scripts here
    } else {
        console.log('Analytics cookies disabled');
        // Disable/remove analytics cookies
    }

    // Marketing (ex: Facebook Pixel, Google Ads)
    if (preferences.marketing) {
        console.log('Marketing cookies enabled');
        // Enable marketing scripts here
    } else {
        console.log('Marketing cookies disabled');
        // Disable/remove marketing cookies
    }
}

// Function to allow user to change cookie preferences later
function showCookieSettings() {
    const banner = document.getElementById('cookieBanner');
    const cookieOptions = document.getElementById('cookieOptions');
    const settingsBtn = document.getElementById('cookieSettings');
    const saveBtn = document.getElementById('cookieSave');

    if (banner) {
        banner.classList.add('show');
        cookieOptions?.classList.add('active');
        if (settingsBtn) settingsBtn.style.display = 'none';
        if (saveBtn) saveBtn.style.display = 'inline-flex';
    }
}

// Expose function globally for footer link
window.showCookieSettings = showCookieSettings;

// ====================================
// CONTACT FORM
// ====================================

function initContactForm() {
    const form = document.getElementById('contactForm');
    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        // Get form data
        const formData = new FormData(form);
        const data = Object.fromEntries(formData);

        // Simple validation
        if (!data.name || !data.email || !data.phone || !data.message) {
            alert('Por favor, preencha todos os campos.');
            return;
        }

        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(data.email)) {
            alert('Por favor, insira um e-mail válido.');
            return;
        }

        // Success feedback
        alert('Mensagem enviada com sucesso! Entraremos em contato em breve.');
        form.reset();
    });
}

// ====================================
// SMOOTH SCROLL
// ====================================

function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href === '#') return;

            e.preventDefault();
            const target = document.querySelector(href);

            if (target) {
                const offsetTop = target.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });

                // Close mobile menu if open
                const navMenu = document.getElementById('navMenu');
                navMenu?.classList.remove('active');
            }
        });
    });
}

// ====================================
// CAROUSEL FUNCTIONALITY
// ====================================

function initCarousel() {
    const carousel = document.querySelector('.about-carousel');
    if (!carousel) return;

    const slides = carousel.querySelectorAll('.carousel-slide');
    const prevBtn = carousel.querySelector('.carousel-prev');
    const nextBtn = carousel.querySelector('.carousel-next');
    const indicators = carousel.querySelectorAll('.carousel-indicator');

    if (slides.length === 0) return;

    let currentSlide = 0;
    const totalSlides = slides.length;

    // Auto-play interval (optional, 5 seconds)
    let autoPlayInterval = setInterval(nextSlide, 5000);

    function showSlide(index) {
        // Remove active class from all slides and indicators
        slides.forEach(slide => slide.classList.remove('active'));
        indicators.forEach(indicator => indicator.classList.remove('active'));

        // Add active class to current slide and indicator
        slides[index].classList.add('active');
        if (indicators[index]) {
            indicators[index].classList.add('active');
        }
    }

    function nextSlide() {
        currentSlide = (currentSlide + 1) % totalSlides;
        showSlide(currentSlide);
    }

    function prevSlide() {
        currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
        showSlide(currentSlide);
    }

    // Event listeners
    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            nextSlide();
            resetAutoPlay();
        });
    }

    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            prevSlide();
            resetAutoPlay();
        });
    }

    indicators.forEach((indicator, index) => {
        indicator.addEventListener('click', () => {
            currentSlide = index;
            showSlide(currentSlide);
            resetAutoPlay();
        });
    });

    // Reset auto-play timer on manual interaction
    function resetAutoPlay() {
        clearInterval(autoPlayInterval);
        autoPlayInterval = setInterval(nextSlide, 5000);
    }

    // Pause auto-play on hover
    carousel.addEventListener('mouseenter', () => {
        clearInterval(autoPlayInterval);
    });

    carousel.addEventListener('mouseleave', () => {
        autoPlayInterval = setInterval(nextSlide, 5000);
    });

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft') {
            prevSlide();
            resetAutoPlay();
        } else if (e.key === 'ArrowRight') {
            nextSlide();
            resetAutoPlay();
        }
    });

    // Gallery Carousel (novo)
    initGalleryCarousel();
}

// ====================================
// GALLERY CAROUSEL - Drag & Scroll
// ====================================

function initGalleryCarousel() {
    const galleryCarousel = document.querySelector('.gallery-carousel');
    const track = document.querySelector('.gallery-carousel-track');
    const prevBtn = document.querySelector('.gallery-prev');
    const nextBtn = document.querySelector('.gallery-next');

    if (!galleryCarousel || !track) return;

    const items = track.querySelectorAll('.gallery-carousel-item');
    if (items.length === 0) return;

    const itemWidth = items[0].offsetWidth;
    const gap = 16; // var(--space-md)
    const scrollAmount = itemWidth + gap;

    let isDragging = false;
    let startPos = 0;
    let currentTranslate = 0;
    let prevTranslate = 0;
    let animationID = 0;

    // Clone first and last items for infinite loop effect
    const firstClone = items[0].cloneNode(true);
    const lastClone = items[items.length - 1].cloneNode(true);
    track.appendChild(firstClone);
    track.insertBefore(lastClone, items[0]);

    // Navigation buttons
    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            currentTranslate -= scrollAmount;
            setPositionByTranslate();
        });
    }

    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            currentTranslate += scrollAmount;
            setPositionByTranslate();
        });
    }

    // Touch/Mouse events for dragging
    track.addEventListener('mousedown', touchStart);
    track.addEventListener('touchstart', touchStart);
    track.addEventListener('mouseup', touchEnd);
    track.addEventListener('touchend', touchEnd);
    track.addEventListener('mouseleave', touchEnd);
    track.addEventListener('mousemove', touchMove);
    track.addEventListener('touchmove', touchMove);

    function touchStart(event) {
        isDragging = true;
        startPos = getPositionX(event);
        animationID = requestAnimationFrame(animation);
        galleryCarousel.style.cursor = 'grabbing';
    }

    function touchEnd() {
        isDragging = false;
        cancelAnimationFrame(animationID);

        const movedBy = currentTranslate - prevTranslate;

        // Snap to nearest item
        if (movedBy < -50) {
            currentTranslate = prevTranslate - scrollAmount;
        } else if (movedBy > 50) {
            currentTranslate = prevTranslate + scrollAmount;
        } else {
            currentTranslate = prevTranslate;
        }

        setPositionByTranslate();
        galleryCarousel.style.cursor = 'grab';
    }

    function touchMove(event) {
        if (isDragging) {
            const currentPosition = getPositionX(event);
            currentTranslate = prevTranslate + currentPosition - startPos;
        }
    }

    function getPositionX(event) {
        return event.type.includes('mouse') ? event.pageX : event.touches[0].clientX;
    }

    function animation() {
        setSliderPosition();
        if (isDragging) requestAnimationFrame(animation);
    }

    function setSliderPosition() {
        track.style.transform = `translateX(${currentTranslate}px)`;
    }

    function setPositionByTranslate() {
        track.style.transition = 'transform 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
        setSliderPosition();
        prevTranslate = currentTranslate;

        setTimeout(() => {
            track.style.transition = 'none';
        }, 500);
    }
}



// ====================================
// HERO PARTICLES CANVAS
// ====================================

function initParticles() {
    const canvas = document.getElementById('heroParticles');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles = [];
    const particleCount = 50;
    const primaryColor = '#00A99D';

    // Convert hex to RGB
    function hexToRgb(hex) {
        const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
        return result ? {
            r: parseInt(result[1], 16),
            g: parseInt(result[2], 16),
            b: parseInt(result[3], 16)
        } : null;
    }

    const rgb = hexToRgb(primaryColor) || { r: 37, g: 99, b: 235 };

    class Particle {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.size = Math.random() * 3 + 1;
            this.speedX = Math.random() * 1 - 0.5;
            this.speedY = Math.random() * 1 - 0.5;
            this.opacity = Math.random() * 0.5 + 0.2;
        }

        update() {
            this.x += this.speedX;
            this.y += this.speedY;

            if (this.x > canvas.width || this.x < 0) this.speedX *= -1;
            if (this.y > canvas.height || this.y < 0) this.speedY *= -1;
        }

        draw() {
            ctx.fillStyle = `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${this.opacity})`;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    function init() {
        for (let i = 0; i < particleCount; i++) {
            particles.push(new Particle());
        }
    }

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        particles.forEach(particle => {
            particle.update();
            particle.draw();
        });

        // Draw connections
        particles.forEach((p1, i) => {
            particles.slice(i + 1).forEach(p2 => {
                const dx = p1.x - p2.x;
                const dy = p1.y - p2.y;
                const distance = Math.sqrt(dx * dx + dy * dy);

                if (distance < 150) {
                    ctx.strokeStyle = `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${0.2 * (1 - distance / 150)})`;
                    ctx.lineWidth = 1;
                    ctx.beginPath();
                    ctx.moveTo(p1.x, p1.y);
                    ctx.lineTo(p2.x, p2.y);
                    ctx.stroke();
                }
            });
        });

        requestAnimationFrame(animate);
    }

    init();
    animate();

    // Resize handling
    window.addEventListener('resize', () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    });
}


// ============================================
// ADVANCED ANIMATIONS LIBRARY
// ============================================

(function() {
    'use strict';

    // Utility: Debounce
    function debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }

    // Utility: Throttle
    function throttle(func, limit) {
        let inThrottle;
        return function(...args) {
            if (!inThrottle) {
                func.apply(this, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        };
    }

    // Utility: Linear interpolation
    function lerp(start, end, factor) {
        return start + (end - start) * factor;
    }

    
    // ============================================
    // SCROLL REVEAL ANIMATIONS
    // ============================================
    function initScrollReveal() {
        const revealElements = document.querySelectorAll('[data-reveal]');

        if (revealElements.length === 0) return;

        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('revealed');

                    // Stagger children if they exist
                    const children = entry.target.querySelectorAll('[data-reveal-child]');
                    children.forEach((child, index) => {
                        setTimeout(() => {
                            child.classList.add('revealed');
                        }, index * 100);
                    });
                }
            });
        }, observerOptions);

        revealElements.forEach(el => observer.observe(el));
    }

    
    // ============================================
    // MAGNETIC BUTTONS
    // ============================================
    function initMagneticButtons() {
        const magneticElements = document.querySelectorAll('.btn-primary, .magnetic');

        magneticElements.forEach(el => {
            el.addEventListener('mousemove', (e) => {
                const rect = el.getBoundingClientRect();
                const x = e.clientX - rect.left - rect.width / 2;
                const y = e.clientY - rect.top - rect.height / 2;

                const moveX = x * 0.3;
                const moveY = y * 0.3;

                el.style.transform = `translate(${moveX}px, ${moveY}px) scale(1.02)`;
            });

            el.addEventListener('mouseleave', () => {
                el.style.transform = 'translate(0, 0) scale(1)';
            });
        });
    }

    
    // ============================================
    // PARALLAX SCROLL
    // ============================================
    function initParallax() {
        const parallaxElements = document.querySelectorAll('[data-parallax]');

        if (parallaxElements.length === 0) return;

        const handleParallax = throttle(() => {
            const scrolled = window.pageYOffset;

            parallaxElements.forEach(el => {
                const speed = parseFloat(el.dataset.parallax) || 0.5;
                const yPos = -(scrolled * speed);
                el.style.transform = `translate3d(0, ${yPos}px, 0)`;
            });
        }, 10);

        window.addEventListener('scroll', handleParallax);
        handleParallax();
    }

    
    // ============================================
    // TEXT SCRAMBLE EFFECT
    // ============================================
    function initTextScramble() {
        const scrambleElements = document.querySelectorAll('[data-scramble]');

        scrambleElements.forEach(el => {
            const originalText = el.textContent;
            const chars = '!<>-_\/[]{}—=+*^?#________';
            let frame = 0;
            let complete = false;

            const scramble = () => {
                if (complete) return;

                let output = '';
                for (let i = 0; i < originalText.length; i++) {
                    if (i < frame) {
                        output += originalText[i];
                    } else {
                        output += chars[Math.floor(Math.random() * chars.length)];
                    }
                }

                el.textContent = output;
                frame++;

                if (frame <= originalText.length) {
                    setTimeout(scramble, 50);
                } else {
                    complete = true;
                    el.textContent = originalText;
                }
            };

            // Start scramble after a short delay
            setTimeout(scramble, 500);
        });
    }

    
    // ============================================
    // CUSTOM CURSOR FOLLOWER
    // ============================================
    function initCursorFollower() {
        // Only on desktop
        if (window.innerWidth < 1024) return;

        const cursor = document.createElement('div');
        cursor.className = 'custom-cursor';
        document.body.appendChild(cursor);

        const cursorDot = document.createElement('div');
        cursorDot.className = 'custom-cursor-dot';
        document.body.appendChild(cursorDot);

        let mouseX = 0, mouseY = 0;
        let cursorX = 0, cursorY = 0;
        let dotX = 0, dotY = 0;

        document.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
            dotX = mouseX;
            dotY = mouseY;
        });

        function animateCursor() {
            cursorX = lerp(cursorX, mouseX, 0.15);
            cursorY = lerp(cursorY, mouseY, 0.15);

            cursor.style.left = cursorX + 'px';
            cursor.style.top = cursorY + 'px';
            cursorDot.style.left = dotX + 'px';
            cursorDot.style.top = dotY + 'px';

            requestAnimationFrame(animateCursor);
        }

        animateCursor();

        // Expand on hover over interactive elements
        const interactiveElements = document.querySelectorAll('a, button, .btn, [role="button"]');
        interactiveElements.forEach(el => {
            el.addEventListener('mouseenter', () => {
                cursor.classList.add('cursor-hover');
            });
            el.addEventListener('mouseleave', () => {
                cursor.classList.remove('cursor-hover');
            });
        });
    }

    
    // ============================================
    // STATS COUNTER ANIMATION
    // ============================================
    function initStatsCounter() {
        const counters = document.querySelectorAll('[data-count]');

        if (counters.length === 0) return;

        const observerOptions = {
            threshold: 0.5
        };

        const animateCounter = (counter) => {
            const target = parseInt(counter.dataset.count);
            const duration = parseInt(counter.dataset.duration) || 2000;
            const start = 0;
            const startTime = performance.now();

            const updateCounter = (currentTime) => {
                const elapsed = currentTime - startTime;
                const progress = Math.min(elapsed / duration, 1);

                // Easing function (ease out cubic)
                const easeOut = 1 - Math.pow(1 - progress, 3);
                const current = Math.floor(start + (target - start) * easeOut);

                counter.textContent = current.toLocaleString();

                if (progress < 1) {
                    requestAnimationFrame(updateCounter);
                } else {
                    counter.textContent = target.toLocaleString();
                }
            };

            requestAnimationFrame(updateCounter);
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateCounter(entry.target);
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        counters.forEach(counter => observer.observe(counter));
    }


    // Initialize all animations when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initAnimations);
    } else {
        initAnimations();
    }

    function initAnimations() {
        initScrollReveal();
        initMagneticButtons();
        initParallax();
        initTextScramble();
        initCursorFollower();
        initStatsCounter();
    }
})();

