/**
 * Mullege Coffee Exporter Plc - Interactive Ethiopian Coffee Origins Map
 * Powered by Google Maps JavaScript API (Real Geospatial Satellite & Terrain Map)
 * Visualizes authentic coffee growing zones, private estate (Bita Farm), washing mills,
 * community infrastructure projects, and supply chain logistics to Addis Ababa.
 */

import { setOptions, importLibrary } from '@googlemaps/js-api-loader';
import * as d3Module from 'd3';

const d3 = (typeof window !== 'undefined' && window.d3) ? window.d3 : d3Module;

(function () {
    // Tier 1 Google Maps Quota & Auth Defense Listeners
    window.gm_authFailure = () => {
        window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
    };
    const origConsoleError = console.error;
    console.error = (...args) => {
        origConsoleError.apply(console, args);
        const msg = args.map((a) => String(a)).join(' ');
        if (msg.includes('OverQuotaMapError') || msg.includes('QuotaExceededError')) {
            window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        }
    };
    window.addEventListener('gmp-quota-exceeded', () => {
        const banner = document.getElementById('gmp-quota-banner');
        if (banner) banner.style.display = 'block';
    });
})();

// 1. DATA: Geographic Features, Origins & Operations
const MAP_DATA = {
    // Coffee Origin Zones (Real coordinates with authentic agronomic zones)
    regions: [
        {
            id: "kaffa",
            name: "Kaffa & Bita Farm",
            amName: "ካፋ እና የቢታ እርሻ",
            category: "estate",
            tagline: "Birthplace of Arabica · Mullege Private Estate",
            color: "#10b981", // Emerald forest green
            strokeColor: "#059669",
            coordinates: [
                { lng: 35.3, lat: 7.7 },
                { lng: 36.6, lat: 7.8 },
                { lng: 36.8, lat: 7.3 },
                { lng: 36.5, lat: 6.7 },
                { lng: 35.5, lat: 6.8 },
                { lng: 35.3, lat: 7.7 }
            ],
            center: { lat: 7.22, lng: 36.05 },
            zoom: 9,
            altitude: "1,950 – 2,150 m",
            harvest: "October – January",
            process: "Natural, Fully Washed, Honey",
            score: "88.0+ SCA",
            terroir: "Virgin cloud forest, deep volcanic humic soil, indigenous Albizia & Cordia shade canopy.",
            flavors: ["Jasmine", "Ripe Peach", "Bergamot", "Dark Cocoa", "Sweet Panela"],
            infrastructure: "500+ Hectares certified organic estate, dedicated wet mill, 120 raised beds, local agronomy school.",
            stationsCount: "1 Private Estate + 2 Eco Wet Mills",
            coffeePageAnchor: "bita",
            description: "Mullege's flagship private estate in the ancient Kaffa forest. Cultivating native heirloom Arabica under 100% natural shade with organic compost and zero synthetic inputs.",
            communityProject: {
                id: "kaffa-spring",
                title: "Bita Mountain Spring Pipeline & Distribution Center",
                icon: "💧",
                location: "Bita Woreda, Kaffa Biosphere",
                badge: "120 Farming Homes · 4.2 km Gravity Pipeline"
            }
        },
        {
            id: "yirgacheffe",
            name: "Yirgacheffe / Gedeo",
            amName: "ይርጋጨፌ / ጌዴኦ",
            category: "washing_mill",
            tagline: "World Benchmark for Floral & Citrus Arabica",
            color: "#f59e0b", // Amber gold
            strokeColor: "#d97706",
            coordinates: [
                { lng: 38.05, lat: 6.42 },
                { lng: 38.45, lat: 6.40 },
                { lng: 38.52, lat: 6.00 },
                { lng: 38.12, lat: 5.92 },
                { lng: 38.05, lat: 6.42 }
            ],
            center: { lat: 6.16, lng: 38.21 },
            zoom: 10,
            altitude: "1,950 – 2,200 m",
            harvest: "November – February",
            process: "Eco Washed & Natural Sun-Dried",
            score: "88.5+ SCA",
            terroir: "Fertile iron-rich volcanic clay, misty highlands, extreme diurnal temperature range.",
            flavors: ["Lemon Blossom", "Bergamot", "Lemongrass", "White Peach", "Earl Grey"],
            infrastructure: "Hama Washing Station, Konga & Idido modernized eco-pulpers, 180 raised African drying beds.",
            stationsCount: "3 Eco Wet Mills & Pulping Stations",
            coffeePageAnchor: "yirgacheffe",
            description: "Grown by 3,200 smallholders on tiny hillside garden plots in the Gedeo highlands. Processed at Mullege's Hama Station using recirculated mountain spring water.",
            communityProject: {
                id: "konga-school",
                title: "Konga Village Primary School",
                icon: "🏫",
                location: "Konga, Yirgacheffe (Gedeo)",
                badge: "350+ Students · 4 Modern Masonry Blocks"
            }
        },
        {
            id: "sidama",
            name: "Sidama",
            amName: "ሲዳማ",
            category: "washing_mill",
            tagline: "Vibrant Berries, Citrus & Velvety Body",
            color: "#eab308", // Golden yellow
            strokeColor: "#ca8a04",
            coordinates: [
                { lng: 38.25, lat: 7.20 },
                { lng: 38.85, lat: 7.10 },
                { lng: 39.05, lat: 6.50 },
                { lng: 38.35, lat: 6.50 },
                { lng: 38.25, lat: 7.20 }
            ],
            center: { lat: 6.74, lng: 38.45 },
            zoom: 9.5,
            altitude: "1,900 – 2,050 m",
            harvest: "October – January",
            process: "Fully Washed & Natural Grade 1",
            score: "87.5+ SCA",
            terroir: "Rolling lush plateaus, mineral-dense clay, optimal mountain rainfall and sun exposure.",
            flavors: ["Fresh Blueberry", "Candied Lemon", "Apricot", "Milk Chocolate", "Cane Sugar"],
            infrastructure: "Dongora Washing Station & Dale pulper, 220 elevated drying beds, water filtration ponds.",
            stationsCount: "3 Washing Mills & Drying Centers",
            coffeePageAnchor: "sidamo",
            description: "Famous for its balanced body and intense fruit acidity. Mullege's Dongora station works alongside local growers to produce certified 4C and Organic lots.",
            communityProject: {
                id: "sidama-well",
                title: "Dongora Deep Borehole & Solar Pumping Station",
                icon: "☀️",
                location: "Dongora, Dale Woreda (Sidama)",
                badge: "140m Aquifer Well · 3.8 kW Solar Array · Clinic Line"
            }
        },
        {
            id: "guji",
            name: "Guji (Uraga & Hambela)",
            amName: "ጉጂ (ኡራጋ እና ሃምበላ)",
            category: "highland",
            tagline: "Highland Micro-Lots, Passion Fruit & Honey",
            color: "#ec4899", // Rose pink
            strokeColor: "#db2777",
            coordinates: [
                { lng: 38.45, lat: 6.10 },
                { lng: 39.40, lat: 6.10 },
                { lng: 39.60, lat: 5.30 },
                { lng: 38.65, lat: 5.30 },
                { lng: 38.45, lat: 6.10 }
            ],
            center: { lat: 5.86, lng: 38.98 },
            zoom: 9.5,
            altitude: "2,000 – 2,350 m",
            harvest: "November – February",
            process: "Natural Extended Fermentation & Washed",
            score: "89.0+ SCA",
            terroir: "Pristine virgin volcanic ridge, high UV mountain sunlight, slow maturation cold nights.",
            flavors: ["Passion Fruit", "Wild Strawberry", "Lilac Florals", "Honeyed Apricot", "Tangerine"],
            infrastructure: "Uraga & Hambela micro-lot selection mills, parabolic drying nets, 2,800 registered growers.",
            stationsCount: "2 High-Altitude Washing Stations",
            coffeePageAnchor: "guji",
            description: "One of the highest coffee micro-climates in Africa. The extreme altitude slows cherry development, producing staggering aromatic density and tropical sweetness.",
            communityProject: {
                id: "uraga-center",
                title: "Uraga Youth Agronomy Center & Community Library",
                icon: "📚",
                location: "Uraga Mountains, Guji Zone",
                badge: "42 Youth Mentored · Shaded Tree Nursery · Ag Library"
            }
        },
        {
            id: "limu",
            name: "Limu & Jimma",
            amName: "ሊሙ እና ጅማ",
            category: "washing_mill",
            tagline: "Winey Acidity, Sweet Caramel & Balanced Body",
            color: "#06b6d4", // Teal cyan
            strokeColor: "#0891b2",
            coordinates: [
                { lng: 36.30, lat: 8.40 },
                { lng: 37.40, lat: 8.30 },
                { lng: 37.50, lat: 7.50 },
                { lng: 36.50, lat: 7.60 },
                { lng: 36.30, lat: 8.40 }
            ],
            center: { lat: 7.85, lng: 36.85 },
            zoom: 9.5,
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
            strokeColor: "#ea580c",
            coordinates: [
                { lng: 41.40, lat: 9.60 },
                { lng: 42.60, lat: 9.60 },
                { lng: 42.70, lat: 8.80 },
                { lng: 41.60, lat: 8.80 },
                { lng: 41.40, lat: 9.60 }
            ],
            center: { lat: 9.31, lng: 42.12 },
            zoom: 9.5,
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
            strokeColor: "#2563eb",
            coordinates: [
                { lng: 38.60, lat: 9.15 },
                { lng: 38.95, lat: 9.15 },
                { lng: 38.95, lat: 8.85 },
                { lng: 38.60, lat: 8.85 },
                { lng: 38.60, lat: 9.15 }
            ],
            center: { lat: 9.01, lng: 38.76 },
            zoom: 11,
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

    // Operational Station Nodes
    stations: [
        {
            id: "st-bita",
            name: "Bita Farm Private Estate",
            regionId: "kaffa",
            type: "estate",
            position: { lat: 7.22, lng: 36.05 },
            icon: "🌱",
            label: "Bita Farm (Kaffa)",
            badge: "Private Organic Estate",
            capacity: "500+ Hectares · 1,200 MT/yr",
            color: "#10b981",
            previewImage: "images/mullege_cherries.jpg",
            secondaryImage: "images/farmer_kaffa.jpg",
            previewCaption: "Bita Cloud-Forest Estate · Shade-Grown Heirloom Cherries",
            elevationMasl: "2,050 MASL",
            coordsLabel: "7.22° N, 36.05° E",
            diurnalTemps: [13.5, 14.2, 16.8, 19.2, 20.5, 19.6, 17.4, 15.1]
        },
        {
            id: "st-hama",
            name: "Hama Washing Station",
            regionId: "yirgacheffe",
            type: "washing_mill",
            position: { lat: 6.16, lng: 38.21 },
            icon: "💧",
            label: "Hama Station (Yirga)",
            badge: "Eco Wet Mill",
            capacity: "180 Raised Beds · 3,200 Growers",
            color: "#f59e0b",
            previewImage: "images/mullege_wet_mill.jpg",
            secondaryImage: "images/farmer_yirga.jpg",
            previewCaption: "Hama Spring-Water Eco Pulper & Fermentation Channels",
            elevationMasl: "2,120 MASL",
            coordsLabel: "6.16° N, 38.21° E",
            diurnalTemps: [11.8, 13.0, 16.5, 20.4, 21.8, 20.1, 16.9, 13.6]
        },
        {
            id: "st-dongora",
            name: "Dongora Washing Mill",
            regionId: "sidama",
            type: "washing_mill",
            position: { lat: 6.74, lng: 38.45 },
            icon: "💧",
            label: "Dongora Station (Sidama)",
            badge: "Washing & Sun-Drying",
            capacity: "220 Raised Beds · 4C Verified",
            color: "#eab308",
            previewImage: "images/mullege_drying_beds.jpg",
            secondaryImage: "images/farmer_sidama.jpg",
            previewCaption: "Dongora 220 Elevated African Mesh Drying Tables",
            elevationMasl: "1,980 MASL",
            coordsLabel: "6.74° N, 38.45° E",
            diurnalTemps: [13.2, 14.8, 18.1, 21.5, 22.9, 21.2, 18.0, 15.0]
        },
        {
            id: "st-uraga",
            name: "Uraga Highland Station",
            regionId: "guji",
            type: "highland",
            position: { lat: 5.86, lng: 38.98 },
            icon: "⛰️",
            label: "Uraga Station (Guji)",
            badge: "Highland Natural Station",
            capacity: "2,300m Altitude Micro-Lots",
            color: "#ec4899",
            previewImage: "images/coffee5.jpg",
            secondaryImage: "images/farmer_guji.jpg",
            previewCaption: "Uraga High-Altitude (2,300m) Natural Micro-Lot Drying Yard",
            elevationMasl: "2,300 MASL",
            coordsLabel: "5.86° N, 38.98° E",
            diurnalTemps: [9.8, 11.2, 14.5, 17.8, 19.1, 17.5, 14.0, 11.4]
        },
        {
            id: "st-limu",
            name: "Limu Kossa Agroforest Mill",
            regionId: "limu",
            type: "washing_mill",
            position: { lat: 7.85, lng: 36.85 },
            icon: "💧",
            label: "Limu Kossa Station",
            badge: "Forest Agroforest Mill",
            capacity: "River-Fed Eco-Pulping",
            color: "#06b6d4",
            previewImage: "images/coffee6.jpg",
            secondaryImage: "images/mullege_wet_mill.jpg",
            previewCaption: "Limu Kossa Southwestern River-Basin Agroforest Mill",
            elevationMasl: "1,850 MASL",
            coordsLabel: "7.85° N, 36.85° E",
            diurnalTemps: [14.0, 15.4, 17.9, 20.1, 21.6, 20.3, 17.8, 15.6]
        },
        {
            id: "st-bedeno",
            name: "Bedeno Sun-Drying Mill",
            regionId: "harrar",
            type: "washing_mill",
            position: { lat: 9.31, lng: 42.12 },
            icon: "☀️",
            label: "Bedeno Mill (Harrar)",
            badge: "Natural Sun-Drying Center",
            capacity: "Traditional Heirloom Yards",
            color: "#f97316",
            previewImage: "images/coffee3.jpg",
            secondaryImage: "images/mullege_drying_beds.jpg",
            previewCaption: "Bedeno Eastern Highlands Sun-Curing & Hulling Patio",
            elevationMasl: "1,920 MASL",
            coordsLabel: "9.31° N, 42.12° E",
            diurnalTemps: [16.2, 18.5, 22.4, 25.8, 27.1, 25.2, 21.4, 18.0]
        },
        {
            id: "st-addis",
            name: "Addis Export Terminal & Q-Lab",
            regionId: "addis",
            type: "export_hub",
            position: { lat: 9.01, lng: 38.76 },
            icon: "🏢",
            label: "Addis Ababa Hub",
            badge: "HQ, Q-Lab & 3 Export Plants",
            capacity: "15 Containers/Day · 300 MT Daily",
            color: "#3b82f6",
            previewImage: "images/mullege_cupping_lab.jpg",
            secondaryImage: "images/mullege_green_beans.jpg",
            previewCaption: "Addis Central Q-Grader Liquoring Lab & Laser Sorting Hub",
            elevationMasl: "2,355 MASL",
            coordsLabel: "9.01° N, 38.76° E",
            diurnalTemps: [11.5, 13.8, 18.2, 22.4, 23.6, 21.8, 17.5, 13.9]
        }
    ],

    // Community Infrastructure Projects
    projects: [
        {
            id: "kaffa-spring",
            stationId: "st-bita",
            regionId: "kaffa",
            name: "Bita Mountain Spring Pipeline",
            shortName: "Bita Spring",
            type: "water",
            position: { lat: 7.24, lng: 35.95 },
            icon: "💧",
            badge: "Clean Water Pipeline (120 Homes)",
            location: "Bita, Kaffa Biosphere",
            color: "#059669",
            previewImage: "images/project_kaffa_spring.jpg",
            previewCaption: "4.2 km Gravity-Fed Spring Pipeline Serving 120 Homes",
            elevationMasl: "2,050 MASL",
            coordsLabel: "7.24° N, 35.95° E"
        },
        {
            id: "konga-school",
            stationId: "st-hama",
            regionId: "yirgacheffe",
            name: "Konga Primary School",
            shortName: "Konga School",
            type: "school",
            position: { lat: 6.18, lng: 38.25 },
            icon: "🏫",
            badge: "Primary School (350+ Students)",
            location: "Konga, Yirgacheffe",
            color: "#d97706",
            previewImage: "images/project_konga_school.jpg",
            previewCaption: "4 Modern Masonry Classroom Blocks & Solar Study Hub",
            elevationMasl: "2,120 MASL",
            coordsLabel: "6.18° N, 38.25° E"
        },
        {
            id: "sidama-well",
            stationId: "st-dongora",
            regionId: "sidama",
            name: "Dongora Solar Deep Well",
            shortName: "Dongora Well",
            type: "water",
            position: { lat: 6.78, lng: 38.48 },
            icon: "☀️",
            badge: "Solar Borehole & Health Post Water",
            location: "Dongora, Sidama",
            color: "#2563eb",
            previewImage: "images/project_sidama_well.jpg",
            previewCaption: "140m Deep Aquifer Well & 3.8 kW Photovoltaic Array",
            elevationMasl: "1,980 MASL",
            coordsLabel: "6.78° N, 38.48° E"
        },
        {
            id: "uraga-center",
            stationId: "st-uraga",
            regionId: "guji",
            name: "Uraga Youth Agronomy Center",
            shortName: "Uraga Ag Hub",
            type: "school",
            position: { lat: 5.82, lng: 38.92 },
            icon: "📚",
            badge: "Agronomy Hub & Library (42 Fellows)",
            location: "Uraga, Guji Zone",
            color: "#7c3aed",
            previewImage: "images/project_uraga_center.jpg",
            previewCaption: "Uraga Highland Cupping Lab, Nursery & Agronomy Library",
            elevationMasl: "2,280 MASL",
            coordsLabel: "5.82° N, 38.92° E"
        }
    ]
};

// 2. MAIN MAP CONTROLLER
async function initGoogleMapsCoffeeOrigins() {
    const mapContainer = document.getElementById('ethiopia-coffee-map');
    if (!mapContainer) return;

    // Show smooth loading placeholder inside parent wrapper so mapContainer stays clean
    let loadingIndicator = document.getElementById('map-loading-indicator');
    if (!loadingIndicator) {
        loadingIndicator = document.createElement('div');
        loadingIndicator.id = 'map-loading-indicator';
        loadingIndicator.className = 'map-loading-indicator';
        loadingIndicator.innerHTML = `
            <div class="map-loading-spinner"></div>
            <span>Loading Ethiopian Coffee Origins Satellite & Regional Map...</span>
        `;
        if (mapContainer.parentElement) {
            mapContainer.parentElement.appendChild(loadingIndicator);
        } else {
            mapContainer.appendChild(loadingIndicator);
        }
    }

    const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY || 'AIzaSyBvop9YSUtBaBE9C33uo1Youd391_JQvTo';

    try {
        setOptions({
            key: apiKey,
            v: 'weekly',
            mapIds: ['DEMO_MAP_ID'],
            internalUsageAttributionIds: ['gmp_mcp_codeassist_v1_aistudio']
        });

        // Load modern Google Maps libraries
        const { Map: GoogleMap, Polygon, Polyline } = await importLibrary('maps');
        const { AdvancedMarkerElement } = await importLibrary('marker');

        // Find both modern loading skeleton and indicator
        const loadingSkeleton = document.getElementById('map-loading-skeleton');

        const removeLoading = () => {
            const mapWrapper = document.getElementById('map-viewport-container');
            if (mapWrapper) {
                mapWrapper.classList.add('map-ready');
            }

            const mapSection = document.getElementById('coffee-origins-map-section');
            if (mapSection) {
                mapSection.classList.add('map-section-ready');
            }

            // Smoothly fade out the SVG loading skeleton
            if (loadingSkeleton) {
                loadingSkeleton.classList.add('skeleton-fade');
                setTimeout(() => {
                    if (loadingSkeleton && loadingSkeleton.parentNode) {
                        loadingSkeleton.style.display = 'none';
                    }
                }, 450);
            }

            if (loadingIndicator && loadingIndicator.parentNode) {
                loadingIndicator.classList.add('map-loading-fade');
                setTimeout(() => {
                    if (loadingIndicator && loadingIndicator.parentNode) {
                        loadingIndicator.parentNode.removeChild(loadingIndicator);
                    }
                }, 400);
            }
        };

        // Global state
        let activeRegionId = "kaffa";
        let activeCategory = "all";
        let showSupplyFlow = true;
        let isSatellite = false;

        const defaultCenter = { lat: 8.15, lng: 38.65 };
        const defaultZoom = 6.6;

        // Initialize Google Map instance
        const map = new GoogleMap(mapContainer, {
            center: defaultCenter,
            zoom: defaultZoom,
            minZoom: 5.5,
            maxZoom: 16,
            mapId: 'DEMO_MAP_ID', // Mandatory for AdvancedMarkerElement per CF9
            mapTypeId: 'roadmap',
            streetViewControl: false,
            mapTypeControl: false,
            fullscreenControl: true,
            zoomControl: false,
            cameraControl: false,
            rotateControl: false,
            scaleControl: true,
            internalUsageAttributionIds: ['gmp_mcp_codeassist_v1_aistudio']
        });

        // Dismiss loading spinner on idle, tile load, or timeout fallback
        map.addListener('idle', removeLoading);
        setTimeout(removeLoading, 1500);

        // Keep map reactive to container resizes
        if (window.ResizeObserver) {
            const ro = new ResizeObserver(() => {
                if (window.google && window.google.maps && map) {
                    google.maps.event.trigger(map, 'resize');
                }
            });
            ro.observe(mapContainer);
        }

        // Tooltip element
        let tooltipEl = document.getElementById('map-floating-tooltip');
        if (!tooltipEl) {
            tooltipEl = document.createElement('div');
            tooltipEl.id = 'map-floating-tooltip';
            tooltipEl.className = 'map-floating-tooltip';
            tooltipEl.setAttribute('aria-hidden', 'true');
            mapContainer.parentElement.appendChild(tooltipEl);
        }

        function positionTooltip(e) {
            if (!tooltipEl || tooltipEl.style.display !== 'block') return;
            const containerRect = mapContainer.getBoundingClientRect();
            const mouseX = e.clientX - containerRect.left;
            const mouseY = e.clientY - containerRect.top;
            const tooltipWidth = 245;
            const tooltipHeight = 165;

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

        function showRegionTooltip(e, reg) {
            if (!tooltipEl) return;
            const projectHtml = reg.communityProject ? `
                <div class="tooltip-project-callout">
                    <button type="button" class="tooltip-project-btn map-project-location-btn" data-project-id="${reg.communityProject.id}" aria-label="View ${reg.communityProject.title} in Community Projects section">
                        <span>🏛️ ${reg.communityProject.icon} Community Project</span>
                        <span>↓</span>
                    </button>
                </div>
            ` : '';

            tooltipEl.innerHTML = `
                <div class="tooltip-header" style="border-left: 4px solid ${reg.color}">
                    <span class="tooltip-title">${reg.name}</span>
                    <span class="tooltip-tag">${reg.altitude}</span>
                </div>
                <div class="tooltip-specs">
                    <div class="tooltip-spec-row">
                        <span>Process:</span> <strong>${reg.process}</strong>
                    </div>
                    <div class="tooltip-spec-row">
                        <span>SCA Score:</span> <strong>${reg.score}</strong>
                    </div>
                </div>
                <div class="tooltip-flavors">
                    ${reg.flavors.slice(0, 3).map(f => `<span class="tooltip-flavor-pill">${f}</span>`).join('')}
                </div>
                ${projectHtml}
            `;
            tooltipEl.style.display = 'block';
            positionTooltip(e);
        }

        function showStationTooltip(e, st) {
            if (!tooltipEl) return;
            const reg = MAP_DATA.regions.find(r => r.id === st.regionId);
            const weather = (window.MullegeWeather && typeof window.MullegeWeather.getWeatherForStation === 'function')
                ? window.MullegeWeather.getWeatherForStation(st.id)
                : null;

            const weatherHtml = weather ? `
                <div class="tooltip-station-highlight" style="background: rgba(16, 185, 129, 0.12); border: 1px solid rgba(16, 185, 129, 0.25);">
                    <div style="display:flex; justify-content:space-between; align-items:center;">
                        <span style="font-weight:700; color:#34d399; font-size:0.75rem;">
                            ${weather.wmo.icon} ${window.MullegeWeather.formatTemp(weather.tempC)} · ${weather.wmo.label}
                        </span>
                        <span style="font-size:0.68rem; color:#a7f3d0;">💧 ${weather.humidity}% RH</span>
                    </div>
                    <div style="font-size:0.66rem; color:#e2e8f0; margin-top:2px;">
                        💨 ${weather.windSpeed} km/h · ${weather.drying.text}
                    </div>
                </div>
            ` : '';

            tooltipEl.innerHTML = `
                <div class="tooltip-header" style="border-left: 4px solid ${st.color}">
                    <span class="tooltip-title">${st.icon} ${st.name}</span>
                    <span class="tooltip-tag">${st.badge}</span>
                </div>
                ${weatherHtml}
                <div class="tooltip-specs">
                    <div class="tooltip-spec-row">
                        <span>Capacity:</span> <strong>${st.capacity}</strong>
                    </div>
                    <div class="tooltip-spec-row">
                        <span>Region:</span> <strong>${reg ? reg.name : ''}</strong>
                    </div>
                </div>
                <div class="tooltip-project-body" style="padding-top: 4px;">
                    <div class="tooltip-proj-badge">${reg ? reg.tagline : ''}</div>
                </div>
            `;
            tooltipEl.style.display = 'block';
            positionTooltip(e);
        }

        function showProjectTooltip(e, proj) {
            if (!tooltipEl) return;
            tooltipEl.innerHTML = `
                <div class="tooltip-header" style="border-left: 4px solid ${proj.color}">
                    <span class="tooltip-title">${proj.icon} ${proj.name}</span>
                    <span class="tooltip-tag">${proj.type === 'water' ? 'CLEAN WATER' : 'EDUCATION'}</span>
                </div>
                <div class="tooltip-project-body">
                    <div class="tooltip-proj-loc">📍 ${proj.location}</div>
                    <div class="tooltip-proj-badge">${proj.badge}</div>
                    <button type="button" class="tooltip-project-btn map-project-location-btn" data-project-id="${proj.id}" aria-label="Scroll to ${proj.name} in Community Projects section">
                        <span>View Project Specifications</span>
                        <span>↓</span>
                    </button>
                </div>
            `;
            tooltipEl.style.display = 'block';
            positionTooltip(e);
        }

        function hideTooltip() {
            if (tooltipEl) tooltipEl.style.display = 'none';
        }

        // =========================================================================
        // 2B. CUSTOM D3-POWERED POP-UP TOOLTIP FOR CLICKED STATION & PROJECT MARKERS
        // =========================================================================
        const viewportWrapper = mapContainer.parentElement || mapContainer;
        let d3PopupSelection = d3.select(viewportWrapper).select('#d3-station-popup');
        if (d3PopupSelection.empty()) {
            d3PopupSelection = d3.select(viewportWrapper)
                .append('div')
                .attr('id', 'd3-station-popup')
                .attr('class', 'd3-station-popup')
                .attr('role', 'dialog')
                .attr('aria-label', 'Station Preview and Live Weather Pop-up')
                .attr('aria-hidden', 'true')
                .style('display', 'none');
        }

        let activePopupState = null; // { item, markerEl, isProject, showingSecondaryImg }

        function repositionD3MarkerPopup() {
            if (!activePopupState || d3PopupSelection.empty()) return;
            const popupNode = d3PopupSelection.node();
            if (!popupNode || popupNode.style.display === 'none') return;

            const { markerEl } = activePopupState;
            if (!markerEl || markerEl.style.display === 'none') {
                closeD3MarkerPopup();
                return;
            }

            const wrapRect = viewportWrapper.getBoundingClientRect();
            const markerRect = markerEl.getBoundingClientRect();

            // Marker center relative to viewportWrapper
            const markerX = (markerRect.left - wrapRect.left) + (markerRect.width / 2);
            const markerY = (markerRect.top - wrapRect.top);

            const popupWidth = popupNode.offsetWidth || 310;
            const popupHeight = popupNode.offsetHeight || 355;

            // Default: position centered horizontally above marker, or below if near top edge
            let left = markerX - (popupWidth / 2);
            let top = markerY - popupHeight - 16;
            let placement = 'above';

            if (top < 12) {
                top = (markerRect.bottom - wrapRect.top) + 12;
                placement = 'below';
            }
            if (top + popupHeight > wrapRect.height - 12) {
                top = Math.max(12, wrapRect.height - popupHeight - 12);
            }
            if (left < 12) left = 12;
            if (left + popupWidth > wrapRect.width - 12) {
                left = Math.max(12, wrapRect.width - popupWidth - 12);
            }

            const pointerOffset = Math.max(22, Math.min(popupWidth - 22, markerX - left));

            d3PopupSelection
                .attr('data-placement', placement)
                .style('--pointer-left', `${Math.round(pointerOffset)}px`)
                .style('left', `${Math.round(left)}px`)
                .style('top', `${Math.round(top)}px`);
        }

        function renderD3WeatherSparklineAndGauge(svgNode, stationObj, weatherData, unit) {
            if (!svgNode || !d3) return;
            const svg = d3.select(svgNode);
            svg.selectAll('*').remove();

            const width = 268;
            const height = 64;
            svg.attr('viewBox', `0 0 ${width} ${height}`);

            const accentColor = stationObj.color || '#10b981';
            const baseCurve = stationObj.diurnalTemps || [13, 14.5, 17, 20, 21.5, 20, 17.2, 14.5];
            const liveTempC = weatherData && typeof weatherData.tempC === 'number' ? weatherData.tempC : baseCurve[3];
            const delta = liveTempC - baseCurve[3];
            const hours = ['00h', '03h', '06h', '09h', '12h', '15h', '18h', '21h'];

            const points = baseCurve.map((valC, i) => {
                const adjC = +(valC + delta * 0.65).toFixed(1);
                const val = unit === 'F' ? Math.round((adjC * 9) / 5 + 32) : Math.round(adjC);
                return { index: i, hour: hours[i], tempC: adjC, val };
            });

            // Defs for D3 area gradient
            const defs = svg.append('defs');
            const gradId = `d3-wx-grad-${stationObj.id}`;
            const grad = defs.append('linearGradient')
                .attr('id', gradId)
                .attr('x1', '0%').attr('y1', '0%')
                .attr('x2', '0%').attr('y2', '100%');
            grad.append('stop').attr('offset', '0%').attr('stop-color', accentColor).attr('stop-opacity', 0.42);
            grad.append('stop').attr('offset', '100%').attr('stop-color', accentColor).attr('stop-opacity', 0.02);

            // Left panel: D3 Diurnal Temperature Curve (0..186px)
            const chartLeft = 8;
            const chartRight = 184;
            const chartTop = 15;
            const chartBottom = 49;

            const xScale = d3.scaleLinear().domain([0, points.length - 1]).range([chartLeft, chartRight]);
            const minVal = d3.min(points, d => d.val);
            const maxVal = d3.max(points, d => d.val);
            const yScale = d3.scaleLinear().domain([minVal - 2, maxVal + 2]).range([chartBottom, chartTop]);

            const areaGen = d3.area()
                .x((d, i) => xScale(i))
                .y0(chartBottom)
                .y1(d => yScale(d.val))
                .curve(d3.curveCatmullRom.alpha(0.5));

            const lineGen = d3.line()
                .x((d, i) => xScale(i))
                .y(d => yScale(d.val))
                .curve(d3.curveCatmullRom.alpha(0.5));

            // Title label
            svg.append('text')
                .attr('x', chartLeft)
                .attr('y', 10)
                .attr('fill', '#94a3b8')
                .attr('font-size', '8.5px')
                .attr('font-weight', '600')
                .text(`24H DIURNAL CURVE (${minVal}°–${maxVal}°${unit})`);

            // Area fill
            svg.append('path')
                .datum(points)
                .attr('d', areaGen)
                .attr('fill', `url(#${gradId})`);

            // Smooth curve line with D3 transition
            const path = svg.append('path')
                .datum(points)
                .attr('d', lineGen)
                .attr('fill', 'none')
                .attr('stroke', accentColor)
                .attr('stroke-width', 2);

            const totalLen = path.node() && path.node().getTotalLength ? path.node().getTotalLength() : 200;
            path
                .attr('stroke-dasharray', `${totalLen} ${totalLen}`)
                .attr('stroke-dashoffset', totalLen)
                .transition()
                .duration(550)
                .ease(d3.easeCubicOut)
                .attr('stroke-dashoffset', 0);

            // Data points & active peak marker
            svg.selectAll('.d3-wx-dot')
                .data(points)
                .enter()
                .append('circle')
                .attr('class', 'd3-wx-dot')
                .attr('cx', (d, i) => xScale(i))
                .attr('cy', d => yScale(d.val))
                .attr('r', (d, i) => i === 4 ? 3.6 : 1.8)
                .attr('fill', (d, i) => i === 4 ? '#ffffff' : accentColor)
                .attr('stroke', accentColor)
                .attr('stroke-width', (d, i) => i === 4 ? 2 : 0);

            // Hour axis micro-labels
            [0, 2, 4, 6].forEach(idx => {
                svg.append('text')
                    .attr('x', xScale(idx))
                    .attr('y', 60)
                    .attr('text-anchor', idx === 0 ? 'start' : 'middle')
                    .attr('fill', '#64748b')
                    .attr('font-size', '8px')
                    .text(points[idx].hour);
            });

            // Vertical divider
            svg.append('line')
                .attr('x1', 198).attr('y1', 6)
                .attr('x2', 198).attr('y2', 58)
                .attr('stroke', 'rgba(255,255,255,0.1)')
                .attr('stroke-dasharray', '2,2');

            // Right panel: D3 Radial Humidity Arc Gauge (cx=234, cy=33)
            const humidity = weatherData && typeof weatherData.humidity === 'number' ? weatherData.humidity : 72;
            const gaugeGroup = svg.append('g').attr('transform', 'translate(234, 34)');
            const arcBg = d3.arc()
                .innerRadius(15)
                .outerRadius(20)
                .startAngle(-Math.PI * 0.75)
                .endAngle(Math.PI * 0.75)
                .cornerRadius(3);

            const endAngle = -Math.PI * 0.75 + (Math.min(100, Math.max(0, humidity)) / 100) * (Math.PI * 1.5);
            const arcFg = d3.arc()
                .innerRadius(15)
                .outerRadius(20)
                .startAngle(-Math.PI * 0.75)
                .endAngle(endAngle)
                .cornerRadius(3);

            gaugeGroup.append('path')
                .attr('d', arcBg)
                .attr('fill', 'rgba(255,255,255,0.12)');

            gaugeGroup.append('path')
                .attr('d', arcFg)
                .attr('fill', humidity > 75 ? '#38bdf8' : '#34d399');

            gaugeGroup.append('text')
                .attr('x', 0)
                .attr('y', 3)
                .attr('text-anchor', 'middle')
                .attr('fill', '#f8fafc')
                .attr('font-size', '9.5px')
                .attr('font-weight', '700')
                .text(`${humidity}%`);

            gaugeGroup.append('text')
                .attr('x', 0)
                .attr('y', 26)
                .attr('text-anchor', 'middle')
                .attr('fill', '#94a3b8')
                .attr('font-size', '7.5px')
                .attr('font-weight', '600')
                .text('HUMIDITY');
        }

        function closeD3MarkerPopup() {
            activePopupState = null;
            stationMarkers.forEach(({ el }) => el.classList.remove('is-popup-open'));
            projectMarkers.forEach(({ el }) => el.classList.remove('is-popup-open'));
            if (!d3PopupSelection.empty()) {
                d3PopupSelection
                    .attr('aria-hidden', 'true')
                    .classed('is-visible', false)
                    .style('display', 'none');
            }
        }

        function openD3MarkerPopup(item, markerEl, isProject = false) {
            hideTooltip();

            const stationObj = isProject
                ? (MAP_DATA.stations.find(s => s.id === item.stationId || s.regionId === item.regionId) || MAP_DATA.stations[0])
                : item;
            const reg = MAP_DATA.regions.find(r => r.id === item.regionId) || MAP_DATA.regions[0];

            const showingSecondaryImg = (activePopupState && activePopupState.item.id === item.id)
                ? !!activePopupState.showingSecondaryImg
                : false;

            activePopupState = { item, markerEl, isProject, showingSecondaryImg };

            // Highlight active marker DOM node
            stationMarkers.forEach(({ el, data }) => {
                el.classList.toggle('is-popup-open', !isProject && data.id === item.id);
            });
            projectMarkers.forEach(({ el, data }) => {
                el.classList.toggle('is-popup-open', isProject && data.id === item.id);
            });

            const weather = (window.MullegeWeather && typeof window.MullegeWeather.getWeatherForStation === 'function')
                ? window.MullegeWeather.getWeatherForStation(stationObj.id)
                : null;
            const unit = (window.MullegeWeather && typeof window.MullegeWeather.getUnit === 'function')
                ? window.MullegeWeather.getUnit()
                : 'C';

            const tempStr = (weather && window.MullegeWeather)
                ? window.MullegeWeather.formatTemp(weather.tempC, unit)
                : '20°C';
            const feelsStr = (weather && window.MullegeWeather)
                ? window.MullegeWeather.formatTemp(weather.apparentC, unit)
                : '20°C';
            const wmoIcon = weather && weather.wmo ? weather.wmo.icon : '🌤️';
            const wmoLabel = weather && weather.wmo ? weather.wmo.label : 'Highland Sun';
            const windSpeed = weather ? weather.windSpeed : 6.4;
            const humidity = weather ? weather.humidity : 72;
            const dryingText = weather && weather.drying ? weather.drying.text : 'Optimal Raised Bed Airflow';
            const dryingIcon = weather && weather.drying ? weather.drying.icon : '✨';

            const primaryImg = item.previewImage || stationObj.previewImage || 'images/mullege_cherries.jpg';
            const secondaryImg = item.secondaryImage || stationObj.secondaryImage || null;
            const activeImgSrc = (showingSecondaryImg && secondaryImg) ? secondaryImg : primaryImg;
            const captionText = item.previewCaption || stationObj.previewCaption || reg.tagline;
            const elevationText = item.elevationMasl || stationObj.elevationMasl || reg.altitude;
            const coordsText = item.coordsLabel || stationObj.coordsLabel || `${item.position.lat.toFixed(2)}° N, ${item.position.lng.toFixed(2)}° E`;

            // Bind datum with D3 and build pop-up card DOM
            d3PopupSelection
                .datum(item)
                .style('display', 'block')
                .attr('aria-hidden', 'false')
                .style('--station-accent', item.color || reg.color)
                .html(`
                    <div class="d3-popup-media">
                        <img src="${activeImgSrc}" alt="${item.name} station preview" class="d3-popup-img" referrerpolicy="no-referrer" />
                        <div class="d3-popup-media-scrim"></div>
                        <div class="d3-popup-media-top">
                            <span class="d3-popup-elev-badge" style="background:${item.color || reg.color}">
                                ⛰️ ${elevationText}
                            </span>
                            <div class="d3-popup-top-actions">
                                ${secondaryImg ? `
                                <button type="button" class="d3-popup-photo-switch" id="d3-popup-photo-switch" title="Switch station photo view">
                                    📷 ${showingSecondaryImg ? 'Facility View' : 'Origin View'}
                                </button>
                                ` : ''}
                                <button type="button" class="d3-popup-close-btn" id="d3-popup-close-btn" aria-label="Close station pop-up" title="Close (Esc)">✕</button>
                            </div>
                        </div>
                        <div class="d3-popup-media-bottom">
                            <div class="d3-popup-caption">${captionText}</div>
                            <div class="d3-popup-coords">📍 ${coordsText}</div>
                        </div>
                    </div>

                    <div class="d3-popup-body">
                        <div class="d3-popup-title-row">
                            <div class="d3-popup-title-main">
                                <span class="d3-popup-icon">${item.icon}</span>
                                <div>
                                    <h4 class="d3-popup-title">${item.name}</h4>
                                    <span class="d3-popup-subtitle">${item.badge} · ${reg.name}</span>
                                </div>
                            </div>
                            <span class="d3-popup-score-chip">${reg.score}</span>
                        </div>

                        <!-- Compact Live Weather Widget + D3 Sparkline & Radial Humidity Gauge -->
                        <div class="d3-popup-weather-widget">
                            <div class="d3-wx-header">
                                <div class="d3-wx-temp-group">
                                    <span class="d3-wx-main-icon" aria-hidden="true">${wmoIcon}</span>
                                    <div>
                                        <div class="d3-wx-temp-val">${tempStr} <span class="d3-wx-feels">Feels ${feelsStr}</span></div>
                                        <div class="d3-wx-cond-lbl">${wmoLabel}</div>
                                    </div>
                                </div>
                                <div class="d3-wx-right-pills">
                                    <button type="button" class="d3-wx-unit-btn" id="d3-popup-unit-btn" title="Toggle °C / °F">
                                        <span class="${unit === 'C' ? 'active' : ''}">°C</span>/<span class="${unit === 'F' ? 'active' : ''}">°F</span>
                                    </button>
                                    <span class="d3-wx-wind-pill">💨 ${windSpeed} km/h · 💧 ${humidity}%</span>
                                </div>
                            </div>

                            <div class="d3-wx-chart-wrap">
                                <svg class="d3-weather-sparkline-svg" id="d3-popup-weather-svg" aria-label="24-hour station temperature curve and humidity gauge"></svg>
                            </div>

                            <div class="d3-wx-advisory-strip">
                                <span>${dryingIcon}</span>
                                <span>${dryingText}</span>
                            </div>
                        </div>

                        <div class="d3-popup-footer">
                            <span class="d3-popup-capacity-lbl">🏭 ${item.capacity || item.location || reg.stationsCount}</span>
                            ${isProject ? `
                                <button type="button" class="d3-popup-cta-btn map-project-location-btn" data-project-id="${item.id}">
                                    <span>Project Specs</span>
                                    <span>↓</span>
                                </button>
                            ` : `
                                <a href="our-coffee.html?origin=${encodeURIComponent(reg.coffeePageAnchor || reg.id)}#coffee-${encodeURIComponent(reg.coffeePageAnchor || reg.id)}" class="d3-popup-cta-btn">
                                    <span>Explore Coffee</span>
                                    <span>→</span>
                                </a>
                            `}
                        </div>
                    </div>
                `);

            // Render D3 SVG diurnal sparkline & radial humidity gauge
            const svgNode = d3PopupSelection.select('#d3-popup-weather-svg').node();
            renderD3WeatherSparklineAndGauge(svgNode, stationObj, weather, unit);

            // Wire interactive controls inside the D3 pop-up
            const closeBtn = d3PopupSelection.select('#d3-popup-close-btn').node();
            if (closeBtn) {
                closeBtn.addEventListener('click', (ev) => {
                    ev.stopPropagation();
                    closeD3MarkerPopup();
                });
            }

            const photoSwitchBtn = d3PopupSelection.select('#d3-popup-photo-switch').node();
            if (photoSwitchBtn) {
                photoSwitchBtn.addEventListener('click', (ev) => {
                    ev.stopPropagation();
                    if (activePopupState) {
                        activePopupState.showingSecondaryImg = !activePopupState.showingSecondaryImg;
                        openD3MarkerPopup(item, markerEl, isProject);
                    }
                });
            }

            const unitToggleBtn = d3PopupSelection.select('#d3-popup-unit-btn').node();
            if (unitToggleBtn && window.MullegeWeather) {
                unitToggleBtn.addEventListener('click', (ev) => {
                    ev.stopPropagation();
                    window.MullegeWeather.toggleUnit();
                });
            }

            // Position & trigger smooth entrance
            requestAnimationFrame(() => {
                repositionD3MarkerPopup();
                d3PopupSelection.classed('is-visible', true);
            });
        }

        // Keep D3 pop-up anchored to marker when map pans, zooms, or resizes
        map.addListener('bounds_changed', repositionD3MarkerPopup);
        map.addListener('click', () => {
            closeD3MarkerPopup();
        });
        document.addEventListener('keydown', (ev) => {
            if (ev.key === 'Escape' && activePopupState) {
                closeD3MarkerPopup();
            }
        });

        // 3. RENDER COFFEE ORIGIN POLYGONS
        const regionPolygons = new window.Map();

        MAP_DATA.regions.forEach(reg => {
            const polygon = new Polygon({
                paths: reg.coordinates,
                strokeColor: reg.strokeColor,
                strokeOpacity: 0.9,
                strokeWeight: reg.id === activeRegionId ? 3.0 : 1.8,
                fillColor: reg.color,
                fillOpacity: reg.id === activeRegionId ? 0.38 : 0.20,
                map: map,
                zIndex: reg.id === activeRegionId ? 10 : 2
            });

            polygon.addListener('mouseover', (e) => {
                polygon.setOptions({
                    fillOpacity: 0.48,
                    strokeWeight: 3.2
                });
                if (e && e.domEvent && !activePopupState) {
                    showRegionTooltip(e.domEvent, reg);
                }
            });

            polygon.addListener('mouseout', () => {
                const isActive = reg.id === activeRegionId;
                polygon.setOptions({
                    fillOpacity: isActive ? 0.38 : 0.20,
                    strokeWeight: isActive ? 3.0 : 1.8
                });
                hideTooltip();
            });

            polygon.addListener('click', () => {
                selectRegion(reg.id);
                const regStation = stationMarkers.get(
                    (MAP_DATA.stations.find(s => s.regionId === reg.id) || {}).id
                );
                if (regStation) {
                    openD3MarkerPopup(regStation.data, regStation.el, false);
                }
            });

            regionPolygons.set(reg.id, polygon);
        });

        // 4. RENDER SUPPLY LOGISTICS FLOW POLYLINES (Washing Mills & Estate -> Addis Central Hub)
        const addisPos = { lat: 9.01, lng: 38.76 };
        const supplyRoutes = [];

        MAP_DATA.stations.forEach(st => {
            if (st.id === 'st-addis') return;

            const route = new Polyline({
                path: [st.position, addisPos],
                geodesic: true,
                strokeColor: '#3b82f6',
                strokeOpacity: 0.85,
                strokeWeight: 2.4,
                map: map,
                zIndex: 4,
                icons: [{
                    icon: {
                        path: 'M 0,-1 0,1',
                        strokeOpacity: 1,
                        scale: 3
                    },
                    offset: '0',
                    repeat: '18px'
                }]
            });

            supplyRoutes.push({
                regionId: st.regionId,
                type: st.type,
                line: route
            });
        });

        // 5. RENDER ADVANCED MARKERS (STATIONS & COMMUNITY PROJECTS)
        const stationMarkers = new window.Map();
        const projectMarkers = new window.Map();

        // Render Stations
        MAP_DATA.stations.forEach((st, idx) => {
            const container = document.createElement('div');
            container.className = 'gmp-marker-wrapper gmp-marker-enter';
            container.style.setProperty('--marker-index', idx);
            container.setAttribute('data-station-id', st.id);
            container.setAttribute('data-region-id', st.regionId);
            container.setAttribute('role', 'button');
            container.setAttribute('tabindex', '0');
            container.setAttribute('aria-label', `${st.name} (${st.badge}) - Click for station photo and live weather widget`);
            container.title = `${st.name} (${st.badge}) — Click to open station preview & weather widget`;

            container.addEventListener('animationend', () => {
                container.classList.remove('gmp-marker-enter');
            }, { once: true });

            const node = document.createElement('div');
            node.className = 'gmp-station-node';
            node.style.backgroundColor = st.color;

            // Halo pulse for estate & hub
            const halo = document.createElement('div');
            halo.className = 'gmp-pulse-halo';
            halo.style.boxShadow = `0 0 0 4px ${st.color}55`;
            node.appendChild(halo);

            const iconSpan = document.createElement('span');
            iconSpan.textContent = st.icon;
            node.appendChild(iconSpan);
            container.appendChild(node);

            const label = document.createElement('div');
            label.className = 'gmp-marker-label';
            label.textContent = st.label;
            container.appendChild(label);

            // Live Weather Badge above station marker
            const weatherBadge = document.createElement('div');
            weatherBadge.className = 'gmp-marker-weather-badge';
            weatherBadge.setAttribute('data-station-weather-id', st.id);
            weatherBadge.innerHTML = `<span class="mw-icon">🌤️</span><span class="mw-temp">--</span>`;
            container.appendChild(weatherBadge);

            container.addEventListener('mouseenter', (e) => {
                if (!activePopupState || activePopupState.item.id !== st.id) {
                    showStationTooltip(e, st);
                }
            });
            container.addEventListener('mouseleave', () => {
                hideTooltip();
            });
            container.addEventListener('click', (e) => {
                e.stopPropagation();
                selectRegion(st.regionId, false);
                openD3MarkerPopup(st, container, false);
            });
            container.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    e.stopPropagation();
                    selectRegion(st.regionId, false);
                    openD3MarkerPopup(st, container, false);
                }
            });

            const marker = new AdvancedMarkerElement({
                map: map,
                position: st.position,
                content: container,
                title: st.name,
                zIndex: st.type === 'export_hub' ? 20 : 15
            });

            stationMarkers.set(st.id, { marker, data: st, el: container });
        });

        // Render Community Projects
        MAP_DATA.projects.forEach((proj, idx) => {
            const pill = document.createElement('div');
            pill.className = 'gmp-project-pill gmp-marker-enter';
            pill.style.setProperty('--marker-index', idx + MAP_DATA.stations.length);
            pill.setAttribute('data-project-id', proj.id);
            pill.setAttribute('data-region-id', proj.regionId);
            pill.setAttribute('role', 'button');
            pill.setAttribute('tabindex', '0');
            pill.style.borderColor = proj.color;
            pill.title = `${proj.name} — Click to open project preview & station weather`;

            pill.addEventListener('animationend', () => {
                pill.classList.remove('gmp-marker-enter');
            }, { once: true });

            const radar = document.createElement('span');
            radar.className = 'gmp-project-radar';
            radar.style.backgroundColor = proj.color;
            pill.appendChild(radar);

            const iconSpan = document.createElement('span');
            iconSpan.textContent = proj.icon;
            pill.appendChild(iconSpan);

            const nameSpan = document.createElement('span');
            nameSpan.textContent = proj.shortName;
            pill.appendChild(nameSpan);

            pill.addEventListener('mouseenter', (e) => {
                if (!activePopupState || activePopupState.item.id !== proj.id) {
                    showProjectTooltip(e, proj);
                }
            });
            pill.addEventListener('mouseleave', () => {
                hideTooltip();
            });
            pill.addEventListener('click', (e) => {
                e.stopPropagation();
                selectRegion(proj.regionId, false);
                openD3MarkerPopup(proj, pill, true);
            });
            pill.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    e.stopPropagation();
                    selectRegion(proj.regionId, false);
                    openD3MarkerPopup(proj, pill, true);
                }
            });

            const marker = new AdvancedMarkerElement({
                map: map,
                position: proj.position,
                content: pill,
                title: proj.name,
                zIndex: 25
            });

            projectMarkers.set(proj.id, { marker, data: proj, el: pill });
        });

        // 6. REGION SELECTION & INSPECTOR CARD
        function selectRegion(regionId, shouldPan = true) {
            activeRegionId = regionId;
            const reg = MAP_DATA.regions.find(r => r.id === regionId);
            if (!reg) return;

            // Pan and zoom smoothly to selected region if requested
            if (shouldPan) {
                map.panTo(reg.center);
                map.setZoom(reg.zoom || 9.5);
            }

            // Highlight polygons
            regionPolygons.forEach((poly, id) => {
                const isSelected = id === regionId;
                poly.setOptions({
                    fillOpacity: isSelected ? 0.42 : (activeCategory === 'projects' ? 0.35 : 0.18),
                    strokeWeight: isSelected ? 3.2 : 1.6,
                    zIndex: isSelected ? 12 : 2
                });
            });

            // Highlight station markers
            stationMarkers.forEach(({ el, data }) => {
                const isSelected = data.regionId === regionId;
                el.style.transform = isSelected ? 'translate(-50%, -50%) scale(1.18)' : 'translate(-50%, -50%) scale(1.0)';
            });

            // Update Region Inspector Card
            updateInspectorPanel(reg);

            // Update Region Pills Bar
            updateRegionPills(regionId);
        }

        const SENSORY_PROFILES = {
            kaffa: { floral: 86, acidity: 82, sweetness: 92, body: 90 },
            yirgacheffe: { floral: 98, acidity: 94, sweetness: 90, body: 72 },
            sidama: { floral: 88, acidity: 88, sweetness: 95, body: 86 },
            guji: { floral: 94, acidity: 90, sweetness: 96, body: 84 },
            limu: { floral: 80, acidity: 86, sweetness: 92, body: 85 },
            harrar: { floral: 65, acidity: 70, sweetness: 85, body: 96 },
            addis: { floral: 85, acidity: 85, sweetness: 90, body: 90 }
        };

        function updateInspectorPanel(reg) {
            const inspectorEl = document.getElementById('region-inspector-card');
            if (!inspectorEl) return;

            const stations = MAP_DATA.stations.filter(s => s.regionId === reg.id);
            const primaryStation = stations[0] || null;
            const sensory = SENSORY_PROFILES[reg.id] || { floral: 85, acidity: 85, sweetness: 90, body: 85 };
            const targetAnchor = reg.coffeePageAnchor || reg.id;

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
                    <h4 class="inspector-section-lbl">Cupping Profile & Notes</h4>
                    <div class="inspector-flavors-row">
                        ${reg.flavors.map(f => `<span class="flavor-chip">${f}</span>`).join('')}
                    </div>
                </div>

                ${(window.MullegeWeather && typeof window.MullegeWeather.renderInspectorWeatherHtml === 'function') ? window.MullegeWeather.renderInspectorWeatherHtml(reg.id) : ''}

                <div class="inspector-detail-section">
                    <h4 class="inspector-section-lbl">Sensory Characteristic Meters</h4>
                    <div class="inspector-sensory-grid">
                        <div class="sensory-gauge">
                            <div class="gauge-label-row"><span>🌸 Floral / Jasmine</span><span>${sensory.floral}%</span></div>
                            <div class="gauge-track"><div class="gauge-fill" style="width:${sensory.floral}%; background:${reg.color}"></div></div>
                        </div>
                        <div class="sensory-gauge">
                            <div class="gauge-label-row"><span>🍋 Citrus / Acidity</span><span>${sensory.acidity}%</span></div>
                            <div class="gauge-track"><div class="gauge-fill" style="width:${sensory.acidity}%; background:${reg.color}"></div></div>
                        </div>
                        <div class="sensory-gauge">
                            <div class="gauge-label-row"><span>🍯 Sweetness / Cane</span><span>${sensory.sweetness}%</span></div>
                            <div class="gauge-track"><div class="gauge-fill" style="width:${sensory.sweetness}%; background:${reg.color}"></div></div>
                        </div>
                        <div class="sensory-gauge">
                            <div class="gauge-label-row"><span>🍫 Cocoa / Body</span><span>${sensory.body}%</span></div>
                            <div class="gauge-track"><div class="gauge-fill" style="width:${sensory.body}%; background:${reg.color}"></div></div>
                        </div>
                    </div>
                </div>

                <div class="inspector-detail-section">
                    <h4 class="inspector-section-lbl">Infrastructure & Processing</h4>
                    <p class="inspector-desc">${reg.infrastructure}</p>
                </div>

                ${reg.communityProject ? `
                <div class="inspector-detail-section inspector-project-callout-section">
                    <div class="inspector-project-callout">
                        <div class="inspector-project-header">
                            <span class="inspector-project-badge">🏛️ Community Project Location</span>
                            <span class="inspector-project-loc">📍 ${reg.communityProject.location}</span>
                        </div>
                        <h4 class="inspector-project-title">${reg.communityProject.icon} ${reg.communityProject.title}</h4>
                        <p class="inspector-project-desc">${reg.communityProject.badge}</p>
                        <button type="button" class="btn btn-sm inspector-project-btn map-project-location-btn" data-project-id="${reg.communityProject.id}" aria-label="View ${reg.communityProject.title} in Community Projects section">
                            <span>View in Community Projects Section</span>
                            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                                <line x1="12" y1="5" x2="12" y2="19"></line>
                                <polyline points="19 12 12 19 5 12"></polyline>
                            </svg>
                        </button>
                    </div>
                </div>
                ` : ''}

                <div class="inspector-footer-cta">
                    <a href="our-coffee.html?origin=${encodeURIComponent(targetAnchor)}#coffee-${encodeURIComponent(targetAnchor)}" class="inspector-action-btn">
                        <span>Explore ${reg.name.split(' ')[0]} Coffees in Catalog</span>
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                            <line x1="5" y1="12" x2="19" y2="12"></line>
                            <polyline points="12 5 19 12 12 19"></polyline>
                        </svg>
                    </a>
                    <button type="button" class="copy-specs-btn" id="copy-origin-specs-btn" title="Copy technical specifications to clipboard">
                        <span>📋 Copy Technical Specs</span>
                    </button>
                </div>
            `;

            // Wire Copy Specifications button
            const copyBtn = inspectorEl.querySelector('#copy-origin-specs-btn');
            if (copyBtn) {
                copyBtn.addEventListener('click', () => {
                    const text = `Mullege Origin Specifications - ${reg.name}\nAltitude: ${reg.altitude}\nHarvest Window: ${reg.harvest}\nProcessing: ${reg.process}\nSCA Score Benchmark: ${reg.score}\nTerroir: ${reg.terroir}\nFlavors: ${reg.flavors.join(', ')}\nInfrastructure: ${reg.infrastructure}`;
                    if (navigator.clipboard && navigator.clipboard.writeText) {
                        navigator.clipboard.writeText(text).then(() => {
                            copyBtn.classList.add('copied');
                            copyBtn.innerHTML = '<span>✅ Copied to Clipboard!</span>';
                            setTimeout(() => {
                                copyBtn.classList.remove('copied');
                                copyBtn.innerHTML = '<span>📋 Copy Technical Specs</span>';
                            }, 2400);
                        }).catch(() => {});
                    }
                });
            }

            // Wire Weather block interactions in inspector
            const weatherUnitBtn = inspectorEl.querySelector('#weather-unit-toggle');
            if (weatherUnitBtn && window.MullegeWeather) {
                weatherUnitBtn.addEventListener('click', () => {
                    window.MullegeWeather.toggleUnit();
                    updateInspectorPanel(reg);
                });
            }
            const weatherRefreshBtn = inspectorEl.querySelector('#weather-refresh-btn');
            if (weatherRefreshBtn && window.MullegeWeather) {
                weatherRefreshBtn.addEventListener('click', async () => {
                    weatherRefreshBtn.classList.add('spinning');
                    await window.MullegeWeather.fetchLiveWeather(true);
                    updateInspectorPanel(reg);
                });
            }
            if (window.MullegeWeather && typeof window.MullegeWeather.highlightActiveRegionCard === 'function') {
                window.MullegeWeather.highlightActiveRegionCard(reg.id);
            }

            // Trigger subtle entry animation on inspector card content
            inspectorEl.classList.remove('inspector-content-enter');
            void inspectorEl.offsetWidth;
            inspectorEl.classList.add('inspector-content-enter');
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

        // Helper to smoothly scroll to Community Projects section
        function scrollToCommunityProject(projectId) {
            if (typeof window.scrollToCommunityProject === 'function') {
                window.scrollToCommunityProject(projectId);
                return;
            }
            const section = document.getElementById('community-projects-section');
            if (section) {
                const header = document.querySelector('.navbar, header, .site-header');
                const navOffset = header ? header.offsetHeight + 24 : 80;
                const offsetPosition = section.getBoundingClientRect().top + window.pageYOffset - navOffset;
                window.scrollTo({
                    top: Math.max(0, offsetPosition),
                    behavior: 'smooth'
                });
            }
        }

        // 7. FILTER CATEGORIES & AUTOMATED LEGEND UPDATE
        function updateMapLegend(category) {
            const legendOverlay = document.getElementById('map-legend-overlay');
            const resetBtn = document.getElementById('map-legend-reset-btn');
            const statusText = document.getElementById('map-legend-status-text');
            if (!legendOverlay) return;

            const isFiltered = category !== 'all';
            legendOverlay.classList.toggle('has-active-filter', isFiltered);

            const legendItems = legendOverlay.querySelectorAll('.map-legend-item');
            legendItems.forEach(item => {
                const itemCat = item.getAttribute('data-category');
                if (!isFiltered) {
                    item.classList.remove('is-active');
                    item.setAttribute('aria-pressed', 'false');
                } else {
                    const isActive = itemCat === category;
                    item.classList.toggle('is-active', isActive);
                    item.setAttribute('aria-pressed', isActive.toString());
                }
            });

            if (resetBtn) {
                resetBtn.style.display = isFiltered ? 'inline-block' : 'none';
            }

            if (statusText) {
                const descriptions = {
                    all: 'All Operations Active (15+ Sites)',
                    estate: 'Active Filter: 1 Private Organic Estate',
                    washing_mill: 'Active Filter: 10 Washing Stations Active',
                    export_hub: 'Active Filter: Addis Export Hub & Lab Active',
                    highland: 'Active Filter: 3 Highland Belts (>2,000m)',
                    projects: 'Active Filter: 4 Community Projects Active'
                };
                statusText.textContent = descriptions[category] || 'Operations Active';
            }
        }

        function applyFilter(category) {
            activeCategory = category;

            // Automated legend update matching active filter category
            updateMapLegend(category);

            // Update filter button styles
            const filterBtns = document.querySelectorAll('.map-filter-btn');
            filterBtns.forEach(btn => {
                const btnCat = btn.getAttribute('data-category');
                const isSelected = btnCat === category;
                btn.classList.toggle('active', isSelected);
                btn.setAttribute('aria-pressed', isSelected.toString());
            });

            // Scroll if Community Projects chosen
            if (category === 'projects') {
                scrollToCommunityProject('all');
            }

            // Filter Station Markers
            stationMarkers.forEach(({ el, data }) => {
                let matches = true;
                if (category === 'estate') matches = data.type === 'estate';
                else if (category === 'washing_mill') matches = data.type === 'washing_mill';
                else if (category === 'export_hub') matches = data.type === 'export_hub';
                else if (category === 'highland') {
                    matches = data.regionId === 'guji' || data.regionId === 'yirgacheffe' || data.regionId === 'sidama';
                } else if (category === 'projects') {
                    const reg = MAP_DATA.regions.find(r => r.id === data.regionId);
                    matches = !!(reg && reg.communityProject);
                }

                el.style.display = matches ? 'flex' : 'none';
            });

            // Filter Project Markers
            projectMarkers.forEach(({ el, data }) => {
                let matches = true;
                if (category === 'estate') matches = data.regionId === 'kaffa';
                else if (category === 'washing_mill') matches = data.regionId === 'yirgacheffe' || data.regionId === 'sidama';
                else if (category === 'export_hub') matches = false;
                else if (category === 'highland') matches = data.regionId === 'guji' || data.regionId === 'yirgacheffe';
                else if (category === 'projects') matches = true;

                el.style.display = matches ? 'flex' : 'none';
            });

            // Filter Supply Flow Polylines
            supplyRoutes.forEach(({ regionId, type, line }) => {
                if (!showSupplyFlow) {
                    line.setMap(null);
                    return;
                }
                let matches = true;
                if (category === 'estate') matches = type === 'estate';
                else if (category === 'washing_mill') matches = type === 'washing_mill';
                else if (category === 'export_hub') matches = true;
                else if (category === 'highland') {
                    matches = regionId === 'guji' || regionId === 'yirgacheffe' || regionId === 'sidama';
                } else if (category === 'projects') {
                    const reg = MAP_DATA.regions.find(r => r.id === regionId);
                    matches = !!(reg && reg.communityProject);
                }
                line.setMap(matches ? map : null);
            });

            // Filter Polygons
            regionPolygons.forEach((poly, regId) => {
                const reg = MAP_DATA.regions.find(r => r.id === regId);
                let matches = true;
                if (category === 'estate') matches = reg.category === 'estate';
                else if (category === 'washing_mill') matches = reg.category === 'washing_mill';
                else if (category === 'export_hub') matches = reg.category === 'export_hub';
                else if (category === 'highland') {
                    matches = reg.id === 'guji' || reg.id === 'yirgacheffe' || reg.id === 'sidama';
                } else if (category === 'projects') {
                    matches = !!reg.communityProject;
                }

                poly.setOptions({
                    fillOpacity: matches ? (reg.id === activeRegionId ? 0.42 : 0.22) : 0.06,
                    strokeOpacity: matches ? 0.9 : 0.25
                });
            });
        }

        // 8. MAP CONTROLS (+, -, Reset, Satellite Toggle, Flow Toggle)
        const zoomInBtn = document.getElementById('map-zoom-in');
        const zoomOutBtn = document.getElementById('map-zoom-out');
        const zoomResetBtn = document.getElementById('map-zoom-reset');
        const mapTypeToggleBtn = document.getElementById('map-type-toggle');
        const flowToggleBtn = document.getElementById('map-flow-toggle');
        const gotoProjectsBtn = document.getElementById('map-goto-projects');

        if (zoomInBtn) {
            zoomInBtn.addEventListener('click', () => {
                map.setZoom(map.getZoom() + 1);
            });
        }

        if (zoomOutBtn) {
            zoomOutBtn.addEventListener('click', () => {
                map.setZoom(map.getZoom() - 1);
            });
        }

        if (zoomResetBtn) {
            zoomResetBtn.addEventListener('click', () => {
                map.panTo(defaultCenter);
                map.setZoom(defaultZoom);
            });
        }

        if (mapTypeToggleBtn) {
            mapTypeToggleBtn.addEventListener('click', () => {
                isSatellite = !isSatellite;
                map.setMapTypeId(isSatellite ? 'hybrid' : 'roadmap');
                mapTypeToggleBtn.classList.toggle('active', isSatellite);
                mapTypeToggleBtn.title = isSatellite ? 'Switch to Standard Road/Map view' : 'Switch to Real Satellite Imagery';
            });
        }

        if (flowToggleBtn) {
            flowToggleBtn.addEventListener('click', () => {
                showSupplyFlow = !showSupplyFlow;
                flowToggleBtn.classList.toggle('active', showSupplyFlow);
                flowToggleBtn.setAttribute('aria-pressed', showSupplyFlow.toString());
                supplyRoutes.forEach(({ line }) => {
                    line.setMap(showSupplyFlow ? map : null);
                });
            });
        }

        const weatherToggleBtn = document.getElementById('map-weather-toggle');
        let showWeatherBadges = true;
        if (weatherToggleBtn) {
            weatherToggleBtn.addEventListener('click', () => {
                showWeatherBadges = !showWeatherBadges;
                weatherToggleBtn.classList.toggle('active', showWeatherBadges);
                weatherToggleBtn.setAttribute('aria-pressed', showWeatherBadges.toString());
                const mapViewport = document.getElementById('map-viewport-container');
                if (mapViewport) {
                    mapViewport.classList.toggle('hide-marker-weather', !showWeatherBadges);
                }
            });
        }

        if (gotoProjectsBtn) {
            gotoProjectsBtn.addEventListener('click', () => {
                scrollToCommunityProject('all');
            });
        }

        // Expose selectRegion to window for weather ticker & interactive external cards
        window.selectMapRegion = selectRegion;

        // Subscribe to live weather updates to dynamically refresh Google Maps station badges
        if (window.MullegeWeather && typeof window.MullegeWeather.onUpdate === 'function') {
            window.MullegeWeather.onUpdate((weatherData, unit) => {
                stationMarkers.forEach(({ el, data }) => {
                    const stWeather = weatherData[data.id];
                    if (!stWeather) return;
                    const badge = el.querySelector('.gmp-marker-weather-badge');
                    if (badge) {
                        badge.innerHTML = `<span class="mw-icon">${stWeather.wmo.icon}</span><span class="mw-temp">${window.MullegeWeather.formatTemp(stWeather.tempC, unit)}</span>`;
                        badge.title = `${data.name}: ${window.MullegeWeather.formatTemp(stWeather.tempC, unit)}, ${stWeather.wmo.label} (${stWeather.humidity}% RH)`;
                    }
                });

                if (activePopupState) {
                    openD3MarkerPopup(activePopupState.item, activePopupState.markerEl, activePopupState.isProject);
                }

                const currentReg = MAP_DATA.regions.find(r => r.id === activeRegionId);
                if (currentReg) {
                    const existingWeatherBox = document.getElementById('inspector-weather-box');
                    if (existingWeatherBox) {
                        const tempDiv = document.createElement('div');
                        tempDiv.innerHTML = window.MullegeWeather.renderInspectorWeatherHtml(currentReg.id);
                        const newBox = tempDiv.firstElementChild;
                        if (newBox) {
                            existingWeatherBox.replaceWith(newBox);
                            const unitBtn = newBox.querySelector('#weather-unit-toggle');
                            if (unitBtn) unitBtn.addEventListener('click', () => { window.MullegeWeather.toggleUnit(); });
                            const refBtn = newBox.querySelector('#weather-refresh-btn');
                            if (refBtn) refBtn.addEventListener('click', () => { window.MullegeWeather.fetchLiveWeather(true); });
                        }
                    }
                }
            });
        }

        // Filter buttons
        const filterBtns = document.querySelectorAll('.map-filter-btn');
        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const cat = btn.getAttribute('data-category');
                applyFilter(cat);
                repositionD3MarkerPopup();
            });
        });

        // Region selector pills
        const pills = document.querySelectorAll('.region-nav-pill');
        pills.forEach(pill => {
            pill.addEventListener('click', () => {
                const regId = pill.getAttribute('data-region-id');
                selectRegion(regId);
                const stMatch = MAP_DATA.stations.find(s => s.regionId === regId);
                if (stMatch && stationMarkers.has(stMatch.id)) {
                    const entry = stationMarkers.get(stMatch.id);
                    setTimeout(() => {
                        openD3MarkerPopup(entry.data, entry.el, false);
                    }, 280);
                }
            });
        });

        // Handle delegated clicks for project scroll buttons
        document.addEventListener('click', (e) => {
            const btn = e.target.closest('.map-project-location-btn');
            if (btn && btn.getAttribute('data-project-id')) {
                const projId = btn.getAttribute('data-project-id');
                scrollToCommunityProject(projId);
            }
        });

        // Setup automated interactive legend item click & keyboard navigation
        const legendItems = document.querySelectorAll('.map-legend-item');
        legendItems.forEach(item => {
            const handleItemActivate = () => {
                const cat = item.getAttribute('data-category');
                if (cat === 'flow') {
                    if (flowToggleBtn) flowToggleBtn.click();
                    return;
                }
                if (activeCategory === cat) {
                    applyFilter('all');
                } else {
                    applyFilter(cat);
                }
            };

            item.addEventListener('click', handleItemActivate);
            item.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleItemActivate();
                }
            });
        });

        const legendResetBtn = document.getElementById('map-legend-reset-btn');
        if (legendResetBtn) {
            legendResetBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                applyFilter('all');
            });
        }

        // Initialize automated legend
        updateMapLegend('all');

        // Set initial region data without zooming in past the country view
        selectRegion("kaffa", false);

    } catch (err) {
        console.error('Error initializing Google Maps Platform:', err);
        const skeleton = document.getElementById('map-loading-skeleton');
        if (skeleton) {
            skeleton.innerHTML = `
                <div style="display:flex; flex-direction:column; align-items:center; justify-content:center; height:100%; text-align:center; padding: 24px; color: var(--text);">
                    <div style="font-size:2.2rem; margin-bottom:8px;">☕</div>
                    <div style="font-weight:700; font-size:1.05rem; margin-bottom:4px;">Ethiopian Coffee Origins Map</div>
                    <p style="font-size:0.85rem; color:var(--text-muted); max-width:420px; margin:0 auto 14px;">
                        ${err.message || 'Connecting to Google Maps Platform services...'}
                    </p>
                    <button type="button" onclick="location.reload()" style="background:var(--primary); color:#fff; border:none; padding:8px 18px; border-radius:6px; font-size:0.82rem; font-weight:600; cursor:pointer;">
                        Retry Map
                    </button>
                </div>
            `;
        } else if (loadingIndicator && loadingIndicator.parentNode) {
            loadingIndicator.innerHTML = `
                <div style="text-align:center; padding: 24px; color: var(--text);">
                    <div style="font-size:2rem; margin-bottom:8px;">☕</div>
                    <div style="font-weight:700; margin-bottom:4px;">Ethiopian Coffee Origins Map</div>
                    <p style="font-size:0.85rem; color:var(--text-muted); max-width:420px; margin:0 auto 12px;">
                        ${err.message || 'Connecting to Google Maps Platform services...'}
                    </p>
                    <button type="button" onclick="location.reload()" style="background:var(--primary); color:#fff; border:none; padding:6px 14px; border-radius:6px; font-size:0.82rem; cursor:pointer;">
                        Retry
                    </button>
                </div>
            `;
        }
    }
}

// Kick off initialization when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initGoogleMapsCoffeeOrigins);
} else {
    initGoogleMapsCoffeeOrigins();
}
