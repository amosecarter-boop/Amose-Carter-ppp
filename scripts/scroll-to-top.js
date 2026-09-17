(function () {
    'use strict';

    function initScrollToTop() {
        let btn = document.getElementById('scroll-to-top');
        if (!btn) {
            btn = document.createElement('button');
            btn.id = 'scroll-to-top';
            btn.className = 'scroll-to-top';
            btn.type = 'button';
            btn.setAttribute('aria-label', 'Scroll to top');
            btn.title = 'Scroll to top';
            btn.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="18 15 12 9 6 15"></polyline></svg>';
            document.body.appendChild(btn);
        }

        if (window.MullegeI18n && typeof window.MullegeI18n.t === 'function') {
            const localized = window.MullegeI18n.t('scroll_to_top');
            if (localized) {
                btn.setAttribute('aria-label', localized);
                btn.title = localized;
            }
        }

        const handleScroll = () => {
            const scrollPos = window.pageYOffset || document.documentElement.scrollTop || document.body.scrollTop || 0;
            if (scrollPos > 240) {
                btn.classList.add('visible');
            } else {
                btn.classList.remove('visible');
            }
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        handleScroll();

        if (btn.dataset.bound !== 'true') {
            btn.dataset.bound = 'true';
            btn.addEventListener('click', function (e) {
                e.preventDefault();
                window.scrollTo({
                    top: 0,
                    behavior: 'smooth'
                });
                btn.blur();
            });

            btn.addEventListener('keydown', function (e) {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    window.scrollTo({
                        top: 0,
                        behavior: 'smooth'
                    });
                }
            });
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initScrollToTop);
    } else {
        initScrollToTop();
    }
})();
