/**
 * Mullege Coffee Exporter Plc - Community Projects & Infrastructure Section
 * Handles category filtering, interactive project detail view/modal,
 * and cross-linking to the Ethiopia map and farmer testimonials.
 */

(function initCommunityProjects() {
    function setup() {
        const section = document.getElementById('community-projects-section');
        if (!section) return;

        const filterBtns = Array.from(section.querySelectorAll('.project-filter-btn'));
        const projectCards = Array.from(section.querySelectorAll('.community-project-card'));
        const modal = document.getElementById('project-detail-modal');
        const modalCloseBtn = modal ? modal.querySelector('#project-modal-close') : null;
        const modalBody = modal ? modal.querySelector('#project-modal-body') : null;

        // Data store for modal expansion
        const projectData = {
            'konga-school': {
                title: 'Konga Village Primary School',
                category: 'Schools & Education',
                badgeColor: '#d97706',
                icon: '🏫',
                image: 'images/project_konga_school.jpg',
                location: 'Konga Village, Yirgacheffe, Gedeo Zone, SNNPR',
                coordinates: '6.1624° N, 38.2098° E (Elevation: 2,120 MASL)',
                farmerLink: 'W/ro Aster Birhanu (Gedeo Women\'s Collective)',
                farmerSlideIndex: 1,
                regionId: 'yirgacheffe',
                beneficiaries: '350+ rural elementary students & 180 families',
                completionYear: '2023 (Ongoing textbook & solar supplies)',
                partner: 'Mullege CSR Fund & Konga Smallholder Cooperative',
                description: 'Co-constructed directly adjacent to the Konga eco-washing mill, this four-block masonry school facility provides spacious ventilated classrooms, durable wooden desks, gender-separated sanitary blocks, and solar study lanterns. Prior to this project, children faced a hazardous 7-kilometer trek across mountain ravines to reach the nearest school in town.',
                keyFeatures: [
                    '4 modern masonry classroom blocks housing Grades 1 through 6',
                    'Solar battery storage powering evening adult literacy classes',
                    'Dedicated rainwater harvesting cistern (10,000-liter capacity)',
                    'Full annual supply of exercise books, uniforms, and learning kits funded by Mullege micro-lot exports'
                ]
            },
            'kaffa-spring': {
                title: 'Bita Mountain Spring Pipeline & Distribution Center',
                category: 'Clean Water & Springs',
                badgeColor: '#059669',
                icon: '💧',
                image: 'images/project_kaffa_spring.jpg',
                location: 'Bita Woreda, Kaffa Biosphere Reserve, Southwest Ethiopia',
                coordinates: '7.2481° N, 36.0275° E (Elevation: 2,050 MASL)',
                farmerLink: 'Ato Wolde Tsadik (Heirloom Custodian, Bita Estate)',
                farmerSlideIndex: 0,
                regionId: 'kaffa',
                beneficiaries: '120 rural households (600+ residents)',
                completionYear: '2022',
                partner: 'Mullege Bita Farm Agronomy Initiative & Local Kebele Water Board',
                description: 'Tapping into a perennial, deep-forest volcanic mountain spring within Mullege\'s Bita organic estate, this gravity-fed water system transports clean, microbial-tested spring water through 4.2 kilometers of subterranean food-grade piping to three centralized distribution taps in the village center.',
                keyFeatures: [
                    'Protected spring-catchment box shielded from surface rainwater runoff',
                    '4.2 km buried gravity-flow pipeline requiring zero fossil fuels or electricity',
                    '3 public multi-tap aprons with concrete drainage and livestock watering troughs',
                    'Eliminated incidence of waterborne dysentery across 120 neighboring farming households'
                ]
            },
            'sidama-well': {
                title: 'Dongora Deep Borehole & Solar Pumping Station',
                category: 'Clean Water & Wells',
                badgeColor: '#2563eb',
                icon: '☀️',
                image: 'images/project_sidama_well.jpg',
                location: 'Dongora Village, Dale Woreda, Sidama Region',
                coordinates: '6.8189° N, 38.3512° E (Elevation: 1,980 MASL)',
                farmerLink: 'Ato Tsegaye Kebede (Cooperative Secretary)',
                farmerSlideIndex: 2,
                regionId: 'sidama',
                beneficiaries: '480 smallholder families & Dongora Community Clinic',
                completionYear: '2023',
                partner: 'Mullege Dongora Wet Mill & Sidama Rural Water Bureau',
                description: 'Drilled 140 meters down into Sidama\'s basalt aquifer, this automated deep-well station utilizes high-efficiency rooftop photovoltaic solar arrays to lift pristine groundwater into an elevated 25,000-liter sanitary reservoir, servicing both local coffee farmers and the neighboring maternal clinic.',
                keyFeatures: [
                    '140-meter drilled bedrock well with stainless steel submersible pump',
                    '12 polycrystalline solar panels generating 3.8 kW off-grid renewable power',
                    '25,000-liter elevated food-grade polyethylene storage reservoir',
                    'Dedicated pipeline branch providing 24/7 pressurized water to Dongora Health Post'
                ]
            },
            'uraga-center': {
                title: 'Uraga Youth Agronomy Center & Community Library',
                category: 'Schools & Education',
                badgeColor: '#7c3aed',
                icon: '📚',
                image: 'images/project_uraga_center.jpg',
                location: 'Uraga Woreda, Guji Highland Zone, Oromia',
                coordinates: '5.8520° N, 38.7990° E (Elevation: 2,280 MASL)',
                farmerLink: 'Chaltu Desta (Agronomist & Specialty Micro-Lot Producer)',
                farmerSlideIndex: 3,
                regionId: 'guji',
                beneficiaries: '42 young agronomists & 200+ local youth',
                completionYear: '2024',
                partner: 'Mullege Addis Central Q-Lab & Oromia Agricultural Extension',
                description: 'Perched in the misty high mountains of Guji, this community education center bridges generational agricultural wisdom with cutting-edge specialty coffee science. It houses an open-access library, cupping demo stations, Brix refractometer calibration kits, and a native shade tree nursery that distributes 20,000 seedlings annually.',
                keyFeatures: [
                    'Hands-on cupping and cherry ripeness testing laboratory for smallholder youth',
                    'Open agricultural library with English and Afaan Oromoo technical manuals',
                    'Demonstration shaded nursery propagating native Cordia africana and heirloom coffee',
                    'Facilitated 14km all-weather gravel road connecting remote growers to the main highway'
                ]
            }
        };

        // Filter functionality
        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const category = btn.getAttribute('data-filter');

                filterBtns.forEach(b => {
                    b.classList.remove('active');
                    b.setAttribute('aria-pressed', 'false');
                });
                btn.classList.add('active');
                btn.setAttribute('aria-pressed', 'true');

                projectCards.forEach(card => {
                    const cardCategory = card.getAttribute('data-category');
                    if (category === 'all' || cardCategory === category) {
                        card.style.display = 'flex';
                        card.classList.remove('filtered-out');
                    } else {
                        card.style.display = 'none';
                        card.classList.add('filtered-out');
                    }
                });
            });
        });

        // Open Modal Details
        section.addEventListener('click', (e) => {
            const detailBtn = e.target.closest('.project-view-details-btn');
            if (detailBtn) {
                const projectId = detailBtn.getAttribute('data-project-id');
                const data = projectData[projectId];
                if (data && modal && modalBody) {
                    renderModal(data);
                    modal.classList.add('active');
                    modal.setAttribute('aria-hidden', 'false');
                    document.body.style.overflow = 'hidden';
                    if (modalCloseBtn) modalCloseBtn.focus();
                }
                return;
            }

            // Quick jump to farmer testimonial
            const farmerLinkBtn = e.target.closest('.project-jump-farmer-btn');
            if (farmerLinkBtn) {
                const slideIndex = parseInt(farmerLinkBtn.getAttribute('data-slide-index'), 10);
                const farmerSection = document.getElementById('featured-farmer-section');
                if (farmerSection) {
                    farmerSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    // Trigger slide change on the farmer carousel
                    const farmerTabs = document.querySelectorAll('.farmer-region-tab');
                    if (farmerTabs && farmerTabs[slideIndex]) {
                        farmerTabs[slideIndex].click();
                    }
                }
                return;
            }

            // Quick jump to region on the Ethiopia map
            const mapLinkBtn = e.target.closest('.project-jump-map-btn');
            if (mapLinkBtn) {
                const regionId = mapLinkBtn.getAttribute('data-region-id');
                const mapSection = document.getElementById('coffee-origins-map-section');
                if (mapSection) {
                    mapSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    const regionPill = document.querySelector(`.region-nav-pill[data-region-id="${regionId}"]`);
                    if (regionPill) {
                        regionPill.click();
                    }
                }
            }
        });

        function renderModal(data) {
            modalBody.innerHTML = `
                <div class="project-modal-header-img">
                    <img src="${data.image}" alt="${data.title}" class="modal-cover-photo" loading="lazy" />
                    <span class="modal-type-badge" style="background:${data.badgeColor}">${data.icon} ${data.category}</span>
                </div>
                <div class="project-modal-content">
                    <h3 class="modal-project-title">${data.title}</h3>
                    
                    <div class="modal-meta-grid">
                        <div class="modal-meta-item">
                            <span class="modal-meta-lbl">📍 Location</span>
                            <span class="modal-meta-val">${data.location}</span>
                        </div>
                        <div class="modal-meta-item">
                            <span class="modal-meta-lbl">🌐 GPS & Altitude</span>
                            <span class="modal-meta-val">${data.coordinates}</span>
                        </div>
                        <div class="modal-meta-item">
                            <span class="modal-meta-lbl">👥 Direct Beneficiaries</span>
                            <span class="modal-meta-val font-semibold">${data.beneficiaries}</span>
                        </div>
                        <div class="modal-meta-item">
                            <span class="modal-meta-lbl">🤝 Funding & Partners</span>
                            <span class="modal-meta-val">${data.partner}</span>
                        </div>
                    </div>

                    <p class="modal-description">${data.description}</p>

                    <h4 class="modal-specs-title">Key Infrastructure Specifications:</h4>
                    <ul class="modal-specs-list">
                        ${data.keyFeatures.map(f => `<li><span class="check-icon">✓</span> ${f}</li>`).join('')}
                    </ul>

                    <div class="modal-farmer-connection-box">
                        <div class="farmer-connect-text">
                            <strong>Featured Farmer Connection:</strong> Mentioned in testimonial by <em>${data.farmerLink}</em>
                        </div>
                        <button type="button" class="btn btn-secondary btn-sm project-jump-farmer-btn" data-slide-index="${data.farmerSlideIndex}">
                            Read Testimonial →
                        </button>
                    </div>
                </div>
            `;
        }

        function closeModal() {
            if (!modal) return;
            modal.classList.remove('active');
            modal.setAttribute('aria-hidden', 'true');
            document.body.style.overflow = '';
        }

        if (modalCloseBtn) {
            modalCloseBtn.addEventListener('click', closeModal);
        }

        if (modal) {
            modal.addEventListener('click', (e) => {
                if (e.target === modal || e.target.classList.contains('project-modal-backdrop')) {
                    closeModal();
                }
            });
        }

        if (document.addEventListener) {
            document.addEventListener('keydown', (e) => {
                if (e.key === 'Escape' && modal && modal.classList.contains('active')) {
                    closeModal();
                }
            });
        }

        /**
         * Smoothly scrolls to the Community Projects section or a specific project card.
         * Activates filter if the card is hidden, and triggers a brief attention glow.
         */
        function scrollToCommunityProject(projectId) {
            const section = document.getElementById('community-projects-section');
            if (!section) return;

            let targetElement = section;
            let targetCard = null;

            if (projectId && projectId !== 'all') {
                targetCard = section.querySelector(`.community-project-card[data-project-id="${projectId}"]`) ||
                             document.getElementById(`project-card-${projectId.replace('-school', '').replace('-spring', '').replace('-well', '').replace('-center', '')}`) ||
                             document.querySelector(`.project-view-details-btn[data-project-id="${projectId}"]`)?.closest('.community-project-card');

                if (targetCard) {
                    targetElement = targetCard;

                    // Ensure target card is visible if a filter was active
                    const cardCategory = targetCard.getAttribute('data-category');
                    const activeFilterBtn = section.querySelector('.project-filter-btn.active');
                    if (activeFilterBtn && activeFilterBtn.getAttribute('data-filter') !== 'all' && activeFilterBtn.getAttribute('data-filter') !== cardCategory) {
                        const allFilterBtn = section.querySelector('.project-filter-btn[data-filter="all"]');
                        if (allFilterBtn) {
                            allFilterBtn.click();
                        }
                    }
                }
            }

            // Calculate sticky nav / fixed header offset
            const header = document.querySelector('.navbar, header, .site-header');
            const navOffset = header ? header.offsetHeight + 24 : 80;
            const elementPosition = targetElement.getBoundingClientRect().top + window.pageYOffset;
            const offsetPosition = Math.max(0, elementPosition - navOffset);

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });

            // If a specific card was targeted, add highlight pulse
            if (targetCard) {
                targetCard.classList.remove('project-card-highlighted');
                void targetCard.offsetWidth; // force DOM reflow
                targetCard.classList.add('project-card-highlighted');
                setTimeout(() => {
                    targetCard.classList.remove('project-card-highlighted');
                }, 3000);
            }
        }

        // Expose globally
        window.scrollToCommunityProject = scrollToCommunityProject;

        // Global event delegation for all project location buttons (including map pins, inspector, and controls)
        document.addEventListener('click', (e) => {
            const projectBtn = e.target.closest('.map-project-location-btn');
            if (projectBtn) {
                e.preventDefault();
                const projectId = projectBtn.getAttribute('data-project-id') || 'all';
                scrollToCommunityProject(projectId);
            }
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', setup);
    } else {
        setup();
    }
})();
