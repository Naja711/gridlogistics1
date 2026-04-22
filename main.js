document.addEventListener('DOMContentLoaded', () => {
    // Reveal Animations using Intersection Observer
    const revealElements = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');
    
    const revealCallback = (entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    };

    const revealObserver = new IntersectionObserver(revealCallback, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));

    // Form Submission Mockup
    const contactForm = document.getElementById('contact-form');
    const formStatus = document.getElementById('form-status');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Disable button
            const btn = contactForm.querySelector('button');
            const originalText = btn.textContent;
            btn.textContent = 'Sending...';
            btn.disabled = true;

            // Simulate API call
            setTimeout(() => {
                contactForm.reset();
                btn.textContent = originalText;
                btn.disabled = false;
                
                formStatus.textContent = 'Thank you! Your message has been sent. Our team will contact you shortly.';
                formStatus.style.color = '#4ade80'; // Green
                formStatus.style.marginTop = '1rem';
                formStatus.style.textAlign = 'center';
                
                setTimeout(() => {
                    formStatus.textContent = '';
                }, 5000);
            }, 1500);
        });
    }

    // Cinematic Video Scrubbing on Scroll
    const video = document.getElementById('bg-video');
    const heroSection = document.getElementById('hero');
    const heroContent = document.querySelector('.hero-content');
    
    if (video && heroSection) {
        let scrollTimeout;
        
        // Wait for metadata to load so we have the duration
        video.addEventListener('loadedmetadata', () => {
            window.addEventListener('scroll', () => {
                if (scrollTimeout) {
                    window.cancelAnimationFrame(scrollTimeout);
                }
                
                scrollTimeout = window.requestAnimationFrame(() => {
                    const scrolled = window.scrollY;
                    const heroHeight = heroSection.offsetHeight - window.innerHeight;
                    
                    // Only scrub if within the hero section height (with a small buffer)
                    if (scrolled >= 0 && scrolled <= heroHeight + 100) {
                        // Math.min ensures we don't go past 100%
                        const scrollFraction = Math.min(scrolled / heroHeight, 1);
                        // Skip the first 1 second (logo)
                        const startTime = 1.0;
                        const durationToScrub = (video.duration > startTime) ? video.duration - startTime : 0;
                        const scrubTime = startTime + (durationToScrub * scrollFraction);
                        
                        // Set the video frame
                        if(isFinite(scrubTime)) {
                            video.currentTime = scrubTime;
                        }
                        
                        // Fade out the hero text and scroll indicator as we scroll down
                        if (heroContent) {
                            // Fade out twice as fast as the scroll
                            heroContent.style.opacity = Math.max(1 - (scrollFraction * 2.5), 0);
                            heroContent.style.transform = `translateY(${scrolled * 0.3}px)`;
                        }
                        
                        const scrollIndicator = document.querySelector('.scroll-indicator');
                        if (scrollIndicator) {
                            scrollIndicator.style.opacity = Math.max(1 - (scrollFraction * 5), 0);
                        }
                    }
                });
            });
        });
        
        // Force load video to ensure metadata is fetched
        video.load();
        
        // Jump to 1s initially to hide the logo before scrolling starts
        video.addEventListener('canplay', () => {
            if (video.currentTime < 1.0) {
                video.currentTime = 1.0;
            }
        });
    }

    // Smooth Scroll for local links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
});
