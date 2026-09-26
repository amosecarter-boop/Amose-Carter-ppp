(function () {
    'use strict';

    const THEME_KEY = 'mullege_theme';
    const TRANSITION_STORAGE_KEY = 'mullege_page_transition_active';
    const storedTheme = localStorage.getItem(THEME_KEY);
    const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;

    const applyTheme = (theme) => {
        document.documentElement.dataset.theme = theme;
        if (document.body) document.body.classList.toggle('night-mode', theme === 'dark');
    };

    applyTheme(storedTheme || (prefersDark ? 'dark' : 'light'));

    // Page name dictionary for transition subtitle
    const PAGE_TITLES = {
        'index.html': 'Home & Origins Portal',
        'our-coffee.html': 'Our Coffee Catalog',
        'company-history.html': 'History & Certifications',
        'hr-portal.html': 'HR & Staff Command Center',
        'contact.html': 'Headquarters & Export Contact',
        'leave.html': 'Annual Leave Calculator',
        'translate.html': 'Amharic Name Transliterator',
        'attendance.html': 'Employee Attendance Tracker',
        'id-card.html': 'Employee ID Card Studio',
        'login.html': 'Staff Portal Sign In',
        'contract-demo.html': 'Employment Contract Preview',
        'payslip-demo.html': 'Official Payslip Preview'
    };

    // Inline high-precision SVG matching the uploaded MULLEGE COFFEE company logo
    const MULLEGE_LOGO_SVG = `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 760" class="mullege-transition-svg" aria-label="Mullege Coffee Logo" role="img">
        <rect width="1000" height="760" rx="36" fill="#ffffff" />
        <!-- Black Outer Arch -->
        <path d="M 254 468 A 278 278 0 1 1 746 468 L 678 468 A 214 214 0 1 0 322 468 Z" fill="#050505" />
        <!-- Central Vertical Black Pillar -->
        <path d="M 455 104 Q 473 108 473 130 L 473 450 L 527 450 L 527 130 Q 527 108 545 104 Z" fill="#050505" />
        <!-- Sky-Blue Interwoven Amharic 'ሙ' (Mu) Emblem -->
        <path fill="#339fd9" fill-rule="evenodd" d="
          M 500 172
          C 392 172, 334 244, 334 334
          C 334 374, 348 404, 370 420
          L 450 420
          L 450 252
          C 464 234, 481 226, 500 226
          C 519 226, 536 234, 548 252
          L 548 420
          L 626 420
          C 648 404, 662 374, 664 330
          L 698 330
          L 698 286
          L 660 286
          C 644 216, 588 172, 500 172
          Z
          M 416 268
          L 416 374
          C 396 374, 388 350, 388 321
          C 388 292, 396 268, 416 268
          Z
          M 578 268
          C 598 268, 606 292, 606 321
          C 606 350, 598 374, 578 374
          L 578 268
          Z
        " />
        <!-- Sky-Blue Horizontal Pedestal Bar -->
        <rect x="226" y="506" width="548" height="56" rx="4" fill="#339fd9" />
        <!-- Bold Black MULLEGE COFFEE Wordmark -->
        <text x="500" y="684" text-anchor="middle" font-family="'Poppins', 'Inter', 'Arial Black', sans-serif" font-weight="800" font-size="86" letter-spacing="2.2" fill="#050505">MULLEGE COFFEE</text>
      </svg>
    `;

    function injectTransitionStyles() {
        if (document.getElementById('mullege-page-transition-styles')) return;
        const style = document.createElement('style');
        style.id = 'mullege-page-transition-styles';
        style.textContent = `
            #mullege-page-transition {
                position: fixed;
                inset: 0;
                z-index: 2147483646;
                display: flex;
                flex-direction: column;
                align-items: center;
                justify-content: center;
                background: radial-gradient(circle at 50% 38%, rgba(51, 159, 217, 0.22) 0%, rgba(15, 36, 61, 0.96) 58%, rgba(7, 16, 29, 0.99) 100%);
                backdrop-filter: blur(14px);
                -webkit-backdrop-filter: blur(14px);
                opacity: 0;
                visibility: hidden;
                pointer-events: none;
                transition: opacity 0.36s cubic-bezier(0.16, 1, 0.3, 1), visibility 0.36s cubic-bezier(0.16, 1, 0.3, 1);
            }
            #mullege-page-transition.is-visible {
                opacity: 1;
                visibility: visible;
                pointer-events: all;
            }
            .mullege-transition-card {
                position: relative;
                background: #ffffff;
                border-radius: 26px;
                padding: 24px 34px 20px;
                width: min(310px, 82vw);
                box-shadow: 0 28px 65px rgba(0, 0, 0, 0.5), 0 0 0 4px rgba(51, 159, 217, 0.42), 0 0 48px rgba(51, 159, 217, 0.28);
                display: flex;
                flex-direction: column;
                align-items: center;
                transform: translateY(14px) scale(0.92);
                transition: transform 0.42s cubic-bezier(0.34, 1.25, 0.64, 1);
                overflow: hidden;
            }
            #mullege-page-transition.is-visible .mullege-transition-card {
                transform: translateY(0) scale(1);
            }
            .mullege-transition-card::after {
                content: '';
                position: absolute;
                top: 0;
                left: -120%;
                width: 75%;
                height: 100%;
                background: linear-gradient(90deg, transparent, rgba(51, 159, 217, 0.14), transparent);
                transform: skewX(-20deg);
                animation: mullegeLogoSweep 1.25s ease-in-out infinite;
                pointer-events: none;
            }
            @keyframes mullegeLogoSweep {
                0% { left: -120%; }
                100% { left: 160%; }
            }
            .mullege-transition-svg {
                width: 100%;
                height: auto;
                max-height: 185px;
                display: block;
                filter: drop-shadow(0 2px 6px rgba(0, 0, 0, 0.06));
            }
            .mullege-transition-progress-track {
                width: 100%;
                height: 5px;
                background: #e2e8f0;
                border-radius: 999px;
                margin-top: 14px;
                overflow: hidden;
                position: relative;
            }
            .mullege-transition-progress-bar {
                height: 100%;
                width: 45%;
                background: linear-gradient(90deg, #0f243d 0%, #339fd9 55%, #c2872f 100%);
                border-radius: 999px;
                animation: mullegeProgressSlide 0.85s cubic-bezier(0.4, 0, 0.2, 1) infinite;
            }
            @keyframes mullegeProgressSlide {
                0% { transform: translateX(-100%); width: 45%; }
                50% { width: 65%; }
                100% { transform: translateX(220%); width: 45%; }
            }
            .mullege-transition-caption {
                margin-top: 16px;
                color: #f8fafc;
                font-family: 'Poppins', system-ui, -apple-system, sans-serif;
                font-size: 0.84rem;
                font-weight: 600;
                letter-spacing: 0.04em;
                text-align: center;
                text-shadow: 0 2px 8px rgba(0, 0, 0, 0.45);
                display: flex;
                align-items: center;
                gap: 8px;
            }
            .mullege-transition-dot {
                width: 8px;
                height: 8px;
                border-radius: 50%;
                background: #339fd9;
                box-shadow: 0 0 10px #339fd9;
                animation: mullegeDotPulse 1s ease-in-out infinite alternate;
            }
            @keyframes mullegeDotPulse {
                from { transform: scale(0.85); opacity: 0.65; }
                to { transform: scale(1.25); opacity: 1; }
            }
            @media print {
                #mullege-page-transition {
                    display: none !important;
                }
            }
        `;
        document.head.appendChild(style);
    }

    function ensureTransitionOverlay() {
        injectTransitionStyles();
        let overlay = document.getElementById('mullege-page-transition');
        if (!overlay && document.body) {
            overlay = document.createElement('div');
            overlay.id = 'mullege-page-transition';
            overlay.setAttribute('aria-hidden', 'true');
            overlay.innerHTML = `
                <div class="mullege-transition-card">
                    ${MULLEGE_LOGO_SVG}
                    <div class="mullege-transition-progress-track">
                        <div class="mullege-transition-progress-bar"></div>
                    </div>
                </div>
                <div class="mullege-transition-caption">
                    <span class="mullege-transition-dot"></span>
                    <span id="mullege-transition-label">Mullege Coffee Exporter Plc · Est. 1953</span>
                </div>
            `;
            document.body.appendChild(overlay);
        }
        return overlay;
    }

    function resolveTargetLabel(hrefOrText) {
        if (!hrefOrText) return 'Mullege Coffee Exporter Plc';
        try {
            const clean = hrefOrText.split('#')[0].split('?')[0].split('/').pop() || 'index.html';
            if (PAGE_TITLES[clean]) {
                return 'Opening ' + PAGE_TITLES[clean] + '…';
            }
        } catch (e) {}
        return 'Mullege Coffee Exporter Plc';
    }

    let hideTimer = null;

    function showTransitionOverlay(label, durationMs, onComplete) {
        const overlay = ensureTransitionOverlay();
        if (!overlay) {
            if (typeof onComplete === 'function') onComplete();
            return;
        }
        const labelEl = document.getElementById('mullege-transition-label');
        if (labelEl && label) {
            labelEl.textContent = label;
        }
        if (hideTimer) {
            clearTimeout(hideTimer);
            hideTimer = null;
        }
        overlay.classList.add('is-visible');

        if (durationMs && durationMs > 0) {
            hideTimer = setTimeout(() => {
                if (typeof onComplete === 'function') {
                    onComplete();
                } else {
                    overlay.classList.remove('is-visible');
                }
            }, durationMs);
        }
    }

    function hideTransitionOverlay(delayMs = 0) {
        const overlay = document.getElementById('mullege-page-transition');
        if (!overlay) return;
        if (hideTimer) {
            clearTimeout(hideTimer);
            hideTimer = null;
        }
        if (delayMs > 0) {
            hideTimer = setTimeout(() => {
                overlay.classList.remove('is-visible');
            }, delayMs);
        } else {
            overlay.classList.remove('is-visible');
        }
    }

    // Expose global API for programmatic transitions
    window.MullegePageTransition = {
        show: showTransitionOverlay,
        hide: hideTransitionOverlay,
        flash(label, duration = 380) {
            showTransitionOverlay(label || 'Mullege Coffee Exporter Plc', duration);
        }
    };

    const mountToggleAndTransitions = () => {
        if (!document.body) return;
        applyTheme(localStorage.getItem(THEME_KEY) || (prefersDark ? 'dark' : 'light'));

        // 1. Mount Company Logo Page Transition Overlay & play entrance reveal
        const overlay = ensureTransitionOverlay();
        const currentFile = (window.location.pathname.split('/').pop() || 'index.html').toLowerCase();
        const wasTransitioning = sessionStorage.getItem(TRANSITION_STORAGE_KEY);
        if (overlay) {
            const labelEl = document.getElementById('mullege-transition-label');
            if (labelEl) {
                labelEl.textContent = PAGE_TITLES[currentFile]
                    ? `${PAGE_TITLES[currentFile]} · Mullege Coffee`
                    : 'Mullege Coffee Exporter Plc · Est. 1953';
            }
            overlay.classList.add('is-visible');
            sessionStorage.removeItem(TRANSITION_STORAGE_KEY);
            hideTransitionOverlay(wasTransitioning ? 420 : 380);
        }

        // 2. Intercept page-to-page link clicks so the company logo appears on every page transition
        if (document.body.dataset.transitionBound !== 'true') {
            document.body.dataset.transitionBound = 'true';

            document.addEventListener('click', (e) => {
                // Check for in-page tab buttons (.hr-tab, .att-tab) for smooth branded flash
                const tabBtn = e.target.closest('.hr-tab, .att-tab');
                if (tabBtn && !tabBtn.classList.contains('active')) {
                    const tabTitle = (tabBtn.textContent || '').trim();
                    showTransitionOverlay(tabTitle ? `Switching to ${tabTitle}…` : 'Mullege Coffee Portal', 320);
                    return;
                }

                const anchor = e.target.closest('a[href]');
                if (!anchor) return;

                // Ignore modified clicks, new tabs, downloads, mailto, tel, javascript, or pure hash anchors on the same page
                if (
                    e.defaultPrevented ||
                    e.button !== 0 ||
                    e.metaKey ||
                    e.ctrlKey ||
                    e.shiftKey ||
                    e.altKey ||
                    anchor.target === '_blank' ||
                    anchor.hasAttribute('download')
                ) {
                    return;
                }

                const rawHref = anchor.getAttribute('href') || '';
                if (
                    !rawHref ||
                    rawHref.startsWith('#') ||
                    rawHref.startsWith('javascript:') ||
                    rawHref.startsWith('mailto:') ||
                    rawHref.startsWith('tel:')
                ) {
                    return;
                }

                let targetUrl;
                try {
                    targetUrl = new URL(anchor.href, window.location.href);
                } catch (err) {
                    return;
                }

                // Only intercept same-origin navigation
                if (targetUrl.origin !== window.location.origin) return;

                // If same pathname and same search and only hash differs, do not reload
                if (
                    targetUrl.pathname === window.location.pathname &&
                    targetUrl.search === window.location.search &&
                    targetUrl.hash
                ) {
                    return;
                }

                e.preventDefault();
                const destLabel = resolveTargetLabel(targetUrl.pathname);
                try {
                    sessionStorage.setItem(TRANSITION_STORAGE_KEY, '1');
                } catch (err) {}

                showTransitionOverlay(destLabel, 380, () => {
                    window.location.href = targetUrl.href;
                });
            });

            // Ensure overlay hides cleanly if restored from bfcache (Back/Forward buttons)
            window.addEventListener('pageshow', () => {
                hideTransitionOverlay(180);
            });
        }

        // 3. Mount Night/Day Theme Toggle Button
        const toggle = document.getElementById('theme-toggle') || document.createElement('button');
        if (!toggle.id) {
            toggle.type = 'button';
            toggle.id = 'theme-toggle';
            toggle.className = 'theme-toggle';
            document.body.appendChild(toggle);
        }
        toggle.style.cssText = [
            'position:fixed',
            'right:18px',
            'top:14px',
            'bottom:auto',
            'z-index:2147483647',
            'display:inline-flex',
            'align-items:center',
            'gap:6px',
            'padding:9px 13px',
            'border:1px solid rgba(148,163,184,.55)',
            'border-radius:999px',
            'background:#0f172a',
            'color:#f8fafc',
            'box-shadow:0 6px 20px rgba(0,0,0,.28)',
            'font:700 12px Poppins,Arial,sans-serif',
            'line-height:1',
            'cursor:pointer',
            'visibility:visible',
            'opacity:1'
        ].join(';');
        toggle.setAttribute('aria-label', 'Toggle night mode');
        toggle.title = 'Toggle night mode';

        const updateLabel = () => {
            const isDark = document.documentElement.dataset.theme === 'dark';
            toggle.innerHTML = isDark ? '☀️ <span>Day mode</span>' : '🌙 <span>Night mode</span>';
            toggle.setAttribute('aria-pressed', String(isDark));
        };

        if (toggle.dataset.bound !== 'true') {
            toggle.addEventListener('click', () => {
                const nextTheme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
                localStorage.setItem(THEME_KEY, nextTheme);
                applyTheme(nextTheme);
                updateLabel();
            });
            toggle.dataset.bound = 'true';
        }

        updateLabel();
    };

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', mountToggleAndTransitions, { once: true });
    } else {
        mountToggleAndTransitions();
    }
})();