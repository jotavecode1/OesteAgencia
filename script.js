document.addEventListener('DOMContentLoaded', () => {
    // Mobile Menu Toggle
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    if (hamburger) {
        hamburger.addEventListener('click', () => {
            navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
            if (navLinks.style.display === 'flex') {
                navLinks.style.flexDirection = 'column';
                navLinks.style.position = 'absolute';
                navLinks.style.top = '80px';
                navLinks.style.left = '0';
                navLinks.style.width = '100%';
                navLinks.style.background = 'rgba(5, 5, 5, 0.95)';
                navLinks.style.padding = '20px';
                navLinks.style.borderBottom = '1px solid rgba(255, 255, 255, 0.1)';
            }
        });
    }

    // Smooth Scroll for Anchor Links (Optional enhancement)
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
                // Close mobile menu if open
                if (window.innerWidth <= 768) {
                    navLinks.style.display = 'none';
                }
            }
        });
    });

    // Scroll Animation (Fade In)
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const animatedElements = document.querySelectorAll('.service-card, .timeline-item, .history-text, .section-title');
    
    // Marquee Logic
    const initMarquee = () => {
        const tracks = document.querySelectorAll('.marquee-track');
        
        tracks.forEach(track => {
            // Clone content to ensure seamless loop
            const content = Array.from(track.children);
            
            // We need to fill at least the screen width + buffer
            // But for a simple infinite scroll of 0 to -50%, we just need to double the content
            // provided the original content is wide enough. 
            // If not, we might need to clone multiple times, but let's assume 4 cards * 350px > screen for now
            // or just clone it once which is the standard technique.
            
            content.forEach(item => {
                const clone = item.cloneNode(true);
                clone.setAttribute('aria-hidden', 'true'); // Accessibility
                track.appendChild(clone);
            });

            // Calculate duration based on width for consistent speed
            // Approx 50px per second
            const cardWidth = 350 + 30; // Width + Gap
            const totalWidth = content.length * cardWidth;
            const speed = 50; // pixels per second
            const duration = totalWidth / speed;

            // Apply animation
            const isReverse = track.parentElement.classList.contains('reverse');
            const animationName = isReverse ? 'scroll-right' : 'scroll-left';
            
            track.style.animation = `${animationName} ${duration}s linear infinite`;
            
            // Removed pause on hover as requested ("não parar ela onde está")
        });
    };

    // Initialize Marquee
    initMarquee();
});
