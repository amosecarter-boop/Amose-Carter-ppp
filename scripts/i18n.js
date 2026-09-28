/**
 * Mullege Coffee Exporter Plc - Portal Internationalization (i18n)
 * Supports seamless switching between English and Amharic.
 */
(function (root, factory) {
    if (typeof module === 'object' && module.exports) {
        module.exports = factory();
    } else {
        root.MullegeI18n = factory();
    }
}(typeof self !== 'undefined' ? self : this, function () {
    'use strict';

    const STORAGE_KEY = 'mullege_lang';

    const DICTIONARY = {
        en: {
            lang_toggle_btn: 'አማርኛ',
            lang_toggle_title: 'Switch to Amharic / ወደ አማርኛ ቀይር',
            lang_badge: 'AM',

            // Navigation
            nav_home: 'Home',
            nav_coffee: 'Our Coffee',
            nav_leave: 'Leave Calc',
            nav_translit: 'Transliterator',
            nav_hr: 'HR Portal',
            nav_attendance: 'Attendance',
            nav_contact: 'Contact',

            // Header titles & subtitles
            hero_index_title: 'Mullege Coffee Exporter Plc',
            hero_index_sub: "Connecting Ethiopia's finest coffee with the world through passion, integrity, and decades of experience.",
            hero_coffee_title: 'Our Coffee',
            hero_coffee_sub: "Explore Mullege Coffee Exporter Plc's premium selection of Ethiopian coffee beans.",
            hero_leave_title: 'Annual Leave Calculator',
            hero_leave_sub: 'Paste names and Ethiopian start dates to compute leave across fiscal years.',
            hero_translit_title: 'Amharic → English Name Transliterator',
            hero_translit_sub: 'Scheme: simplified English‑friendly (e.g., ሀ→ha, ሸ→sh, ጠ→t).',
            hero_hr_title: 'Human Resources Portal',
            hero_hr_sub: 'Internal employee management system — Mullege Coffee Exporter Plc',
            hero_attendance_title: 'Attendance Tracker',
            hero_attendance_sub: 'Daily check-in log, monthly summaries, and leave balance — Mullege Coffee Exporter Plc',
            hero_contact_title: 'Contact Us',
            hero_contact_sub: "We'd love to hear from you. Reach out for inquiries, partnerships, or support.",
            hero_idcard_title: 'Mullege PLC — Employee ID Card Studio',
            hero_idcard_sub: 'Official Redesigned Bilingual ID Badges (CR80 Standard · 85.6 × 54 mm)',

            // Landing Page Content
            about_title: '☕ About Mullege Plc',
            about_desc: "Mullege Coffee Exporter Plc is one of Ethiopia's leading coffee exporters, headquartered in Addis Ababa. We source premium beans from the world-renowned growing regions of Yirgacheffe, Sidamo, Harrar, Limu, Guji, and Kochere — delivering exceptional Ethiopian coffee to buyers across the globe.",
            quick_links_title: '🔗 Quick Links',
            ql_browse_title: 'Browse Coffees',
            ql_browse_sub: 'Explore our premium Ethiopian coffee selection',
            ql_leave_title: 'Leave Calculator',
            ql_leave_sub: 'Compute annual leave across Ethiopian fiscal years',
            ql_translit_title: 'Name Transliterator',
            ql_translit_sub: 'Amharic ↔ English name conversion tool',
            ql_hr_title: 'HR Employee Portal',
            ql_hr_sub: 'Manage and export employee records',
            ql_attendance_title: 'Attendance Tracker',
            ql_attendance_sub: 'Monitor employee attendance and punch records',
            ql_contact_title: 'Contact Us',
            ql_contact_sub: 'Send us a message or find our location',

            // Our Coffee Page
            coffee_sec_title: '☕ Our Premium Coffee Selection',
            coffee_yirgacheffe: 'Ethiopian Yirgacheffe',
            coffee_yirgacheffe_desc: 'Known for its bright acidity and floral aroma, Yirgacheffe is a top choice for coffee connoisseurs.',
            coffee_sidamo: 'Ethiopian Sidamo',
            coffee_sidamo_desc: 'A medium-bodied coffee with a sweet, citrusy flavor and a delicate floral fragrance.',
            coffee_harrar: 'Ethiopian Harrar',
            coffee_harrar_desc: 'Harrar is known for its bold body, wine-like finish, and complex fruity notes.',
            coffee_limu: 'Ethiopian Limu',
            coffee_limu_desc: 'Limu produces a balanced, sweet cup with mild wine-like acidity and rich spice undertones.',
            coffee_guji: 'Ethiopian Guji',
            coffee_guji_desc: 'Guji coffee offers vibrant complex profiles with intense tropical fruit and sweet jasmine aroma.',
            coffee_kochere: 'Ethiopian Kochere',
            coffee_kochere_desc: 'Kochere coffees exhibit crisp citrus sweetness, clean peach notes, and tea-like floral delicacy.',

            // Contact Page
            contact_send_title: '✉️ Send Us a Message',
            contact_name_label: 'Your Name',
            contact_email_label: 'Email Address',
            contact_msg_label: 'Message',
            contact_btn_send: '📨 Send Message',
            contact_info_title: '📍 Our Information',
            contact_lbl_company: 'Company',
            contact_lbl_address: 'Address',
            contact_val_address: 'Addis Ababa, Ethiopia',
            contact_lbl_phone: 'Phone',
            contact_lbl_email: 'Email',
            contact_lbl_hours: 'Working Hours',
            contact_val_hours: 'Mon – Fri: 8:30 AM – 5:30 PM (EAT)',

            // Footer
            footer_copyright: '© 2026 Mullege Coffee Exporter Plc. All Rights Reserved.',

            // Breadcrumbs
            bc_home: 'Home',
            bc_root: 'Home',
            bc_portal_root: 'Portal Overview',
            bc_coffee: 'Our Coffee',
            bc_leave: 'Leave Calculator',
            bc_translit: 'Transliterator',
            bc_hr: 'HR Portal',
            bc_attendance: 'Attendance Tracker',
            bc_contact: 'Contact Us',
            bc_idcard: 'ID Card Studio',
            bc_tab_dashboard: 'Dashboard',
            bc_tab_employees: 'Employees',
            bc_tab_add_edit: 'Add / Edit',
            bc_tab_id_cards: 'ID Badges',
            bc_tab_departments: 'Departments',
            bc_tab_performance: 'Performance',
            bc_tab_leave_requests: 'Leave Requests',
            bc_tab_payroll: 'Payroll',
            bc_tab_company: 'Company History & Certifications',
            bc_badge_overview: 'Portal Overview',
            bc_badge_coffee: 'Coffee Selection',
            bc_badge_leave: 'HR Tool',
            bc_badge_translit: 'Linguistic Tool',
            bc_badge_management: 'Management',
            bc_badge_operations: 'Operations',
            bc_badge_credentials: 'Credentials',
            bc_badge_inquiries: 'Inquiries',

            // Mullege Enterprise & Supply Chain (from mullege.com)
            heritage_badge: "Est. 1953 · Ethiopia's Premier Coffee Exporter · 70+ Years of Heritage",
            hero_home_sub: "Connecting Ethiopia's finest Arabica coffee with the world through sustainable farming, artisanal processing, and unmatched global quality.",
            metrics_title: "📈 Mullege at a Glance",
            metric_est: "Founded by Awel",
            metric_est_sub: "Over 7 decades of coffee heritage",
            metric_vol: "Metric Tons / Year",
            metric_vol_sub: "Exported to 30+ global destinations",
            metric_mills: "Processing Stations",
            metric_mills_sub: "10 washing mills & 3 Addis export plants",
            metric_origin: "Private Estate in Kaffa",
            metric_origin_sub: "Origin of Arabica coffee & 6 regions",
            supply_title: "🌱 Vertically Integrated Supply Chain",
            supply_intro: "From our organic estate at Bita Farm to state-of-the-art cleaning plants in Addis Ababa, Mullege controls every touchpoint to guarantee exceptional cup quality, fair farmer livelihoods, and environmental sustainability.",
            step1_title: "Bita Farm & Smallholders",
            step1_desc: "Sustainable shade-grown cultivation on our estate in Kaffa, working alongside 20,000+ smallholder farming families across Yirgacheffe, Sidama, Guji, and Limu.",
            step2_title: "Eco Wet Mills & Drying",
            step2_desc: "10 modernized pulping stations utilize recycled spring water, while hand-sorted natural cherries cure under the sun on raised African drying beds.",
            step3_title: "Q-Grader Liquoring Lab",
            step3_desc: "Our Addis Ababa laboratory features certified Q-Graders conducting physical defect audits, moisture calibration, and sensory cupping for every lot.",
            step4_title: "Export & Global Logistics",
            step4_desc: "3 export processing plants ready up to 15 containers daily (300 metric tons), shipping with climate-safe GrainPro liners worldwide.",
            cert_title: "🏅 International Certifications & Sustainability",
            cert_usda: "Certified shade-grown beans cultivated without synthetic pesticides or chemicals.",
            cert_4c: "Common Code for the Coffee Community compliance, ensuring fair wages and safe working conditions.",
            cert_cafe: "Certified under Coffee and Farmer Equity practices for economic transparency and environmental leadership.",
            cert_csr: "Constructing rural schools, funding clean drinking water pipelines, and offering agronomic farmer training.",

            // Coffee Carousel
            carousel_heading: "Origins, Varieties & Mill Processing",
            carousel_slide_label: "Slide",
            carousel_btn_prev: "Previous slide",
            carousel_btn_next: "Next slide",
            carousel_thumb_cherries: "🍒 Bita Cherries",
            carousel_thumb_drying: "☀️ Sun Drying",
            carousel_thumb_wet_mill: "💧 Eco Wet Mill",
            carousel_thumb_cupping: "🔬 Cupping Lab",
            carousel_thumb_beans: "📦 Green Arabica",

            // Interactive Ethiopia Coffee Map
            map_section_title: "🗺️ Ethiopian Coffee Origins",
            map_section_sub: "Explore Mullege's private organic estates, eco-washing stations, and export processing infrastructure across Ethiopia's iconic coffee growing regions.",
            map_filter_all: "🌐 All Operations",
            map_filter_estate: "🌿 Bita Private Estate",
            map_filter_mills: "💧 Washing Mills (10 Stations)",
            map_filter_hub: "🏢 Addis Export Hub & Lab",
            map_filter_highland: "⛰️ Highland (>2,000m)",
            map_filter_projects: "🏛️ Community Projects (4)",
            map_flow_toggle: "🚚 Supply Flow",
            map_reset_zoom: "Reset View",
            map_metric_regions: "6 Origin Belts",
            map_metric_estate: "1 Private Estate",
            map_metric_mills: "10 Eco Wet Mills",
            map_metric_plants: "3 Export Plants",
            map_metric_elev: "1,600 – 2,350m",
            weather_bar_title: "🌦️ Coffee Origins Live Microclimate Barometer",
            weather_bar_sub: "Real-time temperature, humidity & drying conditions at Bita Farm and regional mills",
            weather_flagship_bita: "Flagship Organic Estate",
            weather_drying_optimal: "Optimal Sun-Drying on Raised Beds",
            weather_sync_btn: "Sync",

            // Featured Farmer Carousel & Social Impact
            farmer_section_title: "🌱 Voices from the Origin: Featured Farmer Stories",
            farmer_section_sub: "Direct testimonials highlighting Mullege's partnership with smallholders, farmgate price premiums, clean water projects, and community schools across Ethiopia's iconic coffee zones.",
            farmer_kpi_families_num: "3,200+",
            farmer_kpi_families_lbl: "Smallholder Families Supported",
            farmer_kpi_premium_num: "+30–35%",
            farmer_kpi_premium_lbl: "Above-Market Farmgate Premium",
            farmer_kpi_csr_num: "4 Schools & Wells",
            farmer_kpi_csr_lbl: "Rural Community CSR Projects",
            farmer_kpi_canopy_num: "100%",
            farmer_kpi_canopy_lbl: "Deforestation-Free Shade Canopy",
            farmer_tab_kaffa: "🌿 Kaffa & Bita Estate",
            farmer_tab_yirga: "🌸 Yirgacheffe (Konga)",
            farmer_tab_sidama: "🫐 Sidama (Dongora)",
            farmer_tab_guji: "🍑 Guji (Uraga)",
            farmer_impact_label: "Mullege Social & Environmental Impact:",

            // Community Infrastructure Projects
            projects_section_title: "🏛️ Community Projects & Regional Infrastructure",
            projects_section_sub: "Geolocated schools, clean water boreholes, and gravity spring networks co-funded by Mullege across partner farming woredas.",
            projects_filter_all: "🌐 All Projects (4)",
            projects_filter_water: "💧 Clean Water & Wells (2)",
            projects_filter_schools: "🏫 Schools & Education (2)",
            projects_view_details: "Project Specifications",
            projects_modal_close: "Close",
            projects_location_label: "Exact Location:",
            projects_coordinates_label: "GPS Coordinates:",
            projects_beneficiaries_label: "Direct Community Reach:",
            projects_partner_farmer_label: "Featured Farmer Link:",

            scroll_to_top: 'Scroll to top'
        },
        am: {
            lang_toggle_btn: 'English',
            lang_toggle_title: 'Switch to English / ወደ እንግሊዝኛ ቀይር',
            lang_badge: 'EN',

            // Navigation
            nav_home: 'መነሻ',
            nav_coffee: 'የእኛ ቡና',
            nav_leave: 'የፈቃድ ማስያ',
            nav_translit: 'ስም መተርጎሚያ',
            nav_hr: 'የሰው ኃይል',
            nav_attendance: 'መገኘት',
            nav_contact: 'ያግኙን',

            // Header titles & subtitles
            hero_index_title: 'ሙለገ የቡና ላኪ ኃ/የተ/የግ/ማህበር',
            hero_index_sub: 'የኢትዮጵያን ምርጥ ቡና በፍቅር፣ በታማኝነት እና በብዙ ዓመታት ልምድ ለዓለም እናቀርባለን።',
            hero_coffee_title: 'የእኛ ምርጥ ቡና',
            hero_coffee_sub: 'የሙለገ ቡና ላኪ ኃ/የተ/የግ/ማህበርን ምርጥ የኢትዮጵያ ቡና ዝርያዎችን ያስሱ።',
            hero_leave_title: 'የዓመታዊ ፈቃድ ማስያ',
            hero_leave_sub: 'የሰራተኞችን ስም እና የስራ መጀመሪያ ቀን በማስገባት የበጀት ዓመት ፈቃድ ያሰሉ።',
            hero_translit_title: 'የአማርኛ → እንግሊዝኛ ስም መተርጎሚያ',
            hero_translit_sub: 'ስልት፡ ለቀላል እንግሊዝኛ አጠቃቀም የተመቻቸ (ምሳሌ፡ ሀ→ha፣ ሸ→sh፣ ጠ→t)።',
            hero_hr_title: 'የሰው ኃይል አስተዳደር ፖርታል',
            hero_hr_sub: 'የውስጥ ሰራተኞች አስተዳደር ስርዓት — ሙለገ የቡና ላኪ ኃ/የተ/የግ/ማህበር',
            hero_attendance_title: 'የሰራተኞች የመገኘት መዝገብ',
            hero_attendance_sub: 'ዕለታዊ የመግቢያ መዝገብ፣ ወርሃዊ ማጠቃለያ እና የፈቃድ ቀሪ — ሙለገ የቡና ላኪ ኃ/የተ/የግ/ማህበር',
            hero_contact_title: 'ያግኙን',
            hero_contact_sub: 'ከእርስዎ መስማት እንፈልጋለን። ለጥያቄዎች፣ ለአጋርነት ወይም ለእርዳታ ያነጋግሩን።',
            hero_idcard_title: 'ሙለገ ኃ/የተ/የግ/ማህበር — የሰራተኞች መታወቂያ ካርድ ስቱዲዮ',
            hero_idcard_sub: 'ይፋዊ የሰራተኞች ባይሊንጓል መታወቂያ ካርዶች (CR80 ስታንዳርድ · 85.6 × 54 ሚሜ)',

            // Landing Page Content
            about_title: '☕ ስለ ሙለገ ኃ/የተ/የግ/ማህበር',
            about_desc: 'ሙለገ የቡና ላኪ ኃ/የተ/የግ/ማህበር ዋና መሥሪያ ቤቱ በአዲስ አበባ የሚገኝ ቀዳሚ የኢትዮጵያ የቡና ላኪ ድርጅት ነው። ከታዋቂዎቹ የይርጋጨፌ፣ ሲዳሞ፣ ሐረር፣ ሊሙ፣ ጉጂ እና ቆጨሬ ቡና አብቃይ አካባቢዎች ጥራት ያላቸውን ቡናዎች በማሰባሰብ ለዓለም ገበያ እናቀርባለን።',
            quick_links_title: '🔗 ፈጣን ማገናኛዎች',
            ql_browse_title: 'ቡናዎችን ይመልከቱ',
            ql_browse_sub: 'ምርጥ የኢትዮጵያ የቡና ዝርያዎቻችንን ያስሱ',
            ql_leave_title: 'የዓመታዊ ፈቃድ ማስያ',
            ql_leave_sub: 'በኢትዮጵያ የበጀት ዓመታት የዓመታዊ ፈቃድን ያሰሉ',
            ql_translit_title: 'የስም መተርጎሚያ',
            ql_translit_sub: 'የአማርኛ ↔ እንግሊዝኛ ስም መቀየሪያ መሳሪያ',
            ql_hr_title: 'የሰው ኃይል ሰራተኞች ፖርታል',
            ql_hr_sub: 'የሰራተኞችን መረጃ ያስተዳድሩ እና ወደ ውጭ ይላኩ',
            ql_attendance_title: 'የመገኘት መከታተያ',
            ql_attendance_sub: 'የሰራተኞች የመግቢያ ሰዓት እና የክትትል መዝገብ',
            ql_contact_title: 'ያግኙን',
            ql_contact_sub: 'መልእክት ይላኩልን ወይም አድራሻችንን ያግኙ',

            // Our Coffee Page
            coffee_sec_title: '☕ ምርጥ የኢትዮጵያ የቡና ምርጫዎቻችን',
            coffee_yirgacheffe: 'የይርጋጨፌ ቡና',
            coffee_yirgacheffe_desc: 'በደማቅ አሲዳማነቱና በአበባ መዓዛው የሚታወቀው ይርጋጨፌ ለቡና ወዳጆች ተመራጭ ምርት ነው።',
            coffee_sidamo: 'የሲዳሞ ቡና',
            coffee_sidamo_desc: 'መካከለኛ አካል ያለው፣ ጣፋጭ የሎሚ ጣዕምና ረቂቅ የአበባ መዓዛ ያለው ምርጥ ቡና ነው።',
            coffee_harrar: 'የሐረር ቡና',
            coffee_harrar_desc: 'ሐረር በጠንካራ ገጽታው፣ የወይን አጨራረስ ጣዕሙና ውስብስብ የፍራፍሬ ማስታወሻዎቹ ይታወቃል።',
            coffee_limu: 'የሊሙ ቡና',
            coffee_limu_desc: 'ሊሙ ሚዛናዊ ጣፋጭነት፣ መካከለኛ የወይን መሰል ጣዕም እና ቅመም አዘል መዓዛ ያቀርባል።',
            coffee_guji: 'የጉጂ ቡና',
            coffee_guji_desc: 'የጉጂ ቡና ሕያው የሆነ የትሮፒካል ፍራፍሬዎችና የጣፋጭ ጃስሚን መዓዛ ይዞ የተዘጋጀ ነው።',
            coffee_kochere: 'የቆጨሬ ቡና',
            coffee_kochere_desc: 'የቆጨሬ ቡና ጥርት ያለ የሎሚ ጣፋጭነት፣ የኮክ ጣዕምና የሻይ ቅጠል መሰል ረቂቅ መዓዛ አለው።',

            // Contact Page
            contact_send_title: '✉️ መልእክት ይላኩልን',
            contact_name_label: 'ሙሉ ስም',
            contact_email_label: 'የኢሜይል አድራሻ',
            contact_msg_label: 'መልእክት',
            contact_btn_send: '📨 መልእክት ላክ',
            contact_info_title: '📍 አድራሻችን',
            contact_lbl_company: 'ድርጅት',
            contact_lbl_address: 'አድራሻ',
            contact_val_address: 'አዲስ አበባ፣ ኢትዮጵያ',
            contact_lbl_phone: 'ስልክ',
            contact_lbl_email: 'ኢሜይል',
            contact_lbl_hours: 'የስራ ሰዓት',
            contact_val_hours: 'ከሰኞ – አርብ፡ ከጠዋቱ 2:30 – ከሰዓት 11:30',

            // Footer
            footer_copyright: '© 2026 ሙለገ የቡና ላኪ ኃ/የተ/የግ/ማህበር። መብቱ በሕግ የተጠበቀ ነው።',

            // Breadcrumbs
            bc_home: 'መነሻ',
            bc_root: 'መነሻ',
            bc_portal_root: 'ዋና መነሻ',
            bc_coffee: 'የእኛ ቡና',
            bc_leave: 'የፈቃድ ማስያ',
            bc_translit: 'ስም መተርጎሚያ',
            bc_hr: 'የሰው ኃይል',
            bc_attendance: 'የመገኘት መዝገብ',
            bc_contact: 'ያግኙን',
            bc_idcard: 'መታወቂያ ካርድ',
            bc_tab_dashboard: 'ዳሽቦርድ',
            bc_tab_employees: 'ሰራተኞች',
            bc_tab_add_edit: 'አክል / አርትዕ',
            bc_tab_id_cards: 'መታወቂያዎች',
            bc_tab_departments: 'ክፍሎች',
            bc_tab_performance: 'አፈፃፀም',
            bc_tab_leave_requests: 'የፈቃድ ጥያቄዎች',
            bc_tab_payroll: 'የደመወዝ ክፍያ',
            bc_tab_company: 'የኩባንያ ታሪክ እና የምስክር ወረቀቶች',
            bc_badge_overview: 'የፖርታል አጠቃላይ እይታ',
            bc_badge_coffee: 'የቡና ምርጫ',
            bc_badge_leave: 'የሰው ኃይል መሣሪያ',
            bc_badge_translit: 'የቋንቋ መሣሪያ',
            bc_badge_management: 'አመራር',
            bc_badge_operations: 'ሥራዎች',
            bc_badge_credentials: 'መታወቂያ',
            bc_badge_inquiries: 'መረጃ',

            // Mullege Enterprise & Supply Chain (from mullege.com)
            heritage_badge: "የተመሰረተበት 1953 ዓ.ም · የኢትዮጵያ ቀዳሚ የቡና ላኪ · ከ70 ዓመታት በላይ ልምድ",
            hero_home_sub: "የኢትዮጵያን ምርጥ አረቢካ ቡና በዘላቂ እርሻ፣ በባህላዊ ማዘጋጀት እና ዓለም አቀፍ ደረጃውን በጠበቀ ጥራት ለዓለም ማዳረስ።",
            metrics_title: "📈 ሙለገ በጨረፍታ",
            metric_est: "በአወል የተመሰረተ",
            metric_est_sub: "ከ70 ዓመታት በላይ የቡና ቅርስ",
            metric_vol: "ሜትሪክ ቶን / በዓመት",
            metric_vol_sub: "ወደ 30+ ዓለም አቀፍ መዳረሻዎች የሚላክ",
            metric_mills: "የማዘጋጃ ጣቢያዎች",
            metric_mills_sub: "10 የቡና እሸት መፈልፈያ እና 3 የአዲስ አበባ ላኪ ፋብሪካዎች",
            metric_origin: "የግል እርሻ በካፋ",
            metric_origin_sub: "የአረቢካ ቡና መገኛ እና 6 ዋና ዋና ክልሎች",
            supply_title: "🌱 የተቀናጀ የአቅርቦት ሰንሰለት",
            supply_intro: "በካፋ ከሚገኘው የቢታ እርሻችን ጀምሮ በአዲስ አበባ እስከሚገኙ ዘመናዊ ማጽጃ ፋብሪካዎች ድረስ፣ ሙለገ ከፍተኛ ጥራትና ዘላቂነትን ያረጋግጣል።",
            step1_title: "የቢታ እርሻ እና አርሶ አደሮች",
            step1_desc: "በካፋ በሚገኘው እርሻችን በጥላ ሥር የሚበቅል ኦርጋኒክ ቡና እና ከ20,000+ አርሶ አደሮች ጋር በይርጋጨፌ፣ ሲዳማ፣ ጉጂና ሊሙ የሚደረግ ትብብር።",
            step2_title: "ዘመናዊ እሸት መፈልፈያ እና ማድረቂያ",
            step2_desc: "10 የተሻሻሉ ጣቢያዎች የተጣራ የተፈጥሮ ምንጭ ውሃ ይጠቀማሉ፤ በእጅ የተመረጡ ቼሪዎች በከፍታ አልጋዎች ላይ በፀሐይ ይደርቃሉ።",
            step3_title: "የጥራትና ላኪ ላብራቶሪ",
            step3_desc: "በአዲስ አበባ የሚገኘው ላቦራቶሪያችን በተመሰከረላቸው ባለሙያዎች የእርጥበት፣ የጥራት እና የቀመሳ ደረጃ ቁጥጥር ያካሂዳል።",
            step4_title: "ወደ ውጭ መላክ እና ሎጂስቲክስ",
            step4_desc: "በቀን እስከ 15 ኮንቴይነሮችን (300 ሜትሪክ ቶን) ማዘጋጀት የሚችሉ 3 ዘመናዊ ፋብሪካዎች በጥራት የተጠበቀ ጭነት ለዓለም ያቀርባሉ።",
            cert_title: "🏅 ዓለም አቀፍ ምስክር ወረቀቶች እና ዘላቂነት",
            cert_usda: "ከማንኛውም ኬሚካል ነፃ በሆነ መንገድ በጥላ ሥር የለማ ኦርጋኒክ ቡና ማረጋገጫ።",
            cert_4c: "የአካባቢ ጥበቃ እና ለሰራተኞች ተገቢ ክፍያን የሚያረጋግጥ የ4C ዓለም አቀፍ መስፈርት።",
            cert_cafe: "ለፍትሃዊ ግብይት እና አካባቢ ጥበቃ የስታርባክስ C.A.F.E. ማረጋገጫ።",
            cert_csr: "የትምህርት ቤቶች ግንባታ፣ የንጹህ መጠጥ ውሃ ፕሮጀክቶች እና ለአርሶ አደሮች የግብርና ስልጠና መስጠት።",

            // Coffee Carousel
            carousel_heading: "መነሻዎች፣ ዝርያዎች እና የማዘጋጃ ዘዴዎች",
            carousel_slide_label: "ስላይድ",
            carousel_btn_prev: "ቀዳሚ ስላይድ",
            carousel_btn_next: "ቀጣይ ስላይድ",
            carousel_thumb_cherries: "🍒 የቢታ ቼሪዎች",
            carousel_thumb_drying: "☀️ በፀሐይ ማድረቅ",
            carousel_thumb_wet_mill: "💧 እሸት መፈልፈያ",
            carousel_thumb_cupping: "🔬 የጥራት ላብራቶሪ",
            carousel_thumb_beans: "📦 አረንጓዴ ቡና",

            // Interactive Ethiopia Coffee Map
            map_section_title: "🗺️ የኢትዮጵያ ቡና መገኛዎች",
            map_section_sub: "በኢትዮጵያ ታዋቂ የቡና አብቃይ ክልሎች ውስጥ የሚገኙትን የሙለገ የግል ኦርጋኒክ እርሻዎች፣ የቡና ማጠቢያ ጣቢያዎች እና የኤክስፖርት ማዘጋጃ ማዕከሎችን ያስሱ።",
            map_filter_all: "🌐 ሁሉም ኦፕሬሽኖች",
            map_filter_estate: "🌿 የቢታ የግል እርሻ",
            map_filter_mills: "💧 የማጠቢያ ጣቢያዎች (10 ጣቢያዎች)",
            map_filter_hub: "🏢 አዲስ አበባ ዋና ማዕከል",
            map_filter_highland: "⛰️ ከፍተኛ ቦታዎች (>2,000ሜ)",
            map_filter_projects: "🏛️ የማህበረሰብ ፕሮጀክቶች (4)",
            map_flow_toggle: "🚚 የአቅርቦት መስመር",
            map_reset_zoom: "ካርታውን መልስ",
            map_metric_regions: "6 የቡና ክልሎች",
            map_metric_estate: "1 የግል እርሻ",
            map_metric_mills: "10 እሸት መፈልፈያዎች",
            map_metric_plants: "3 የኤክስፖርት ፋብሪካዎች",
            map_metric_elev: "1,600 – 2,350ሜ ከፍታ",
            weather_bar_title: "🌦️ የቡና መገኛዎች የቀጥታ የአየር ሁኔታ እና ማይክሮክላይሜት ባሮሜትር",
            weather_bar_sub: "በቢታ እርሻ እና በዋና ዋና የቡና ማጠቢያ ጣቢያዎች ወቅታዊ የሙቀት፣ እርጥበት እና የማድረቅ ሁኔታዎች",
            weather_flagship_bita: "ዋና የኦርጋኒክ እርሻ",
            weather_drying_optimal: "ለተነጠፉ የማድረቂያ አልጋዎች ምቹ ሁኔታ",
            weather_sync_btn: "አድስ",

            // Featured Farmer Carousel & Social Impact
            farmer_section_title: "🌱 የቡና አብቃዮች ድምፅ፦ የተመረጡ የአርሶ አደር ታሪኮች",
            farmer_section_sub: "ሙለገ ከአነስተኛ አርሶ አደሮች ጋር ያለውን አጋርነት፣ የተሻለ የገበያ ዋጋ ክፍያን፣ የንጹህ መጠጥ ውሃ እና የትምህርት ቤት ግንባታ ማህበራዊ ተፅእኖዎችን የሚያሳዩ ምስክርነቶች።",
            farmer_kpi_families_num: "3,200+",
            farmer_kpi_families_lbl: "የተደገፉ አርሶ አደር ቤተሰቦች",
            farmer_kpi_premium_num: "+30–35%",
            farmer_kpi_premium_lbl: "ከገበያ በላይ የቡና ዋጋ ድጎማ",
            farmer_kpi_csr_num: "4 ትምህርት ቤቶችና የውሃ ጉድጓዶች",
            farmer_kpi_csr_lbl: "የገጠር ማህበረሰብ CSR ፕሮጀክቶች",
            farmer_kpi_canopy_num: "100%",
            farmer_kpi_canopy_lbl: "የተጠበቀ የደን ጥላ ኦርጋኒክ ቡና",
            farmer_tab_kaffa: "🌿 ከፋ እና ቢታ እርሻ",
            farmer_tab_yirga: "🌸 ይርጋጨፌ (ኮንጋ)",
            farmer_tab_sidama: "🫐 ሲዳማ (ዶንጎራ)",
            farmer_tab_guji: "🍑 ጉጂ (ኡራጋ)",
            farmer_impact_label: "የሙለገ ማህበራዊና አካባቢያዊ ተፅዕኖ፦",

            // Community Infrastructure Projects
            projects_section_title: "🏛️ የማህበረሰብ ልማት ፕሮጀክቶች እና መሠረተ-ልማቶች",
            projects_section_sub: "በሙለገ ድጋፍ በአጋር የቡና አብቃይ ወረዳዎች ውስጥ የተገነቡ ትምህርት ቤቶች፣ የንጹህ መጠጥ ውሃ ጉድጓዶች እና የተፋሰስ ቧንቧዎች።",
            projects_filter_all: "🌐 ሁሉም ፕሮጀክቶች (4)",
            projects_filter_water: "💧 ንጹህ ውሃ እና ጉድጓዶች (2)",
            projects_filter_schools: "🏫 ትምህርት ቤቶች (2)",
            projects_view_details: "ዝርዝር መረጃ",
            projects_modal_close: "ዝጋ",
            projects_location_label: "ትክክለኛ አድራሻ፦",
            projects_coordinates_label: "የካርታ መገኛ (GPS)፦",
            projects_beneficiaries_label: "ተጠቃሚ ማህበረሰብ፦",
            projects_partner_farmer_label: "የተገናኘ አርሶ አደር፦",

            scroll_to_top: 'ወደ ላይ ውጣ'
        }
    };

    let currentLang = 'en';

    try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved === 'am' || saved === 'en') {
            currentLang = saved;
        }
    } catch (e) {
        // localStorage restricted or not available
    }

    function t(key, lang) {
        const l = lang || currentLang;
        if (DICTIONARY[l] && DICTIONARY[l][key] !== undefined) {
            return DICTIONARY[l][key];
        }
        if (DICTIONARY.en && DICTIONARY.en[key] !== undefined) {
            return DICTIONARY.en[key];
        }
        return null;
    }

    function updateDOM() {
        document.documentElement.lang = currentLang;
        if (document.body) {
            document.body.classList.toggle('lang-am', currentLang === 'am');
        }

        // Update all toggle buttons
        const toggles = document.querySelectorAll('#lang-toggle, .header-lang-toggle, [data-action="toggle-lang"]');
        toggles.forEach(btn => {
            const toggleTitle = t('lang_toggle_title') || 'Switch language';
            const toggleBtnText = t('lang_toggle_btn') || (currentLang === 'am' ? 'English' : 'አማርኛ');
            const toggleBadge = t('lang_badge') || (currentLang === 'am' ? 'EN' : 'AM');
            btn.setAttribute('aria-label', toggleTitle);
            btn.setAttribute('title', toggleTitle);
            btn.innerHTML = `<span class="lang-flag">🌐</span> <span class="lang-label">${toggleBtnText}</span> <span class="lang-pill">${toggleBadge}</span>`;
        });

        // Scroll to top button
        const scrollTopBtn = document.getElementById('scroll-to-top');
        if (scrollTopBtn) {
            const scrollText = t('scroll_to_top') || 'Scroll to top';
            scrollTopBtn.setAttribute('aria-label', scrollText);
            scrollTopBtn.setAttribute('title', scrollText);
        }

        // 1. Elements with explicit data-i18n attribute
        const i18nElements = document.querySelectorAll('[data-i18n]');
        i18nElements.forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (key) {
                const translation = t(key);
                if (translation !== null) {
                    if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
                        el.placeholder = translation;
                    } else {
                        el.textContent = translation;
                    }
                }
            }
        });

        // 2. Navigation items
        const navMap = [
            { path: 'index.html', key: 'nav_home' },
            { path: 'our-coffee.html', key: 'nav_coffee' },
            { path: 'leave.html', key: 'nav_leave' },
            { path: 'translate.html', key: 'nav_translit' },
            { path: 'hr-portal.html', key: 'nav_hr' },
            { path: 'attendance.html', key: 'nav_attendance' },
            { path: 'contact.html', key: 'nav_contact' }
        ];

        document.querySelectorAll('nav a').forEach(a => {
            const href = a.getAttribute('href');
            if (!href) return;
            const match = navMap.find(item => href.includes(item.path));
            if (match) {
                const navText = t(match.key);
                if (navText) a.textContent = navText;
            }
        });

        // 3. Header Hero Text depending on current page
        const headerH1 = document.querySelector('header h1');
        const headerP = document.querySelector('header .hero-content p') || document.querySelector('header p');
        const pathname = window.location.pathname;

        if (headerH1 && headerP) {
            if (pathname.includes('our-coffee.html')) {
                headerH1.textContent = t('hero_coffee_title');
                headerP.textContent = t('hero_coffee_sub');
            } else if (pathname.includes('leave.html')) {
                headerH1.textContent = t('hero_leave_title');
                headerP.textContent = t('hero_leave_sub');
            } else if (pathname.includes('translate.html')) {
                headerH1.textContent = t('hero_translit_title');
                headerP.textContent = t('hero_translit_sub');
            } else if (pathname.includes('hr-portal.html')) {
                headerH1.textContent = t('hero_hr_title');
                headerP.textContent = t('hero_hr_sub');
            } else if (pathname.includes('attendance.html')) {
                headerH1.textContent = t('hero_attendance_title');
                headerP.textContent = t('hero_attendance_sub');
            } else if (pathname.includes('contact.html')) {
                headerH1.textContent = t('hero_contact_title');
                headerP.textContent = t('hero_contact_sub');
            } else if (pathname.includes('id-card.html')) {
                headerH1.textContent = t('hero_idcard_title');
                headerP.textContent = t('hero_idcard_sub');
            } else {
                // Default landing page
                headerH1.textContent = t('hero_index_title');
                headerP.textContent = t('hero_index_sub');
            }
        }

        // 4. Landing Page Sections (index.html)
        const aboutH2 = document.querySelector('main .content-card:first-of-type h2');
        if (aboutH2 && (aboutH2.textContent.includes('About Mullege') || aboutH2.textContent.includes('ስለ ሙለገ'))) {
            aboutH2.textContent = t('about_title');
        }
        const aboutP = document.querySelector('main .content-card:first-of-type p');
        if (aboutP && (aboutP.textContent.includes('Mullege Coffee Exporter Plc is') || aboutP.textContent.includes('ሙለገ የቡና ላኪ'))) {
            aboutP.textContent = t('about_desc');
        }

        const quickLinksH2 = document.querySelector('main .content-card:nth-of-type(2) h2');
        if (quickLinksH2 && (quickLinksH2.textContent.includes('Quick Links') || quickLinksH2.textContent.includes('ፈጣን ማገናኛዎች'))) {
            quickLinksH2.textContent = t('quick_links_title');
        }

        // Landing Quick Link Cards
        const cardConfigs = [
            { href: 'our-coffee.html', title: 'ql_browse_title', sub: 'ql_browse_sub' },
            { href: 'leave.html', title: 'ql_leave_title', sub: 'ql_leave_sub' },
            { href: 'translate.html', title: 'ql_translit_title', sub: 'ql_translit_sub' },
            { href: 'hr-portal.html', title: 'ql_hr_title', sub: 'ql_hr_sub' },
            { href: 'attendance.html', title: 'ql_attendance_title', sub: 'ql_attendance_sub' },
            { href: 'contact.html', title: 'ql_contact_title', sub: 'ql_contact_sub' }
        ];

        document.querySelectorAll('.quick-link-card').forEach(card => {
            const href = card.getAttribute('href');
            if (!href) return;
            const match = cardConfigs.find(c => href.includes(c.href));
            if (match) {
                const h3 = card.querySelector('h3');
                const p = card.querySelector('p');
                if (h3) h3.textContent = t(match.title);
                if (p) p.textContent = t(match.sub);
            }
        });

        // 5. Our Coffee Cards
        if (pathname.includes('our-coffee.html')) {
            const coffeeH2 = document.querySelector('.content-card h2');
            if (coffeeH2) coffeeH2.textContent = t('coffee_sec_title');

            const coffeeItems = [
                { name: 'Yirgacheffe', titleKey: 'coffee_yirgacheffe', descKey: 'coffee_yirgacheffe_desc' },
                { name: 'Sidamo', titleKey: 'coffee_sidamo', descKey: 'coffee_sidamo_desc' },
                { name: 'Harrar', titleKey: 'coffee_harrar', descKey: 'coffee_harrar_desc' },
                { name: 'Limu', titleKey: 'coffee_limu', descKey: 'coffee_limu_desc' },
                { name: 'Guji', titleKey: 'coffee_guji', descKey: 'coffee_guji_desc' },
                { name: 'Kochere', titleKey: 'coffee_kochere', descKey: 'coffee_kochere_desc' }
            ];

            document.querySelectorAll('.coffee-card').forEach(card => {
                const h3 = card.querySelector('h3');
                const p = card.querySelector('p');
                if (!h3 || !p) return;
                const match = coffeeItems.find(item => h3.textContent.includes(item.name));
                if (match) {
                    h3.textContent = t(match.titleKey);
                    p.textContent = t(match.descKey);
                }
            });
        }

        // 6. Contact Page Form & Info
        if (pathname.includes('contact.html')) {
            const formH2 = document.querySelector('.contact-grid > section:first-child h2');
            if (formH2) formH2.textContent = t('contact_send_title');
            const infoH2 = document.querySelector('.contact-grid > section:last-child h2');
            if (infoH2) infoH2.textContent = t('contact_info_title');

            const sendBtn = document.querySelector('#contact-form button[type="submit"]');
            if (sendBtn) sendBtn.textContent = t('contact_btn_send');

            const nameLabel = document.querySelector('label[for="c-name"]');
            if (nameLabel) nameLabel.textContent = t('contact_name_label');
            const emailLabel = document.querySelector('label[for="c-email"]');
            if (emailLabel) emailLabel.textContent = t('contact_email_label');
            const msgLabel = document.querySelector('label[for="c-message"]');
            if (msgLabel) msgLabel.textContent = t('contact_msg_label');
        }

        // 7. Footer
        const footer = document.querySelector('footer');
        if (footer) {
            const copyEl = footer.querySelector('.mullege-footer-copyright');
            if (copyEl) {
                copyEl.textContent = t('footer_copyright');
            } else if (!footer.classList.contains('mullege-upgraded-footer')) {
                footer.textContent = t('footer_copyright');
            }
        }
    }

    function setLanguage(lang) {
        if (lang !== 'en' && lang !== 'am') return;
        currentLang = lang;
        try {
            localStorage.setItem(STORAGE_KEY, lang);
        } catch (e) {
            // storage error handled
        }
        updateDOM();
        window.dispatchEvent(new CustomEvent('mullege_lang_change', { detail: { lang } }));
    }

    function toggleLanguage() {
        const nextLang = currentLang === 'en' ? 'am' : 'en';
        setLanguage(nextLang);
    }

    function mountHeaderToggle() {
        const header = document.querySelector('header');
        let toggle = document.getElementById('lang-toggle');

        if (!header) {
            if (!toggle && document.body) {
                toggle = document.createElement('button');
                toggle.id = 'lang-toggle';
                toggle.type = 'button';
                toggle.className = 'header-lang-toggle fixed-lang-toggle';
                document.body.appendChild(toggle);
            }
        } else {
            if (!toggle) {
                toggle = document.createElement('button');
                toggle.id = 'lang-toggle';
                toggle.type = 'button';
                toggle.className = 'header-lang-toggle';
                header.insertBefore(toggle, header.firstChild);
            }
        }

        if (toggle && toggle.dataset.bound !== 'true') {
            toggle.addEventListener('click', function (e) {
                e.preventDefault();
                toggleLanguage();
            });
            toggle.dataset.bound = 'true';
        }

        updateDOM();
    }

    // Initialize as soon as DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', mountHeaderToggle, { once: true });
    } else {
        mountHeaderToggle();
    }

    return {
        getLanguage: () => currentLang,
        setLanguage: setLanguage,
        toggleLanguage: toggleLanguage,
        t: t,
        updateDOM: updateDOM,
        mountHeaderToggle: mountHeaderToggle
    };
}));
