document.addEventListener('DOMContentLoaded', () => {
    // --- Scrollytelling Backgrounds ---
    const bgLayers = document.querySelectorAll('.bg-layer');
    const sections = document.querySelectorAll('.scroll-section');

    const activateBg = (bgId) => {
        bgLayers.forEach(layer => {
            if (layer.id === bgId) {
                layer.classList.add('active');
            } else {
                layer.classList.remove('active');
            }
        });
    };

    const bgObserverOptions = {
        root: null,
        threshold: 0.2,
    };

    const bgObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const bgId = entry.target.getAttribute('data-bg');
                if (bgId) {
                    activateBg(bgId);
                }
            }
        });
    }, bgObserverOptions);

    sections.forEach(section => {
        bgObserver.observe(section);
    });

    // --- Section Fade In/Out Effect ---
    // User requested "fade out fade in" effect.
    // We use a separate observer for the content opacity transition.
    const fadeObserverOptions = {
        root: null,
        threshold: 0.15, // Trigger when 15% is visible
        rootMargin: "-10% 0px -10% 0px" // Shrink the view area slightly to trigger fade out earlier
    };

    const fadeObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('in-view');
            } else {
                entry.target.classList.remove('in-view');
            }
        });
    }, fadeObserverOptions);

    sections.forEach(section => {
        fadeObserver.observe(section);
    });

    // --- Sticky Navbar Logic ---
    const stickyNav = document.getElementById('sticky-nav');
    const heroSection = document.getElementById('hero');

    const navObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            // If hero is NOT intersecting (user scrolled past it), show nav
            if (!entry.isIntersecting) {
                stickyNav.classList.add('visible');
            } else {
                stickyNav.classList.remove('visible');
            }
        });
    }, { threshold: 0.1 });

    if (heroSection) {
        navObserver.observe(heroSection);
    }

    // --- Music Player Interaction (Play/Pause) ---
    const trackItems = document.querySelectorAll('.track-item');

    trackItems.forEach(track => {
        track.addEventListener('click', (e) => {
            if (track.classList.contains('active')) {
                track.classList.remove('active');
                return;
            }
            trackItems.forEach(t => t.classList.remove('active'));
            track.classList.add('active');
        });
    });

    // --- "Shattered Scale" Hover Helper (3D Tilt) ---
    const galleryItems = document.querySelectorAll('.gallery-item');

    galleryItems.forEach(item => {
        item.addEventListener('mouseenter', () => {
            item.style.transition = 'none';
            item.style.transition = 'box-shadow 0.3s ease-in-out';
        });

        item.addEventListener('mousemove', (e) => {
            const rect = item.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;

            const xRot = (y / rect.height) * -15;
            const yRot = (x / rect.width) * 15;

            item.style.transform = `perspective(1000px) scale(1.05) rotateX(${xRot}deg) rotateY(${yRot}deg)`;
        });

        item.addEventListener('mouseleave', () => {
            item.style.transition = 'transform 0.5s ease-in-out, box-shadow 0.3s ease-in-out';
            item.style.transform = 'scale(1) rotateX(0) rotateY(0)';
        });
    });

    // --- Back to Top Button ---
    const backToTopBtn = document.getElementById('backToTop');

    const toggleBackToTop = () => {
        // Check window (desktop standard) or body (scrolling via CSS hack)
        // We use Math.max to be safe across different browser rendering modes
        const scrollTop = Math.max(window.pageYOffset, document.documentElement.scrollTop, document.body.scrollTop);

        if (scrollTop > 500) {
            backToTopBtn.classList.add('visible');
        } else {
            backToTopBtn.classList.remove('visible');
        }
    };

    // Listen on both window and body to cover all scrolling scenarios
    window.addEventListener('scroll', toggleBackToTop);
    document.body.addEventListener('scroll', toggleBackToTop);

    backToTopBtn.addEventListener('click', () => {
        // Try scrolling everything to 0 to be sure
        window.scrollTo({ top: 0, behavior: 'smooth' });
        document.body.scrollTo({ top: 0, behavior: 'smooth' });
        document.documentElement.scrollTo({ top: 0, behavior: 'smooth' });
    });
});
