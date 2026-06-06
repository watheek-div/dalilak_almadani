// ========================================
// PARTICLES
// ========================================
function createParticles() {
    const container = document.getElementById('particles');
    if (!container) return;
    const count = 30;

    for (let i = 0; i < count; i++) {
        const particle = document.createElement('div');
        particle.classList.add('particle');
        particle.style.left = Math.random() * 100 + '%';
        particle.style.animationDuration = (8 + Math.random() * 12) + 's';
        particle.style.animationDelay = Math.random() * 10 + 's';
        particle.style.width = (2 + Math.random() * 3) + 'px';
        particle.style.height = particle.style.width;
        container.appendChild(particle);
    }
}

// ========================================
// NAVBAR
// ========================================
function initNavbar() {
    const navbar = document.getElementById('navbar');
    const toggle = document.getElementById('mobileToggle');
    const menu = document.getElementById('mobileMenu');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    if (toggle && menu) {
        toggle.addEventListener('click', () => {
            toggle.classList.toggle('active');
            menu.classList.toggle('open');
        });

        // Close mobile menu on link click
        menu.querySelectorAll('.mobile-link').forEach(link => {
            link.addEventListener('click', () => {
                toggle.classList.remove('active');
                menu.classList.remove('open');
            });
        });
    }
}

// ========================================
// SCROLL ANIMATIONS (Intersection Observer)
// ========================================
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const delay = entry.target.dataset.delay || 0;
                setTimeout(() => {
                    entry.target.classList.add('visible');
                }, parseInt(delay));
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.feature-card').forEach(card => {
        observer.observe(card);
    });
}

// ========================================
// COUNTER ANIMATION
// ========================================
function animateCounters() {
    const counters = document.querySelectorAll('.stat-number');
    const fills = document.querySelectorAll('.stat-fill');

    const observerOptions = {
        threshold: 0.3
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Animate numbers
                entry.target.querySelectorAll('.stat-number').forEach(counter => {
                    const target = parseInt(counter.dataset.target);
                    const duration = 2000;
                    const startTime = performance.now();

                    function updateCounter(currentTime) {
                        const elapsed = currentTime - startTime;
                        const progress = Math.min(elapsed / duration, 1);
                        // Ease out cubic
                        const eased = 1 - Math.pow(1 - progress, 3);
                        const current = Math.round(eased * target);

                        if (target >= 1000) {
                            counter.textContent = current.toLocaleString('en-US');
                        } else {
                            counter.textContent = current;
                        }

                        if (progress < 1) {
                            requestAnimationFrame(updateCounter);
                        }
                    }

                    requestAnimationFrame(updateCounter);
                });

                // Animate bars
                entry.target.querySelectorAll('.stat-fill').forEach(fill => {
                    setTimeout(() => {
                        fill.classList.add('animated');
                    }, 500);
                });

                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const statsSection = document.querySelector('.stats-grid');
    if (statsSection) {
        observer.observe(statsSection);
    }
}

// ========================================
// SMOOTH SCROLL
// ========================================
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            const targetEl = document.querySelector(targetId);
            if (targetEl) {
                targetEl.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
}

// ========================================
// MAGAZINE TILT EFFECT
// ========================================
function initTiltEffect() {
    const card = document.querySelector('.magazine-card');
    if (!card) return;

    const showcase = card.closest('.magazine-showcase');

    showcase.addEventListener('mousemove', (e) => {
        const rect = showcase.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;

        card.style.transform = `rotateY(${x * 15}deg) rotateX(${-y * 10}deg)`;
    });

    showcase.addEventListener('mouseleave', () => {
        card.style.transform = 'rotateY(-5deg) rotateX(2deg)';
    });
}

// ========================================
// DOWNLOAD BUTTON FEEDBACK
// ========================================
function initDownloadBtn() {
    const btn = document.getElementById('downloadBtn');
    if (!btn) return;

    btn.addEventListener('click', () => {
        const mainText = btn.querySelector('.btn-main-text');
        const originalText = mainText.textContent;
        mainText.textContent = 'جاري التحميل...';
        
        setTimeout(() => {
            mainText.textContent = 'تم التحميل ✓';
            setTimeout(() => {
                mainText.textContent = originalText;
            }, 2000);
        }, 1000);
    });
}

// ========================================
// INIT
// ========================================
document.addEventListener('DOMContentLoaded', () => {
    createParticles();
    initNavbar();
    initScrollAnimations();
    animateCounters();
    initSmoothScroll();
    initTiltEffect();
    initDownloadBtn();
});
