/**
 * Mullege Coffee Exporter Plc - Landing Page Visual & Physics Animations
 * 
 * Features:
 * 1. Hero Canvas Particle & Aroma Steam Ambient Physics
 * 2. IntersectionObserver Animated Number Counters with Tabular Gauges
 * 3. Interactive Bean-to-Cup Supply Chain Visual Pipeline Controller
 * 4. Dynamic Terroir & Sensory Radar Chart with SVG Polygon Morphing
 * 5. Smooth Spring Micro-Interactions & 3D Tilt Cards
 */

(function initLandingAnimations() {
    'use strict';

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // =========================================================================
    // 1. HERO CANVAS PARTICLE & AMBIENT AROMA STEAM ENGINE
    // =========================================================================
    function setupHeroParticles() {
        const header = document.querySelector('header');
        if (!header) return;

        let canvas = document.getElementById('hero-particle-canvas');
        if (!canvas) {
            canvas = document.createElement('canvas');
            canvas.id = 'hero-particle-canvas';
            canvas.className = 'hero-particle-canvas';
            canvas.setAttribute('aria-hidden', 'true');
            header.insertBefore(canvas, header.firstChild);
        }

        const ctx = canvas.getContext('2d', { alpha: true });
        if (!ctx) return;

        let width = 0;
        let height = 0;
        let particles = [];
        let animationFrameId = null;
        let mouseX = -999;
        let mouseY = -999;
        let isHovering = false;
        let isVisible = true;

        const PARTICLE_COUNT = 38;

        function resize() {
            const rect = header.getBoundingClientRect();
            width = rect.width;
            height = rect.height;
            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            canvas.width = Math.floor(width * dpr);
            canvas.height = Math.floor(height * dpr);
            canvas.style.width = width + 'px';
            canvas.style.height = height + 'px';
            ctx.scale(dpr, dpr);
        }

        class AmberParticle {
            constructor() {
                this.reset(true);
            }

            reset(initial = false) {
                this.x = Math.random() * (width || 800);
                this.y = initial ? Math.random() * (height || 400) : (height || 400) + Math.random() * 20;
                this.radius = Math.random() * 2.2 + 0.8;
                this.baseAlpha = Math.random() * 0.45 + 0.15;
                this.alpha = this.baseAlpha;
                this.vy = -(Math.random() * 0.45 + 0.2); // Gently rises like warm aroma steam
                this.vx = (Math.random() - 0.5) * 0.35;
                this.wobbleSpeed = Math.random() * 0.02 + 0.008;
                this.wobbleAmp = Math.random() * 1.5 + 0.5;
                this.wobbleOffset = Math.random() * Math.PI * 2;
                // Arabica Gold / Amber Ember glow
                this.hue = Math.random() > 0.3 ? 38 : 210; // Gold or subtle blue luminescence
                this.life = 0;
                this.maxLife = Math.random() * 320 + 200;
            }

            update(tick) {
                this.life++;
                this.y += this.vy;
                this.x += this.vx + Math.sin(tick * this.wobbleSpeed + this.wobbleOffset) * 0.25;

                // Mouse interactivity
                if (isHovering && mouseX > 0 && mouseY > 0) {
                    const dx = this.x - mouseX;
                    const dy = this.y - mouseY;
                    const distSq = dx * dx + dy * dy;
                    if (distSq < 14400 && distSq > 4) { // 120px radius
                        const dist = Math.sqrt(distSq);
                        const force = (1 - dist / 120) * 1.2;
                        this.x += (dx / dist) * force;
                        this.y += (dy / dist) * force;
                    }
                }

                // Fade in and out smoothly
                const progress = this.life / this.maxLife;
                if (progress < 0.2) {
                    this.alpha = this.baseAlpha * (progress / 0.2);
                } else if (progress > 0.8) {
                    this.alpha = this.baseAlpha * (1 - (progress - 0.8) / 0.2);
                }

                if (this.y < -20 || this.x < -20 || this.x > width + 20 || this.life >= this.maxLife) {
                    this.reset(false);
                }
            }

            draw() {
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
                if (this.hue === 38) {
                    ctx.fillStyle = `rgba(224, 168, 77, ${this.alpha})`;
                    ctx.shadowColor = 'rgba(217, 159, 67, 0.4)';
                } else {
                    ctx.fillStyle = `rgba(96, 165, 250, ${this.alpha * 0.8})`;
                    ctx.shadowColor = 'rgba(96, 165, 250, 0.3)';
                }
                ctx.shadowBlur = 6;
                ctx.fill();
                ctx.shadowBlur = 0;
            }
        }

        function initParticles() {
            resize();
            particles = [];
            for (let i = 0; i < PARTICLE_COUNT; i++) {
                particles.push(new AmberParticle());
            }
        }

        let tick = 0;
        function animate() {
            if (!isVisible || prefersReducedMotion) return;
            tick++;
            ctx.clearRect(0, 0, width, height);

            // Connect nearby particles with subtle ethereal lines
            for (let i = 0; i < particles.length; i++) {
                for (let j = i + 1; j < particles.length; j++) {
                    const dx = particles[i].x - particles[j].x;
                    const dy = particles[i].y - particles[j].y;
                    const distSq = dx * dx + dy * dy;
                    if (distSq < 4900) { // 70px
                        const dist = Math.sqrt(distSq);
                        const lineAlpha = (1 - dist / 70) * 0.12 * Math.min(particles[i].alpha, particles[j].alpha);
                        if (lineAlpha > 0.01) {
                            ctx.beginPath();
                            ctx.moveTo(particles[i].x, particles[i].y);
                            ctx.lineTo(particles[j].x, particles[j].y);
                            ctx.strokeStyle = `rgba(217, 159, 67, ${lineAlpha})`;
                            ctx.lineWidth = 0.75;
                            ctx.stroke();
                        }
                    }
                }
            }

            for (let i = 0; i < particles.length; i++) {
                particles[i].update(tick);
                particles[i].draw();
            }

            animationFrameId = requestAnimationFrame(animate);
        }

        // Visibility observer to halt animation when off-screen
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                isVisible = entry.isIntersecting;
                if (isVisible && !animationFrameId && !prefersReducedMotion) {
                    animate();
                } else if (!isVisible && animationFrameId) {
                    cancelAnimationFrame(animationFrameId);
                    animationFrameId = null;
                }
            });
        }, { threshold: 0.05 });

        observer.observe(header);

        header.addEventListener('mousemove', (e) => {
            const rect = header.getBoundingClientRect();
            mouseX = e.clientX - rect.left;
            mouseY = e.clientY - rect.top;
            isHovering = true;
        }, { passive: true });

        header.addEventListener('mouseleave', () => {
            isHovering = false;
            mouseX = -999;
            mouseY = -999;
        }, { passive: true });

        window.addEventListener('resize', () => {
            resize();
        }, { passive: true });

        initParticles();
        if (!prefersReducedMotion) {
            animate();
        }
    }

    // =========================================================================
    // 2. SMOOTH ANIMATED STAT COUNTERS WITH SVG RADIAL RINGS
    // =========================================================================
    function setupAnimatedCounters() {
        const metricCards = document.querySelectorAll('.metric-card');
        if (!metricCards.length) return;

        const metricsConfig = [
            { target: 1953, suffix: '', prefix: '', duration: 1800, isText: false },
            { target: 25000, suffix: '+', prefix: '', duration: 2200, isText: false },
            { text: '10 + 3', isText: true, subLabel: '10 Mills & 3 Addis Plants' },
            { text: 'Bita Farm', isText: true, subLabel: 'Kaffa Biosphere Reserve' }
        ];

        let hasAnimated = false;

        function animateNumber(el, target, suffix, prefix, duration) {
            if (prefersReducedMotion) {
                el.textContent = `${prefix}${target.toLocaleString()}${suffix}`;
                return;
            }

            const startTime = performance.now();
            const startVal = 0;

            function update(currentTime) {
                const elapsed = currentTime - startTime;
                const progress = Math.min(elapsed / duration, 1);
                // Ease out expo curve: 1 - 2^(-10 * progress)
                const ease = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
                const currentVal = Math.floor(startVal + (target - startVal) * ease);

                el.textContent = `${prefix}${currentVal.toLocaleString()}${suffix}`;

                if (progress < 1) {
                    requestAnimationFrame(update);
                } else {
                    el.textContent = `${prefix}${target.toLocaleString()}${suffix}`;
                }
            }

            requestAnimationFrame(update);
        }

        const metricsObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !hasAnimated) {
                    hasAnimated = true;
                    metricCards.forEach((card, idx) => {
                        const numEl = card.querySelector('.metric-num');
                        if (!numEl) return;

                        card.classList.add('metric-card-animated');

                        const cfg = metricsConfig[idx];
                        if (cfg && !cfg.isText) {
                            animateNumber(numEl, cfg.target, cfg.suffix, cfg.prefix, cfg.duration);
                        }
                    });
                    metricsObserver.disconnect();
                }
            });
        }, { threshold: 0.2 });

        const firstCard = metricCards[0];
        if (firstCard && firstCard.parentElement) {
            metricsObserver.observe(firstCard.parentElement);
        }
    }

    // =========================================================================
    // 3. VERTICALLY INTEGRATED SUPPLY CHAIN INTERACTIVE PIPELINE
    // =========================================================================
    function setupSupplyChainPipeline() {
        const container = document.querySelector('.supply-chain-interactive-wrapper');
        if (!container) return;

        const stageButtons = container.querySelectorAll('.pipeline-stage-btn');
        const stagePanels = container.querySelectorAll('.pipeline-stage-panel');
        const progressBar = container.querySelector('.pipeline-progress-fill');
        const playBtn = container.querySelector('#pipeline-play-toggle');
        const liveIndicator = container.querySelector('.pipeline-live-badge');

        if (!stageButtons.length || !stagePanels.length) return;

        let activeStage = 0;
        let isAutoPlaying = false;
        let autoPlayTimer = null;
        const STAGE_INTERVAL = 4500;

        function setStage(index, userTriggered = false) {
            if (index < 0) index = 0;
            if (index >= stageButtons.length) index = 0;
            activeStage = index;

            stageButtons.forEach((btn, idx) => {
                const isActive = idx === activeStage;
                btn.classList.toggle('active', isActive);
                btn.setAttribute('aria-selected', isActive.toString());
            });

            stagePanels.forEach((panel, idx) => {
                const isActive = idx === activeStage;
                panel.classList.toggle('active', isActive);
                panel.setAttribute('aria-hidden', (!isActive).toString());
            });

            if (progressBar) {
                const percent = (activeStage / (stageButtons.length - 1)) * 100;
                progressBar.style.width = `${percent}%`;
            }

            // Animate stage meters if present
            const currentPanel = stagePanels[activeStage];
            if (currentPanel) {
                const meterFills = currentPanel.querySelectorAll('.stage-meter-fill');
                meterFills.forEach(fill => {
                    const targetVal = fill.getAttribute('data-value') || '90%';
                    fill.style.width = '0%';
                    setTimeout(() => {
                        fill.style.width = targetVal;
                    }, 40);
                });
            }

            if (userTriggered && isAutoPlaying) {
                pauseAutoPlay();
            }
        }

        function startAutoPlay() {
            isAutoPlaying = true;
            if (playBtn) {
                playBtn.innerHTML = '<span class="play-icon">⏸</span><span>Pause Tour</span>';
                playBtn.classList.add('playing');
            }
            if (liveIndicator) {
                liveIndicator.classList.add('pulsing');
            }
            autoPlayTimer = setInterval(() => {
                const nextIndex = (activeStage + 1) % stageButtons.length;
                setStage(nextIndex, false);
            }, STAGE_INTERVAL);
        }

        function pauseAutoPlay() {
            isAutoPlaying = false;
            if (autoPlayTimer) {
                clearInterval(autoPlayTimer);
                autoPlayTimer = null;
            }
            if (playBtn) {
                playBtn.innerHTML = '<span class="play-icon">▶</span><span>Auto-Play Tour</span>';
                playBtn.classList.remove('playing');
            }
            if (liveIndicator) {
                liveIndicator.classList.remove('pulsing');
            }
        }

        stageButtons.forEach((btn, idx) => {
            btn.addEventListener('click', () => {
                setStage(idx, true);
            });
        });

        if (playBtn) {
            playBtn.addEventListener('click', () => {
                if (isAutoPlaying) {
                    pauseAutoPlay();
                } else {
                    startAutoPlay();
                }
            });
        }

        // Initialize at Stage 0
        setStage(0, false);
    }

    // =========================================================================
    // 4. INTERACTIVE COFFEE TERROIR & SENSORY RADAR VISUALIZER
    // =========================================================================
    function setupTerroirRadar() {
        const radarSection = document.getElementById('coffee-terroir-radar-section');
        if (!radarSection) return;

        const regionTabs = radarSection.querySelectorAll('.radar-region-tab');
        const radarPolygon = radarSection.querySelector('#radar-poly');
        const radarPoints = radarSection.querySelectorAll('.radar-point');
        const scoreBadge = radarSection.querySelector('#radar-sca-score');
        const scoreBar = radarSection.querySelector('#radar-sca-fill');
        const notesContainer = radarSection.querySelector('#radar-flavor-tags');
        const terroirElevation = radarSection.querySelector('#radar-elevation-val');
        const terroirProcess = radarSection.querySelector('#radar-process-val');
        const terroirHarvest = radarSection.querySelector('#radar-harvest-val');
        const terroirName = radarSection.querySelector('#radar-terroir-name');
        const terroirAromaKey = radarSection.querySelector('#radar-aroma-key');

        // Radar profile data for iconic Ethiopian origins
        // Radar center: (150, 150), radius max: 110
        // Angles for 5 axes: -90° (Floral), -18° (Sweetness), 54° (Acidity), 126° (Body), 198° (Complexity)
        const TERROIR_DATA = {
            yirgacheffe: {
                name: 'Yirgacheffe (Gedeo)',
                profile: 'Floral & Bergamot Citrus',
                scores: [96, 91, 94, 76, 92], // Floral, Sweetness, Acidity, Body, Complexity (out of 100)
                scaScore: '92.25',
                elevation: '1,950 – 2,200m',
                process: 'Washed & Natural',
                harvest: 'November – January',
                notes: ['Jasmine Blossom', 'Bergamot', 'Sweet Peach', 'Earl Grey Tea', 'Meyer Lemon'],
                color: '#d97706'
            },
            sidama: {
                name: 'Sidama (Bensa & Dale)',
                profile: 'Wild Blueberry & Velvet Honey',
                scores: [86, 96, 88, 90, 93],
                scaScore: '91.75',
                elevation: '1,850 – 2,150m',
                process: 'Washed / Sun-Dried',
                harvest: 'October – December',
                notes: ['Wild Blueberry', 'Blackberry', 'Cane Sugar', 'Silky Body', 'Red Currant'],
                color: '#2563eb'
            },
            guji: {
                name: 'Guji (Uraga & Shakiso)',
                profile: 'Nectarine & Tropical Crispness',
                scores: [92, 94, 95, 84, 96],
                scaScore: '93.00',
                elevation: '2,000 – 2,350m',
                process: 'Anaerobic & Natural',
                harvest: 'November – February',
                notes: ['Ripe Nectarine', 'Wild Strawberry', 'Honeycomb', 'Passionfruit', 'Papaya'],
                color: '#7c3aed'
            },
            kaffa: {
                name: 'Kaffa Biosphere (Bita Estate)',
                profile: 'Forest Honey & Cardamom Spice',
                scores: [82, 88, 80, 94, 95],
                scaScore: '90.50',
                elevation: '1,800 – 2,100m',
                process: 'Organic Natural & Washed',
                harvest: 'October – January',
                notes: ['Forest Honey', 'Dark Cocoa', 'Cardamom', 'Cedar Wood', 'Sweet Fig'],
                color: '#059669'
            },
            limu: {
                name: 'Limu & Jimma High Plateau',
                profile: 'Crisp Green Apple & Caramel',
                scores: [84, 90, 91, 86, 85],
                scaScore: '89.50',
                elevation: '1,750 – 2,000m',
                process: 'Fully Washed Wet Mill',
                harvest: 'November – January',
                notes: ['Crisp Apple', 'Tangerine', 'Brown Sugar', 'Milk Chocolate', 'Apricot'],
                color: '#0284c7'
            },
            harrar: {
                name: 'Harrar Highland Slopes',
                profile: 'Winey Wild Moka & Cinnamon',
                scores: [78, 92, 84, 96, 94],
                scaScore: '90.75',
                elevation: '1,700 – 2,100m',
                process: 'Traditional Sun-Dried Natural',
                harvest: 'December – March',
                notes: ['Dark Mocha', 'Blueberry Jam', 'Winey Port', 'Cinnamon Stick', 'Leather'],
                color: '#b45309'
            }
        };

        const angles = [-Math.PI / 2, -Math.PI / 10, 3 * Math.PI / 10, 7 * Math.PI / 10, 11 * Math.PI / 10];
        const CX = 150;
        const CY = 150;
        const MAX_R = 100;

        function calcPoints(scores) {
            return scores.map((score, i) => {
                const r = (score / 100) * MAX_R;
                const angle = angles[i];
                const x = CX + r * Math.cos(angle);
                const y = CY + r * Math.sin(angle);
                return { x: x.toFixed(1), y: y.toFixed(1) };
            });
        }

        function updateRadar(regionKey) {
            const data = TERROIR_DATA[regionKey];
            if (!data) return;

            const coords = calcPoints(data.scores);
            const pointsStr = coords.map(p => `${p.x},${p.y}`).join(' ');

            if (radarPolygon) {
                radarPolygon.setAttribute('points', pointsStr);
                radarPolygon.style.fill = `${data.color}26`; // 15% opacity hex
                radarPolygon.style.stroke = data.color;
            }

            if (radarPoints && radarPoints.length === 5) {
                coords.forEach((p, idx) => {
                    radarPoints[idx].setAttribute('cx', p.x);
                    radarPoints[idx].setAttribute('cy', p.y);
                    radarPoints[idx].setAttribute('fill', data.color);
                });
            }

            if (terroirName) terroirName.textContent = data.name;
            if (terroirAromaKey) terroirAromaKey.textContent = data.profile;
            if (terroirElevation) terroirElevation.textContent = data.elevation;
            if (terroirProcess) terroirProcess.textContent = data.process;
            if (terroirHarvest) terroirHarvest.textContent = data.harvest;

            if (scoreBadge) {
                scoreBadge.textContent = `${data.scaScore} SCA`;
                scoreBadge.style.borderColor = data.color;
                scoreBadge.style.color = data.color;
            }

            if (scoreBar) {
                const pct = ((parseFloat(data.scaScore) - 80) / 20) * 100;
                scoreBar.style.width = `${pct}%`;
                scoreBar.style.backgroundColor = data.color;
            }

            if (notesContainer) {
                notesContainer.innerHTML = '';
                data.notes.forEach((note, idx) => {
                    const chip = document.createElement('span');
                    chip.className = 'radar-note-chip';
                    chip.textContent = note;
                    chip.style.animationDelay = `${idx * 40}ms`;
                    notesContainer.appendChild(chip);
                });
            }
        }

        regionTabs.forEach(tab => {
            tab.addEventListener('click', () => {
                regionTabs.forEach(t => t.classList.remove('active'));
                tab.classList.add('active');
                const key = tab.getAttribute('data-region-key');
                updateRadar(key);
            });
        });

        // Initialize default region
        updateRadar('yirgacheffe');
    }

    // =========================================================================
    // 5. SMOOTH CARD PHYSICS & 3D INTERACTIVE TILT
    // =========================================================================
    function setupCardTilt() {
        if (prefersReducedMotion) return;
        const cards = document.querySelectorAll('.quick-link-card, .metric-card, .cert-card');

        cards.forEach(card => {
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;
                const deltaX = (x - centerX) / centerX;
                const deltaY = (y - centerY) / centerY;

                // Subtle tilt (max 3 degrees for executive restraint)
                const rotateX = (-deltaY * 3.2).toFixed(2);
                const rotateY = (deltaX * 3.2).toFixed(2);

                card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-3px)`;
            }, { passive: true });

            card.addEventListener('mouseleave', () => {
                card.style.transform = '';
            }, { passive: true });
        });
    }

    // =========================================================================
    // DOM READY INITIALIZATION
    // =========================================================================
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => {
            setupHeroParticles();
            setupAnimatedCounters();
            setupSupplyChainPipeline();
            setupTerroirRadar();
            setupCardTilt();
        });
    } else {
        setupHeroParticles();
        setupAnimatedCounters();
        setupSupplyChainPipeline();
        setupTerroirRadar();
        setupCardTilt();
    }
})();
