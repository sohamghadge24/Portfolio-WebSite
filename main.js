document.addEventListener('DOMContentLoaded', () => {
    // 1. SMOOTH SCROLLING (Lenis)
    // 1. SMOOTH SCROLLING (Lenis)
    // Initialize Lenis for that premium, buttery smooth scroll
    const lenis = window.Lenis ? new window.Lenis({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        direction: 'vertical',
        gestureDirection: 'vertical',
        smooth: true,
        mouseMultiplier: 1,
        smoothTouch: false,
        touchMultiplier: 2,
    }) : null;

    if (!lenis) {
        console.warn('Lenis not loaded');
        document.documentElement.style.scrollBehavior = 'smooth';
    }

    // Connect Lenis to the animation frame
    function raf(time) {
        if (lenis) lenis.raf(time);
        requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    // 2. CUSTOM CURSOR
    const cursor = document.querySelector('.cursor');
    let mouseX = 0;
    let mouseY = 0;
    let cursorX = 0;
    let cursorY = 0;

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });

    // Smooth cursor follow
    function animateCursor() {
        const speed = 0.2;
        cursorX += (mouseX - cursorX) * speed;
        cursorY += (mouseY - cursorY) * speed;

        cursor.style.left = cursorX + 'px';
        cursor.style.top = cursorY + 'px';

        requestAnimationFrame(animateCursor);
    }
    animateCursor();

    // Hover effects
    document.querySelectorAll('a, button, .work-item, .capability-category').forEach(link => {
        link.addEventListener('mouseenter', () => {
            cursor.style.transform = 'translate(-50%, -50%) scale(2.5)';
            cursor.style.backgroundColor = 'rgba(255, 255, 255, 0.1)';
            cursor.style.backdropFilter = 'blur(2px)';
            cursor.style.border = '1px solid rgba(255,255,255,0.2)';
        });
        link.addEventListener('mouseleave', () => {
            cursor.style.transform = 'translate(-50%, -50%) scale(1)';
            cursor.style.backgroundColor = '#fff';
            cursor.style.backdropFilter = 'none';
            cursor.style.border = 'none';
        });
    });

    // 3. PARALLAX EFFECT
    // Select elements to animate
    const heroContent = document.querySelector('.hero-content');
    const heroImage = document.querySelector('.hero-image');

    // Listen to Lenis scroll event
    if (lenis) {
        lenis.on('scroll', ({ scroll }) => {
            // Hero Parallax
            if (heroContent) {
                heroContent.style.transform = `translateY(${scroll * 0.4}px)`;
                heroContent.style.opacity = 1 - (scroll / 700);
            }
            if (heroImage) {
                heroImage.style.transform = `scale(${1 + scroll * 0.0005})`;
            }

            // Generic Parallax for elements with data-speed
            document.querySelectorAll('[data-speed]').forEach(el => {
                const speed = el.getAttribute('data-speed');
                const yPos = -(scroll * speed);
                // This is a simple global parallax. For section-based, we'd need bounding rects.
                // keeping it simple for "moving effect"
            });

            // Progress Bar
            const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
            const scrolledPct = (scroll / height) * 100;
            document.querySelector('.progress-bar').style.width = scrolledPct + '%';

            // Nav Background
            const nav = document.querySelector('nav');
            if (scroll > 50) {
                nav.classList.add('scrolled');
            } else {
                nav.classList.remove('scrolled');
            }

            // Hide scroll indicator
            const scrollInd = document.querySelector('.scroll-indicator');
            if (scrollInd) {
                if (scroll > 100) scrollInd.style.opacity = '0';
                else scrollInd.style.opacity = '0.5';
            }
        });
    }

    // 4. REVEAL TEXT ANIMATION (Intersection Observer)
    const observerOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, observerOptions);

    document.querySelectorAll('.reveal-text, .work-item, .capability-category, .achievement-item, .journey-item').forEach(el => {
        el.classList.add('reveal-text'); // Ensure they have the base class logic
        observer.observe(el);
    });

    // 5. SMOOTH SCROLL LINKS (delegate to Lenis)
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                if (lenis) lenis.scrollTo(target);
                else target.scrollIntoView({ behavior: 'smooth' }); // Fallback
            }
        });
    });

    // 6. MOBILE MENU
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');
    const links = document.querySelectorAll('.nav-links a');

    if (mobileMenuBtn && navLinks) {
        mobileMenuBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            mobileMenuBtn.classList.toggle('active');
            document.body.classList.toggle('no-scroll'); // Optional: lock scroll
        });

        // Close menu when a link is clicked
        links.forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
                mobileMenuBtn.classList.remove('active');
                document.body.classList.remove('no-scroll');
            });
        });
    }

    // Initial Trigger
    setTimeout(() => {
        window.dispatchEvent(new Event('resize')); // Force layout recalc
        document.querySelectorAll('.hero .reveal-text').forEach(el => el.classList.add('active'));
    }, 100);
});
