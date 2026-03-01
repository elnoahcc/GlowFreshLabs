/**
 * GlowFresh Landing Page — Interactive Scripts
 * Handles: scroll animations, counter animation, smooth nav, mobile menu
 */

document.addEventListener('DOMContentLoaded', () => {

    // ============================
    // Navbar Scroll Effect
    // ============================
    const navbar = document.getElementById('navbar');

    const handleNavScroll = () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    };

    window.addEventListener('scroll', handleNavScroll, { passive: true });

    // ============================
    // Mobile Navigation Toggle
    // ============================
    const navToggle = document.getElementById('nav-toggle');
    const navLinks = document.getElementById('nav-links');

    if (navToggle && navLinks) {
        navToggle.addEventListener('click', () => {
            navToggle.classList.toggle('active');
            navLinks.classList.toggle('active');
        });

        // Close mobile nav on link click
        navLinks.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                navToggle.classList.remove('active');
                navLinks.classList.remove('active');
            });
        });
    }

    // ============================
    // Smooth Scrolling for Anchor Links
    // ============================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                e.preventDefault();
                const navHeight = navbar.offsetHeight;
                const targetPos = target.getBoundingClientRect().top + window.scrollY - navHeight - 20;

                window.scrollTo({
                    top: targetPos,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ============================
    // Scroll Animations (Intersection Observer)
    // ============================
    const animateElements = document.querySelectorAll('.animate-on-scroll');

    const observerOptions = {
        root: null,
        rootMargin: '0px 0px -60px 0px',
        threshold: 0.1
    };

    const observerCallback = (entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    animateElements.forEach(el => {
        observer.observe(el);
    });

    // ============================
    // Counter Animation
    // ============================
    const counterElements = document.querySelectorAll('.stat-card-number');
    let countersAnimated = false;

    const formatNumber = (num) => {
        if (num >= 1000000) {
            return (num / 1000000).toFixed(1) + 'M';
        }
        if (num >= 1000) {
            return (num / 1000).toFixed(0) + 'K';
        }
        return num.toLocaleString('id-ID');
    };

    const animateCounter = (element) => {
        const target = parseFloat(element.dataset.target);
        const isDecimal = target % 1 !== 0;
        const duration = 2000;
        const startTime = performance.now();

        const updateCounter = (currentTime) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);

            // Ease out cubic
            const easeOut = 1 - Math.pow(1 - progress, 3);
            const currentValue = target * easeOut;

            if (isDecimal) {
                element.textContent = currentValue.toFixed(1);
            } else if (target >= 1000) {
                element.textContent = formatNumber(Math.floor(currentValue));
            } else {
                element.textContent = Math.floor(currentValue);
            }

            if (progress < 1) {
                requestAnimationFrame(updateCounter);
            } else {
                if (isDecimal) {
                    element.textContent = target.toFixed(1);
                } else if (target >= 1000) {
                    element.textContent = formatNumber(target);
                } else {
                    element.textContent = target;
                }
            }
        };

        requestAnimationFrame(updateCounter);
    };

    const statsSection = document.getElementById('stats');

    if (statsSection) {
        const statsObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !countersAnimated) {
                    countersAnimated = true;
                    counterElements.forEach((el, index) => {
                        setTimeout(() => animateCounter(el), index * 200);
                    });
                }
            });
        }, { threshold: 0.3 });

        statsObserver.observe(statsSection);
    }

    // ============================
    // Active Navigation Link Highlighting
    // ============================
    const sections = document.querySelectorAll('section[id]');

    const highlightNav = () => {
        const scrollPos = window.scrollY + navbar.offsetHeight + 100;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            const navLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);

            if (navLink) {
                if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                    navLink.classList.add('active');
                } else {
                    navLink.classList.remove('active');
                }
            }
        });
    };

    window.addEventListener('scroll', highlightNav, { passive: true });

    // ============================
    // Button Ripple Effect
    // ============================
    document.querySelectorAll('.btn-primary, .store-btn').forEach(btn => {
        btn.addEventListener('click', function (e) {
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;

            ripple.style.cssText = `
                position: absolute;
                width: ${size}px;
                height: ${size}px;
                left: ${x}px;
                top: ${y}px;
                background: rgba(255, 255, 255, 0.3);
                border-radius: 50%;
                transform: scale(0);
                animation: ripple-effect 0.6s ease-out;
                pointer-events: none;
            `;

            this.style.position = 'relative';
            this.style.overflow = 'hidden';
            this.appendChild(ripple);

            ripple.addEventListener('animationend', () => {
                ripple.remove();
            });
        });
    });

    // Add ripple animation keyframes
    const style = document.createElement('style');
    style.textContent = `
        @keyframes ripple-effect {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
        
        .nav-link.active {
            color: var(--color-text);
        }
        
        .nav-link.active::after {
            width: 100%;
        }
    `;
    document.head.appendChild(style);

    // ============================
    // Parallax-like subtle movement on hero shapes
    // ============================
    const shapes = document.querySelectorAll('.hero-bg-shape');

    if (shapes.length > 0 && window.matchMedia('(min-width: 768px)').matches) {
        window.addEventListener('mousemove', (e) => {
            const x = (e.clientX / window.innerWidth - 0.5) * 2;
            const y = (e.clientY / window.innerHeight - 0.5) * 2;

            shapes.forEach((shape, index) => {
                const speed = (index + 1) * 8;
                shape.style.transform = `translate(${x * speed}px, ${y * speed}px)`;
                shape.style.transition = 'transform 0.3s ease-out';
            });
        });
    }

    // ============================
    // Animate activity bars in phone mockup
    // ============================
    const activityBars = document.querySelectorAll('.activity-bar');

    if (activityBars.length > 0) {
        setInterval(() => {
            activityBars.forEach(bar => {
                const currentActive = document.querySelector('.activity-bar.active');
                if (currentActive) {
                    currentActive.classList.remove('active');
                    const next = currentActive.nextElementSibling || activityBars[0];
                    next.classList.add('active');
                }
            });
        }, 2000);
    }

});
