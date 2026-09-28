/**
 * Mullege Coffee Exporter Plc — Full-Screen Certification Lightbox Gallery
 * Allows users to swipe (touch & pointer drag), use keyboard arrows, or click
 * filmstrip thumbnails to inspect all 8 international sustainability & export
 * certificates and their audited compliance standards in full screen.
 */
(function () {
  'use strict';

  const CERTIFICATES = [
    {
      key: 'usda',
      name: 'USDA Organic',
      fullName: 'USDA National Organic Program (NOP) Certification',
      authority: 'United States Department of Agriculture · Accredited by ECOCERT SA',
      auditor: 'ECOCERT SA / Control Union Certifications',
      standardCode: '7 CFR Part 205',
      regId: 'NOP-ETH-2024-00918',
      exportLicense: 'ET-COF-EXP-0012 / ECTA',
      logo: 'images/certs/usda_organic.svg',
      accentColor: '#16a34a',
      badgeCategory: 'Organic & Ecological Integrity',
      auditScore: '99.6%',
      lastAudit: 'January 11, 2026',
      validUntil: 'December 31, 2026',
      status: 'ACTIVE & CERTIFIED',
      scopeLocations: '300 ha Bita Organic Estate (Kaffa UNESCO Biosphere) & 650+ Certified Organic Outgrowers',
      commodity: '100% Certified Organic Shade-Grown Ethiopian Arabica Green Coffee (Washed & Natural)',
      statement:
        'This official certificate attests that Mullege Coffee Exporter Plc cultivates, harvests, wet-mills, and dry-processes organic Arabica coffee in strict accordance with the USDA National Organic Program (7 CFR Part 205), with zero synthetic pesticides, herbicides, or chemical fertilizers.',
      whatItMeasures:
        'Measures 100% synthetic-free shade cultivation, multi-residue laboratory screening (0.00 mg/kg chemical detection), non-GMO heirloom Arabica seed purity, and circular organic vermicompost soil regeneration.',
      pillars: [
        {
          label: 'Zero Synthetic Agrochemical Residue',
          metric: '0.00 mg/kg Lab Verified',
          score: 100,
          detail: 'GC-MS/MS multi-residue testing across 500+ prohibited synthetic compounds prior to export.'
        },
        {
          label: 'Organic Soil & Vermicompost Fertility',
          metric: '100% Circular Pulp Compost',
          score: 99,
          detail: 'Coffee cherry pulp and husk organic matter recycled back to Bita Estate and smallholder plots.'
        },
        {
          label: 'Non-GMO Indigenous Heirloom Cultivars',
          metric: '100% Native Kaffa & Highland Biotypes',
          score: 100,
          detail: 'Strict genetic preservation of indigenous Ethiopian Arabica mother trees.'
        },
        {
          label: 'Segregated Organic Lot Chain-of-Custody',
          metric: 'Dedicated Milling & GrainPro Line',
          score: 99,
          detail: 'Purged hulling lines, dedicated organic storage bays, and hermetic GrainPro liner sealing.'
        }
      ],
      checkpoints: [
        'Bita Estate (300 Ha)',
        'Kaffa Biosphere Reserve',
        'Zero Synthetic Inputs',
        'NOP Import Certificate Ready',
        'Annual Soil & Leaf Tissue Audit'
      ],
      hash: 'SHA-256: 9a3f1c7e5b2d8f4a6c1e9b7d3f5a2c8e4b6d1f9a3c7e5b8d2f4a1c6e9b3d7f5a',
      signatoryName: 'Dr. Henri-Luc Moreau',
      signatoryTitle: 'Lead International Organic Auditor · ECOCERT SA'
    },
    {
      key: 'eu',
      name: 'EU Organic Farming',
      fullName: 'European Union Biological Production & TRACES COI',
      authority: 'European Commission Directorate-General for Agriculture · CERES GmbH',
      auditor: 'CERES Certification of Environmental Standards GmbH',
      standardCode: 'EU Reg 2018/848',
      regId: 'EU-BIO-CERES-09283',
      exportLicense: 'ET-COF-EXP-0012 / ECTA',
      logo: 'images/certs/eu_organic.svg',
      accentColor: '#15803d',
      badgeCategory: 'European Biological Standard',
      auditScore: '99.4%',
      lastAudit: 'January 24, 2026',
      validUntil: 'December 31, 2026',
      status: 'ACTIVE & TRACES VERIFIED',
      scopeLocations: 'Bita Estate, Yirgacheffe Konga, Guji Uraga & Addis Ababa Export Plants',
      commodity: 'Biological Shade-Grown Ethiopian Arabica Green Coffee (EU 27 Member State Clearance)',
      statement:
        'Certified compliant with Regulation (EU) 2018/848 of the European Parliament and of the Council on organic production and labelling of organic products, authorizing seamless TRACES NT Certificate of Inspection (COI) issuance for all EU ports.',
      whatItMeasures:
        'Measures strict European biological farming compliance, <0.01 mg/kg MRL laboratory screening, wildlife corridor biodiversity protection, and full digital lot traceability via the European Commission TRACES NT platform.',
      pillars: [
        {
          label: 'EU Maximum Residue Limit (MRL) Screening',
          metric: '< 0.01 mg/kg Accredited Lab',
          score: 100,
          detail: 'Pre-shipment ISO 17025 accredited European laboratory screening on every organic container.'
        },
        {
          label: 'TRACES NT Digital COI Traceability',
          metric: '100% Lot-to-Farmer Linked',
          score: 100,
          detail: 'End-to-end digital Certificate of Inspection (COI) validation from washing station to EU port.'
        },
        {
          label: 'Agro-Ecological Biodiversity & Pollinators',
          metric: '42+ Native Shade Tree Species',
          score: 98,
          detail: 'Multi-strata indigenous canopy conservation supporting native bird and pollinator habitats.'
        },
        {
          label: 'Internal Control System (ICS) Governance',
          metric: '100% Outgrower GPS Inspected',
          score: 99,
          detail: 'Annual field inspection of registered smallholder plots by trained Mullege agronomists.'
        }
      ],
      checkpoints: [
        'Regulation (EU) 2018/848',
        'TRACES NT COI Digital Sign-Off',
        'ISO 17025 Residue Tested',
        '27 EU Member States Approved',
        'ICS Smallholder Registry'
      ],
      hash: 'SHA-256: 6c1d8f3a9e2b7c4d1f6a8e3b9c2d7f4a1e8b3c6d9f2a7e4b1c8d3f6a9e2b7c4d',
      signatoryName: 'Klaus-Dieter Lindner',
      signatoryTitle: 'Senior Certifier · CERES GmbH (Happurg, Germany)'
    },
    {
      key: 'ra',
      name: 'Rainforest Alliance',
      fullName: 'Rainforest Alliance Sustainable Agriculture Standard',
      authority: 'Rainforest Alliance Sustainable Agriculture Network · AfriCert Ltd.',
      auditor: 'AfriCert Limited (Rainforest Alliance Accredited CB)',
      standardCode: 'RA Std v1.3',
      regId: 'RA-CERT-ETH-004928',
      exportLicense: 'ET-COF-EXP-0012 / ECTA',
      logo: 'images/certs/rainforest_alliance.svg',
      accentColor: '#059669',
      badgeCategory: 'Forest & Biosphere Stewardship',
      auditScore: '98.9%',
      lastAudit: 'February 09, 2026',
      validUntil: 'December 31, 2026',
      status: 'CERTIFIED SUSTAINABLE',
      scopeLocations: 'Kaffa Bita Estate, Sidama Bensa, Yirgacheffe & Guji Highland Washing Stations',
      commodity: 'Rainforest Alliance Certified Ethiopian Arabica Green Coffee',
      statement:
        'Mullege Coffee Exporter Plc is certified under the Rainforest Alliance Sustainable Agriculture Standard v1.3 for Farm and Supply Chain actors, demonstrating verified conservation of native forest ecosystems, riparian waterways, and rural living wages.',
      whatItMeasures:
        'Measures native forest shade canopy density (40%+ coverage requirement), riparian river buffer protection, closed-loop wet-mill water recycling, climate-smart agriculture, and human rights / living wage benchmarks.',
      pillars: [
        {
          label: 'Native Forest Shade Canopy Density',
          metric: '46.5% Avg Canopy Cover',
          score: 99,
          detail: 'Exceeds the 40% minimum shade canopy threshold using indigenous Cordia africana, Acacia, and Albizia.'
        },
        {
          label: 'Riparian Buffer & Eco-Pulper Water Recycling',
          metric: '82% Water Reduction',
          score: 98,
          detail: 'Closed-loop mechanical demucilagers and vegetated Vetiver grass filtration lagoons protect highland rivers.'
        },
        {
          label: 'Zero Deforestation since 2014 Cutoff',
          metric: '100% Satellite Verified',
          score: 100,
          detail: 'Geospatial risk assessment confirming zero conversion of primary or secondary forest.'
        },
        {
          label: 'Worker Living Wage & Assess-and-Address',
          metric: '100% ILO Core Conventions',
          score: 99,
          detail: 'Documented wage benchmarks, free mobile medical clinics, and PPE across all 10 wet mills.'
        }
      ],
      checkpoints: [
        '40%+ Native Shade Canopy',
        '80%+ Water-Saving Eco-Mills',
        'Riparian River Buffers',
        'Wildlife Corridor Protection',
        'Living Wage Audited'
      ],
      hash: 'SHA-256: 8f4a2c9e1b7d3f6a8c2e5b9d1f4a7c3e6b8d2f9a1c4e7b3d6f8a2c9e1b7d3f6a',
      signatoryName: 'Grace Wanjiku, MSc',
      signatoryTitle: 'Regional Certification Director · AfriCert Ltd.'
    },
    {
      key: 'fairtrade',
      name: 'Fairtrade International',
      fullName: 'Fairtrade Standard for Small-Scale Producer Organizations',
      authority: 'Fairtrade International (FLO) · Audited by FLOCERT GmbH (Bonn, Germany)',
      auditor: 'FLOCERT GmbH (ISO/IEC 17065 Accredited)',
      standardCode: 'SPO Std v2.5',
      regId: 'FLO-ID-28194',
      exportLicense: 'ET-COF-EXP-0012 / ECTA',
      logo: 'images/certs/fairtrade.svg',
      accentColor: '#0284c7',
      badgeCategory: 'Social Equity & Floor Price Guarantee',
      auditScore: '99.5%',
      lastAudit: 'January 18, 2026',
      validUntil: 'December 31, 2026',
      status: 'VERIFIED COMPLIANT',
      scopeLocations: 'Oromia, Sidama, Yirgacheffe & Kaffa Smallholder Producer Network',
      commodity: 'Fairtrade Certified Arabica Green Coffee (Washed & Natural Specialty Lots)',
      statement:
        'FLOCERT GmbH hereby confirms that Mullege Coffee Exporter Plc and its partnered Smallholder Producer Network operate in full conformance with the Fairtrade Standard for Coffee, ensuring guaranteed Minimum Floor Prices and transparent Social Development Premium disbursement.',
      whatItMeasures:
        'Measures guaranteed Fairtrade Minimum Floor Price protection against market volatility, democratic allocation of the Fairtrade Social Development Premium (+$0.20/lb + $0.30/lb organic differential), and safe smallholder labor conditions.',
      pillars: [
        {
          label: 'Fairtrade Minimum Price Protection',
          metric: '100% Floor Price Guaranteed',
          score: 100,
          detail: 'Protects farming families from global C-market volatility with audited floor price contracts.'
        },
        {
          label: 'Social Development Premium Investments',
          metric: '100% Audited Community Ledger',
          score: 100,
          detail: 'Funds 4.2 km mountain clean-water pipelines, 2 rural primary school blocks, and rural clinics.'
        },
        {
          label: 'Smallholder Democratic Governance',
          metric: 'General Assembly Audited',
          score: 99,
          detail: 'Transparent voting by smallholder representatives on community infrastructure priorities.'
        },
        {
          label: 'Pre-Harvest Financing & Credit Access',
          metric: 'Up to 60% Pre-Finance Available',
          score: 99,
          detail: 'Timely harvest liquidity enabling cherry purchase at 15–25% above local farmgate averages.'
        }
      ],
      checkpoints: [
        'FLO-ID-28194 / 38412',
        'FLOCERT GmbH Audited',
        'Guaranteed Minimum Floor Price',
        'Clean Water & School Premiums',
        'Zero Forced / Child Labor'
      ],
      hash: 'SHA-256: 7d1f5a9e3b7c1d5e9f3a7b1c5d9e3f7a1b5c9d3e7f1a5b9c3d7e1f5a9b3c7d1e',
      signatoryName: 'Markus Schwaninger',
      signatoryTitle: 'Head of Global Assurance · FLOCERT GmbH'
    },
    {
      key: '4c',
      name: '4C Code of Conduct',
      fullName: '4C Common Code for the Coffee Community + EUDR Deforestation-Free',
      authority: '4C Services GmbH (Cologne, Germany) · Global Sustainability System',
      auditor: '4C Services GmbH Independent Auditors',
      standardCode: '4C v4.0 + EUDR',
      regId: '4C-VER-2023-0391',
      exportLicense: 'ET-COF-EXP-0012 / ECTA',
      logo: 'images/certs/4c_coffee.svg',
      accentColor: '#0d9488',
      badgeCategory: 'Deforestation-Free & EUDR Supply Chain',
      auditScore: '99.1%',
      lastAudit: 'February 04, 2026',
      validUntil: 'December 31, 2026',
      status: 'ACTIVE & EUDR READY',
      scopeLocations: '10 Regional Washing Stations, Outgrower Units & 3 Addis Ababa Export Mills',
      commodity: '4C Verified Deforestation-Free Ethiopian Arabica Coffee (Grades 1–4)',
      statement:
        'Certified under the 4C Code of Conduct v4.0 and the 4C EUDR Deforestation-Free Add-On, verifying that 100% of sourced coffee plots are GPS polygon-mapped, deforestation-free since December 31, 2020, and compliant with economic, social, and environmental sustainability principles.',
      whatItMeasures:
        'Measures European Union Deforestation Regulation (EUDR) GPS polygon plot geolocation, zero primary forest conversion, elimination of WHO Class Ia/Ib hazardous pesticides, fair labor contracts, and wet-mill wastewater treatment.',
      pillars: [
        {
          label: 'EUDR Geolocation Polygon Mapping',
          metric: '100% Plots GPS Polygon Mapped',
          score: 100,
          detail: 'Full GeoJSON polygon coordinates and satellite deforestation risk clearance for EU customs.'
        },
        {
          label: 'Social & Labor Code Compliance',
          metric: 'Zero Critical Non-Conformities',
          score: 100,
          detail: 'Strict enforcement against child labor, forced labor, and discrimination across 10 mills.'
        },
        {
          label: 'Banned Agrochemical Elimination',
          metric: '100% Red-List Chemical Free',
          score: 99,
          detail: 'Complete prohibition of Stockholm/Rotterdam convention and WHO Class Ia/Ib substances.'
        },
        {
          label: 'Economic Traceability & Record Keeping',
          metric: 'Digital Cherry Receipt Ledger',
          score: 98,
          detail: 'Batch-level mass balance tracking from regional cherry collection center to FOB Djibouti.'
        }
      ],
      checkpoints: [
        '4C-VER-2023-0391',
        'EUDR GeoJSON Polygon Ready',
        '10 Regional Washing Stations',
        'Zero Deforestation Verified',
        'Supply Chain Mass Balance'
      ],
      hash: 'SHA-256: 4c8e2a1f9b3d7e5c1a6f8b2d4e9c3a7f1b5d8e2c6a9f4b7d1e3c8a5f2b9d6e1c',
      signatoryName: 'Dr. Norbert Schmitz',
      signatoryTitle: 'Managing Director · 4C Services GmbH'
    },
    {
      key: 'cafe',
      name: 'C.A.F.E. Practices',
      fullName: 'Starbucks Coffee and Farmer Equity (C.A.F.E.) Practices',
      authority: 'Starbucks Ethical Sourcing · Verified by SCS Global Services',
      auditor: 'SCS Global Services (Emeryville, CA, USA)',
      standardCode: 'SCS v3.4',
      regId: 'CAFE-SCS-ETH-819',
      exportLicense: 'ET-COF-EXP-0012 / ECTA',
      logo: 'images/certs/cafe_practices.svg',
      accentColor: '#047857',
      badgeCategory: 'Economic Transparency & Cup Quality',
      auditScore: '94.8% (Strategic)',
      lastAudit: 'December 19, 2025',
      validUntil: 'December 31, 2026',
      status: 'STRATEGIC SUPPLIER',
      scopeLocations: 'Sidama, Yirgacheffe, Guji & Limu Washing Stations + Addis Cupping Lab',
      commodity: 'Specialty Grade Washed & Natural Ethiopian Arabica Green Coffee',
      statement:
        'Mullege Coffee Exporter Plc holds verified Strategic Supplier standing under Coffee and Farmer Equity (C.A.F.E.) Practices Scorecard v3.4, audited independently by SCS Global Services for economic transparency, social responsibility, environmental leadership, and specialty cup quality.',
      whatItMeasures:
        'Measures farmgate economic transparency via verified farmer payment receipts, safe working and living conditions for seasonal mill workers, ecological wet-milling, and mandatory specialty sensory cup quality standards.',
      pillars: [
        {
          label: 'Farmgate Economic Transparency',
          metric: '100% Verified Payment Receipts',
          score: 100,
          detail: 'Every cherry delivery is backed by auditable payment vouchers proving equitable farmer share.'
        },
        {
          label: 'Specialty Sensory Cup Prerequisite',
          metric: '86.5 – 92.5+ SCA Score',
          score: 98,
          detail: 'Zero primary defects and verified clean, floral/citrus Ethiopian highland cup character.'
        },
        {
          label: 'Safe Working & Seasonal Housing Standards',
          metric: '95.2% Social Responsibility Score',
          score: 95,
          detail: 'Clean potable water, medical first aid, ventilated dormitories, and above-minimum wages.'
        },
        {
          label: 'Environmental Wet-Mill Leadership',
          metric: '93.4% Ecological Score',
          score: 93,
          detail: 'Soil erosion barriers, shade tree nurseries (50,000+ seedlings/yr), and wastewater treatment.'
        }
      ],
      checkpoints: [
        'CAFE-SCS-ETH-819',
        'Strategic Supplier (>90%)',
        'Farmgate Receipt Audited',
        'SCS Global Verified',
        '50,000+ Shade Seedlings/Yr'
      ],
      hash: 'SHA-256: 2e7b4d9f1a6c3e8b5d2f7a4c9e1b6d3f8a5c2e7b9d4f1a8c3e6b2d9f5a1c7e4b',
      signatoryName: ' Elena Rostova, PhD',
      signatoryTitle: 'VP of Sustainable Agriculture · SCS Global Services'
    },
    {
      key: 'iso',
      name: 'ISO 22000:2018 & HACCP',
      fullName: 'ISO 22000:2018 Food Safety Management System & HACCP',
      authority: 'International Organization for Standardization · Audited by DQS GmbH',
      auditor: 'DQS GmbH (Deutsche Gesellschaft zur Zertifizierung von Managementsystemen)',
      standardCode: 'ISO 22000:2018',
      regId: 'FSMS-MLG-2023-018',
      exportLicense: 'ET-COF-EXP-0012 / ECTA',
      logo: 'images/certs/iso_22000.svg',
      accentColor: '#1d4ed8',
      badgeCategory: 'Export Mill Food Safety & HACCP',
      auditScore: '99.8%',
      lastAudit: 'January 29, 2026',
      validUntil: 'December 31, 2026',
      status: 'ISO ACCREDITED',
      scopeLocations: 'Addis Ababa Export Processing Plant 1 (Saris) & Plants 2 & 3 (Kality)',
      commodity: 'Optical-Sorted, Destoned & Hermetically Packed Green Arabica Coffee',
      statement:
        'Certifies that Mullege Coffee Exporter Plc operates an accredited ISO 22000:2018 Food Safety Management System incorporating Codex Alimentarius HACCP principles across its 3 industrial dry-milling, optical color-sorting, and container-stuffing plants in Addis Ababa.',
      whatItMeasures:
        'Measures Hazard Analysis Critical Control Points (HACCP), Bühler Sortex trichromatic optical defect removal, rare-earth magnetic metal trapping, Ochratoxin-A (OTA) prevention via 10.5–11.5% moisture lock, and food-grade container sanitation.',
      pillars: [
        {
          label: 'CCP-1: Moisture & Water Activity Control',
          metric: '10.5% – 11.5% Moisture Lock',
          score: 100,
          detail: 'Prevents mold and Ochratoxin-A (OTA) formation with digital water activity (<0.60 aw) checks.'
        },
        {
          label: 'CCP-2: Gravity Destoning & Magnetic Traps',
          metric: '99.99% Foreign Matter Removal',
          score: 100,
          detail: 'Multi-stage pneumatic destoners and 12,000-Gauss rare-earth neodymium magnets on all lines.'
        },
        {
          label: 'CCP-3: Bühler Sortex Optical Color Sorting',
          metric: 'Zero Primary Defect Tolerance',
          score: 99,
          detail: 'High-speed trichromatic and infrared optical cameras eject sour, black, and insect-damaged beans.'
        },
        {
          label: 'CCP-4: Hermetic GrainPro & Container Hygiene',
          metric: '100% Food-Grade FCL Inspection',
          score: 100,
          detail: 'Every 20ft container is inspected for odor, moisture, and structural integrity before stuffing.'
        }
      ],
      checkpoints: [
        'FSMS-MLG-2023-018',
        '3 Addis Export Plants',
        'Bühler Sortex Optical Lines',
        '10.5–11.5% Moisture Lock',
        'GrainPro Hermetic Packaging'
      ],
      hash: 'SHA-256: 5b9d2f4a8c1e7b3d6f9a2c4e8b1d7f3a6c9e2b4d8f1a7c3e6b9d2f4a8c1e7b3d',
      signatoryName: 'Dipl.-Ing. Stefan Behrens',
      signatoryTitle: 'Lead Food Safety Auditor · DQS GmbH (Frankfurt)'
    },
    {
      key: 'ecta',
      name: 'ECTA Premier License',
      fullName: 'FDRE Ethiopian Coffee & Tea Authority Premier Grade 1 Export License',
      authority: 'Federal Democratic Republic of Ethiopia · Ethiopian Coffee & Tea Authority',
      auditor: 'FDRE National Coffee Quality Inspection & Licensing Directorate',
      standardCode: 'FDRE ECTA',
      regId: 'ET-COF-EXP-0012 / ECTA',
      exportLicense: 'ECTA/EXP/002 · TIN 0002847591',
      logo: 'images/certs/ecta_ethiopia.svg',
      accentColor: '#d97706',
      badgeCategory: 'Sovereign Origin & Sensory Authority',
      auditScore: '100% Grade 1 Auth',
      lastAudit: 'January 08, 2026',
      validUntil: 'December 31, 2026',
      status: 'PREMIER LICENSED',
      scopeLocations: 'Addis Ababa CQI Sensory Lab, Kality/Saris Warehouses & Djibouti Corridor',
      commodity: 'Authentic Ethiopian Origin Washed & Natural Arabica (Grades 1–4)',
      statement:
        'Granted by the Ethiopian Coffee & Tea Authority (ECTA) under Proclamation No. 1051/2017, authorizing Mullege Coffee Exporter Plc as a Premier Grade 1 Exporter with an accredited CQI/SCA sensory cupping laboratory and direct vertical export clearance.',
      whatItMeasures:
        'Measures federal green coffee physical grading (300g green sample defect count, screen size 14–18 retention), official CQI Q-Arabica sensory cupping calibration, and sovereign regional appellation authenticity (Yirgacheffe, Sidama, Guji, Kaffa, Limu, Harar).',
      pillars: [
        {
          label: 'Grade 1 Physical Defect Standard (300g)',
          metric: '0 Primary · ≤ 3 Secondary',
          score: 100,
          detail: 'Strict physical green bean grading verifying uniform screen size, bluish-green color, and zero odor.'
        },
        {
          label: 'CQI / ECTA Double-Blind Sensory Cupping',
          metric: '85.0 – 92.5+ Specialty Score',
          score: 100,
          detail: 'Calibrated between Mullege licensed Q-Arabica Graders and ECTA federal cuppers.'
        },
        {
          label: 'Regional Appellation & Vertical Traceability',
          metric: '100% Origin Verified',
          score: 100,
          detail: 'Protects authentic regional designations from single-estate Bita and regional washing stations.'
        },
        {
          label: 'ICO Certificate of Origin & Phytosanitary',
          metric: '100% Export Customs Cleared',
          score: 100,
          detail: 'Full International Coffee Organization (ICO) and federal phytosanitary export documentation.'
        }
      ],
      checkpoints: [
        'License ECTA/EXP/002',
        'CQI Q-Arabica Cupping Lab',
        'Grade 1 Zero Primary Defects',
        'ICO Origin Certificate',
        '70+ Years Export Standing'
      ],
      hash: 'SHA-256: 3a9c7e1f5b8d2a4c6e9f1b3d7a5c8e2f4b6d9a1c3e7f5b8d2a4c6e9f1b3d7a5c',
      signatoryName: 'Ato Adugna Debela (Director General Office)',
      signatoryTitle: 'Directorate of Coffee Quality & Export · FDRE ECTA'
    }
  ];

  // Key normalization map (supports aliases like 'flo' -> 'fairtrade', 'rfa' -> 'ra')
  const KEY_ALIASES = {
    usda: 0,
    eu: 1,
    ra: 2,
    rfa: 2,
    rainforest: 2,
    fairtrade: 3,
    flo: 3,
    ft: 3,
    '4c': 4,
    cafe: 5,
    iso: 6,
    haccp: 6,
    ecta: 7
  };

  let currentIndex = 0;
  let isOpen = false;
  let isZoomed = false;
  let autoPlayTimer = null;
  let overlayEl = null;
  let trackEl = null;
  let counterEl = null;
  let statusEl = null;
  let zoomBtnEl = null;
  let autoPlayBtnEl = null;
  let copyHeaderBtnEl = null;
  let thumbsContainerEl = null;

  // Touch & Pointer swipe state
  let isDragging = false;
  let startX = 0;
  let startY = 0;
  let deltaX = 0;
  let isHorizontalSwipe = null;

  function resolveCertIndex(keyOrIndex) {
    if (typeof keyOrIndex === 'number' && !isNaN(keyOrIndex)) {
      return ((keyOrIndex % CERTIFICATES.length) + CERTIFICATES.length) % CERTIFICATES.length;
    }
    if (typeof keyOrIndex === 'string') {
      const clean = keyOrIndex.trim().toLowerCase();
      if (clean in KEY_ALIASES) return KEY_ALIASES[clean];
      const idx = CERTIFICATES.findIndex(
        c => c.key === clean || c.name.toLowerCase().includes(clean)
      );
      if (idx !== -1) return idx;
    }
    return 0;
  }

  function buildSlideHTML(cert, index) {
    const pillarsHTML = cert.pillars
      .map(
        p => `
        <div class="cert-lb-pillar-card">
          <div class="cert-lb-pillar-top">
            <span class="cert-lb-pillar-name">${p.label}</span>
            <span class="cert-lb-pillar-metric">${p.metric}</span>
          </div>
          <div class="cert-lb-pillar-bar-bg">
            <div class="cert-lb-pillar-bar-fill" style="width:${p.score}%;background:${cert.accentColor};"></div>
          </div>
          <p class="cert-lb-pillar-detail">${p.detail}</p>
        </div>
      `
      )
      .join('');

    const checkpointsHTML = cert.checkpoints
      .map(cp => `<span class="cert-lb-checkpoint-tag">✓ ${cp}</span>`)
      .join('');

    return `
      <article class="cert-lb-slide" data-slide-index="${index}" aria-label="${cert.name} Certificate Slide">
        <div class="cert-lb-slide-grid">
          <!-- LEFT COLUMN: Interactive Official Certificate Document -->
          <div class="cert-lb-doc-wrapper">
            <div class="cert-lb-document" data-doc-index="${index}" title="Click to toggle magnified inspection">
              <div class="cert-lb-doc-ornate-frame" style="--cert-accent:${cert.accentColor};">
                <!-- Top Security Header -->
                <div class="cert-lb-doc-top-bar">
                  <div class="cert-lb-doc-authority-wrap">
                    <span class="cert-lb-doc-eyebrow">OFFICIAL ACCREDITED COMPLIANCE CERTIFICATE</span>
                    <h4 class="cert-lb-doc-authority">${cert.authority}</h4>
                  </div>
                  <div class="cert-lb-doc-reg-box">
                    <span class="cert-lb-doc-reg-lbl">REGISTRY ID</span>
                    <span class="cert-lb-doc-reg-val">${cert.regId}</span>
                  </div>
                </div>

                <!-- Center Seal, Holder & Formal Statement -->
                <div class="cert-lb-doc-SealAndTitle">
                  <div class="cert-lb-doc-seal-medallion">
                    <img src="${cert.logo}" alt="${cert.name} Official Emblem" loading="lazy">
                  </div>
                  <div class="cert-lb-doc-title-block">
                    <div class="cert-lb-doc-std-pill">${cert.standardCode} · ${cert.badgeCategory}</div>
                    <h3 class="cert-lb-doc-main-title">${cert.fullName}</h3>
                    <div class="cert-lb-doc-holder-line">
                      ISSUED TO: <strong>MULLEGE COFFEE EXPORTER PLC</strong> · ADDIS ABABA, ETHIOPIA
                    </div>
                  </div>
                  <div class="cert-lb-doc-stamp" aria-hidden="true">
                    <span>✓ AUDITED</span>
                    <strong>${cert.status}</strong>
                    <span>2026 CYCLE</span>
                  </div>
                </div>

                <p class="cert-lb-doc-statement">“${cert.statement}”</p>

                <!-- Certificate 2x2 Key-Value Metadata Grid -->
                <div class="cert-lb-doc-meta-grid">
                  <div class="cert-lb-doc-meta-cell">
                    <span class="cert-lb-doc-meta-k">ACCREDITED AUDITING BODY</span>
                    <span class="cert-lb-doc-meta-v">${cert.auditor}</span>
                  </div>
                  <div class="cert-lb-doc-meta-cell">
                    <span class="cert-lb-doc-meta-k">AUDITED PRODUCTION & MILLING SCOPE</span>
                    <span class="cert-lb-doc-meta-v">${cert.scopeLocations}</span>
                  </div>
                  <div class="cert-lb-doc-meta-cell">
                    <span class="cert-lb-doc-meta-k">CERTIFIED COMMODITY & GRADE</span>
                    <span class="cert-lb-doc-meta-v">${cert.commodity}</span>
                  </div>
                  <div class="cert-lb-doc-meta-cell">
                    <span class="cert-lb-doc-meta-k">SURVEILLANCE AUDIT & VALIDITY</span>
                    <span class="cert-lb-doc-meta-v">Audited: ${cert.lastAudit} · Valid Thru: <strong style="color:#16a34a;">${cert.validUntil}</strong></span>
                  </div>
                </div>

                <!-- Signatures & Cryptographic Hash Footer -->
                <div class="cert-lb-doc-footer">
                  <div class="cert-lb-doc-sig-block">
                    <div class="cert-lb-doc-sig-script">${cert.signatoryName}</div>
                    <div class="cert-lb-doc-sig-role">${cert.signatoryTitle}</div>
                  </div>
                  <div class="cert-lb-doc-seal-gold">
                    <span>🏛️ MULLEGE PLC</span>
                    <small>${cert.exportLicense}</small>
                  </div>
                  <div class="cert-lb-doc-hash-col">
                    <span class="cert-lb-doc-meta-k">CRYPTOGRAPHIC AUDIT HASH</span>
                    <code class="cert-lb-doc-hash">${cert.hash}</code>
                  </div>
                </div>
              </div>
            </div>
            <div class="cert-lb-doc-caption-bar">
              <span>🔍 Click certificate to toggle <strong>1.45× Magnified Inspection</strong></span>
              <span>⇄ Swipe or drag left/right to switch certificates</span>
            </div>
          </div>

          <!-- RIGHT COLUMN: Deep-Dive Audit Standard & Measured Metrics Breakdown -->
          <div class="cert-lb-inspector">
            <div class="cert-lb-inspector-header">
              <div>
                <span class="cert-lb-inspector-eyebrow">🔬 AUDIT STANDARD INSPECTION (${index + 1} OF ${CERTIFICATES.length})</span>
                <h3 class="cert-lb-inspector-title">${cert.name} — Audited Metrics</h3>
              </div>
              <div class="cert-lb-score-badge" style="--cert-accent:${cert.accentColor};">
                <span class="cert-lb-score-lbl">AUDIT SCORE</span>
                <strong class="cert-lb-score-val">${cert.auditScore}</strong>
              </div>
            </div>

            <div class="cert-lb-measures-box">
              <div class="cert-lb-measures-title">
                <span>🎯 What This Standard Measures</span>
                <span class="cert-lb-std-code">${cert.standardCode}</span>
              </div>
              <p class="cert-lb-measures-text">${cert.whatItMeasures}</p>
            </div>

            <div class="cert-lb-pillars-heading">4 Pillars of Audited Compliance</div>
            <div class="cert-lb-pillars-list">
              ${pillarsHTML}
            </div>

            <div class="cert-lb-checkpoints-wrap">
              <div class="cert-lb-pillars-heading" style="margin-bottom:6px;">Verified Supply Chain Checkpoints</div>
              <div class="cert-lb-checkpoints-row">
                ${checkpointsHTML}
              </div>
            </div>

            <div class="cert-lb-inspector-actions">
              <button type="button" class="cert-lb-action-btn primary" data-lb-copy="${cert.regId}">
                <span>📋</span>
                <span>Copy ID (${cert.regId})</span>
              </button>
              <button type="button" class="cert-lb-action-btn" data-lb-print="${index}">
                <span>🖨️</span>
                <span>Print Certificate</span>
              </button>
              <button type="button" class="cert-lb-action-btn" data-lb-next="true">
                <span>Next Standard</span>
                <span>→</span>
              </button>
            </div>
          </div>
        </div>
      </article>
    `;
  }

  function ensureLightboxDOM() {
    if (overlayEl) return;

    overlayEl = document.createElement('div');
    overlayEl.id = 'cert-lightbox-overlay';
    overlayEl.className = 'cert-lb-overlay';
    overlayEl.setAttribute('role', 'dialog');
    overlayEl.setAttribute('aria-modal', 'true');
    overlayEl.setAttribute('aria-label', 'Full-Screen International Sustainability Certifications Lightbox Gallery');

    const slidesHTML = CERTIFICATES.map((c, idx) => buildSlideHTML(c, idx)).join('');
    const thumbsHTML = CERTIFICATES.map(
      (c, idx) => `
        <button type="button" class="cert-lb-thumb" data-thumb-index="${idx}" aria-label="Inspect ${c.name}">
          <span class="cert-lb-thumb-logo">
            <img src="${c.logo}" alt="${c.name}" loading="lazy">
          </span>
          <span class="cert-lb-thumb-info">
            <span class="cert-lb-thumb-name">${c.name}</span>
            <span class="cert-lb-thumb-std">${c.standardCode}</span>
          </span>
        </button>
      `
    ).join('');

    overlayEl.innerHTML = `
      <!-- Top Control Bar -->
      <header class="cert-lb-topbar">
        <div class="cert-lb-topbar-left">
          <span class="cert-lb-brand-pill">🏅 SUSTAINABILITY & AUDIT LIGHTBOX</span>
          <span class="cert-lb-counter" id="cert-lb-counter">1 / ${CERTIFICATES.length}</span>
          <span class="cert-lb-status-pill" id="cert-lb-status-pill">● ACTIVE & VERIFIED</span>
        </div>
        <div class="cert-lb-topbar-right">
          <button type="button" class="cert-lb-tool-btn" id="cert-lb-zoom-btn" title="Toggle 1.45x Certificate Zoom (Key: Z)">
            <span>🔍</span>
            <span id="cert-lb-zoom-label">Zoom Certificate</span>
          </button>
          <button type="button" class="cert-lb-tool-btn" id="cert-lb-autoplay-btn" title="Toggle Auto-Cycle Slideshow">
            <span>▶</span>
            <span id="cert-lb-autoplay-label">Auto-Cycle</span>
          </button>
          <button type="button" class="cert-lb-tool-btn" id="cert-lb-copy-top-btn" title="Copy Active Registry ID">
            <span>📋</span>
            <span id="cert-lb-copy-top-label">Copy Registry ID</span>
          </button>
          <button type="button" class="cert-lb-tool-btn" id="cert-lb-print-top-btn" title="Print Active Certificate">
            <span>🖨️</span>
            <span>Print</span>
          </button>
          <button type="button" class="cert-lb-close-btn" id="cert-lb-close-btn" aria-label="Close Full-Screen Lightbox (ESC)">
            <span>✕</span>
            <span class="cert-lb-esc-hint">ESC</span>
          </button>
        </div>
      </header>

      <!-- Main Swipeable Stage -->
      <div class="cert-lb-stage" id="cert-lb-stage">
        <button type="button" class="cert-lb-nav-arrow prev" id="cert-lb-prev" aria-label="Previous Certificate (Left Arrow)">
          ‹
        </button>

        <div class="cert-lb-viewport" id="cert-lb-viewport">
          <div class="cert-lb-track" id="cert-lb-track">
            ${slidesHTML}
          </div>
        </div>

        <button type="button" class="cert-lb-nav-arrow next" id="cert-lb-next" aria-label="Next Certificate (Right Arrow)">
          ›
        </button>
      </div>

      <!-- Bottom Filmstrip Dock -->
      <footer class="cert-lb-footer">
        <div class="cert-lb-filmstrip" id="cert-lb-filmstrip" role="tablist" aria-label="Sustainability Certificates">
          ${thumbsHTML}
        </div>
      </footer>
    `;

    document.body.appendChild(overlayEl);

    trackEl = document.getElementById('cert-lb-track');
    counterEl = document.getElementById('cert-lb-counter');
    statusEl = document.getElementById('cert-lb-status-pill');
    zoomBtnEl = document.getElementById('cert-lb-zoom-btn');
    autoPlayBtnEl = document.getElementById('cert-lb-autoplay-btn');
    copyHeaderBtnEl = document.getElementById('cert-lb-copy-top-btn');
    thumbsContainerEl = document.getElementById('cert-lb-filmstrip');

    bindLightboxEvents();
  }

  function updateLightboxUI(animate = true) {
    if (!overlayEl || !trackEl) return;

    const cert = CERTIFICATES[currentIndex];
    trackEl.style.transition = animate
      ? 'transform 0.42s cubic-bezier(0.22, 1, 0.36, 1)'
      : 'none';
    trackEl.style.transform = `translate3d(${-currentIndex * 100}%, 0, 0)`;

    if (counterEl) {
      counterEl.textContent = `Certificate ${currentIndex + 1} of ${CERTIFICATES.length} · ${cert.name}`;
    }
    if (statusEl) {
      statusEl.textContent = `● ${cert.status}`;
    }

    // Update active slide class
    const slides = trackEl.querySelectorAll('.cert-lb-slide');
    slides.forEach((s, idx) => {
      s.classList.toggle('is-active', idx === currentIndex);
    });

    // Update active thumbnail & scroll into view smoothly
    if (thumbsContainerEl) {
      const thumbs = thumbsContainerEl.querySelectorAll('.cert-lb-thumb');
      thumbs.forEach((t, idx) => {
        const active = idx === currentIndex;
        t.classList.toggle('active', active);
        t.setAttribute('aria-selected', String(active));
        if (active && typeof t.scrollIntoView === 'function') {
          t.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
        }
      });
    }
  }

  function setZoomState(zoomed) {
    isZoomed = Boolean(zoomed);
    if (!overlayEl) return;
    overlayEl.classList.toggle('is-doc-zoomed', isZoomed);
    const label = document.getElementById('cert-lb-zoom-label');
    if (label) {
      label.textContent = isZoomed ? 'Reset Zoom (1×)' : 'Zoom Certificate (1.45×)';
    }
    if (zoomBtnEl) {
      zoomBtnEl.classList.toggle('active', isZoomed);
    }
  }

  function stopAutoPlay() {
    if (autoPlayTimer) {
      clearInterval(autoPlayTimer);
      autoPlayTimer = null;
    }
    if (autoPlayBtnEl) {
      autoPlayBtnEl.classList.remove('active');
    }
    const lbl = document.getElementById('cert-lb-autoplay-label');
    if (lbl) lbl.textContent = 'Auto-Cycle';
  }

  function toggleAutoPlay() {
    if (autoPlayTimer) {
      stopAutoPlay();
    } else {
      if (autoPlayBtnEl) autoPlayBtnEl.classList.add('active');
      const lbl = document.getElementById('cert-lb-autoplay-label');
      if (lbl) lbl.textContent = 'Pause Cycle';
      autoPlayTimer = setInterval(() => {
        goToSlide(currentIndex + 1);
      }, 4800);
    }
  }

  function goToSlide(index, animate = true) {
    setZoomState(false);
    currentIndex = ((index % CERTIFICATES.length) + CERTIFICATES.length) % CERTIFICATES.length;
    updateLightboxUI(animate);
  }

  function openCertLightbox(keyOrIndex) {
    ensureLightboxDOM();
    currentIndex = resolveCertIndex(keyOrIndex);
    setZoomState(false);
    stopAutoPlay();
    isOpen = true;
    overlayEl.classList.add('is-open');
    document.body.style.overflow = 'hidden';
    updateLightboxUI(false);

    // Focus close or stage for immediate keyboard navigation
    setTimeout(() => {
      document.getElementById('cert-lb-close-btn')?.focus({ preventScroll: true });
    }, 50);
  }

  function closeCertLightbox() {
    if (!overlayEl) return;
    stopAutoPlay();
    setZoomState(false);
    isOpen = false;
    overlayEl.classList.remove('is-open');
    document.body.style.overflow = '';
  }

  function copyRegistryId(regId, buttonEl) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(regId).catch(() => {});
    }
    if (buttonEl) {
      const originalHTML = buttonEl.innerHTML;
      buttonEl.innerHTML = `<span>✓</span><span>Copied: ${regId}</span>`;
      setTimeout(() => {
        buttonEl.innerHTML = originalHTML;
      }, 1800);
    }
  }

  function bindLightboxEvents() {
    // Close button & backdrop click
    document.getElementById('cert-lb-close-btn')?.addEventListener('click', closeCertLightbox);
    overlayEl.addEventListener('click', e => {
      if (e.target === overlayEl || e.target.id === 'cert-lb-stage') {
        closeCertLightbox();
      }
    });

    // Prev / Next arrows
    document.getElementById('cert-lb-prev')?.addEventListener('click', () => {
      stopAutoPlay();
      goToSlide(currentIndex - 1);
    });
    document.getElementById('cert-lb-next')?.addEventListener('click', () => {
      stopAutoPlay();
      goToSlide(currentIndex + 1);
    });

    // Top bar tools
    zoomBtnEl?.addEventListener('click', () => setZoomState(!isZoomed));
    autoPlayBtnEl?.addEventListener('click', toggleAutoPlay);
    copyHeaderBtnEl?.addEventListener('click', () => {
      const cert = CERTIFICATES[currentIndex];
      copyRegistryId(cert.regId, copyHeaderBtnEl);
    });
    document.getElementById('cert-lb-print-top-btn')?.addEventListener('click', () => {
      window.print();
    });

    // Filmstrip thumbnails
    thumbsContainerEl?.addEventListener('click', e => {
      const thumb = e.target.closest('.cert-lb-thumb');
      if (!thumb) return;
      stopAutoPlay();
      const idx = parseInt(thumb.getAttribute('data-thumb-index') || '0', 10);
      goToSlide(idx);
    });

    // Slide inner actions (Copy ID, Print, Next Standard, Click Certificate to Zoom)
    trackEl?.addEventListener('click', e => {
      const copyBtn = e.target.closest('[data-lb-copy]');
      if (copyBtn) {
        const id = copyBtn.getAttribute('data-lb-copy');
        copyRegistryId(id, copyBtn);
        return;
      }
      const printBtn = e.target.closest('[data-lb-print]');
      if (printBtn) {
        window.print();
        return;
      }
      const nextBtn = e.target.closest('[data-lb-next]');
      if (nextBtn) {
        stopAutoPlay();
        goToSlide(currentIndex + 1);
        return;
      }
      const docCard = e.target.closest('.cert-lb-document');
      if (docCard && Math.abs(deltaX) < 8) {
        setZoomState(!isZoomed);
      }
    });

    // Touch & Pointer Drag Swipe Gestures on Viewport
    const viewport = document.getElementById('cert-lb-viewport');
    if (viewport) {
      const onSwipeStart = (clientX, clientY) => {
        if (isZoomed) return;
        isDragging = true;
        startX = clientX;
        startY = clientY;
        deltaX = 0;
        isHorizontalSwipe = null;
        trackEl.style.transition = 'none';
      };

      const onSwipeMove = (clientX, clientY, event) => {
        if (!isDragging || isZoomed) return;
        const dx = clientX - startX;
        const dy = clientY - startY;

        if (isHorizontalSwipe === null) {
          if (Math.abs(dx) > 10 || Math.abs(dy) > 10) {
            isHorizontalSwipe = Math.abs(dx) > Math.abs(dy);
          }
        }

        if (isHorizontalSwipe) {
          if (event && event.cancelable) event.preventDefault();
          deltaX = dx;
          const viewportWidth = viewport.clientWidth || window.innerWidth;
          const percentOffset = (deltaX / viewportWidth) * 100;
          trackEl.style.transform = `translate3d(${-currentIndex * 100 + percentOffset}%, 0, 0)`;
        }
      };

      const onSwipeEnd = () => {
        if (!isDragging) return;
        isDragging = false;
        const threshold = 55;
        if (isHorizontalSwipe && Math.abs(deltaX) > threshold) {
          stopAutoPlay();
          if (deltaX < 0) {
            goToSlide(currentIndex + 1);
          } else {
            goToSlide(currentIndex - 1);
          }
        } else {
          updateLightboxUI(true);
        }
        setTimeout(() => {
          deltaX = 0;
        }, 40);
      };

      // Touch events
      viewport.addEventListener(
        'touchstart',
        e => {
          if (e.touches.length === 1) {
            onSwipeStart(e.touches[0].clientX, e.touches[0].clientY);
          }
        },
        { passive: true }
      );
      viewport.addEventListener(
        'touchmove',
        e => {
          if (e.touches.length === 1) {
            onSwipeMove(e.touches[0].clientX, e.touches[0].clientY, e);
          }
        },
        { passive: false }
      );
      viewport.addEventListener('touchend', onSwipeEnd);
      viewport.addEventListener('touchcancel', onSwipeEnd);

      // Mouse pointer drag support
      viewport.addEventListener('mousedown', e => {
        if (e.button !== 0 || e.target.closest('button, a, code')) return;
        onSwipeStart(e.clientX, e.clientY);
      });
      window.addEventListener('mousemove', e => {
        if (isDragging) {
          onSwipeMove(e.clientX, e.clientY, e);
        }
      });
      window.addEventListener('mouseup', () => {
        if (isDragging) {
          onSwipeEnd();
        }
      });
    }

    // Keyboard shortcuts (ArrowLeft, ArrowRight, Escape, Z)
    document.addEventListener('keydown', e => {
      if (!isOpen) return;
      if (e.key === 'Escape') {
        e.preventDefault();
        closeCertLightbox();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        stopAutoPlay();
        goToSlide(currentIndex + 1);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        stopAutoPlay();
        goToSlide(currentIndex - 1);
      } else if (e.key === 'z' || e.key === 'Z') {
        e.preventDefault();
        setZoomState(!isZoomed);
      }
    });
  }

  // Expose globally
  window.openCertLightbox = openCertLightbox;
  window.closeCertLightbox = closeCertLightbox;

  // Auto-bind triggers across any page
  document.addEventListener('DOMContentLoaded', () => {
    document.addEventListener('click', e => {
      const trigger = e.target.closest('[data-open-cert-lightbox]');
      if (trigger) {
        e.preventDefault();
        e.stopPropagation();
        const certKey = trigger.getAttribute('data-open-cert-lightbox') || 'usda';
        openCertLightbox(certKey);
      }
    });
  });
})();
