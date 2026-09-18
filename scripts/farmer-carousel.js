/**
 * Mullege Coffee Exporter Plc - Featured Farmer & Social Impact Carousel
 * Responsive, accessible slider showcasing smallholder partner stories,
 * farmgate premiums, CSR infrastructure, and regional terroir.
 */

(function initFarmerCarousel() {
    function setup() {
        const container = document.getElementById('featured-farmer-carousel');
        if (!container) return;

        const track = container.querySelector('.farmer-carousel-track');
        const slides = Array.from(container.querySelectorAll('.farmer-slide'));
        const prevBtn = container.querySelector('#farmer-prev-btn');
        const nextBtn = container.querySelector('#farmer-next-btn');
        const dots = Array.from(container.querySelectorAll('.farmer-dot'));
        const regionPills = Array.from(container.querySelectorAll('.farmer-region-tab'));
        const playToggleBtn = container.querySelector('#farmer-play-toggle');
        const counterCurrent = container.querySelector('#farmer-counter-current');
        const counterTotal = container.querySelector('#farmer-counter-total');
        const liveRegion = container.querySelector('#farmer-live-region');
        const viewport = container.querySelector('.farmer-carousel-viewport');

        if (!track || slides.length === 0) return;

        let currentIndex = 0;
        let isPlaying = true;
        let autoplayTimer = null;
        const AUTOPLAY_INTERVAL = 6000;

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

            // Move the track
            track.style.transform = `translateX(-${currentIndex * 100}%)`;

            // Update slide classes and ARIA
            slides.forEach((slide, idx) => {
                const isActive = idx === currentIndex;
                slide.classList.toggle('active', isActive);
                slide.setAttribute('aria-hidden', (!isActive).toString());
            });

            // Update dots
            dots.forEach((dot, idx) => {
                const isActive = idx === currentIndex;
                dot.classList.toggle('active', isActive);
                dot.setAttribute('aria-current', isActive ? 'true' : 'false');
            });

            // Update region selector tabs
            regionPills.forEach((pill, idx) => {
                const isActive = idx === currentIndex;
                pill.classList.toggle('active', isActive);
                pill.setAttribute('aria-selected', isActive ? 'true' : 'false');
            });

            // Counter
            if (counterCurrent) {
                counterCurrent.textContent = (currentIndex + 1).toString();
            }

            // Screen reader live region
            if (announce && liveRegion) {
                const farmerName = slides[currentIndex].querySelector('.farmer-author-name');
                const farmerRegion = slides[currentIndex].querySelector('.farmer-region-tag');
                if (farmerName) {
                    const regText = farmerRegion ? ` from ${farmerRegion.textContent.trim()}` : '';
                    liveRegion.textContent = `Showing farmer story ${currentIndex + 1} of ${slides.length}: ${farmerName.textContent.trim()}${regText}`;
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
                    playToggleBtn.setAttribute('aria-label', 'Pause farmer stories auto-play');
                } else {
                    if (icon) icon.textContent = '▶';
                    if (text) text.textContent = 'Play';
                    playToggleBtn.setAttribute('aria-label', 'Start farmer stories auto-play');
                }
            }
            if (isPlaying) {
                startAutoplay();
            } else {
                stopAutoplay();
            }
        }

        // Event listeners: Arrow buttons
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

        // Dots navigation
        dots.forEach((dot, idx) => {
            dot.addEventListener('click', () => {
                updateSlide(idx, true);
                if (isPlaying) startAutoplay();
            });
        });

        // Region pills navigation
        regionPills.forEach((pill, idx) => {
            pill.addEventListener('click', () => {
                updateSlide(idx, true);
                if (isPlaying) startAutoplay();
            });
        });

        // Play / Pause toggle
        if (playToggleBtn) {
            playToggleBtn.addEventListener('click', () => {
                setPlayingState(!isPlaying);
            });
        }

        // Pause autoplay on hover or focus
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
        container.addEventListener('keydown', (e) => {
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

        // Touch gestures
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
            if (Math.abs(deltaX) > 40 && Math.abs(deltaX) > Math.abs(deltaY)) {
                if (deltaX < 0) {
                    nextSlide(true);
                } else {
                    prevSlide(true);
                }
            }
        }

        // Initial setup
        updateSlide(0);
        startAutoplay();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', setup);
    } else {
        setup();
    }
})();
