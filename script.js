// Smooth scrolling for navigation links
document.querySelectorAll('.navbar a').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        if (targetSection) {
            const headerHeight = document.querySelector('header').offsetHeight;
            const targetPosition = targetSection.offsetTop - headerHeight;

            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// Animated counter for benefits section
function animateCounter(element, target) {
    let current = 0;
    const increment = target / 100;
    const timer = setInterval(() => {
        current += increment;
        element.textContent = Math.floor(current);
        if (current >= target) {
            element.textContent = target;
            clearInterval(timer);
        }
    }, 30);
}

// Animate counters when they come into view
const observerOptions = {
    threshold: 0.5,
    rootMargin: '0px 0px -50px 0px'
};

const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate-on-scroll');
            const counters = entry.target.querySelectorAll('.counter');
            counters.forEach((counter, index) => {
                const target = parseInt(counter.getAttribute('data-target'));
                setTimeout(() => {
                    animateCounter(counter, target);
                }, index * 200);
            });
            counterObserver.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe sections for scroll animations
const animateOnScroll = () => {
    const elements = document.querySelectorAll('.feature-card, .benefit-item, .pricing-card, .testimonial-card');
    elements.forEach((element, index) => {
        element.classList.add('animate-on-scroll', `delay-${index % 4}`);
    });

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-on-scroll');
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    elements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        observer.observe(element);
    });
};

// Accordion functionality for FAQ section
const accordionHeaders = document.querySelectorAll('.accordion-header');

accordionHeaders.forEach(header => {
    header.addEventListener('click', () => {
        const content = header.nextElementSibling;
        const isOpen = content.classList.contains('open');
        const arrow = header.querySelector('.arrow');

        // Close all accordions
        document.querySelectorAll('.accordion-content').forEach(acc => {
            acc.classList.remove('open');
        });
        document.querySelectorAll('.arrow').forEach(arrow => {
            arrow.classList.remove('open');
        });

        // Open the clicked one if it wasn't open
        if (!isOpen) {
            content.classList.add('open');
            if (arrow) arrow.classList.add('open');
        }
    });
});

// Sticky header background change on scroll
const header = document.querySelector('header');
const sticky = header.offsetTop;

window.addEventListener('scroll', () => {
    if (window.pageYOffset > sticky) {
        header.classList.add('sticky');
    } else {
        header.classList.remove('sticky');
    }

    // Animate elements on scroll
    const scrolled = window.pageYOffset;
    const rate = scrolled * -0.5;

    // Parallax effect for hero section (if needed)
    const hero = document.querySelector('.hero');
    if (hero) {
        hero.style.backgroundPosition = 'center ' + rate + 'px';
    }
});

// Mobile menu toggle (if needed in future)
const createMobileMenu = () => {
    const navbar = document.querySelector('.navbar');
    const contactBtn = document.querySelector('.auth-buttons');

    if (window.innerWidth <= 768) {
        navbar.style.display = 'none';
        contactBtn.style.display = 'none';

        // Create mobile menu button
        const mobileBtn = document.createElement('button');
        mobileBtn.className = 'mobile-menu-btn';
        mobileBtn.innerHTML = '<span></span><span></span><span></span>';
        mobileBtn.style.cssText = `
            display: none;
            flex-direction: column;
            background: none;
            border: none;
            cursor: pointer;
            padding: 0.5rem;
        `;

        // Style the spans for hamburger icon
        const spans = mobileBtn.querySelectorAll('span');
        spans.forEach(span => {
            span.style.cssText = `
                width: 25px;
                height: 3px;
                background: #333;
                margin: 3px 0;
                transition: 0.3s;
            `;
        });

        // Insert mobile button
        document.querySelector('.nav-container').appendChild(mobileBtn);
        mobileBtn.style.display = 'flex';

        // Toggle menu
        mobileBtn.addEventListener('click', () => {
            navbar.style.display = navbar.style.display === 'block' ? 'none' : 'block';
            contactBtn.style.display = contactBtn.style.display === 'block' ? 'none' : 'block';

            // Animate hamburger
            if (navbar.style.display === 'block') {
                spans[0].style.transform = 'rotate(-45deg) translate(-5px, 6px)';
                spans[1].style.opacity = '0';
                spans[2].style.transform = 'rotate(45deg) translate(-5px, -6px)';
            } else {
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            }
        });
    } else {
        navbar.style.display = 'flex';
        contactBtn.style.display = 'flex';
        const mobileBtn = document.querySelector('.mobile-menu-btn');
        if (mobileBtn) mobileBtn.style.display = 'none';
    }
};

// Initialize functions when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    animateOnScroll();
    createMobileMenu();

    // Handle window resize
    window.addEventListener('resize', createMobileMenu);
});

// Preload fonts for better performance
const link = document.createElement('link');
link.rel = 'preconnect';
link.href = 'https://fonts.googleapis.com';
document.head.appendChild(link);

// Initialize modern animations
document.addEventListener('DOMContentLoaded', () => {
    // Hide loading screen after animation
    const loadingScreen = document.getElementById('loadingScreen');
    if (loadingScreen) {
        setTimeout(() => {
            loadingScreen.style.display = 'none';
        }, 4000);
    }

    // Create particle background
    createParticles();

    // Initialize scroll animations
    initScrollAnimations();

    // Start counter animations on scroll
    initCounterAnimations();

    // Initialize 3D tilt effects
    initTiltEffects();
});

function createParticles() {
    const heroParticles = document.getElementById('heroParticles');
    if (!heroParticles) return;

    for (let i = 0; i < 50; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 8 + 's';
        particle.style.animationDuration = (Math.random() * 4 + 4) + 's';
        heroParticles.appendChild(particle);
    }
}

function initScrollAnimations() {
    const elementsToAnimate = document.querySelectorAll('.feature-card, .benefit-item, .pricing-card, .testimonial-card, .section-title, .section-subtitle');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-on-scroll-new');
                setTimeout(() => {
                    entry.target.classList.add('animate');
                }, index * 100);
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    elementsToAnimate.forEach(element => {
        observer.observe(element);
    });
}

function initCounterAnimations() {
    const counters = document.querySelectorAll('.counter-item .counter');

    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target.querySelector('.counter');
                const target = parseInt(counter.getAttribute('data-target'));
                animateCounter(counter, target);
                counterObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.5,
        rootMargin: '0px 0px -100px 0px'
    });

    counters.forEach(counter => {
        const parent = counter.closest('.counter-item');
        if (parent) counterObserver.observe(parent);
    });
}

function animateCounter(element, target) {
    let current = 0;
    const increment = target / 100;
    const timer = setInterval(() => {
        current += increment;
        element.textContent = Math.floor(current).toLocaleString();
        if (current >= target) {
            element.textContent = target.toLocaleString();
            clearInterval(timer);
        }
    }, 30);
}

// 3D Tilt effect for cards
function initTiltEffects() {
    const tiltElements = document.querySelectorAll('[data-tilt]');
    const maxTilt = 10;

    tiltElements.forEach(element => {
        element.addEventListener('mousemove', (e) => {
            const rect = element.getBoundingClientRect();
            const centerX = rect.left + rect.width / 2;
            const centerY = rect.top + rect.height / 2;
            const mouseX = e.clientX - centerX;
            const mouseY = e.clientY - centerY;
            const rotateX = (mouseY / (rect.height / 2)) * -maxTilt;
            const rotateY = (mouseX / (rect.width / 2)) * maxTilt;

            element.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-5px)`;
        });

        element.addEventListener('mouseleave', () => {
            element.style.transform = 'rotateX(0deg) rotateY(0deg) translateY(0px)';
        });
    });
}

// Enhanced button interactions
document.addEventListener('DOMContentLoaded', () => {
    const buttons = document.querySelectorAll('.btn');

    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            // Add click ripple effect
            const ripple = document.createElement('div');
            ripple.style.position = 'absolute';
            ripple.style.borderRadius = '50%';
            ripple.style.background = 'rgba(255, 255, 255, 0.6)';
            ripple.style.transform = 'scale(0)';
            ripple.style.animation = 'ripple 0.6s linear';
            ripple.style.left = (e.offsetX - 10) + 'px';
            ripple.style.top = (e.offsetY - 10) + 'px';
            ripple.style.width = '20px';
            ripple.style.height = '20px';

            this.style.position = 'relative';
            this.style.overflow = 'hidden';
            this.appendChild(ripple);

            setTimeout(() => {
                ripple.remove();
            }, 600);

            // Button actions
            if (this.classList.contains('hero-cta')) {
                const contactSection = document.getElementById('pricing');
                contactSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
});
