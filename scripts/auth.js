(() => {
    const SESSION_KEY = 'mullege_session';

    const USERS = [
        { username: 'admin',   password: 'Admin@2024',  role: 'admin',   name: 'System Administrator', initial: 'A' },
        { username: 'hr',      password: 'HR@2024',     role: 'hr',      name: 'HR Manager',           initial: 'H' },
        { username: 'finance', password: 'Finance@23',  role: 'finance', name: 'Finance Officer',       initial: 'F' },
        { username: 'viewer',  password: 'Viewer@2024', role: 'viewer',  name: 'Read-Only Viewer',      initial: 'V' },
    ];

    const ROLES = {
        admin:   { label: 'Admin',    color: '#7c3aed', bg: '#f5f3ff', border: '#c4b5fd', tabs: ['dashboard','employees','add-edit','id-cards','departments','performance','leave-requests','payroll','inquiries'], attendance: true,  canEdit: true,  canDelete: true,  canIDCards: true  },
        hr:      { label: 'HR Mgr',   color: '#1565c0', bg: '#eff6ff', border: '#bfdbfe', tabs: ['dashboard','employees','add-edit','id-cards','departments','performance','leave-requests','inquiries'],           attendance: true,  canEdit: true,  canDelete: false, canIDCards: true  },
        finance: { label: 'Finance',  color: '#065f46', bg: '#f0fdf4', border: '#bbf7d0', tabs: ['payroll'],                                                  attendance: false, canEdit: false, canDelete: false, canIDCards: false },
        viewer:  { label: 'Viewer',   color: '#92400e', bg: '#fffbeb', border: '#fde68a', tabs: ['dashboard'],                                                attendance: false, canEdit: false, canDelete: false, canIDCards: false },
    };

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
            const raw = sessionStorage.getItem(SESSION_KEY);
            return raw ? JSON.parse(raw) : null;
        },

        getRole() {
            const u = this.getUser();
            return u ? ROLES[u.role] : null;
        },

        protect(allowedRoles) {
            const user = this.getUser();
            if (!user) { window.location.href = 'login.html'; return false; }
            if (allowedRoles && !allowedRoles.includes(user.role)) {
                window.location.href = 'login.html?denied=1';
                return false;
            }
            return true;
        },

        injectUserBar(activeLink) {
            const user = this.getUser();
            if (!user) return;
            const role = ROLES[user.role];

            const nav = document.querySelector('nav');
            if (!nav) return;

            nav.style.cssText = 'display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:6px;padding-right:16px';

            const links = document.createElement('div');
            links.style.cssText = 'display:flex;align-items:center;flex-wrap:wrap;gap:0';
            links.innerHTML = nav.innerHTML;
            nav.innerHTML = '';
            nav.appendChild(links);

            const userBar = document.createElement('div');
            userBar.className = 'auth-user-bar';
            userBar.style.cssText = [
                'position:fixed',
                'top:14px',
                'right:160px',
                'z-index:10001',
                'display:flex',
                'align-items:center',
                'gap:10px',
                'padding:4px',
                'background:#ffffff',
                'border:1px solid #94a3b8',
                'border-radius:999px',
                'box-shadow:0 5px 18px rgba(15,23,42,.22)'
            ].join(';');
            userBar.innerHTML = `
                <div class="auth-user-chip">
                    <div style="width:28px;height:28px;border-radius:50%;background:${role.color};color:#fff;font-size:12px;font-weight:700;display:flex;align-items:center;justify-content:center;flex-shrink:0">${user.initial}</div>
                    <div style="line-height:1.2">
                        <div class="auth-user-name">${user.name}</div>
                        <div class="auth-user-role">${role.label}</div>
                    </div>
                </div>
                <button id="logout-btn" class="auth-logout-btn" type="button" style="background:#ffffff !important;color:#0f172a !important;border:2px solid #0f172a !important;text-shadow:none !important;font-family:Arial,sans-serif !important">⏻ <span style="color:#0f172a !important;opacity:1 !important;visibility:visible !important">Logout</span></button>
            `;
            nav.appendChild(userBar);
            document.getElementById('logout-btn')?.addEventListener('click', () => Auth.logout());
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

            if (role.attendance) {
                const hrTabsEl = document.getElementById('hr-tabs');
                if (hrTabsEl) {
                    const existingAtt = document.getElementById('att-tab-link');
                    if (!existingAtt) {
                        const attBtn = document.createElement('a');
                        attBtn.id   = 'att-tab-link';
                        attBtn.href = 'attendance.html';
                        attBtn.textContent = '📅 Attendance';
                        attBtn.style.cssText = 'padding:12px 18px;font-size:0.88rem;font-weight:600;color:var(--text-muted);text-decoration:none;border-bottom:3px solid transparent;white-space:nowrap;transition:color .2s,border-color .2s;display:inline-block';
                        hrTabsEl.appendChild(attBtn);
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

        ROLES,
        USERS: USERS.map(u => ({ ...u, password: undefined })),
    };

    window.Auth = Auth;
})();
