(function () {
    'use strict';

    const THEME_KEY = 'mullege_theme';
    const storedTheme = localStorage.getItem(THEME_KEY);
    const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;

    const applyTheme = (theme) => {
        document.documentElement.dataset.theme = theme;
        if (document.body) document.body.classList.toggle('night-mode', theme === 'dark');
    };

    applyTheme(storedTheme || (prefersDark ? 'dark' : 'light'));

    const mountToggle = () => {
        if (!document.body) return;
        applyTheme(localStorage.getItem(THEME_KEY) || (prefersDark ? 'dark' : 'light'));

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
        document.addEventListener('DOMContentLoaded', mountToggle, { once: true });
    } else {
        mountToggle();
    }
})();