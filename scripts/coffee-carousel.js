/**
 * Mullege Coffee Exporter - Coffee Varieties & Processing Techniques Carousel
 * Responsive, touch-enabled, accessible image slider.
 */

(function initCoffeeCarousel() {
    function setup() {
        const carousel = document.querySelector('.coffee-carousel-container');
        if (!carousel) return;

        const track = carousel.querySelector('.carousel-track');
        const slides = Array.from(carousel.querySelectorAll('.carousel-slide'));
        const prevBtn = carousel.querySelector('.carousel-arrow.prev');
        const nextBtn = carousel.querySelector('.carousel-arrow.next');
        const dots = Array.from(carousel.querySelectorAll('.carousel-dot'));
        const thumbs = Array.from(carousel.querySelectorAll('.carousel-thumb-btn'));
        const playToggleBtn = carousel.querySelector('#carousel-play-toggle');
        const counterCurrent = carousel.querySelector('#carousel-counter-current');
        const counterTotal = carousel.querySelector('#carousel-counter-total');
        const liveRegion = carousel.querySelector('#carousel-live-region');

        if (!track || slides.length === 0) return;

        let currentIndex = 0;
        let isPlaying = true;
        let autoplayTimer = null;
        const AUTOPLAY_INTERVAL = 5500;

        if (counterTotal) {
            counterTotal.textContent = slides.length.toString();
        }

        function updateSlide(newIndex, announce = false) {
            if (newIndex < 0) {
                currentIndex = slides.length - 1;
            } else if (newIndex >= slides.length) {
                currentIndex = 0;
            } else {
                currentIndex = newIndex;
            }

            // Slide position
            track.style.transform = `translateX(-${currentIndex * 100}%)`;

            // Active classes
            slides.forEach((slide, idx) => {
                const isActive = idx === currentIndex;
                slide.classList.toggle('active', isActive);
                slide.setAttribute('aria-hidden', (!isActive).toString());
            });

            // Dots
            dots.forEach((dot, idx) => {
                const isActive = idx === currentIndex;
                dot.classList.toggle('active', isActive);
                dot.setAttribute('aria-current', isActive ? 'true' : 'false');
            });

            // Thumbnails
            thumbs.forEach((thumb, idx) => {
                const isActive = idx === currentIndex;
                thumb.classList.toggle('active', isActive);
                thumb.setAttribute('aria-current', isActive ? 'true' : 'false');
            });

            // Counter
            if (counterCurrent) {
                counterCurrent.textContent = (currentIndex + 1).toString();
            }

            // Screen reader announcement
            if (announce && liveRegion) {
                const activeTitle = slides[currentIndex].querySelector('.carousel-slide-title');
                if (activeTitle) {
                    liveRegion.textContent = `Showing slide ${currentIndex + 1} of ${slides.length}: ${activeTitle.textContent}`;
                }
            }
        }

        function nextSlide(announce = true) {
            updateSlide(currentIndex + 1, announce);
        }

        function prevSlide(announce = true) {
            updateSlide(currentIndex - 1, announce);
        }

        function startAutoplay() {
            stopAutoplay();
            if (isPlaying) {
                autoplayTimer = setInterval(() => {
                    nextSlide(false);
                }, AUTOPLAY_INTERVAL);
            }
        }

        function stopAutoplay() {
            if (autoplayTimer) {
                clearInterval(autoplayTimer);
                autoplayTimer = null;
            }
        }

        function setPlayingState(playing) {
            isPlaying = playing;
            if (playToggleBtn) {
                const icon = playToggleBtn.querySelector('.toggle-icon');
                const text = playToggleBtn.querySelector('.toggle-text');
                if (isPlaying) {
                    if (icon) icon.textContent = '⏸';
                    if (text) text.textContent = 'Pause';
                    playToggleBtn.setAttribute('aria-label', 'Pause carousel auto-play');
                } else {
                    if (icon) icon.textContent = '▶';
                    if (text) text.textContent = 'Play';
                    playToggleBtn.setAttribute('aria-label', 'Start carousel auto-play');
                }
            }
            if (isPlaying) {
                startAutoplay();
            } else {
                stopAutoplay();
            }
        }

        // Event Listeners: Navigation
        if (nextBtn) {
            nextBtn.addEventListener('click', () => {
                nextSlide(true);
                if (isPlaying) startAutoplay();
            });
        }

        if (prevBtn) {
            prevBtn.addEventListener('click', () => {
                prevSlide(true);
                if (isPlaying) startAutoplay();
            });
        }

        // Event Listeners: Dots
        dots.forEach((dot, idx) => {
            dot.addEventListener('click', () => {
                updateSlide(idx, true);
                if (isPlaying) startAutoplay();
            });
        });

        // Event Listeners: Thumbnails
        thumbs.forEach((thumb, idx) => {
            thumb.addEventListener('click', () => {
                updateSlide(idx, true);
                if (isPlaying) startAutoplay();
            });
        });

        // Play/Pause Button
        if (playToggleBtn) {
            playToggleBtn.addEventListener('click', () => {
                setPlayingState(!isPlaying);
            });
        }

        // Pause on mouse hover or focus-in
        const viewport = carousel.querySelector('.carousel-viewport');
        if (viewport) {
            viewport.addEventListener('mouseenter', stopAutoplay);
            viewport.addEventListener('mouseleave', () => {
                if (isPlaying) startAutoplay();
            });
            viewport.addEventListener('focusin', stopAutoplay);
            viewport.addEventListener('focusout', () => {
                if (isPlaying) startAutoplay();
            });
        }

        // Keyboard navigation
        carousel.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowLeft') {
                e.preventDefault();
                prevSlide(true);
                if (isPlaying) startAutoplay();
            } else if (e.key === 'ArrowRight') {
                e.preventDefault();
                nextSlide(true);
                if (isPlaying) startAutoplay();
            } else if (e.key === 'Home') {
                e.preventDefault();
                updateSlide(0, true);
                if (isPlaying) startAutoplay();
            } else if (e.key === 'End') {
                e.preventDefault();
                updateSlide(slides.length - 1, true);
                if (isPlaying) startAutoplay();
            }
        });

        // Touch swipe support
        let touchStartX = 0;
        let touchEndX = 0;
        let touchStartY = 0;
        let touchEndY = 0;

        if (viewport) {
            viewport.addEventListener('touchstart', (e) => {
                touchStartX = e.changedTouches[0].screenX;
                touchStartY = e.changedTouches[0].screenY;
                stopAutoplay();
            }, { passive: true });

            viewport.addEventListener('touchend', (e) => {
                touchEndX = e.changedTouches[0].screenX;
                touchEndY = e.changedTouches[0].screenY;
                handleGesture();
                if (isPlaying) startAutoplay();
            }, { passive: true });
        }

        function handleGesture() {
            const deltaX = touchEndX - touchStartX;
            const deltaY = touchEndY - touchStartY;
            // Only consider horizontal swipes (ignore vertical scrolling)
            if (Math.abs(deltaX) > 40 && Math.abs(deltaX) > Math.abs(deltaY)) {
                if (deltaX < 0) {
                    nextSlide(true);
                } else {
                    prevSlide(true);
                }
            }
        }

        // Initialize state
        updateSlide(0);
        startAutoplay();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', setup);
    } else {
        setup();
    }
})();
