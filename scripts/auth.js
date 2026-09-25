(() => {
    const SESSION_KEY = 'mullege_session';

    const USERS = [
        { username: 'admin',    password: 'Admin@2024',    role: 'admin',   name: 'System Administrator', initial: 'A' },
        { username: 'hr',       password: 'HR@2024',       role: 'hr',      name: 'HR Manager',           initial: 'H' },
        { username: 'finance',  password: 'Finance@23',    role: 'finance', name: 'Finance Officer',       initial: 'F' },
        { username: 'viewer',   password: 'Viewer@2024',   role: 'viewer',  name: 'Staff Employee',        initial: 'V' },
        { username: 'employee', password: 'Employee@2024', role: 'viewer',  name: 'Mullege Staff Member',  initial: 'E' },
    ];

    const ROLES = {
        admin:   { label: 'Admin',    color: '#7c3aed', bg: '#f5f3ff', border: '#c4b5fd', tabs: ['dashboard','employees','add-edit','id-cards','departments','performance','leave-requests','payroll','inquiries','company'], attendance: true,  tools: true, canEdit: true,  canDelete: true,  canIDCards: true  },
        hr:      { label: 'HR Mgr',   color: '#1565c0', bg: '#eff6ff', border: '#bfdbfe', tabs: ['dashboard','employees','add-edit','id-cards','departments','performance','leave-requests','inquiries','company'],           attendance: true,  tools: true, canEdit: true,  canDelete: false, canIDCards: true  },
        finance: { label: 'Finance',  color: '#065f46', bg: '#f0fdf4', border: '#bbf7d0', tabs: ['payroll','company'],                                                  attendance: false, tools: true, canEdit: false, canDelete: false, canIDCards: false },
        viewer:  { label: 'Employee', color: '#92400e', bg: '#fffbeb', border: '#fde68a', tabs: ['dashboard','employees','company'],                                    attendance: true,  tools: true, canEdit: false, canDelete: false, canIDCards: false },
    };

    function getCurrentFileName() {
        const path = window.location.pathname;
        const page = path.split('/').pop() || 'index.html';
        return page.toLowerCase();
    }

    const Auth = {
        login(username, password) {
            const user = USERS.find(u => u.username === username && u.password === password);
            if (!user) return false;
            sessionStorage.setItem(SESSION_KEY, JSON.stringify({ username: user.username, role: user.role, name: user.name, initial: user.initial }));
            return true;
        },

        logout() {
            sessionStorage.removeItem(SESSION_KEY);
            window.location.href = 'login.html';
        },

        getUser() {
            try {
                const raw = sessionStorage.getItem(SESSION_KEY);
                return raw ? JSON.parse(raw) : null;
            } catch (e) {
                return null;
            }
        },

        isLoggedIn() {
            return !!this.getUser();
        },

        getRole() {
            const u = this.getUser();
            return u ? ROLES[u.role] : null;
        },

        protect(allowedRoles) {
            const user = this.getUser();
            if (!user) {
                window.location.href = 'login.html';
                return false;
            }
            if (allowedRoles && !allowedRoles.includes(user.role)) {
                window.location.href = 'login.html?denied=1';
                return false;
            }
            return true;
        },

        /**
         * Role-based Navigation Bar Visibility Logic
         * Updates the navigation bar links dynamically based on user authentication status:
         * - Public (Not Logged In): Shows Home, Our Coffee, Contact, and Staff Portal Sign-In.
         *   All sensitive staff utilities (Attendance, Leave Calc, Transliterator, ID Cards) are hidden.
         * - Authenticated Staff: Shows Home, Our Coffee, HR/Staff Portal, Attendance, Leave Calc,
         *   Transliterator, ID Cards (if authorized), Contact, and user profile badge with Sign Out.
         */
        updateNavigation() {
            const nav = document.querySelector('nav:not(.breadcrumb-trail)');
            if (!nav) return;

            const currentPage = getCurrentFileName();
            const user = this.getUser();
            const role = user ? ROLES[user.role] : null;

            // Clear and rebuild nav links cleanly according to role
            let navHtml = '';

            // Public base links
            navHtml += `<a href="index.html" class="${currentPage === 'index.html' ? 'current' : ''}">Home</a>`;
            navHtml += `<a href="our-coffee.html" class="${currentPage === 'our-coffee.html' ? 'current' : ''}">Our Coffee</a>`;
            navHtml += `<a href="company-history.html" class="${currentPage === 'company-history.html' ? 'current' : ''}">History &amp; Certifications</a>`;

            if (user && role) {
                // Authenticated Staff: Expose staff portal and individual staff utilities
                navHtml += `<a href="hr-portal.html" class="${currentPage === 'hr-portal.html' ? 'current' : ''}">👥 HR &amp; Staff Portal</a>`;
                navHtml += `<a href="attendance.html" class="${currentPage === 'attendance.html' ? 'current' : ''}">📅 Attendance</a>`;
                navHtml += `<a href="leave.html" class="${currentPage === 'leave.html' ? 'current' : ''}">🧮 Leave Calc</a>`;
                navHtml += `<a href="translate.html" class="${currentPage === 'translate.html' ? 'current' : ''}">🔤 Transliterator</a>`;

                if (role.canIDCards || user.role === 'admin' || user.role === 'hr') {
                    navHtml += `<a href="id-card.html" class="${currentPage === 'id-card.html' ? 'current' : ''}">🪪 ID Cards</a>`;
                }

                navHtml += `<a href="contact.html" class="${currentPage === 'contact.html' ? 'current' : ''}">Contact</a>`;

                // Authenticated User Status Strip & Quick Sidebar Launch Button
                navHtml += `
                    <div class="nav-staff-meta">
                        <button type="button" class="nav-sidebar-trigger-btn" id="nav-sidebar-btn" title="Open Staff Sidebar (Transliterator, Leave Calc, Attendance)">
                            <span>☰</span>
                            <span>Staff Tools</span>
                        </button>
                        <div class="nav-user-badge">
                            <span class="nav-user-avatar" style="background:${role.color}">${user.initial || user.name.charAt(0)}</span>
                            <span class="nav-user-name">${user.name}</span>
                            <span class="nav-role-pill" style="color:${role.color};border-color:${role.border};background:${role.bg}">${role.label}</span>
                        </div>
                        <button type="button" class="nav-logout-btn" id="nav-logout-btn" title="Sign out">
                            <span>⏻</span>
                            <span>Sign Out</span>
                        </button>
                    </div>
                `;
            } else {
                // Public Unauthenticated Visitor: Keep tools protected
                navHtml += `<a href="contact.html" class="${currentPage === 'contact.html' ? 'current' : ''}">Contact</a>`;
                navHtml += `
                    <div class="nav-public-meta">
                        <a href="login.html" class="nav-staff-login-btn" title="Sign in to Staff & HR Portal">
                            <span>🔐</span>
                            <span>Staff Portal Sign-In</span>
                        </a>
                    </div>
                `;
            }

            nav.innerHTML = navHtml;

            // Bind Navigation bar actions
            document.getElementById('nav-logout-btn')?.addEventListener('click', () => Auth.logout());
            document.getElementById('nav-sidebar-btn')?.addEventListener('click', () => {
                const sidebar = document.getElementById('mullege-staff-sidebar');
                const backdrop = document.getElementById('sidebar-backdrop');
                if (sidebar) {
                    sidebar.classList.add('open');
                    if (backdrop) backdrop.classList.add('visible');
                    document.body.classList.add('sidebar-is-open');
                } else if (window.MullegeSidebar) {
                    window.MullegeSidebar.init();
                    const sb = document.getElementById('mullege-staff-sidebar');
                    if (sb) sb.classList.add('open');
                }
            });

            // Automatically initialize reusable sidebar if user is logged in and sidebar script is loaded
            if (user && window.MullegeSidebar) {
                window.MullegeSidebar.init();
            }
        },

        injectUserBar(activeLink) {
            this.updateNavigation();
        },

        applyHRPortalRoles() {
            const user = this.getUser();
            if (!user) return;
            const role = ROLES[user.role];

            document.querySelectorAll('.hr-tab').forEach(btn => {
                const tab = btn.dataset.tab;
                if (!role.tabs.includes(tab)) {
                    btn.style.display = 'none';
                }
            });

            if (!role.canEdit) {
                document.querySelectorAll('.edit-btn, #add-employee-btn, #update-employee-btn, #cancel-edit-btn').forEach(el => {
                    el.style.display = 'none';
                });
            }
            if (!role.canDelete) {
                document.querySelectorAll('.delete-btn').forEach(el => {
                    el.style.display = 'none';
                });
            }
            if (!role.canIDCards) {
                document.querySelectorAll('.idcard-btn, #btn-print-portal-cards, .id-card-btn').forEach(el => {
                    el.style.display = 'none';
                });
            }

            if (role.attendance || role.tools) {
                const hrTabsEl = document.getElementById('hr-tabs');
                if (hrTabsEl) {
                    const tabStyles = 'padding:12px 16px;font-size:0.86rem;font-weight:600;color:var(--text-muted);text-decoration:none;border-bottom:3px solid transparent;white-space:nowrap;transition:color .2s,border-color .2s;display:inline-flex;align-items:center;gap:5px;';
                    
                    if (!document.getElementById('att-tab-link')) {
                        const attBtn = document.createElement('a');
                        attBtn.id   = 'att-tab-link';
                        attBtn.href = 'attendance.html';
                        attBtn.textContent = '📅 Attendance';
                        attBtn.style.cssText = tabStyles;
                        hrTabsEl.appendChild(attBtn);
                    }
                    if (!document.getElementById('leave-tab-link')) {
                        const leaveBtn = document.createElement('a');
                        leaveBtn.id   = 'leave-tab-link';
                        leaveBtn.href = 'leave.html';
                        leaveBtn.textContent = '🧮 Leave Calc';
                        leaveBtn.style.cssText = tabStyles;
                        hrTabsEl.appendChild(leaveBtn);
                    }
                    if (!document.getElementById('translit-tab-link')) {
                        const translitBtn = document.createElement('a');
                        translitBtn.id   = 'translit-tab-link';
                        translitBtn.href = 'translate.html';
                        translitBtn.textContent = '🔤 Transliterator';
                        translitBtn.style.cssText = tabStyles;
                        hrTabsEl.appendChild(translitBtn);
                    }
                }
            }

            const firstAllowed = role.tabs[0];
            if (firstAllowed) {
                setTimeout(() => {
                    const firstBtn = document.querySelector(`.hr-tab[data-tab="${firstAllowed}"]`);
                    if (firstBtn) firstBtn.click();
                }, 0);
            }
        },

        init() {
            this.updateNavigation();
        }
    };

    window.Auth = Auth;

    // Auto-update navigation on DOM ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => Auth.init());
    } else {
        Auth.init();
    }
})();
