/**
 * Mullege Coffee Exporter Plc - Interactive Ethiopia Coffee Origins Map
 * Built with D3.js (v7)
 * Visualizes coffee growing zones, private estate (Bita Farm), washing mills, and Addis Ababa export hub.
 */

(function initEthiopiaCoffeeMap() {
    // 1. DATA: Geographic Features & Mullege Operations
    const MAP_DATA = {
        // Approximate detailed boundary for Ethiopia
        ethiopiaBoundary: {
            type: "Feature",
            properties: { name: "Ethiopia" },
            geometry: {
                type: "Polygon",
                coordinates: [[
                    [36.0, 13.5], [37.2, 14.2], [38.3, 14.5], [39.5, 14.5], [40.2, 14.1],
                    [41.5, 12.8], [42.1, 12.0], [42.7, 11.5], [43.1, 11.0], [43.0, 10.4],
                    [44.0, 9.8], [45.5, 9.0], [47.0, 8.0], [47.9, 7.0], [47.0, 6.0],
                    [45.1, 5.0], [43.0, 4.3], [42.0, 3.9], [40.6, 3.8], [38.6, 3.6],
                    [36.5, 4.5], [35.6, 5.5], [34.5, 6.5], [34.0, 7.5], [33.1, 8.0],
                    [34.1, 8.6], [34.6, 9.6], [35.1, 11.0], [35.6, 12.4], [36.0, 13.5]
                ]]
            }
        },

        // Rift Valley & Major Ethiopian Lakes
        lakes: [
            {
                name: "Lake Tana",
                coordinates: [[
                    [37.0, 12.3], [37.4, 12.3], [37.6, 11.8], [37.2, 11.6], [37.0, 12.3]
                ]]
            },
            {
                name: "Lake Ziway & Langano",
                coordinates: [[
                    [38.65, 8.05], [38.85, 8.05], [38.82, 7.55], [38.62, 7.55], [38.65, 8.05]
                ]]
            },
            {
                name: "Lake Abaya & Chamo",
                coordinates: [[
                    [37.80, 6.55], [38.10, 6.50], [37.95, 5.80], [37.65, 5.85], [37.80, 6.55]
                ]]
            }
        ],

        // Coffee Origin Zones (Polygons with authentic agronomic zones)
        regions: [
            {
                id: "kaffa",
                name: "Kaffa & Bita Farm",
                amName: "ካፋ እና የቢታ እርሻ",
                category: "estate",
                tagline: "Birthplace of Arabica · Mullege Private Estate",
                color: "#10b981", // Emerald forest green
                coordinates: [[
                    [35.3, 7.7], [36.6, 7.8], [36.8, 7.3], [36.5, 6.7], [35.5, 6.8], [35.3, 7.7]
                ]],
                center: [36.05, 7.22],
                altitude: "1,950 – 2,150 m",
                harvest: "October – January",
                process: "Natural, Fully Washed, Honey",
                score: "88.0+ SCA",
                terroir: "Virgin cloud forest, deep volcanic humic soil, indigenous Albizia & Cordia shade canopy.",
                flavors: ["Jasmine", "Ripe Peach", "Bergamot", "Dark Cocoa", "Sweet Panela"],
                infrastructure: "500+ Hectares certified organic estate, dedicated wet mill, 120 raised beds, local agronomy school.",
                stationsCount: "1 Private Estate + 2 Eco Wet Mills",
                coffeePageAnchor: "bita-farm",
                description: "Mullege's flagship private estate in the ancient Kaffa forest. Cultivating native heirloom Arabica under 100% natural shade with organic compost and zero synthetic inputs."
            },
            {
                id: "yirgacheffe",
                name: "Yirgacheffe / Gedeo",
                amName: "ይርጋጨፌ / ጌዴኦ",
                category: "washing_mill",
                tagline: "World Benchmark for Floral & Citrus Arabica",
                color: "#f59e0b", // Amber gold
                coordinates: [[
                    [38.05, 6.42], [38.45, 6.40], [38.52, 6.00], [38.12, 5.92], [38.05, 6.42]
                ]],
                center: [38.21, 6.16],
                altitude: "1,950 – 2,200 m",
                harvest: "November – February",
                process: "Eco Washed & Natural Sun-Dried",
                score: "88.5+ SCA",
                terroir: "Fertile iron-rich volcanic clay, misty highlands, extreme diurnal temperature range.",
                flavors: ["Lemon Blossom", "Bergamot", "Lemongrass", "White Peach", "Earl Grey"],
                infrastructure: "Hama Washing Station, Konga & Idido modernized eco-pulpers, 180 raised African drying beds.",
                stationsCount: "3 Eco Wet Mills & Pulping Stations",
                coffeePageAnchor: "yirgacheffe",
                description: "Grown by 3,200 smallholders on tiny hillside garden plots in the Gedeo highlands. Processed at Mullege's Hama Station using recirculated mountain spring water."
            },
            {
                id: "sidama",
                name: "Sidama",
                amName: "ሲዳማ",
                category: "washing_mill",
                tagline: "Vibrant Berries, Citrus & Velvety Body",
                color: "#eab308", // Golden yellow
                coordinates: [[
                    [38.25, 7.20], [38.85, 7.10], [39.05, 6.50], [38.35, 6.50], [38.25, 7.20]
                ]],
                center: [38.45, 6.74],
                altitude: "1,900 – 2,050 m",
                harvest: "October – January",
                process: "Fully Washed & Natural Grade 1",
                score: "87.5+ SCA",
                terroir: "Rolling lush plateaus, mineral-dense clay, optimal mountain rainfall and sun exposure.",
                flavors: ["Fresh Blueberry", "Candied Lemon", "Apricot", "Milk Chocolate", "Cane Sugar"],
                infrastructure: "Dongora Washing Station & Dale pulper, 220 elevated drying beds, water filtration ponds.",
                stationsCount: "3 Washing Mills & Drying Centers",
                coffeePageAnchor: "sidamo",
                description: "Famous for its balanced body and intense fruit acidity. Mullege's Dongora station works alongside local growers to produce certified 4C and Organic lots."
            },
            {
                id: "guji",
                name: "Guji (Uraga & Hambela)",
                amName: "ጉጂ (ኡራጋ እና ሃምበላ)",
                category: "highland",
                tagline: "Highland Micro-Lots, Passion Fruit & Honey",
                color: "#ec4899", // Rose pink
                coordinates: [[
                    [38.45, 6.10], [39.40, 6.10], [39.60, 5.30], [38.65, 5.30], [38.45, 6.10]
                ]],
                center: [38.98, 5.86],
                altitude: "2,000 – 2,350 m",
                harvest: "November – February",
                process: "Natural Extended Fermentation & Washed",
                score: "89.0+ SCA",
                terroir: "Pristine virgin volcanic ridge, high UV mountain sunlight, slow maturation cold nights.",
                flavors: ["Passion Fruit", "Wild Strawberry", "Lilac Florals", "Honeyed Apricot", "Tangerine"],
                infrastructure: "Uraga & Hambela micro-lot selection mills, parabolic drying nets, 2,800 registered growers.",
                stationsCount: "2 High-Altitude Washing Stations",
                coffeePageAnchor: "guji",
                description: "One of the highest coffee micro-climates in Africa. The extreme altitude slows cherry development, producing staggering aromatic density and tropical sweetness."
            },
            {
                id: "limu",
                name: "Limu & Jimma",
                amName: "ሊሙ እና ጅማ",
                category: "washing_mill",
                tagline: "Winey Acidity, Sweet Caramel & Balanced Body",
                color: "#06b6d4", // Teal cyan
                coordinates: [[
                    [36.30, 8.40], [37.40, 8.30], [37.50, 7.50], [36.50, 7.60], [36.30, 8.40]
                ]],
                center: [36.85, 7.85],
                altitude: "1,600 – 1,950 m",
                harvest: "October – December",
                process: "Washed & Natural",
                score: "86.5+ SCA",
                terroir: "Southwestern agroforestry biosphere, ancient semi-forest shade trees, deep humus soil.",
                flavors: ["Crisp Red Apple", "Caramel", "Spice", "Clean Winey Acidity", "Almond"],
                infrastructure: "Limu Kossa station & Choche forest processing mill, river-fed settling basins.",
                stationsCount: "2 Agroforestry Wet Mills",
                coffeePageAnchor: "limu",
                description: "Renowned for its clean, sparkling cup profile and approachable sweetness. Mullege sources both wet-processed and natural lots from sustainable agroforests."
            },
            {
                id: "harrar",
                name: "Harrar (Eastern Highlands)",
                amName: "ሐረር",
                category: "washing_mill",
                tagline: "Ancient Sun-Cured Heirloom, Wild Mocha & Spice",
                color: "#f97316", // Warm terracotta orange
                coordinates: [[
                    [41.40, 9.60], [42.60, 9.60], [42.70, 8.80], [41.60, 8.80], [41.40, 9.60]
                ]],
                center: [42.12, 9.31],
                altitude: "1,600 – 2,000 m",
                harvest: "October – February",
                process: "100% Traditional Sun-Dried Natural",
                score: "86.0+ SCA",
                terroir: "Arid limestone highland plateaus, warm desert breezes, deep hand-dug terrace farming.",
                flavors: ["Wild Blueberry", "Dark Baker's Cocoa", "Cardamom", "Heavy Syrupy Body", "Dried Fig"],
                infrastructure: "Bedeno dry-milling and sun-drying yard, optical destoners, hulling lines.",
                stationsCount: "1 Regional Sun-Drying & Hulling Facility",
                coffeePageAnchor: "harrar",
                description: "One of the oldest documented coffee origins in human history. Cherries dry entirely on the tree and on raised terraces, creating intense natural body and exotic spice notes."
            },
            {
                id: "addis",
                name: "Addis Ababa Central Hub",
                amName: "አዲስ አበባ ዋና መሥሪያ ቤት",
                category: "export_hub",
                tagline: "Headquarters, Q-Grader Liquoring Lab & 3 Export Plants",
                color: "#3b82f6", // Mullege corporate blue
                coordinates: [[
                    [38.60, 9.15], [38.95, 9.15], [38.95, 8.85], [38.60, 8.85], [38.60, 9.15]
                ]],
                center: [38.76, 9.01],
                altitude: "2,355 m",
                harvest: "Year-round Export Logistics",
                process: "Central Quality Control, Sorting & Container Shipping",
                score: "SCA Certified Lab",
                terroir: "National capital, transit corridor connecting highlands to Port of Djibouti.",
                flavors: ["Defect Analysis", "Moisture Calibration", "SCA Score Verification", "Batch Roasting"],
                infrastructure: "3 Export Processing Facilities (15 containers/day, 300 MT), In-house Q-Grader Liquoring Lab, optical laser sorters.",
                stationsCount: "3 Industrial Export Plants + Central Lab",
                coffeePageAnchor: "export",
                description: "The operational heart of Mullege Coffee Exporter Plc. Certified cupping masters audit every parchment lot before mechanical cleaning, optical grading, and GrainPro packaging."
            }
        ],

        // Operational Station Nodes (pins on the map)
        stations: [
            {
                id: "st-bita",
                name: "Bita Farm Private Estate",
                regionId: "kaffa",
                type: "estate",
                coordinates: [36.05, 7.22],
                icon: "🌱",
                label: "Bita Farm (Kaffa)",
                badge: "Private Organic Estate",
                capacity: "500+ Hectares · 1,200 MT/yr"
            },
            {
                id: "st-hama",
                name: "Hama Washing Station",
                regionId: "yirgacheffe",
                type: "washing_mill",
                coordinates: [38.21, 6.16],
                icon: "💧",
                label: "Hama Station (Yirga)",
                badge: "Eco Wet Mill",
                capacity: "180 Raised Beds · 3,200 Growers"
            },
            {
                id: "st-dongora",
                name: "Dongora Washing Mill",
                regionId: "sidama",
                type: "washing_mill",
                coordinates: [38.45, 6.74],
                icon: "💧",
                label: "Dongora Station (Sidama)",
                badge: "Washing & Sun-Drying",
                capacity: "220 Raised Beds · 4C Verified"
            },
            {
                id: "st-uraga",
                name: "Uraga Highland Station",
                regionId: "guji",
                type: "highland",
                coordinates: [38.98, 5.86],
                icon: "⛰️",
                label: "Uraga Station (Guji)",
                badge: "Highland Natural Station",
                capacity: "2,300m Altitude Micro-Lots"
            },
            {
                id: "st-limu",
                name: "Limu Kossa Agroforest Mill",
                regionId: "limu",
                type: "washing_mill",
                coordinates: [36.85, 7.85],
                icon: "💧",
                label: "Limu Kossa Station",
                badge: "Forest Agroforest Mill",
                capacity: "River-Fed Eco-Pulping"
            },
            {
                id: "st-bedeno",
                name: "Bedeno Sun-Drying Mill",
                regionId: "harrar",
                type: "washing_mill",
                coordinates: [42.12, 9.31],
                icon: "☀️",
                label: "Bedeno Mill (Harrar)",
                badge: "Natural Sun-Drying Center",
                capacity: "Traditional Heirloom Yards"
            },
            {
                id: "st-addis",
                name: "Addis Export Terminal & Q-Lab",
                regionId: "addis",
                type: "export_hub",
                coordinates: [38.76, 9.01],
                icon: "🏢",
                label: "Addis Ababa Hub",
                badge: "HQ, Q-Lab & 3 Export Plants",
                capacity: "15 Containers/Day · 300 MT Daily"
            }
        ]
    };

    // 2. SETUP & DOM INJECTION
    function setup() {
        const mapContainer = document.getElementById('ethiopia-coffee-map');
        if (!mapContainer) return;

        // Check for d3
        if (typeof window.d3 === 'undefined') {
            console.warn('D3.js not yet loaded. Retrying in 100ms...');
            setTimeout(setup, 100);
            return;
        }

        const d3 = window.d3;
        let activeRegionId = "kaffa"; // Default selection: Flagship Bita Farm
        let activeCategory = "all";
        let showSupplyFlow = true;

        // Visual dimensions
        const width = 800;
        const height = 620;

        // D3 Projection for Ethiopia
        const projection = d3.geoMercator()
            .center([39.6, 8.7]) // Centered around central Ethiopia
            .scale(2650)
            .translate([width / 2, height / 2]);

        const pathGenerator = d3.geoPath().projection(projection);

        // Clear previous render if any
        mapContainer.innerHTML = '';

        // Create main SVG
        const svg = d3.select(mapContainer)
            .append('svg')
            .attr('viewBox', `0 0 ${width} ${height}`)
            .attr('preserveAspectRatio', 'xMidYMid meet')
            .attr('class', 'ethiopia-map-svg')
            .attr('role', 'img')
            .attr('aria-label', 'Interactive map of Ethiopian coffee growing regions and Mullege facilities');

        // SVG Definitions (Gradients, Dropshadows, Glows)
        const defs = svg.append('defs');

        // Shadow filter
        const filter = defs.append('filter')
            .attr('id', 'map-pin-glow')
            .attr('x', '-50%')
            .attr('y', '-50%')
            .attr('width', '200%')
            .attr('height', '200%');
        filter.append('feGaussianBlur')
            .attr('stdDeviation', '3')
            .attr('result', 'coloredBlur');
        const feMerge = filter.append('feMerge');
        feMerge.append('feMergeNode').attr('in', 'coloredBlur');
        feMerge.append('feMergeNode').attr('in', 'SourceGraphic');

        // Gradient for terrain / country fill
        const terrainGrad = defs.append('linearGradient')
            .attr('id', 'ethiopia-terrain-grad')
            .attr('x1', '0%').attr('y1', '0%')
            .attr('x2', '100%').attr('y2', '100%');
        terrainGrad.append('stop').attr('offset', '0%').attr('stop-color', 'var(--surface-2)');
        terrainGrad.append('stop').attr('offset', '100%').attr('stop-color', 'var(--border)');

        // Flow route gradient
        const flowGrad = defs.append('linearGradient')
            .attr('id', 'supply-flow-grad')
            .attr('x1', '0%').attr('y1', '0%')
            .attr('x2', '100%').attr('y2', '100%');
        flowGrad.append('stop').attr('offset', '0%').attr('stop-color', '#10b981');
        flowGrad.append('stop').attr('offset', '100%').attr('stop-color', '#3b82f6');

        // Create Root Layer with Zoom Support
        const g = svg.append('g').attr('class', 'map-zoom-layer');

        // D3 Zoom behavior
        const zoom = d3.zoom()
            .scaleExtent([0.85, 5])
            .translateExtent([[-150, -150], [width + 150, height + 150]])
            .on('zoom', (event) => {
                g.attr('transform', event.transform);
            });

        svg.call(zoom);

        // Layers in order
        const baseLayer = g.append('g').attr('class', 'layer-country-boundary');
        const lakesLayer = g.append('g').attr('class', 'layer-lakes');
        const zonesLayer = g.append('g').attr('class', 'layer-coffee-zones');
        const routesLayer = g.append('g').attr('class', 'layer-supply-routes');
        const stationsLayer = g.append('g').attr('class', 'layer-stations');
        const labelsLayer = g.append('g').attr('class', 'layer-labels');

        // 1. Render Ethiopia Country Base
        baseLayer.append('path')
            .datum(MAP_DATA.ethiopiaBoundary)
            .attr('d', pathGenerator)
            .attr('class', 'country-boundary-path');

        // 2. Render Lakes
        lakesLayer.selectAll('.lake-path')
            .data(MAP_DATA.lakes)
            .enter()
            .append('path')
            .attr('d', d => pathGenerator({
                type: "Polygon",
                coordinates: d.coordinates
            }))
            .attr('class', 'lake-path')
            .append('title')
            .text(d => d.name);

        // 3. Render Coffee Origin Zones
        const zonePaths = zonesLayer.selectAll('.coffee-zone-path')
            .data(MAP_DATA.regions)
            .enter()
            .append('path')
            .attr('d', d => pathGenerator({
                type: "Polygon",
                coordinates: d.coordinates
            }))
            .attr('class', d => `coffee-zone-path zone-${d.id}`)
            .attr('fill', d => d.color)
            .attr('fill-opacity', d => d.id === activeRegionId ? 0.45 : 0.22)
            .attr('stroke', d => d.color)
            .attr('stroke-width', d => d.id === activeRegionId ? 2.8 : 1.4)
            .style('cursor', 'pointer')
            .on('mouseenter', function (event, d) {
                highlightRegion(d.id, false);
                showTooltip(event, d);
            })
            .on('mousemove', function (event, d) {
                positionTooltip(event);
            })
            .on('mouseleave', function () {
                hideTooltip();
                highlightRegion(activeRegionId, false);
            })
            .on('click', function (event, d) {
                selectRegion(d.id);
            });

        // 4. Render Supply Chain Flow Lines to Addis Ababa
        const addisCoord = [38.76, 9.01];
        const addisPoint = projection(addisCoord);

        const flowRoutesData = MAP_DATA.stations
            .filter(st => st.regionId !== 'addis')
            .map(st => {
                const startPoint = projection(st.coordinates);
                // Calculate quadratic curve midpoint offset for visual grace
                const midX = (startPoint[0] + addisPoint[0]) / 2 + (startPoint[1] > addisPoint[1] ? 15 : -15);
                const midY = (startPoint[1] + addisPoint[1]) / 2 - 15;
                const pathD = `M ${startPoint[0]} ${startPoint[1]} Q ${midX} ${midY} ${addisPoint[0]} ${addisPoint[1]}`;
                return {
                    stationId: st.id,
                    regionId: st.regionId,
                    pathD: pathD,
                    name: st.name
                };
            });

        const routePaths = routesLayer.selectAll('.supply-route-path')
            .data(flowRoutesData)
            .enter()
            .append('path')
            .attr('d', d => d.pathD)
            .attr('class', d => `supply-route-path route-${d.regionId}`)
            .attr('stroke', 'url(#supply-flow-grad)')
            .attr('stroke-width', 2)
            .attr('stroke-dasharray', '6,6')
            .attr('fill', 'none')
            .style('opacity', showSupplyFlow ? 0.75 : 0)
            .style('pointer-events', 'none');

        // 5. Render Station Pins & Pulse Rings
        const stationGroups = stationsLayer.selectAll('.station-marker')
            .data(MAP_DATA.stations)
            .enter()
            .append('g')
            .attr('class', d => `station-marker marker-${d.regionId}`)
            .attr('transform', d => {
                const pt = projection(d.coordinates);
                return `translate(${pt[0]}, ${pt[1]})`;
            })
            .style('cursor', 'pointer')
            .attr('tabindex', '0')
            .attr('role', 'button')
            .attr('aria-label', d => `${d.name} (${d.badge})`)
            .on('mouseenter', function (event, d) {
                const reg = MAP_DATA.regions.find(r => r.id === d.regionId);
                if (reg) {
                    highlightRegion(d.regionId, false);
                    showTooltip(event, reg, d);
                }
            })
            .on('mousemove', function (event) {
                positionTooltip(event);
            })
            .on('mouseleave', function () {
                hideTooltip();
                highlightRegion(activeRegionId, false);
            })
            .on('click', function (event, d) {
                selectRegion(d.regionId);
            })
            .on('keydown', function (event, d) {
                if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    selectRegion(d.regionId);
                }
            });

        // Pulsing radar circles
        stationGroups.append('circle')
            .attr('class', 'station-pulse-ring')
            .attr('r', 16)
            .attr('fill', 'none')
            .attr('stroke', d => {
                const reg = MAP_DATA.regions.find(r => r.id === d.regionId);
                return reg ? reg.color : '#3b82f6';
            })
            .attr('stroke-width', 2)
            .style('opacity', d => d.regionId === activeRegionId ? 0.8 : 0);

        // Core marker background circle
        stationGroups.append('circle')
            .attr('class', 'station-core-circle')
            .attr('r', d => d.regionId === 'addis' ? 14 : 11)
            .attr('fill', d => {
                const reg = MAP_DATA.regions.find(r => r.id === d.regionId);
                return reg ? reg.color : '#3b82f6';
            })
            .attr('stroke', '#ffffff')
            .attr('stroke-width', 2.5)
            .attr('filter', 'url(#map-pin-glow)');

        // Inner icon or glyph
        stationGroups.append('text')
            .attr('class', 'station-pin-icon')
            .attr('text-anchor', 'middle')
            .attr('dominant-baseline', 'central')
            .attr('font-size', d => d.regionId === 'addis' ? '12px' : '9px')
            .text(d => d.icon);

        // Station textual label
        stationGroups.append('text')
            .attr('class', 'station-pin-label')
            .attr('x', 0)
            .attr('y', d => d.regionId === 'addis' ? -20 : -16)
            .attr('text-anchor', 'middle')
            .text(d => d.label);

        // 6. Tooltip Handling
        let tooltipEl = document.getElementById('map-floating-tooltip');
        if (!tooltipEl) {
            tooltipEl = document.createElement('div');
            tooltipEl.id = 'map-floating-tooltip';
            tooltipEl.className = 'map-floating-tooltip';
            tooltipEl.setAttribute('aria-hidden', 'true');
            mapContainer.parentElement.appendChild(tooltipEl);
        }

        function showTooltip(event, region, station = null) {
            if (!tooltipEl) return;
            const stationHtml = station ? `
                <div class="tooltip-station-highlight">
                    <span class="tooltip-st-badge">${station.icon} ${station.name}</span>
                    <span class="tooltip-st-sub">${station.badge}</span>
                </div>
            ` : '';

            tooltipEl.innerHTML = `
                <div class="tooltip-header" style="border-left: 4px solid ${region.color}">
                    <span class="tooltip-title">${region.name}</span>
                    <span class="tooltip-tag">${region.altitude}</span>
                </div>
                ${stationHtml}
                <div class="tooltip-specs">
                    <div class="tooltip-spec-row">
                        <span>Process:</span> <strong>${region.process}</strong>
                    </div>
                    <div class="tooltip-spec-row">
                        <span>SCA Score:</span> <strong>${region.score}</strong>
                    </div>
                </div>
                <div class="tooltip-flavors">
                    ${region.flavors.slice(0, 3).map(f => `<span class="tooltip-flavor-pill">${f}</span>`).join('')}
                </div>
            `;
            tooltipEl.style.display = 'block';
            positionTooltip(event);
        }

        function positionTooltip(event) {
            if (!tooltipEl || tooltipEl.style.display !== 'block') return;
            const containerRect = mapContainer.getBoundingClientRect();
            const mouseX = event.clientX - containerRect.left;
            const mouseY = event.clientY - containerRect.top;

            const tooltipWidth = 240;
            const tooltipHeight = 160;

            let left = mouseX + 16;
            let top = mouseY - 20;

            if (left + tooltipWidth > containerRect.width) {
                left = mouseX - tooltipWidth - 16;
            }
            if (top + tooltipHeight > containerRect.height) {
                top = containerRect.height - tooltipHeight - 12;
            }
            if (top < 10) top = 10;

            tooltipEl.style.left = `${left}px`;
            tooltipEl.style.top = `${top}px`;
        }

        function hideTooltip() {
            if (tooltipEl) tooltipEl.style.display = 'none';
        }

        // 7. Dynamic Region Highlighting & Inspector Updates
        function highlightRegion(regionId, updateInspectorState = false) {
            // Update Zone Polygons
            zonePaths
                .transition().duration(200)
                .attr('fill-opacity', d => d.id === regionId ? 0.45 : (d.id === activeRegionId ? 0.35 : 0.16))
                .attr('stroke-width', d => d.id === regionId ? 3 : (d.id === activeRegionId ? 2.4 : 1.2));

            // Update Stations & Pulse Rings
            stationGroups.each(function (d) {
                const isActive = d.regionId === regionId;
                const isCurrent = d.regionId === activeRegionId;
                d3.select(this).select('.station-pulse-ring')
                    .transition().duration(200)
                    .style('opacity', isActive || isCurrent ? 0.85 : 0)
                    .attr('r', isActive ? 20 : 16);

                d3.select(this).select('.station-core-circle')
                    .transition().duration(200)
                    .attr('r', d.regionId === 'addis' ? (isActive ? 16 : 14) : (isActive ? 13 : 11));
            });

            // Update Supply Route Flow Lines
            routePaths
                .transition().duration(200)
                .style('opacity', d => {
                    if (!showSupplyFlow) return 0;
                    if (d.regionId === regionId) return 1;
                    if (regionId === 'addis') return 0.85;
                    return 0.3;
                })
                .attr('stroke-width', d => d.regionId === regionId ? 3.2 : 1.8);
        }

        function selectRegion(regionId) {
            activeRegionId = regionId;
            const region = MAP_DATA.regions.find(r => r.id === regionId);
            if (!region) return;

            highlightRegion(regionId, true);
            updateInspectorPanel(region);
            updateRegionPills(regionId);

            // Smoothly pan & center towards the region
            const centerPt = projection(region.center);
            const scale = 1.7;
            const transform = d3.zoomIdentity
                .translate(width / 2 - centerPt[0] * scale, height / 2 - centerPt[1] * scale)
                .scale(scale);

            svg.transition()
                .duration(650)
                .ease(d3.easeCubicOut)
                .call(zoom.transform, transform);
        }

        function updateInspectorPanel(reg) {
            const inspectorEl = document.getElementById('region-inspector-card');
            if (!inspectorEl) return;

            // Get station for this region
            const stations = MAP_DATA.stations.filter(s => s.regionId === reg.id);
            const primaryStation = stations[0] || null;

            inspectorEl.innerHTML = `
                <div class="inspector-badge-row">
                    <span class="inspector-badge" style="background:${reg.color}; color:#fff;">
                        ${primaryStation ? primaryStation.icon : '☕'} ${reg.category.replace('_', ' ').toUpperCase()}
                    </span>
                    <span class="inspector-score-pill">🏆 ${reg.score}</span>
                </div>

                <h3 class="inspector-title">${reg.name}</h3>
                <p class="inspector-tagline">${reg.tagline}</p>

                <div class="inspector-specs-grid">
                    <div class="inspector-spec-box">
                        <span class="spec-lbl">⛰️ Altitude</span>
                        <span class="spec-val">${reg.altitude}</span>
                    </div>
                    <div class="inspector-spec-box">
                        <span class="spec-lbl">🗓️ Harvest Window</span>
                        <span class="spec-val">${reg.harvest}</span>
                    </div>
                    <div class="inspector-spec-box">
                        <span class="spec-lbl">⚙️ Processing</span>
                        <span class="spec-val">${reg.process}</span>
                    </div>
                    <div class="inspector-spec-box">
                        <span class="spec-lbl">🏭 Facilities</span>
                        <span class="spec-val">${reg.stationsCount}</span>
                    </div>
                </div>

                <div class="inspector-detail-section">
                    <h4 class="inspector-section-lbl">Terroir & Ecosystem</h4>
                    <p class="inspector-desc">${reg.terroir}</p>
                </div>

                <div class="inspector-detail-section">
                    <h4 class="inspector-section-lbl">Cupping Profile</h4>
                    <div class="inspector-flavors-row">
                        ${reg.flavors.map(f => `<span class="flavor-chip">${f}</span>`).join('')}
                    </div>
                </div>

                <div class="inspector-detail-section">
                    <h4 class="inspector-section-lbl">Mullege Operations</h4>
                    <p class="inspector-desc">${reg.infrastructure}</p>
                </div>

                <div class="inspector-footer-cta">
                    <a href="our-coffee.html" class="inspector-action-btn">
                        <span>Explore ${reg.name.split(' ')[0]} Coffees in Catalog</span>
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                            <line x1="5" y1="12" x2="19" y2="12"></line>
                            <polyline points="12 5 19 12 12 19"></polyline>
                        </svg>
                    </a>
                </div>
            `;
        }

        function updateRegionPills(activeId) {
            const pills = document.querySelectorAll('.region-nav-pill');
            pills.forEach(pill => {
                const regId = pill.getAttribute('data-region-id');
                const isActive = regId === activeId;
                pill.classList.toggle('active', isActive);
                pill.setAttribute('aria-pressed', isActive.toString());
            });
        }

        // 8. Filter Categories (All, Private Estate, Washing Mills, Export Hub, High Altitude)
        function applyFilter(category) {
            activeCategory = category;

            // Update filter button styles
            const filterBtns = document.querySelectorAll('.map-filter-btn');
            filterBtns.forEach(btn => {
                const btnCat = btn.getAttribute('data-category');
                const isSelected = btnCat === category;
                btn.classList.toggle('active', isSelected);
                btn.setAttribute('aria-pressed', isSelected.toString());
            });

            // Filter Station Markers
            stationGroups.each(function (d) {
                let matches = true;
                if (category === 'estate') matches = d.type === 'estate';
                else if (category === 'washing_mill') matches = d.type === 'washing_mill';
                else if (category === 'export_hub') matches = d.type === 'export_hub';
                else if (category === 'highland') {
                    matches = d.regionId === 'guji' || d.regionId === 'yirgacheffe' || d.regionId === 'sidama';
                }

                d3.select(this)
                    .transition().duration(250)
                    .style('opacity', matches ? 1 : 0.2)
                    .style('pointer-events', matches ? 'all' : 'none');
            });

            // Filter Zones
            zonePaths.each(function (d) {
                let matches = true;
                if (category === 'estate') matches = d.category === 'estate';
                else if (category === 'washing_mill') matches = d.category === 'washing_mill';
                else if (category === 'export_hub') matches = d.category === 'export_hub';
                else if (category === 'highland') {
                    matches = d.id === 'guji' || d.id === 'yirgacheffe' || d.id === 'sidama';
                }

                d3.select(this)
                    .transition().duration(250)
                    .attr('fill-opacity', matches ? 0.35 : 0.08)
                    .attr('stroke-opacity', matches ? 1 : 0.25);
            });
        }

        // 9. Map Control Buttons (+, -, Reset, Flow Toggle)
        const zoomInBtn = document.getElementById('map-zoom-in');
        const zoomOutBtn = document.getElementById('map-zoom-out');
        const zoomResetBtn = document.getElementById('map-zoom-reset');
        const flowToggleBtn = document.getElementById('map-flow-toggle');

        if (zoomInBtn) {
            zoomInBtn.addEventListener('click', () => {
                svg.transition().duration(300).call(zoom.scaleBy, 1.35);
            });
        }

        if (zoomOutBtn) {
            zoomOutBtn.addEventListener('click', () => {
                svg.transition().duration(300).call(zoom.scaleBy, 0.75);
            });
        }

        if (zoomResetBtn) {
            zoomResetBtn.addEventListener('click', () => {
                svg.transition().duration(500).call(zoom.transform, d3.zoomIdentity);
            });
        }

        if (flowToggleBtn) {
            flowToggleBtn.addEventListener('click', () => {
                showSupplyFlow = !showSupplyFlow;
                flowToggleBtn.classList.toggle('active', showSupplyFlow);
                flowToggleBtn.setAttribute('aria-pressed', showSupplyFlow.toString());
                routePaths
                    .transition().duration(250)
                    .style('opacity', showSupplyFlow ? 0.75 : 0);
            });
        }

        // Wires up Filter Buttons
        const filterBtns = document.querySelectorAll('.map-filter-btn');
        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const cat = btn.getAttribute('data-category');
                applyFilter(cat);
            });
        });

        // Wires up Region Selector Pills
        const pills = document.querySelectorAll('.region-nav-pill');
        pills.forEach(pill => {
            pill.addEventListener('click', () => {
                const regId = pill.getAttribute('data-region-id');
                selectRegion(regId);
            });
        });

        // Responsive resize observer
        const resizeObserver = new ResizeObserver(() => {
            // Keep SVG fluid
            const containerRect = mapContainer.getBoundingClientRect();
            if (containerRect.width < 500) {
                // Adjust for very small mobile viewport
                labelsLayer.selectAll('.station-pin-label').style('font-size', '9px');
            } else {
                labelsLayer.selectAll('.station-pin-label').style('font-size', '10.5px');
            }
        });
        resizeObserver.observe(mapContainer);

        // Initial setup: select Bita Farm
        selectRegion("kaffa");
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', setup);
    } else {
        setup();
    }
})();
