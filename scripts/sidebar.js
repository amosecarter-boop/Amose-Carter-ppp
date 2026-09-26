/**
 * Mullege Coffee Exporter Plc - Comprehensive Reusable Staff Sidebar Component
 * 
 * Features:
 * - Recently Used Section: Automatically tracks and displays the last three tools accessed by the user.
 * - Real-time Search & Filter across all tools and tabs.
 * - Staff Productivity Utilities (Transliterator, Leave Calculator, Attendance Tracker).
 * - HR & Workforce Operations (Dashboard, Employees, Add/Edit, ID Cards, Departments, Performance, Leave, Payroll, Inquiries).
 * - Coffee & Supply Chain (Origins Map, Pipeline, Flavor Radar, Catalog).
 * - Company & Public Portals (Main Landing, Headquarters Contact, Switch Account).
 * - Zero-reload in-page tab switching and persistent widescreen pin mode.
 */

(function (root, factory) {
    if (typeof module === 'object' && module.exports) {
        module.exports = factory();
    } else {
        root.MullegeSidebar = factory();
    }
}(typeof self !== 'undefined' ? self : this, function () {
    'use strict';

    const STORAGE_PIN_KEY = 'mullege_sidebar_pinned';

    const KNOWN_TOOLS = {
        'translate': { id: 'translate', name: 'Name Transliterator', icon: '🔤', url: 'translate.html', badge: 'Amh ↔ Eng', desc: 'Ge\'ez name transliteration' },
        'leave': { id: 'leave', name: 'Leave Calculator', icon: '🧮', url: 'leave.html', badge: 'Ethiopian FY', desc: 'Fiscal year entitlements' },
        'attendance': { id: 'attendance', name: 'Attendance Tracker', icon: '📅', url: 'attendance.html', badge: 'Live Punch', desc: 'Daily punch logs' },
        'attendance-daily': { id: 'attendance-daily', name: 'Daily Register', icon: '🗓️', url: 'attendance.html?tab=daily', badge: 'Register', desc: 'Daily attendance table', attTab: 'daily' },
        'attendance-monthly': { id: 'attendance-monthly', name: 'Monthly Summary', icon: '📊', url: 'attendance.html?tab=monthly', badge: 'Summary', desc: 'Monthly attendance rates', attTab: 'monthly' },
        'attendance-leave': { id: 'attendance-leave', name: 'Leave Balances', icon: '🌿', url: 'attendance.html?tab=leave-balance', badge: 'Balances', desc: 'Staff leave balances', attTab: 'leave-balance' },
        'attendance-reports': { id: 'attendance-reports', name: 'Attendance Reports', icon: '📋', url: 'attendance.html?tab=reports', badge: 'Reports', desc: 'Excel report exports', attTab: 'reports' },
        'hr-dashboard': { id: 'hr-dashboard', name: 'Executive Dashboard', icon: '📊', url: 'hr-portal.html?tab=dashboard', badge: 'Overview', desc: 'Headcount & metrics', hrTab: 'dashboard' },
        'hr-employees': { id: 'hr-employees', name: 'Employee Directory', icon: '👥', url: 'hr-portal.html?tab=employees', badge: 'Directory', desc: 'Search employee list', hrTab: 'employees' },
        'hr-add-edit': { id: 'hr-add-edit', name: 'Add / Edit Employee', icon: '✏️', url: 'hr-portal.html?tab=add-edit', badge: 'Form', desc: 'Staff registration form', hrTab: 'add-edit' },
        'id-card': { id: 'id-card', name: 'ID Card Studio', icon: '🪪', url: 'id-card.html', badge: 'CR80 Print', desc: 'Badge printing studio' },
        'hr-departments': { id: 'hr-departments', name: 'Department Registry', icon: '🏢', url: 'hr-portal.html?tab=departments', badge: 'Units', desc: 'Company department list', hrTab: 'departments' },
        'hr-performance': { id: 'hr-performance', name: 'Performance Appraisals', icon: '⭐', url: 'hr-portal.html?tab=performance', badge: 'Reviews', desc: 'Staff review evaluations', hrTab: 'performance' },
        'hr-leave-requests': { id: 'hr-leave-requests', name: 'Leave Requests', icon: '🌿', url: 'hr-portal.html?tab=leave-requests', badge: 'Workflow', desc: 'Leave approvals workflow', hrTab: 'leave-requests' },
        'hr-payroll': { id: 'hr-payroll', name: 'Payroll & Salaries', icon: '💰', url: 'hr-portal.html?tab=payroll', badge: 'Salaries', desc: 'Net pay & payroll table', hrTab: 'payroll' },
        'hr-inquiries': { id: 'hr-inquiries', name: 'Internal Staff Inquiries', icon: '📩', url: 'hr-portal.html?tab=inquiries', badge: 'Tickets', desc: 'Internal staff messages', hrTab: 'inquiries' },
        'hr-company': { id: 'hr-company', name: 'History & Certifications', icon: '🏛️', url: 'hr-portal.html?tab=company', badge: 'Heritage', desc: 'Est. 1953 & verified certs', hrTab: 'company' },
        'coffee-map': { id: 'coffee-map', name: 'Coffee Origins Map', icon: '🗺️', url: 'index.html#coffee-origins-map-section', badge: 'Origins', desc: 'Interactive estate map' },
        'supply-chain': { id: 'supply-chain', name: 'Supply Chain Pipeline', icon: '🌱', url: 'index.html#supply-chain-pipeline-section', badge: 'Pipeline', desc: 'Farm to export journey' },
        'flavor-radar': { id: 'flavor-radar', name: 'Terroir Flavor Radar', icon: '☕', url: 'index.html#coffee-terroir-radar-section', badge: 'Cupping', desc: 'SCA cupping scores' },
        'coffee-catalog': { id: 'coffee-catalog', name: 'Coffee Catalog', icon: '📦', url: 'our-coffee.html', badge: 'Catalog', desc: 'Green bean offerings' },
        'company-history': { id: 'company-history', name: 'History & Certifications', icon: '🏛️', url: 'company-history.html', badge: 'Heritage', desc: '70+ years & 8 audited certs' }
    };

    function getCurrentPage() {
        const path = window.location.pathname;
        const page = path.split('/').pop() || 'index.html';
        return page.toLowerCase();
    }

    function getCurrentTab() {
        return new URLSearchParams(window.location.search).get('tab') || '';
    }

    function getRecentToolIds(username) {
        try {
            const key = 'mullege_recent_tools_' + (username || 'default');
            const raw = localStorage.getItem(key);
            if (raw) {
                const list = JSON.parse(raw);
                if (Array.isArray(list) && list.length > 0) {
                    const valid = list.filter(id => KNOWN_TOOLS[id]);
                    if (valid.length > 0) return valid;
                }
            }
        } catch (e) {}
        // Default seed of top three tools if user has no recorded history yet
        return ['translate', 'leave', 'attendance'];
    }

    function recordToolAccess(username, toolId) {
        if (!toolId || !KNOWN_TOOLS[toolId]) return;
        try {
            const key = 'mullege_recent_tools_' + (username || 'default');
            let list = getRecentToolIds(username);
            list = list.filter(id => id !== toolId);
            list.unshift(toolId);
            if (list.length > 8) list = list.slice(0, 8);
            localStorage.setItem(key, JSON.stringify(list));
        } catch (e) {}
    }

    function detectCurrentToolId() {
        const page = getCurrentPage();
        const tab = getCurrentTab();

        if (page === 'translate.html') return 'translate';
        if (page === 'leave.html') return 'leave';
        if (page === 'attendance.html') {
            if (tab === 'daily') return 'attendance-daily';
            if (tab === 'monthly') return 'attendance-monthly';
            if (tab === 'leave-balance') return 'attendance-leave';
            if (tab === 'reports') return 'attendance-reports';
            return 'attendance';
        }
        if (page === 'id-card.html') return 'id-card';
        if (page === 'hr-portal.html') {
            if (tab === 'employees') return 'hr-employees';
            if (tab === 'add-edit') return 'hr-add-edit';
            if (tab === 'id-cards') return 'id-card';
            if (tab === 'departments') return 'hr-departments';
            if (tab === 'performance') return 'hr-performance';
            if (tab === 'leave-requests') return 'hr-leave-requests';
            if (tab === 'payroll') return 'hr-payroll';
            if (tab === 'inquiries') return 'hr-inquiries';
            if (tab === 'company') return 'hr-company';
            return 'hr-dashboard';
        }
        if (page === 'our-coffee.html') return 'coffee-catalog';
        if (page === 'company-history.html') return 'company-history';
        return null;
    }

    const Sidebar = {
        init() {
            // Only initialize if user is logged in
            if (!window.Auth) return;
            const user = window.Auth.getUser();
            if (!user) return;

            const role = window.Auth.getRole() || { label: 'Staff', color: '#1565c0' };
            const currentPage = getCurrentPage();
            const currentTab = getCurrentTab();

            // Track current tool if user is on a tool page
            const currentToolId = detectCurrentToolId();
            if (currentToolId) {
                recordToolAccess(user.username, currentToolId);
            }

            // Inject Sidebar CSS if not already present
            this.injectStyles();

            // Remove existing sidebar and trigger if any
            const existingSidebar = document.getElementById('mullege-staff-sidebar');
            if (existingSidebar) existingSidebar.remove();

            const existingTrigger = document.getElementById('sidebar-floating-toggle');
            if (existingTrigger) existingTrigger.remove();

            // Build Sidebar HTML
            const sidebar = document.createElement('aside');
            sidebar.id = 'mullege-staff-sidebar';
            sidebar.className = 'mullege-sidebar';
            sidebar.setAttribute('aria-label', 'Staff Tools Command Center');

            const isPinned = localStorage.getItem(STORAGE_PIN_KEY) === 'true';
            if (isPinned && window.innerWidth >= 1200) {
                sidebar.classList.add('pinned');
                document.body.classList.add('sidebar-is-pinned');
            }

            const canIDCards = role.canIDCards || user.role === 'admin' || user.role === 'hr';
            const canEdit = role.canEdit || user.role === 'admin' || user.role === 'hr';

            sidebar.innerHTML = `
                <div class="sidebar-header">
                    <div class="sidebar-brand">
                        <img src="images/mullege-company-logo.svg" alt="Mullege Coffee Logo" class="sidebar-logo" width="38" height="38" referrerPolicy="no-referrer">
                        <div class="sidebar-brand-text">
                            <span class="sidebar-title">Mullege Staff Tools</span>
                            <span class="sidebar-sub">Operations Command Center</span>
                        </div>
                    </div>
                    <button type="button" class="sidebar-close-btn" id="sidebar-close-btn" aria-label="Close sidebar">✕</button>
                </div>

                <div class="sidebar-user-card">
                    <div class="sidebar-avatar" style="background:${role.color || '#1565c0'}">${user.initial || user.name.charAt(0)}</div>
                    <div class="sidebar-user-meta">
                        <div class="sidebar-user-name" title="${user.name}">${user.name}</div>
                        <div class="sidebar-role-pill" style="color:${role.color};border-color:${role.border || '#cbd5e1'};background:${role.bg || '#f1f5f9'}">${role.label || 'Staff'}</div>
                    </div>
                </div>

                <div class="sidebar-search-container">
                    <div class="sidebar-search-inner">
                        <span class="sidebar-search-icon">🔍</span>
                        <input type="text" id="sidebar-search-input" class="sidebar-search-input" placeholder="Search all tools &amp; tabs..." autocomplete="off">
                        <button type="button" id="sidebar-search-clear" class="sidebar-search-clear" style="display:none">✕</button>
                    </div>
                </div>

                <div class="sidebar-nav-scroll" id="sidebar-nav-scroll">
                    <!-- RECENTLY USED SECTION (Tracks last 3 accessed tools) -->
                    <div class="sidebar-section-group sidebar-recent-group" data-group="recent" id="sidebar-recent-group">
                        <div class="sidebar-section-label" style="display:flex;align-items:center;justify-content:space-between">
                            <span style="display:inline-flex;align-items:center;gap:6px">
                                <span>🕒</span>
                                <span>Recently Used</span>
                            </span>
                            <span class="sidebar-recent-pill">Last 3</span>
                        </div>
                        <ul class="sidebar-nav-list" id="sidebar-recent-list">
                            <!-- Populated dynamically by renderRecentSection() -->
                        </ul>
                    </div>

                    <!-- SECTION 1: CORE STAFF UTILITIES -->
                    <div class="sidebar-section-group" data-group="utilities">
                        <div class="sidebar-section-label">Staff Productivity Utilities</div>
                        <ul class="sidebar-nav-list">
                            <li data-search="name transliterator amharic english geez spelling convert text">
                                <a href="translate.html" data-tool-id="translate" class="sidebar-nav-link ${currentPage === 'translate.html' ? 'active' : ''}">
                                    <span class="sidebar-icon">🔤</span>
                                    <span class="sidebar-link-text">Name Transliterator</span>
                                    <span class="sidebar-badge">Amh ↔ Eng</span>
                                </a>
                            </li>
                            <li data-search="leave calculator annual leave ethiopian calendar fiscal year entitlement days">
                                <a href="leave.html" data-tool-id="leave" class="sidebar-nav-link ${currentPage === 'leave.html' ? 'active' : ''}">
                                    <span class="sidebar-icon">🧮</span>
                                    <span class="sidebar-link-text">Leave Calculator</span>
                                    <span class="sidebar-badge">Ethiopian FY</span>
                                </a>
                            </li>
                            <li data-search="attendance tracker daily punch checkin checkout clockin time">
                                <a href="attendance.html" data-tool-id="attendance" class="sidebar-nav-link ${currentPage === 'attendance.html' && (!currentTab || currentTab === 'daily') ? 'active' : ''}">
                                    <span class="sidebar-icon">📅</span>
                                    <span class="sidebar-link-text">Attendance Tracker</span>
                                    <span class="sidebar-badge">Live Punch</span>
                                </a>
                                <ul class="sidebar-subnav-list">
                                    <li data-search="daily register punch attendance mark present absent late">
                                        <a href="attendance.html?tab=daily" data-tool-id="attendance-daily" data-att-tab="daily" class="sidebar-subnav-link ${currentPage === 'attendance.html' && currentTab === 'daily' ? 'active' : ''}">
                                            <span class="sidebar-sub-bullet">•</span>
                                            <span>Daily Register</span>
                                        </a>
                                    </li>
                                    <li data-search="monthly summary attendance statistics rates percentage">
                                        <a href="attendance.html?tab=monthly" data-tool-id="attendance-monthly" data-att-tab="monthly" class="sidebar-subnav-link ${currentPage === 'attendance.html' && currentTab === 'monthly' ? 'active' : ''}">
                                            <span class="sidebar-sub-bullet">•</span>
                                            <span>Monthly Summary</span>
                                        </a>
                                    </li>
                                    <li data-search="leave balance attendance days remaining used">
                                        <a href="attendance.html?tab=leave-balance" data-tool-id="attendance-leave" data-att-tab="leave-balance" class="sidebar-subnav-link ${currentPage === 'attendance.html' && currentTab === 'leave-balance' ? 'active' : ''}">
                                            <span class="sidebar-sub-bullet">•</span>
                                            <span>Leave Balances</span>
                                        </a>
                                    </li>
                                    <li data-search="attendance reports export excel csv records download">
                                        <a href="attendance.html?tab=reports" data-tool-id="attendance-reports" data-att-tab="reports" class="sidebar-subnav-link ${currentPage === 'attendance.html' && currentTab === 'reports' ? 'active' : ''}">
                                            <span class="sidebar-sub-bullet">•</span>
                                            <span>Attendance Reports</span>
                                        </a>
                                    </li>
                                </ul>
                            </li>
                        </ul>
                    </div>

                    <!-- SECTION 2: HR & WORKFORCE OPERATIONS -->
                    <div class="sidebar-section-group" data-group="hr">
                        <div class="sidebar-section-label">HR &amp; Workforce Operations</div>
                        <ul class="sidebar-nav-list">
                            <li data-search="hr portal dashboard staff overview metrics headcount chart">
                                <a href="hr-portal.html?tab=dashboard" data-tool-id="hr-dashboard" data-hr-tab="dashboard" class="sidebar-nav-link ${currentPage === 'hr-portal.html' && (!currentTab || currentTab === 'dashboard') ? 'active' : ''}">
                                    <span class="sidebar-icon">📊</span>
                                    <span class="sidebar-link-text">Executive Dashboard</span>
                                    <span class="sidebar-badge-role">Overview</span>
                                </a>
                            </li>
                            <li data-search="employee directory staff list personnel search filter">
                                <a href="hr-portal.html?tab=employees" data-tool-id="hr-employees" data-hr-tab="employees" class="sidebar-nav-link ${currentPage === 'hr-portal.html' && currentTab === 'employees' ? 'active' : ''}">
                                    <span class="sidebar-icon">👥</span>
                                    <span class="sidebar-link-text">Employee Directory</span>
                                    <span class="sidebar-badge">Directory</span>
                                </a>
                            </li>
                            ${canEdit ? `
                            <li data-search="add new employee edit modify update staff member form">
                                <a href="hr-portal.html?tab=add-edit" data-tool-id="hr-add-edit" data-hr-tab="add-edit" class="sidebar-nav-link ${currentPage === 'hr-portal.html' && currentTab === 'add-edit' ? 'active' : ''}">
                                    <span class="sidebar-icon">✏️</span>
                                    <span class="sidebar-link-text">Add / Edit Employee</span>
                                    <span class="sidebar-badge">Form</span>
                                </a>
                            </li>` : ''}
                            ${canIDCards ? `
                            <li data-search="id cards badge generator cr80 print barcode export studio">
                                <a href="id-card.html" data-tool-id="id-card" class="sidebar-nav-link ${currentPage === 'id-card.html' ? 'active' : ''}">
                                    <span class="sidebar-icon">🪪</span>
                                    <span class="sidebar-link-text">ID Card Studio</span>
                                    <span class="sidebar-badge">CR80 Print</span>
                                </a>
                            </li>` : ''}
                            <li data-search="departments registry division units logistics cupping finance">
                                <a href="hr-portal.html?tab=departments" data-tool-id="hr-departments" data-hr-tab="departments" class="sidebar-nav-link ${currentPage === 'hr-portal.html' && currentTab === 'departments' ? 'active' : ''}">
                                    <span class="sidebar-icon">🏢</span>
                                    <span class="sidebar-link-text">Department Registry</span>
                                    <span class="sidebar-badge">Units</span>
                                </a>
                            </li>
                            <li data-search="performance reviews evaluations appraisal ratings scores">
                                <a href="hr-portal.html?tab=performance" data-tool-id="hr-performance" data-hr-tab="performance" class="sidebar-nav-link ${currentPage === 'hr-portal.html' && currentTab === 'performance' ? 'active' : ''}">
                                    <span class="sidebar-icon">⭐</span>
                                    <span class="sidebar-link-text">Performance Appraisals</span>
                                    <span class="sidebar-badge">Reviews</span>
                                </a>
                            </li>
                            <li data-search="leave requests approval workflow pending approved rejected vacation sick">
                                <a href="hr-portal.html?tab=leave-requests" data-tool-id="hr-leave-requests" data-hr-tab="leave-requests" class="sidebar-nav-link ${currentPage === 'hr-portal.html' && currentTab === 'leave-requests' ? 'active' : ''}">
                                    <span class="sidebar-icon">🌿</span>
                                    <span class="sidebar-link-text">Leave Requests &amp; Approvals</span>
                                    <span class="sidebar-badge">Workflow</span>
                                </a>
                            </li>
                            <li data-search="payroll compensation salaries allowances tax net pay finance">
                                <a href="hr-portal.html?tab=payroll" data-tool-id="hr-payroll" data-hr-tab="payroll" class="sidebar-nav-link ${currentPage === 'hr-portal.html' && currentTab === 'payroll' ? 'active' : ''}">
                                    <span class="sidebar-icon">💰</span>
                                    <span class="sidebar-link-text">Payroll &amp; Compensation</span>
                                    <span class="sidebar-badge">Salaries</span>
                                </a>
                            </li>
                            <li data-search="staff inquiries messages support tickets internal feedback">
                                <a href="hr-portal.html?tab=inquiries" data-tool-id="hr-inquiries" data-hr-tab="inquiries" class="sidebar-nav-link ${currentPage === 'hr-portal.html' && currentTab === 'inquiries' ? 'active' : ''}">
                                    <span class="sidebar-icon">📩</span>
                                    <span class="sidebar-link-text">Internal Staff Inquiries</span>
                                    <span class="sidebar-badge">Support</span>
                                </a>
                            </li>
                            <li data-search="company history certifications official heritage 1953 awel flo rainforest usda iso fairtrade ecta">
                                <a href="hr-portal.html?tab=company" data-tool-id="hr-company" data-hr-tab="company" class="sidebar-nav-link ${currentPage === 'hr-portal.html' && currentTab === 'company' ? 'active' : ''}">
                                    <span class="sidebar-icon">🏛️</span>
                                    <span class="sidebar-link-text">History &amp; Certifications</span>
                                    <span class="sidebar-badge">Heritage</span>
                                </a>
                            </li>
                        </ul>
                    </div>

                    <!-- SECTION 3: COFFEE SUPPLY CHAIN & OPERATIONS -->
                    <div class="sidebar-section-group" data-group="coffee">
                        <div class="sidebar-section-label">Coffee Supply Chain &amp; Quality</div>
                        <ul class="sidebar-nav-list">
                            <li data-search="coffee origins map interactive zones yirgacheffe sidamo bita limu guji">
                                <a href="index.html#coffee-origins-map-section" data-tool-id="coffee-map" class="sidebar-nav-link">
                                    <span class="sidebar-icon">🗺️</span>
                                    <span class="sidebar-link-text">Coffee Origins Map</span>
                                    <span class="sidebar-badge">Interactive</span>
                                </a>
                            </li>
                            <li data-search="supply chain journey pipeline farm washing processing mill addis export">
                                <a href="index.html#supply-chain-pipeline-section" data-tool-id="supply-chain" class="sidebar-nav-link">
                                    <span class="sidebar-icon">🌱</span>
                                    <span class="sidebar-link-text">Supply Chain Pipeline</span>
                                    <span class="sidebar-badge">Journey</span>
                                </a>
                            </li>
                            <li data-search="terroir flavor radar cupping sensory sca scores acidity floral citrus">
                                <a href="index.html#coffee-terroir-radar-section" data-tool-id="flavor-radar" class="sidebar-nav-link">
                                    <span class="sidebar-icon">☕</span>
                                    <span class="sidebar-link-text">Terroir Flavor Radar</span>
                                    <span class="sidebar-badge">SCA Cupping</span>
                                </a>
                            </li>
                            <li data-search="our coffee catalog green beans specialty yirgacheffe sidamo harrar guji">
                                <a href="our-coffee.html" data-tool-id="coffee-catalog" class="sidebar-nav-link ${currentPage === 'our-coffee.html' ? 'active' : ''}">
                                    <span class="sidebar-icon">📦</span>
                                    <span class="sidebar-link-text">Coffee Catalog</span>
                                    <span class="sidebar-badge">Export Beans</span>
                                </a>
                            </li>
                            <li data-search="company history certifications audited usda organic rainforest fairtrade 1953 awel heritage">
                                <a href="company-history.html" data-tool-id="company-history" class="sidebar-nav-link ${currentPage === 'company-history.html' ? 'active' : ''}">
                                    <span class="sidebar-icon">🏛️</span>
                                    <span class="sidebar-link-text">History &amp; Certifications</span>
                                    <span class="sidebar-badge">70+ Years</span>
                                </a>
                            </li>
                        </ul>
                    </div>

                    <!-- SECTION 4: COMPANY & PUBLIC NAVIGATION -->
                    <div class="sidebar-section-group" data-group="public">
                        <div class="sidebar-section-label">Company &amp; Public Portals</div>
                        <ul class="sidebar-nav-list">
                            <li data-search="main website home landing page mullege plc showcase">
                                <a href="index.html" class="sidebar-nav-link ${currentPage === 'index.html' ? 'active' : ''}">
                                    <span class="sidebar-icon">🏠</span>
                                    <span class="sidebar-link-text">Main Landing Page</span>
                                </a>
                            </li>
                            <li data-search="contact headquarters addis ababa bolte office phone email map">
                                <a href="contact.html" class="sidebar-nav-link ${currentPage === 'contact.html' ? 'active' : ''}">
                                    <span class="sidebar-icon">✉️</span>
                                    <span class="sidebar-link-text">Contact Headquarters</span>
                                </a>
                            </li>
                            <li data-search="login switch user sign in authenticate change account">
                                <a href="login.html" class="sidebar-nav-link ${currentPage === 'login.html' ? 'active' : ''}">
                                    <span class="sidebar-icon">🔐</span>
                                    <span class="sidebar-link-text">Staff Account / Switch User</span>
                                </a>
                            </li>
                        </ul>
                    </div>

                    <!-- Search empty state -->
                    <div id="sidebar-search-empty" class="sidebar-search-empty" style="display:none">
                        <span>🔍</span>
                        <p>No matching links or tools found</p>
                    </div>
                </div>

                <div class="sidebar-footer">
                    <button type="button" class="sidebar-pin-btn" id="sidebar-pin-btn" title="Toggle Sidebar Pin Mode">
                        <span class="pin-icon">${isPinned ? '📌' : '📍'}</span>
                        <span class="pin-text">${isPinned ? 'Unpin Sidebar' : 'Pin to Screen'}</span>
                    </button>
                    <button type="button" class="sidebar-logout-btn" id="sidebar-logout-btn" title="Sign out of Staff Session">
                        <span>⏻</span>
                        <span>Sign Out</span>
                    </button>
                </div>
            `;

            // Create Backdrop overlay for drawer mode
            const backdrop = document.createElement('div');
            backdrop.id = 'sidebar-backdrop';
            backdrop.className = 'sidebar-backdrop';
            backdrop.setAttribute('aria-hidden', 'true');

            // Create Floating Trigger Button
            const trigger = document.createElement('button');
            trigger.id = 'sidebar-floating-toggle';
            trigger.className = 'sidebar-floating-toggle';
            trigger.setAttribute('aria-label', 'Open Staff Tools Sidebar');
            trigger.setAttribute('title', 'Open Staff Tools (Recently Used, Transliterator, Leave Calc, Attendance, HR)');
            trigger.innerHTML = `
                <span class="toggle-icon">☰</span>
                <span class="toggle-label">Staff Tools</span>
                <span class="toggle-status-dot"></span>
            `;

            document.body.appendChild(sidebar);
            document.body.appendChild(backdrop);
            document.body.appendChild(trigger);

            // Bind Event Listeners
            const openSidebar = () => {
                sidebar.classList.add('open');
                backdrop.classList.add('visible');
                document.body.classList.add('sidebar-is-open');
                // Focus search input on open
                setTimeout(() => {
                    const searchInput = document.getElementById('sidebar-search-input');
                    if (searchInput && window.innerWidth >= 768) searchInput.focus();
                }, 200);
            };

            const closeSidebar = () => {
                sidebar.classList.remove('open');
                backdrop.classList.remove('visible');
                document.body.classList.remove('sidebar-is-open');
            };

            trigger.addEventListener('click', openSidebar);
            document.getElementById('sidebar-close-btn')?.addEventListener('click', closeSidebar);
            backdrop.addEventListener('click', closeSidebar);

            // Render Recently Used Section (Last 3 Tools)
            const renderRecentSection = () => {
                const recentListEl = document.getElementById('sidebar-recent-list');
                const recentGroupEl = document.getElementById('sidebar-recent-group');
                if (!recentListEl || !recentGroupEl) return;

                const recentIds = getRecentToolIds(user.username).slice(0, 3);
                if (recentIds.length === 0) {
                    recentGroupEl.style.display = 'none';
                    return;
                }

                recentGroupEl.style.display = '';
                const currentActiveToolId = detectCurrentToolId();

                recentListEl.innerHTML = recentIds.map(id => {
                    const tool = KNOWN_TOOLS[id];
                    if (!tool) return '';
                    const isActive = currentActiveToolId === id;
                    const hrTabAttr = tool.hrTab ? `data-hr-tab="${tool.hrTab}"` : '';
                    const attTabAttr = tool.attTab ? `data-att-tab="${tool.attTab}"` : '';

                    return `
                        <li data-search="${tool.name.toLowerCase()} ${tool.badge || ''} recent">
                            <a href="${tool.url}" data-tool-id="${tool.id}" ${hrTabAttr} ${attTabAttr} class="sidebar-recent-link ${isActive ? 'active' : ''}" title="${tool.desc || tool.name}">
                                <span class="sidebar-icon">${tool.icon}</span>
                                <span class="sidebar-link-text">${tool.name}</span>
                                <span class="sidebar-badge">${tool.badge || 'Recent'}</span>
                                <span class="sidebar-recent-dot" title="Recently Accessed"></span>
                            </a>
                        </li>
                    `;
                }).join('');

                // Bind click handler for newly rendered recent items
                recentListEl.querySelectorAll('a[data-tool-id]').forEach(link => {
                    link.addEventListener('click', (e) => {
                        const toolId = link.getAttribute('data-tool-id');
                        const hrTab = link.getAttribute('data-hr-tab');
                        const attTab = link.getAttribute('data-att-tab');

                        recordToolAccess(user.username, toolId);

                        // In-page tab switching if applicable
                        if (hrTab && currentPage === 'hr-portal.html' && typeof window.switchHRTab === 'function') {
                            e.preventDefault();
                            if (window.MullegePageTransition) window.MullegePageTransition.flash('Switching Portal Section…', 340);
                            window.switchHRTab(hrTab);
                            if (!sidebar.classList.contains('pinned')) closeSidebar();
                            renderRecentSection();
                            return;
                        }

                        if (attTab && currentPage === 'attendance.html' && typeof window.switchAttTab === 'function') {
                            e.preventDefault();
                            if (window.MullegePageTransition) window.MullegePageTransition.flash('Switching Attendance View…', 340);
                            window.switchAttTab(attTab);
                            if (!sidebar.classList.contains('pinned')) closeSidebar();
                            renderRecentSection();
                            return;
                        }

                        renderRecentSection();
                    });
                });
            };

            // Initial render of Recently Used section
            renderRecentSection();

            // Track tool access when clicking ANY tool link inside the sidebar
            sidebar.querySelectorAll('a[data-tool-id]').forEach(link => {
                link.addEventListener('click', () => {
                    const toolId = link.getAttribute('data-tool-id');
                    recordToolAccess(user.username, toolId);
                    renderRecentSection();
                });
            });

            // Search & Filter Logic
            const searchInput = document.getElementById('sidebar-search-input');
            const searchClear = document.getElementById('sidebar-search-clear');
            const searchEmpty = document.getElementById('sidebar-search-empty');
            const allItems = sidebar.querySelectorAll('.sidebar-nav-list li[data-search]');
            const sectionGroups = sidebar.querySelectorAll('.sidebar-section-group');

            if (searchInput) {
                searchInput.addEventListener('input', (e) => {
                    const query = e.target.value.toLowerCase().trim();
                    searchClear.style.display = query ? 'block' : 'none';

                    let totalVisible = 0;
                    allItems.forEach(item => {
                        const keywords = (item.getAttribute('data-search') || '') + ' ' + item.textContent.toLowerCase();
                        const matches = !query || keywords.includes(query);
                        item.style.display = matches ? '' : 'none';
                        if (matches) totalVisible++;
                    });

                    // Hide empty section groups
                    sectionGroups.forEach(grp => {
                        const visibleChildren = grp.querySelectorAll('.sidebar-nav-list > li:not([style*="display: none"])');
                        grp.style.display = visibleChildren.length > 0 ? '' : 'none';
                    });

                    if (searchEmpty) {
                        searchEmpty.style.display = totalVisible === 0 ? 'block' : 'none';
                    }
                });

                searchClear?.addEventListener('click', () => {
                    searchInput.value = '';
                    searchInput.dispatchEvent(new Event('input'));
                    searchInput.focus();
                });
            }

            // In-page Tab Switching for HR Portal
            sidebar.querySelectorAll('[data-hr-tab]').forEach(link => {
                link.addEventListener('click', (e) => {
                    const tabId = link.getAttribute('data-hr-tab');
                    if (currentPage === 'hr-portal.html' && typeof window.switchHRTab === 'function') {
                        e.preventDefault();
                        if (window.MullegePageTransition) window.MullegePageTransition.flash('Switching Portal Section…', 340);
                        window.switchHRTab(tabId);
                        sidebar.querySelectorAll('.sidebar-nav-link').forEach(l => l.classList.remove('active'));
                        link.classList.add('active');
                        if (!sidebar.classList.contains('pinned')) {
                            closeSidebar();
                        }
                    }
                });
            });

            // In-page Tab Switching for Attendance Tracker
            sidebar.querySelectorAll('[data-att-tab]').forEach(link => {
                link.addEventListener('click', (e) => {
                    const tabId = link.getAttribute('data-att-tab');
                    if (currentPage === 'attendance.html' && typeof window.switchAttTab === 'function') {
                        e.preventDefault();
                        if (window.MullegePageTransition) window.MullegePageTransition.flash('Switching Attendance View…', 340);
                        window.switchAttTab(tabId);
                        sidebar.querySelectorAll('.sidebar-subnav-link').forEach(l => l.classList.remove('active'));
                        link.classList.add('active');
                        if (!sidebar.classList.contains('pinned')) {
                            closeSidebar();
                        }
                    }
                });
            });

            // Pin toggle
            document.getElementById('sidebar-pin-btn')?.addEventListener('click', () => {
                const currentlyPinned = sidebar.classList.contains('pinned');
                if (currentlyPinned) {
                    sidebar.classList.remove('pinned');
                    document.body.classList.remove('sidebar-is-pinned');
                    localStorage.setItem(STORAGE_PIN_KEY, 'false');
                    const pinBtn = document.getElementById('sidebar-pin-btn');
                    if (pinBtn) pinBtn.innerHTML = '<span class="pin-icon">📍</span><span class="pin-text">Pin to Screen</span>';
                } else {
                    sidebar.classList.add('pinned');
                    document.body.classList.add('sidebar-is-pinned');
                    localStorage.setItem(STORAGE_PIN_KEY, 'true');
                    const pinBtn = document.getElementById('sidebar-pin-btn');
                    if (pinBtn) pinBtn.innerHTML = '<span class="pin-icon">📌</span><span class="pin-text">Unpin Sidebar</span>';
                    closeSidebar();
                }
            });

            // Logout
            document.getElementById('sidebar-logout-btn')?.addEventListener('click', () => {
                window.Auth.logout();
            });

            // Keyboard escape to close
            document.addEventListener('keydown', (e) => {
                if (e.key === 'Escape' && sidebar.classList.contains('open')) {
                    closeSidebar();
                }
            });
        },

        injectStyles() {
            if (document.getElementById('mullege-sidebar-styles')) return;

            const style = document.createElement('style');
            style.id = 'mullege-sidebar-styles';
            style.textContent = `
                /* ── MULLEGE REUSABLE STAFF SIDEBAR ── */
                .sidebar-floating-toggle {
                    position: fixed;
                    left: 18px;
                    bottom: 22px;
                    z-index: 9998;
                    display: inline-flex;
                    align-items: center;
                    gap: 8px;
                    padding: 10px 18px;
                    border: 1px solid rgba(255, 255, 255, 0.25);
                    border-radius: 999px;
                    background: linear-gradient(135deg, #122844 0%, #1e3a66 100%);
                    color: #ffffff;
                    font: 600 0.85rem 'Poppins', sans-serif;
                    box-shadow: 0 6px 20px rgba(18, 40, 68, 0.35);
                    cursor: pointer;
                    transition: transform 0.2s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.2s ease, background 0.2s ease;
                }
                .sidebar-floating-toggle:hover {
                    transform: translateY(-2px);
                    box-shadow: 0 10px 26px rgba(18, 40, 68, 0.45);
                    background: linear-gradient(135deg, #1a365d 0%, #2563eb 100%);
                }
                .sidebar-floating-toggle .toggle-icon {
                    font-size: 1.05rem;
                    line-height: 1;
                }
                .sidebar-floating-toggle .toggle-status-dot {
                    width: 7px;
                    height: 7px;
                    border-radius: 50%;
                    background: #10b981;
                    box-shadow: 0 0 6px #10b981;
                }

                .sidebar-backdrop {
                    position: fixed;
                    inset: 0;
                    background: rgba(15, 23, 42, 0.5);
                    backdrop-filter: blur(4px);
                    -webkit-backdrop-filter: blur(4px);
                    z-index: 10001;
                    opacity: 0;
                    pointer-events: none;
                    transition: opacity 0.25s ease;
                }
                .sidebar-backdrop.visible {
                    opacity: 1;
                    pointer-events: auto;
                }

                .mullege-sidebar {
                    position: fixed;
                    top: 0;
                    left: 0;
                    bottom: 0;
                    width: 320px;
                    background: var(--surface, #ffffff);
                    border-right: 1px solid var(--border, #cbd5e1);
                    box-shadow: 6px 0 28px rgba(0, 0, 0, 0.18);
                    z-index: 10002;
                    display: flex;
                    flex-direction: column;
                    transform: translateX(-100%);
                    transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.3s ease;
                }
                .mullege-sidebar.open {
                    transform: translateX(0);
                }

                /* Pinned Mode for Desktop */
                @media (min-width: 1200px) {
                    .mullege-sidebar.pinned {
                        transform: translateX(0) !important;
                        box-shadow: 2px 0 14px rgba(0, 0, 0, 0.07);
                    }
                    body.sidebar-is-pinned {
                        padding-left: 320px !important;
                    }
                    body.sidebar-is-pinned .sidebar-floating-toggle {
                        display: none !important;
                    }
                    body.sidebar-is-pinned .sidebar-close-btn {
                        display: none !important;
                    }
                }

                .sidebar-header {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    padding: 15px 18px;
                    border-bottom: 1px solid var(--border, #e2e8f0);
                    background: var(--surface-2, #f8fafc);
                }
                .sidebar-brand {
                    display: flex;
                    align-items: center;
                    gap: 10px;
                }
                .sidebar-logo {
                    width: 34px;
                    height: 34px;
                    object-fit: contain;
                }
                .sidebar-brand-text {
                    display: flex;
                    flex-direction: column;
                }
                .sidebar-title {
                    font-size: 0.95rem;
                    font-weight: 700;
                    color: var(--primary, #122844);
                    line-height: 1.2;
                }
                body.night-mode .sidebar-title {
                    color: var(--primary-light, #93c5fd);
                }
                .sidebar-sub {
                    font-size: 0.72rem;
                    color: var(--text-muted, #64748b);
                    font-weight: 500;
                }
                .sidebar-close-btn {
                    background: transparent;
                    border: none;
                    color: var(--text-muted, #64748b);
                    font-size: 1.15rem;
                    cursor: pointer;
                    padding: 4px 8px;
                    border-radius: 6px;
                    transition: all 0.15s ease;
                }
                .sidebar-close-btn:hover {
                    color: var(--text, #0f172a);
                    background: var(--border, #e2e8f0);
                }

                .sidebar-user-card {
                    display: flex;
                    align-items: center;
                    gap: 12px;
                    padding: 12px 18px;
                    background: var(--surface, #ffffff);
                    border-bottom: 1px solid var(--border, #e2e8f0);
                }
                .sidebar-avatar {
                    width: 36px;
                    height: 36px;
                    border-radius: 50%;
                    color: #ffffff;
                    font-weight: 700;
                    font-size: 0.92rem;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    flex-shrink: 0;
                    box-shadow: 0 2px 6px rgba(0, 0, 0, 0.15);
                }
                .sidebar-user-meta {
                    flex: 1;
                    min-width: 0;
                }
                .sidebar-user-name {
                    font-size: 0.86rem;
                    font-weight: 700;
                    color: var(--text, #0f172a);
                    white-space: nowrap;
                    overflow: hidden;
                    text-overflow: ellipsis;
                }
                .sidebar-role-pill {
                    display: inline-block;
                    font-size: 0.68rem;
                    font-weight: 700;
                    text-transform: uppercase;
                    letter-spacing: 0.04em;
                    padding: 1px 7px;
                    border-radius: 999px;
                    border: 1px solid;
                    margin-top: 2px;
                }

                /* Sidebar Search Input */
                .sidebar-search-container {
                    padding: 10px 14px;
                    background: var(--surface-2, #f8fafc);
                    border-bottom: 1px solid var(--border, #e2e8f0);
                }
                .sidebar-search-inner {
                    position: relative;
                    display: flex;
                    align-items: center;
                }
                .sidebar-search-icon {
                    position: absolute;
                    left: 10px;
                    font-size: 0.82rem;
                    color: var(--text-muted, #94a3b8);
                    pointer-events: none;
                }
                .sidebar-search-input {
                    width: 100%;
                    padding: 7px 28px 7px 30px;
                    font-size: 0.8rem;
                    border-radius: var(--radius-sm, 6px);
                    border: 1px solid var(--border, #cbd5e1);
                    background: var(--surface, #ffffff);
                    color: var(--text, #0f172a);
                    outline: none;
                    transition: border-color 0.2s ease, box-shadow 0.2s ease;
                }
                .sidebar-search-input:focus {
                    border-color: var(--primary-accent, #2563eb);
                    box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.15);
                }
                .sidebar-search-clear {
                    position: absolute;
                    right: 8px;
                    background: transparent;
                    border: none;
                    color: var(--text-muted, #94a3b8);
                    font-size: 0.75rem;
                    cursor: pointer;
                    padding: 2px 4px;
                }
                .sidebar-search-clear:hover {
                    color: var(--text, #0f172a);
                }
                .sidebar-search-empty {
                    text-align: center;
                    padding: 28px 16px;
                    color: var(--text-muted, #94a3b8);
                    font-size: 0.82rem;
                }
                .sidebar-search-empty span {
                    font-size: 1.5rem;
                    display: block;
                    margin-bottom: 6px;
                }

                .sidebar-nav-scroll {
                    flex: 1;
                    overflow-y: auto;
                    padding: 10px 10px 20px;
                    scrollbar-width: thin;
                }
                .sidebar-section-group {
                    margin-bottom: 14px;
                }
                .sidebar-section-label {
                    font-size: 0.68rem;
                    font-weight: 700;
                    text-transform: uppercase;
                    letter-spacing: 0.07em;
                    color: var(--text-muted, #94a3b8);
                    padding: 8px 10px 4px;
                }

                /* ── RECENTLY USED SECTION STYLES ── */
                .sidebar-recent-group {
                    background: rgba(18, 40, 68, 0.035);
                    border: 1px solid rgba(18, 40, 68, 0.09);
                    border-radius: var(--radius-sm, 8px);
                    padding: 4px 6px 6px;
                    margin-bottom: 14px;
                }
                body.night-mode .sidebar-recent-group {
                    background: rgba(37, 99, 235, 0.06);
                    border-color: rgba(37, 99, 235, 0.18);
                }
                .sidebar-recent-pill {
                    font-size: 0.62rem;
                    font-weight: 700;
                    text-transform: uppercase;
                    letter-spacing: 0.05em;
                    padding: 1px 7px;
                    border-radius: 999px;
                    background: rgba(194, 135, 47, 0.15);
                    color: var(--highlight-dark, #c2872f);
                    border: 1px solid rgba(194, 135, 47, 0.3);
                }
                body.night-mode .sidebar-recent-pill {
                    background: rgba(194, 135, 47, 0.25);
                    color: #fbbf24;
                    border-color: rgba(251, 191, 36, 0.3);
                }
                .sidebar-recent-link {
                    display: flex;
                    align-items: center;
                    gap: 9px;
                    padding: 7px 10px;
                    border-radius: 6px;
                    color: var(--text, #334155);
                    text-decoration: none;
                    font-size: 0.82rem;
                    font-weight: 600;
                    transition: background 0.15s ease, color 0.15s ease, transform 0.15s ease, box-shadow 0.15s ease;
                    position: relative;
                }
                .sidebar-recent-link:hover {
                    background: var(--surface, #ffffff);
                    color: var(--primary, #122844);
                    box-shadow: 0 1px 4px rgba(0, 0, 0, 0.06);
                    transform: translateX(2px);
                }
                body.night-mode .sidebar-recent-link:hover {
                    background: #1f2937;
                    color: var(--primary-light, #93c5fd);
                }
                .sidebar-recent-link.active {
                    background: var(--primary, #122844);
                    color: #ffffff;
                }
                body.night-mode .sidebar-recent-link.active {
                    background: var(--primary-accent, #2563eb);
                    color: #ffffff;
                }
                .sidebar-recent-dot {
                    width: 6px;
                    height: 6px;
                    border-radius: 50%;
                    background: var(--highlight, #c2872f);
                    flex-shrink: 0;
                    margin-left: 2px;
                }
                .sidebar-recent-link.active .sidebar-recent-dot {
                    background: #ffffff;
                }

                .sidebar-nav-list {
                    list-style: none;
                    margin: 0;
                    padding: 0;
                }
                .sidebar-nav-link {
                    display: flex;
                    align-items: center;
                    gap: 10px;
                    padding: 8px 12px;
                    border-radius: var(--radius-sm, 6px);
                    color: var(--text, #334155);
                    text-decoration: none;
                    font-size: 0.84rem;
                    font-weight: 600;
                    transition: background 0.15s ease, color 0.15s ease, transform 0.15s ease;
                }
                .sidebar-nav-link:hover {
                    background: var(--surface-2, #f1f5f9);
                    color: var(--primary, #122844);
                    transform: translateX(2px);
                }
                body.night-mode .sidebar-nav-link:hover {
                    color: var(--primary-light, #93c5fd);
                }
                .sidebar-nav-link.active {
                    background: var(--primary, #122844);
                    color: #ffffff;
                }
                body.night-mode .sidebar-nav-link.active {
                    background: var(--primary-accent, #2563eb);
                    color: #ffffff;
                }
                .sidebar-icon {
                    font-size: 1.1rem;
                    line-height: 1;
                    flex-shrink: 0;
                }
                .sidebar-link-text {
                    flex: 1;
                    white-space: nowrap;
                    overflow: hidden;
                    text-overflow: ellipsis;
                }
                .sidebar-badge {
                    font-size: 0.65rem;
                    font-weight: 700;
                    padding: 2px 6px;
                    border-radius: 4px;
                    background: var(--surface-2, #e2e8f0);
                    color: var(--text-muted, #475569);
                }
                .sidebar-nav-link.active .sidebar-badge,
                .sidebar-recent-link.active .sidebar-badge {
                    background: rgba(255, 255, 255, 0.22);
                    color: #ffffff;
                }
                .sidebar-badge-role {
                    font-size: 0.65rem;
                    font-weight: 700;
                    padding: 2px 6px;
                    border-radius: 4px;
                    background: rgba(194, 135, 47, 0.15);
                    color: var(--highlight-dark, #c2872f);
                }
                .sidebar-nav-link.active .sidebar-badge-role {
                    background: rgba(255, 255, 255, 0.25);
                    color: #ffffff;
                }

                /* Sub-navigation nested links */
                .sidebar-subnav-list {
                    list-style: none;
                    margin: 2px 0 6px 20px;
                    padding: 0 0 0 10px;
                    border-left: 1.5px solid var(--border, #cbd5e1);
                }
                .sidebar-subnav-link {
                    display: flex;
                    align-items: center;
                    gap: 7px;
                    padding: 5px 8px;
                    font-size: 0.78rem;
                    font-weight: 500;
                    color: var(--text-muted, #64748b);
                    text-decoration: none;
                    border-radius: 4px;
                    transition: all 0.15s ease;
                }
                .sidebar-subnav-link:hover {
                    color: var(--primary, #122844);
                    background: var(--surface-2, #f1f5f9);
                    transform: translateX(2px);
                }
                body.night-mode .sidebar-subnav-link:hover {
                    color: var(--primary-light, #93c5fd);
                }
                .sidebar-subnav-link.active {
                    color: var(--primary, #122844);
                    font-weight: 700;
                    background: rgba(37, 99, 235, 0.1);
                }
                body.night-mode .sidebar-subnav-link.active {
                    color: var(--primary-light, #93c5fd);
                    background: rgba(37, 99, 235, 0.2);
                }
                .sidebar-sub-bullet {
                    font-size: 0.9rem;
                    line-height: 1;
                    color: var(--border-hover, #94a3b8);
                }

                .sidebar-footer {
                    padding: 12px 14px;
                    border-top: 1px solid var(--border, #e2e8f0);
                    background: var(--surface-2, #f8fafc);
                    display: flex;
                    gap: 8px;
                }
                .sidebar-pin-btn {
                    flex: 1;
                    display: inline-flex;
                    align-items: center;
                    justify-content: center;
                    gap: 6px;
                    padding: 8px 10px;
                    background: var(--surface, #ffffff);
                    border: 1px solid var(--border, #cbd5e1);
                    border-radius: var(--radius-sm, 6px);
                    color: var(--text, #334155);
                    font-size: 0.76rem;
                    font-weight: 600;
                    cursor: pointer;
                    transition: all 0.15s ease;
                }
                .sidebar-pin-btn:hover {
                    border-color: var(--primary-accent, #2563eb);
                    color: var(--primary, #122844);
                }
                .sidebar-logout-btn {
                    display: inline-flex;
                    align-items: center;
                    justify-content: center;
                    gap: 5px;
                    padding: 8px 12px;
                    background: #fee2e2;
                    border: 1px solid #fca5a5;
                    border-radius: var(--radius-sm, 6px);
                    color: #991b1b;
                    font-size: 0.76rem;
                    font-weight: 700;
                    cursor: pointer;
                    transition: all 0.15s ease;
                }
                .sidebar-logout-btn:hover {
                    background: #fecaca;
                    color: #7f1d1d;
                }

                /* Night Mode overrides */
                body.night-mode .mullege-sidebar {
                    background: #111827;
                    border-color: #374151;
                }
                body.night-mode .sidebar-header,
                body.night-mode .sidebar-footer,
                body.night-mode .sidebar-search-container {
                    background: #1f2937;
                    border-color: #374151;
                }
                body.night-mode .sidebar-user-card {
                    background: #111827;
                    border-color: #374151;
                }
                body.night-mode .sidebar-search-input {
                    background: #111827;
                    border-color: #4b5563;
                    color: #f3f4f6;
                }
                body.night-mode .sidebar-pin-btn {
                    background: #1f2937;
                    border-color: #4b5563;
                    color: #f3f4f6;
                }
                body.night-mode .sidebar-logout-btn {
                    background: rgba(239, 68, 68, 0.2);
                    border-color: rgba(239, 68, 68, 0.4);
                    color: #fca5a5;
                }
            `;
            document.head.appendChild(style);
        }
    };

    return Sidebar;
}));
