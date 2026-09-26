(function () {
    'use strict';

    const THEME_KEY = 'mullege_theme';
    const TRANSITION_STORAGE_KEY = 'mullege_page_transition_active';
    const storedTheme = localStorage.getItem(THEME_KEY);
    const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;

    const applyTheme = (theme) => {
        const isDark = theme === 'dark';
        document.documentElement.dataset.theme = theme;
        document.documentElement.style.backgroundColor = isDark ? '#0b1e3c' : '#ffffff';
        if (document.body) {
            document.body.classList.toggle('night-mode', isDark);
            document.body.style.backgroundColor = isDark ? '#0b1e3c' : '#ffffff';
        }
    };

    applyTheme(storedTheme || (prefersDark ? 'dark' : 'light'));

    // Page name dictionary for transition subtitle
    const PAGE_TITLES = {
        'index.html': 'Home & Origins Portal',
        'our-coffee.html': 'Our Coffee Catalog',
        'company-history.html': 'History, Heritage & Global Trade',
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

    // Inline high-precision SVG matching the uploaded MULLEGE COFFEE company logo (with white badge for transition card)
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

    // Transparent-canvas inline SVG for centered page background watermark on all pages
    // Automatically adapts colors so it is clearly visible on BOTH Day Mode (White #ffffff) and Night Mode (Dark Blue #0b1e3c)
    const MULLEGE_BG_WATERMARK_SVG = `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 760" class="mullege-bg-watermark-svg" aria-hidden="true">
        <!-- Outer Arch -->
        <path class="bg-logo-ink" d="M 254 468 A 278 278 0 1 1 746 468 L 678 468 A 214 214 0 1 0 322 468 Z" />
        <!-- Central Vertical Pillar -->
        <path class="bg-logo-ink" d="M 455 104 Q 473 108 473 130 L 473 450 L 527 450 L 527 130 Q 527 108 545 104 Z" />
        <!-- Sky-Blue Interwoven Amharic 'ሙ' (Mu) Emblem -->
        <path class="bg-logo-blue" fill-rule="evenodd" d="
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
        <rect class="bg-logo-blue" x="226" y="506" width="548" height="56" rx="4" />
        <!-- Bold MULLEGE COFFEE Wordmark -->
        <text class="bg-logo-ink" x="500" y="684" text-anchor="middle" font-family="'Poppins', 'Inter', 'Arial Black', sans-serif" font-weight="800" font-size="86" letter-spacing="2.2">MULLEGE COFFEE</text>
      </svg>
    `;

    function injectTransitionStyles() {
        if (document.getElementById('mullege-page-transition-styles')) return;
        const style = document.createElement('style');
        style.id = 'mullege-page-transition-styles';
        style.textContent = `
            /* =====================================================================
               0. UNIVERSAL DAY MODE (WHITE #ffffff) & NIGHT MODE (DARK BLUE #0b1e3c)
               ===================================================================== */
            html:not([data-theme="dark"]),
            body:not(.night-mode) {
                background-color: #ffffff !important;
            }
            html[data-theme="dark"],
            body.night-mode {
                background-color: #0b1e3c !important;
            }
            body:not(.night-mode) .right-panel {
                background-color: #ffffff !important;
            }
            body.night-mode .right-panel {
                background-color: #0b1e3c !important;
            }

            /* =====================================================================
               1. GLOBAL CENTERED PAGE BACKGROUND LOGO (VISIBLE IN BOTH THEMES)
               ===================================================================== */
            #mullege-global-bg-logo {
                position: fixed;
                top: 50%;
                left: 50%;
                transform: translate(-50%, -50%);
                width: min(580px, 84vw);
                height: auto;
                z-index: 1;
                pointer-events: none;
                user-select: none;
                display: flex;
                align-items: center;
                justify-content: center;
                opacity: 0.24;
                transition: opacity 0.35s ease, filter 0.35s ease;
            }

            /* Day Mode (White #ffffff Page Background):
               Deep Obsidian Navy-Black Arch & Wordmark + Vibrant Sky-Blue 'ሙ' Emblem */
            body:not(.night-mode) #mullege-global-bg-logo .bg-logo-ink,
            body:not(.night-mode) #mullege-global-bg-logo-veil .bg-logo-ink {
                fill: #050d1a;
                stroke: rgba(255, 255, 255, 0.9);
                stroke-width: 6px;
                paint-order: stroke fill;
            }
            body:not(.night-mode) #mullege-global-bg-logo .bg-logo-blue,
            body:not(.night-mode) #mullege-global-bg-logo-veil .bg-logo-blue {
                fill: #1b8ad6;
                stroke: rgba(255, 255, 255, 0.85);
                stroke-width: 4px;
                paint-order: stroke fill;
            }

            /* Night Mode (Dark Blue #0b1e3c Page Background):
               Crisp Pure White Arch & Wordmark + Luminous Sky-Blue 'ሙ' Emblem */
            body.night-mode #mullege-global-bg-logo {
                opacity: 0.28;
                filter: drop-shadow(0 0 22px rgba(76, 195, 255, 0.26));
            }
            body.night-mode #mullege-global-bg-logo .bg-logo-ink,
            body.night-mode #mullege-global-bg-logo-veil .bg-logo-ink {
                fill: #ffffff;
                stroke: rgba(7, 19, 40, 0.9);
                stroke-width: 6px;
                paint-order: stroke fill;
            }
            body.night-mode #mullege-global-bg-logo .bg-logo-blue,
            body.night-mode #mullege-global-bg-logo-veil .bg-logo-blue {
                fill: #4cc3ff;
                stroke: rgba(7, 19, 40, 0.8);
                stroke-width: 4px;
                paint-order: stroke fill;
            }

            /* Secondary Centered Ambient Veil so the logo remains clearly visible even over inner cards */
            #mullege-global-bg-logo-veil {
                position: fixed;
                top: 50%;
                left: 50%;
                transform: translate(-50%, -50%);
                width: min(580px, 84vw);
                height: auto;
                z-index: 45;
                pointer-events: none;
                user-select: none;
                display: flex;
                align-items: center;
                justify-content: center;
                opacity: 0.12;
                transition: opacity 0.35s ease;
            }
            body.night-mode #mullege-global-bg-logo-veil {
                opacity: 0.15;
                filter: drop-shadow(0 0 14px rgba(76, 195, 255, 0.2));
            }

            .mullege-bg-watermark-svg {
                width: 100%;
                height: auto;
                display: block;
            }

            /* Header Centered Background Watermark Emblem */
            header .header-centered-bg-logo {
                position: absolute;
                top: 50%;
                left: 50%;
                transform: translate(-50%, -50%);
                width: min(410px, 76vw);
                pointer-events: none;
                user-select: none;
                opacity: 0.15;
                z-index: 0;
            }
            header .header-centered-bg-logo .bg-logo-ink {
                fill: #ffffff;
            }
            header .header-centered-bg-logo .bg-logo-blue {
                fill: #4cc3ff;
            }

            /* Translucent surfaces without blur so the centered background logo shines clearly through all cards in both Day & Night modes */
            main.container,
            .tab-panel,
            .left-panel,
            .right-panel,
            .payslip-wrap {
                position: relative;
                z-index: 2;
            }
            body:not(.night-mode) .content-card,
            body:not(.night-mode) .coffee-carousel-container,
            body:not(.night-mode) .station-weather-bar-wrapper,
            body:not(.night-mode) .region-inspector-card,
            body:not(.night-mode) .farmer-carousel-viewport,
            body:not(.night-mode) .farmer-content-side,
            body:not(.night-mode) .community-project-card,
            body:not(.night-mode) .pipeline-stage-panel,
            body:not(.night-mode) .metric-card,
            body:not(.night-mode) .quick-link-card,
            body:not(.night-mode) .coffee-card,
            body:not(.night-mode) .company-timeline-content,
            body:not(.night-mode) .company-cert-card,
            body:not(.night-mode) .cert-card-enhanced,
            body:not(.night-mode) .cert-card,
            body:not(.night-mode) .facility-card,
            body:not(.night-mode) .station-registry-card,
            body:not(.night-mode) .esg-card,
            body:not(.night-mode) .id-card-wrapper,
            body:not(.night-mode) .login-card,
            body:not(.night-mode) .doc,
            body:not(.night-mode) .ps-card,
            body:not(.night-mode) .payslip,
            body:not(.night-mode) .preview-card {
                background: rgba(255, 255, 255, 0.72) !important;
                backdrop-filter: none !important;
                -webkit-backdrop-filter: none !important;
            }

            body.night-mode .content-card,
            body.night-mode .coffee-carousel-container,
            body.night-mode .station-weather-bar-wrapper,
            body.night-mode .region-inspector-card,
            body.night-mode .farmer-carousel-viewport,
            body.night-mode .farmer-content-side,
            body.night-mode .community-project-card,
            body.night-mode .pipeline-stage-panel,
            body.night-mode .metric-card,
            body.night-mode .quick-link-card,
            body.night-mode .coffee-card,
            body.night-mode .company-timeline-content,
            body.night-mode .company-cert-card,
            body.night-mode .cert-card-enhanced,
            body.night-mode .cert-card,
            body.night-mode .facility-card,
            body.night-mode .station-registry-card,
            body.night-mode .esg-card,
            body.night-mode .id-card-wrapper,
            body.night-mode .login-card,
            body.night-mode .doc,
            body.night-mode .ps-card,
            body.night-mode .payslip,
            body.night-mode .preview-card {
                background: rgba(13, 34, 68, 0.72) !important;
                border-color: #1e3f70 !important;
                backdrop-filter: none !important;
                -webkit-backdrop-filter: none !important;
            }
            body.night-mode .hr-tabs,
            body.night-mode .att-tabs,
            body.night-mode nav {
                background: rgba(11, 30, 60, 0.88) !important;
                border-color: #1e3f70 !important;
            }

            /* =====================================================================
               2. BRANDED CENTERED COMPANY LOGO PAGE-TRANSITION LOADER OVERLAY
               ===================================================================== */
            #mullege-page-transition {
                position: fixed;
                inset: 0;
                z-index: 2147483646;
                background: radial-gradient(circle at 50% 50%, rgba(51, 159, 217, 0.26) 0%, rgba(11, 30, 60, 0.96) 58%, rgba(5, 14, 28, 0.99) 100%);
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
            /* Orbital glowing loader ring behind centered logo card */
            .mullege-transition-halo {
                position: fixed;
                top: 50%;
                left: 50%;
                width: min(390px, 92vw);
                height: min(390px, 92vw);
                transform: translate(-50%, -50%);
                border-radius: 50%;
                border: 2px dashed rgba(76, 195, 255, 0.38);
                box-shadow: 0 0 60px rgba(51, 159, 217, 0.22);
                animation: mullegeOrbitSpin 8s linear infinite;
                pointer-events: none;
            }
            @keyframes mullegeOrbitSpin {
                from { transform: translate(-50%, -50%) rotate(0deg); }
                to { transform: translate(-50%, -50%) rotate(360deg); }
            }
            /* Strictly dead-center in the viewport */
            .mullege-transition-card {
                position: fixed;
                top: 50%;
                left: 50%;
                transform: translate(-50%, -50%) scale(0.92);
                background: #ffffff;
                border-radius: 26px;
                padding: 26px 36px 22px;
                width: min(324px, 84vw);
                box-shadow: 0 28px 65px rgba(0, 0, 0, 0.55), 0 0 0 4px rgba(51, 159, 217, 0.52), 0 0 58px rgba(51, 159, 217, 0.36);
                display: flex;
                flex-direction: column;
                align-items: center;
                justify-content: center;
                transition: transform 0.42s cubic-bezier(0.34, 1.25, 0.64, 1);
                overflow: hidden;
            }
            #mullege-page-transition.is-visible .mullege-transition-card {
                transform: translate(-50%, -50%) scale(1);
            }
            .mullege-transition-card::after {
                content: '';
                position: absolute;
                top: 0;
                left: -120%;
                width: 75%;
                height: 100%;
                background: linear-gradient(90deg, transparent, rgba(51, 159, 217, 0.16), transparent);
                transform: skewX(-20deg);
                animation: mullegeLogoSweep 1.2s ease-in-out infinite;
                pointer-events: none;
            }
            @keyframes mullegeLogoSweep {
                0% { left: -120%; }
                100% { left: 160%; }
            }
            .mullege-transition-svg {
                width: 100%;
                height: auto;
                max-height: 195px;
                display: block;
                margin: 0 auto;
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
                position: fixed;
                top: calc(50% + 150px);
                left: 50%;
                transform: translateX(-50%);
                width: max-content;
                max-width: 90vw;
                color: #f8fafc;
                font-family: 'Poppins', system-ui, -apple-system, sans-serif;
                font-size: 0.85rem;
                font-weight: 600;
                letter-spacing: 0.04em;
                text-align: center;
                text-shadow: 0 2px 8px rgba(0, 0, 0, 0.45);
                display: flex;
                align-items: center;
                justify-content: center;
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
                #mullege-page-transition,
                #mullege-global-bg-logo,
                #mullege-global-bg-logo-veil {
                    display: none !important;
                }
            }
        `;
        document.head.appendChild(style);
    }

    function ensureBackgroundLogoAndTransitionOverlay() {
        injectTransitionStyles();

        // 1. Mount Primary Centered Page Background Logo Watermark on every page
        if (document.body && !document.getElementById('mullege-global-bg-logo')) {
            const bgLayer = document.createElement('div');
            bgLayer.id = 'mullege-global-bg-logo';
            bgLayer.setAttribute('aria-hidden', 'true');
            bgLayer.innerHTML = MULLEGE_BG_WATERMARK_SVG;
            document.body.insertBefore(bgLayer, document.body.firstChild);
        }

        // Mount Secondary Centered Ambient Veil so the logo stays visible even over dense inner cards
        if (document.body && !document.getElementById('mullege-global-bg-logo-veil')) {
            const veilLayer = document.createElement('div');
            veilLayer.id = 'mullege-global-bg-logo-veil';
            veilLayer.setAttribute('aria-hidden', 'true');
            veilLayer.innerHTML = MULLEGE_BG_WATERMARK_SVG;
            document.body.appendChild(veilLayer);
        }

        // Also inject centered watermark into <header> so hero banner also shows the background logo in center
        const headerEl = document.querySelector('header');
        if (headerEl && !headerEl.querySelector('.header-centered-bg-logo')) {
            const headerBg = document.createElement('div');
            headerBg.className = 'header-centered-bg-logo';
            headerBg.setAttribute('aria-hidden', 'true');
            headerBg.innerHTML = MULLEGE_BG_WATERMARK_SVG;
            headerEl.insertBefore(headerBg, headerEl.firstChild);
        }

        // 2. Mount Centered Transition Overlay
        let overlay = document.getElementById('mullege-page-transition');
        if (!overlay && document.body) {
            overlay = document.createElement('div');
            overlay.id = 'mullege-page-transition';
            overlay.setAttribute('aria-hidden', 'true');
            overlay.innerHTML = `
                <div class="mullege-transition-halo"></div>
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
                return 'Loading ' + PAGE_TITLES[clean] + '…';
            }
        } catch (e) {}
        return 'Mullege Coffee Exporter Plc';
    }

    let hideTimer = null;

    function showTransitionOverlay(label, durationMs, onComplete) {
        const overlay = ensureBackgroundLogoAndTransitionOverlay();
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
        flash(label, duration = 420) {
            showTransitionOverlay(label || 'Mullege Coffee Exporter Plc', duration);
        }
    };

    const mountToggleAndTransitions = () => {
        if (!document.body) return;
        applyTheme(localStorage.getItem(THEME_KEY) || (prefersDark ? 'dark' : 'light'));

        // 1. Mount Centered Background Logo & Transition Overlay
        const overlay = ensureBackgroundLogoAndTransitionOverlay();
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
            hideTransitionOverlay(wasTransitioning ? 460 : 400);
        }

        // 2. Intercept page-to-page link clicks so the centered company logo loader appears on every navigation
        if (document.body.dataset.transitionBound !== 'true') {
            document.body.dataset.transitionBound = 'true';

            document.addEventListener('click', (e) => {
                const tabBtn = e.target.closest('.hr-tab, .att-tab');
                if (tabBtn && !tabBtn.classList.contains('active')) {
                    const tabTitle = (tabBtn.textContent || '').trim();
                    showTransitionOverlay(tabTitle ? `Switching to ${tabTitle}…` : 'Mullege Coffee Portal', 340);
                    return;
                }

                const anchor = e.target.closest('a[href]');
                if (!anchor) return;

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

                if (targetUrl.origin !== window.location.origin) return;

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

                showTransitionOverlay(destLabel, 420, () => {
                    window.location.href = targetUrl.href;
                });
            });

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