document.addEventListener('DOMContentLoaded', () => {

    // =========================================================
    // DATA STORE
    // =========================================================
    const DEFAULT_STAFF = [
        {
            id: 1,
            empId: 'ID.BU – 001',
            name: 'Jemal Bedru Seman',
            nameAm: 'ጀማል በድሩ ሰማን',
            sex: 'Male',
            department: 'Operations',
            position: 'Assistant General Worker',
            positionAm: 'ረዳት ሁለገብ ሰራተኛ',
            subcity: 'N/S/L — 10',
            kebele: '10',
            nationality: 'Ethiopian',
            hireDate: '2024-04-16',
            salary: '16500',
            empType: 'Permanent',
            empStatus: 'Active',
            address: 'Addis Ababa',
            phoneNumber: '0947 799 073',
            emergencyContact: 'Bedru Seman · 0911 000 111',
            workRecord: 'Warehouse & Logistics Support (2 yrs)',
            bankAccount: '1000189472615',
            cardCode: 'ID.BU – 001',
            cardSerial: 'MLG-2018-0001'
        },
        {
            id: 2,
            empId: 'ID.QC – 002',
            name: 'Abebe Kebede Wolde',
            nameAm: 'አበበ ከበደ ወልደ',
            sex: 'Male',
            department: 'Coffee Quality Control Tasting',
            position: 'Senior Coffee Cupper',
            positionAm: 'ከፍተኛ የቡና ቀማሽ',
            subcity: 'Bole Sub-city — 03',
            kebele: '03',
            nationality: 'Ethiopian',
            hireDate: '2023-01-15',
            salary: '28000',
            empType: 'Permanent',
            empStatus: 'Active',
            address: 'Bole, Addis Ababa',
            phoneNumber: '+251 91 123 4567',
            emergencyContact: 'Kebede Wolde · 0911 222 333',
            workRecord: 'Certified Q-Grader (5 yrs)',
            bankAccount: '1000293847561',
            cardCode: 'ID.QC – 002',
            cardSerial: 'MLG-2017-0002'
        },
        {
            id: 3,
            empId: 'ID.EX – 003',
            name: 'Selamawit Tesfaye Mengistu',
            nameAm: 'ሰላማዊት ተስፋዬ መንግስቱ',
            sex: 'Female',
            department: 'Export & Logistics',
            position: 'Export Documentation Officer',
            positionAm: 'የኤክስፖርት አስተባባሪ',
            subcity: 'Yeka Sub-city — 07',
            kebele: '07',
            nationality: 'Ethiopian',
            hireDate: '2023-08-01',
            salary: '22500',
            empType: 'Permanent',
            empStatus: 'Active',
            address: 'Yeka, Addis Ababa',
            phoneNumber: '+251 92 345 6789',
            emergencyContact: 'Tesfaye Mengistu · 0922 444 555',
            workRecord: 'International Trade Documentation',
            bankAccount: '1000384756291',
            cardCode: 'ID.EX – 003',
            cardSerial: 'MLG-2017-0003'
        }
    ];

    let employees = JSON.parse(localStorage.getItem('employees')) || [];
    if (employees.length === 0) {
        employees = DEFAULT_STAFF;
        localStorage.setItem('employees', JSON.stringify(employees));
    }
    let reviews   = JSON.parse(localStorage.getItem('performance_reviews')) || [];
    const saveReviews = () => localStorage.setItem('performance_reviews', JSON.stringify(reviews));
    let docs        = JSON.parse(localStorage.getItem('employee_docs')) || [];
    const saveDocs  = () => localStorage.setItem('employee_docs', JSON.stringify(docs));
    let checklists  = JSON.parse(localStorage.getItem('employee_offboarding')) || [];
    const saveChecklists = () => localStorage.setItem('employee_offboarding', JSON.stringify(checklists));

    const OFFBOARDING_ITEMS = [
        { id: 1,  text: 'Return laptop and peripherals' },
        { id: 2,  text: 'Return access card / ID badge' },
        { id: 3,  text: 'IT system access revoked' },
        { id: 4,  text: 'Email account deactivated' },
        { id: 5,  text: 'Final payslip generated and issued' },
        { id: 6,  text: 'Exit interview conducted' },
        { id: 7,  text: 'All company property returned' },
        { id: 8,  text: 'Clearance / no-objection form signed' },
        { id: 9,  text: 'Reference letter issued (if applicable)' },
        { id: 10, text: 'Pension and benefit settlement completed' },
        { id: 11, text: 'HRIMS records updated to "Resigned"' },
        { id: 12, text: 'Handover notes submitted to supervisor' },
    ];
    let editingId  = null;
    let showBank   = false;
    let sortCol    = 'name';
    let sortDir    = 'asc'; // 'asc' | 'desc'

    const saveEmployees = () => localStorage.setItem('employees', JSON.stringify(employees));

    // Auto-generate a readable employee ID like MUL-0042
    const generateEmpId = () => {
        const maxNum = employees.reduce((max, e) => {
            const num = e.empId ? parseInt(e.empId.replace('MUL-', ''), 10) : 0;
            return isNaN(num) ? max : Math.max(max, num);
        }, 0);
        return 'MUL-' + String(maxNum + 1).padStart(4, '0');
    };

    // =========================================================
    // ETHIOPIAN INCOME TAX (PAYE) CALCULATOR
    // =========================================================
    const calcTax = (gross) => {
        const g = Number(gross) || 0;
        if (g <= 600)   return 0;
        if (g <= 1650)  return g * 0.10 - 60;
        if (g <= 3200)  return g * 0.15 - 142.5;
        if (g <= 5250)  return g * 0.20 - 302.5;
        if (g <= 7800)  return g * 0.25 - 565;
        if (g <= 10900) return g * 0.30 - 955;
        return g * 0.35 - 1500;
    };

    // =========================================================
    // TAB SWITCHING
    // =========================================================
    const tabs    = document.querySelectorAll('.hr-tab');
    const panels  = document.querySelectorAll('.tab-panel');

    const switchTab = (tabId) => {
        tabs.forEach(t => t.classList.toggle('active', t.dataset.tab === tabId));
        panels.forEach(p => p.classList.toggle('active', p.id === 'tab-' + tabId));
        
        // Update breadcrumb navigation trail
        const activeBc = document.getElementById('hr-active-tab-name');
        if (activeBc) {
            const tabKeyMap = {
                'dashboard': { en: 'Dashboard', key: 'bc_tab_dashboard' },
                'employees': { en: 'Employees', key: 'bc_tab_employees' },
                'add-edit': { en: 'Add / Edit', key: 'bc_tab_add_edit' },
                'id-cards': { en: 'ID Badges', key: 'bc_tab_id_cards' },
                'departments': { en: 'Departments', key: 'bc_tab_departments' },
                'performance': { en: 'Performance', key: 'bc_tab_performance' },
                'leave-requests': { en: 'Leave Requests', key: 'bc_tab_leave_requests' },
                'payroll': { en: 'Payroll', key: 'bc_tab_payroll' },
                'company': { en: 'Company History & Certifications', key: 'bc_tab_company' }
            };
            const item = tabKeyMap[tabId];
            if (item) {
                activeBc.setAttribute('data-i18n', item.key);
                if (window.MullegeI18n && typeof window.MullegeI18n.t === 'function') {
                    activeBc.textContent = window.MullegeI18n.t(item.key);
                } else {
                    activeBc.textContent = item.en;
                }
            }
        }

        if (tabId === 'dashboard')   renderDashboard();
        if (tabId === 'employees')   renderTable();
        if (tabId === 'id-cards')    renderIDCardsTab();
        if (tabId === 'departments') renderDeptSummary();
        if (tabId === 'payroll')     renderPayroll();
        if (tabId === 'performance') renderPerformance();
        if (tabId === 'company')     initCompanyTab();
    };

    window.switchHRTab = switchTab;

    tabs.forEach(t => t.addEventListener('click', () => switchTab(t.dataset.tab)));

    // Handle initial tab from query param or hash
    const initialUrlTab = new URLSearchParams(window.location.search).get('tab') || window.location.hash.replace('#tab-', '').replace('#', '');
    if (initialUrlTab && document.querySelector(`.hr-tab[data-tab="${initialUrlTab}"]`)) {
        setTimeout(() => switchTab(initialUrlTab), 50);
    }

    // =========================================================
    // DASHBOARD
    // =========================================================
    const renderDashboard = () => {
        const active      = employees.filter(e => (e.empStatus || 'Active') === 'Active');
        const onLeave     = employees.filter(e => (e.empStatus || 'Active') === 'On Leave');
        const inactive    = employees.filter(e => ['Resigned','Terminated'].includes(e.empStatus));
        const permanent   = employees.filter(e => e.empType === 'Permanent');
        const totalPay    = active.reduce((s, e) => s + (Number(e.salary) || 0), 0);
        const avgSalary   = active.length > 0 ? Math.round(totalPay / active.length) : 0;
        const depts       = [...new Set(employees.map(e => e.department).filter(Boolean))];
        const topDept     = Object.entries(
            employees.reduce((m, e) => { m[e.department||'—'] = (m[e.department||'—']||0)+1; return m; }, {})
        ).sort((a,b) => b[1]-a[1])[0];

        const male   = employees.filter(e => e.sex === 'Male').length;
        const female = employees.filter(e => e.sex === 'Female').length;
        const total  = employees.length;

        const fmt = n => n >= 1000 ? (n/1000).toFixed(1)+'K' : String(n);

        document.getElementById('d-total').textContent    = total;
        document.getElementById('d-active-sub').textContent = (active.length + onLeave.length) + ' active / on leave';
        document.getElementById('d-active').textContent   = active.length;
        document.getElementById('d-perm-sub').textContent = permanent.length + ' permanent';
        document.getElementById('d-inactive').textContent = inactive.length;
        document.getElementById('d-payroll').textContent  = totalPay > 0 ? fmt(totalPay) : '—';
        document.getElementById('d-payroll-sub').textContent = 'ETB total (' + active.length + ' active)';
        document.getElementById('d-avg').textContent      = avgSalary > 0 ? fmt(avgSalary) : '—';
        document.getElementById('d-avg-sub').textContent  = 'ETB avg (' + active.length + ' employees)';
        document.getElementById('d-depts').textContent    = depts.length;
        document.getElementById('d-top-dept').textContent = topDept ? 'Largest: ' + topDept[0] : '—';

        document.getElementById('d-male').textContent   = male;
        document.getElementById('d-female').textContent = female;

        const malePct = total > 0 ? Math.round(male / total * 100) : 0;
        document.getElementById('gender-bar-fill').style.width = malePct + '%';
        document.getElementById('g-male-pct').textContent   = 'Male: ' + malePct + '%';
        document.getElementById('g-female-pct').textContent = 'Female: ' + (100 - malePct) + '%';

        // Recently added (last 5)
        const recent = [...employees].sort((a,b) => b.id - a.id).slice(0, 5);
        const ul = document.getElementById('recent-list');
        if (recent.length === 0) {
            ul.innerHTML = '<li style="color:var(--text-muted);font-size:0.85rem">No employees yet.</li>';
        } else {
            ul.innerHTML = recent.map(e => `
                <li>
                    <div class="recent-avatar">${(e.name||'?').charAt(0).toUpperCase()}</div>
                    <div class="recent-info">
                        <div class="r-name">${e.name}</div>
                        <div class="r-dept">${e.department || '—'} · ${e.empId || '—'}</div>
                    </div>
                </li>
            `).join('');
        }
    };

    // =========================================================
    // EMPLOYEE TABLE
    // =========================================================
    const getFilteredEmployees = () => {
        const q       = (document.getElementById('search-input')?.value || '').toLowerCase();
        const dept    = document.getElementById('filter-dept')?.value || '';
        const status  = document.getElementById('filter-status')?.value || '';
        const type    = document.getElementById('filter-type')?.value || '';

        return employees.filter(e => {
            const matchQ      = !q || e.name.toLowerCase().includes(q) ||
                                (e.department||'').toLowerCase().includes(q) ||
                                (e.position||'').toLowerCase().includes(q) ||
                                (e.empId||'').toLowerCase().includes(q);
            const matchDept   = !dept   || e.department === dept;
            const matchStatus = !status || (e.empStatus || 'Active') === status;
            const matchType   = !type   || e.empType === type;
            return matchQ && matchDept && matchStatus && matchType;
        });
    };

    const sortEmployees = (arr) => {
        return [...arr].sort((a, b) => {
            let va = a[sortCol] || '';
            let vb = b[sortCol] || '';
            if (sortCol === 'salary') { va = Number(a.salary)||0; vb = Number(b.salary)||0; }
            if (sortCol === 'hireDate') { va = a.hireDate||''; vb = b.hireDate||''; }
            const cmp = typeof va === 'number' ? va - vb : String(va).localeCompare(String(vb));
            return sortDir === 'asc' ? cmp : -cmp;
        });
    };

    const populateDeptFilter = () => {
        const sel  = document.getElementById('filter-dept');
        if (!sel) return;
        const current = sel.value;
        const depts = [...new Set(employees.map(e => e.department).filter(Boolean))].sort();
        sel.innerHTML = '<option value="">All Departments</option>' +
            depts.map(d => `<option value="${d}"${d===current?' selected':''}>${d}</option>`).join('');
    };

    const renderTable = () => {
        const tbody    = document.querySelector('#employee-table tbody');
        const noMsg    = document.getElementById('no-employees');
        const exportBtn = document.getElementById('export-excel');
        const printBtn  = document.getElementById('print-pdf');
        const clearBtn  = document.getElementById('clear-data');
        const countEl   = document.getElementById('result-count');
        if (!tbody) return;

        populateDeptFilter();

        const filtered = sortEmployees(getFilteredEmployees());
        tbody.innerHTML = '';

        const hasAny = employees.length > 0;
        if (exportBtn) exportBtn.disabled = !hasAny;
        if (printBtn)  printBtn.disabled  = !hasAny;
        if (clearBtn)  clearBtn.disabled  = !hasAny;

        if (filtered.length === 0) {
            if (noMsg) noMsg.style.display = 'block';
            if (countEl) countEl.textContent = employees.length > 0
                ? 'No results match your filters.'
                : 'No employee records yet.';
            return;
        }

        if (noMsg) noMsg.style.display = 'none';
        if (countEl) countEl.textContent = `Showing ${filtered.length} of ${employees.length} employee${employees.length !== 1 ? 's' : ''}.`;

        // Update sort indicators
        document.querySelectorAll('#employee-table th.sortable').forEach(th => {
            th.classList.remove('sort-asc', 'sort-desc');
            if (th.dataset.col === sortCol) th.classList.add(sortDir === 'asc' ? 'sort-asc' : 'sort-desc');
        });

        const statusClass = { 'Active':'badge-active','On Leave':'badge-onleave','Resigned':'badge-resigned','Terminated':'badge-terminated' };
        const typeClass   = { 'Permanent':'badge-permanent','Contract':'badge-contract','Probation':'badge-probation','Casual':'badge-casual' };

        filtered.forEach(emp => {
            const status = emp.empStatus || 'Active';
            const type   = emp.empType   || '';
            const sexBadge = emp.sex
                ? `<span class="badge ${emp.sex==='Male'?'badge-male':'badge-female'}">${emp.sex}</span>` : '—';
            const statusBadge = `<span class="badge ${statusClass[status]||''}">${status}</span>`;
            const typeBadge   = type ? `<span class="badge ${typeClass[type]||''}">${type}</span>` : '—';

            const row = tbody.insertRow();
            row.dataset.id = emp.id;
            row.innerHTML = `
                <td style="font-size:0.78rem;color:var(--text-muted)">${emp.empId||'—'}</td>
                <td style="font-weight:600">${emp.name}</td>
                <td>${sexBadge}</td>
                <td>${emp.department||'—'}</td>
                <td>${emp.position||'—'}</td>
                <td>ETB ${Number(emp.salary||0).toLocaleString()}</td>
                <td>${emp.hireDate||'—'}</td>
                <td>${typeBadge}</td>
                <td>${statusBadge}</td>
                <td>${emp.phoneNumber||'—'}</td>
                <td>${showBank ? (emp.bankAccount||'—') : '••••••'}</td>
                <td><div class="actions">
                    <button class="view-btn">👁 View</button>
                    <button class="idcard-btn" title="Official Redesigned CR80 ID Badge">🪪 ID Card</button>
                    <button class="contract-btn" title="Generate Employment Contract">📋 Contract</button>
                    <button class="edit-btn">✏️ Edit</button>
                    ${(emp.empStatus||'Active') === 'Active' ? `<button class="resign-btn" title="Process Resignation">🚪 Resign</button>` : ''}
                    ${(emp.empStatus||'Active') === 'Resigned' ? (() => { const cl = checklists.find(c=>c.empId===emp.id); const done = cl ? cl.items.filter(i=>i.done).length : 0; const total = OFFBOARDING_ITEMS.length; return `<button class="checklist-btn" title="Offboarding Checklist" style="background:${done===total?'linear-gradient(135deg,#dcfce7,#bbf7d0);color:#166534;border-color:#86efac':'linear-gradient(135deg,#fef9c3,#fde68a);color:#854d0e;border-color:#fcd34d'}">✅ ${done}/${total}</button>`; })() : ''}
                    <button class="docs-btn" title="Documents">${docs.filter(d=>d.empId===emp.id).length > 0 ? `📎 ${docs.filter(d=>d.empId===emp.id).length}` : '📎 Docs'}</button>
                    <button class="delete-btn">🗑️</button>
                </div></td>
            `;
        });
    };

    // Sortable headers
    document.querySelectorAll('#employee-table th.sortable').forEach(th => {
        th.addEventListener('click', () => {
            if (sortCol === th.dataset.col) {
                sortDir = sortDir === 'asc' ? 'desc' : 'asc';
            } else {
                sortCol = th.dataset.col;
                sortDir = 'asc';
            }
            renderTable();
        });
    });

    // Filter events
    ['search-input','filter-dept','filter-status','filter-type'].forEach(id => {
        document.getElementById(id)?.addEventListener('input', renderTable);
        document.getElementById(id)?.addEventListener('change', renderTable);
    });

    // =========================================================
    // EMPLOYEE FORM — ADD / UPDATE
    // =========================================================
    const form      = document.getElementById('employee-form');
    const addBtn    = document.getElementById('add-employee-btn');
    const updateBtn = document.getElementById('update-employee-btn');
    const cancelBtn = document.getElementById('cancel-edit-btn');
    const successEl = document.getElementById('success-message');
    const formHeading = document.getElementById('form-heading');

    // Auto transliterate name
    const nameInput = document.getElementById('employee-name');
    const nameAmInput = document.getElementById('employee-name-am');
    const btnAutoTranslit = document.getElementById('btn-auto-translit-name');
    if (btnAutoTranslit && nameInput && nameAmInput) {
        btnAutoTranslit.addEventListener('click', () => {
            if (window.MullegeTranslit && window.MullegeTranslit.transliterateLineEnToAm) {
                nameAmInput.value = window.MullegeTranslit.transliterateLineEnToAm(nameInput.value.trim());
            }
        });
    }

    // Photo file upload to data URL with preview thumbnail
    const photoInput = document.getElementById('photo-file');
    const photoUrlInput = document.getElementById('photo-url');
    const photoPreviewWrap = document.getElementById('photo-preview-wrap');
    const photoPreviewImg = document.getElementById('photo-preview-img');
    const btnRemovePhoto = document.getElementById('btn-remove-photo');

    const updatePhotoPreview = (url) => {
        if (photoUrlInput) photoUrlInput.value = url || '';
        if (photoPreviewWrap && photoPreviewImg) {
            if (url) {
                photoPreviewImg.src = url;
                photoPreviewWrap.style.display = 'flex';
            } else {
                photoPreviewImg.src = '';
                photoPreviewWrap.style.display = 'none';
            }
        }
    };

    photoInput?.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (evt) => {
                updatePhotoPreview(evt.target.result);
            };
            reader.readAsDataURL(file);
        }
    });

    btnRemovePhoto?.addEventListener('click', () => {
        if (photoInput) photoInput.value = '';
        updatePhotoPreview('');
    });

    const clearForm = () => {
        form.reset();
        editingId = null;
        updatePhotoPreview('');
        if (updateBtn) updateBtn.style.display = 'none';
        if (addBtn)    addBtn.style.display    = 'inline-block';
        if (formHeading) formHeading.textContent = '✏️ Add New Employee';
        document.getElementById('emp-status').value = 'Active';
        document.getElementById('employee-name').focus();
    };

    cancelBtn?.addEventListener('click', clearForm);

    const showMessage = (text, type = 'success') => {
        if (!successEl) return;
        successEl.textContent = text;
        successEl.className   = `message ${type}`;
        successEl.style.display = 'block';
        setTimeout(() => successEl.style.display = 'none', 3500);
    };

    form?.addEventListener('submit', (e) => {
        e.preventDefault();

        const nameVal = document.getElementById('employee-name').value.trim();
        let nameAmVal = (document.getElementById('employee-name-am')?.value || '').trim();
        if (!nameAmVal && window.MullegeTranslit && window.MullegeTranslit.transliterateLineEnToAm) {
            nameAmVal = window.MullegeTranslit.transliterateLineEnToAm(nameVal);
        }

        const posVal = document.getElementById('position').value.trim();
        let posAmVal = (document.getElementById('position-am')?.value || '').trim();
        if (!posAmVal && window.MullegeIDCard) {
            posAmVal = window.MullegeIDCard.getAmharicPosition({ position: posVal });
        }

        const existingRec = editingId ? employees.find(x => x.id === editingId) : null;
        const assignedEmpId = editingId ? (existingRec?.empId || generateEmpId()) : generateEmpId();

        const empData = {
            id:              editingId || Date.now(),
            empId:           assignedEmpId,
            name:            nameVal,
            nameAm:          nameAmVal,
            sex:             document.getElementById('sex').value,
            department:      document.getElementById('department').value.trim(),
            position:        posVal,
            positionAm:      posAmVal,
            subcity:         (document.getElementById('subcity')?.value || '').trim() || 'N/S/L — 10',
            cardCode:        (document.getElementById('card-code')?.value || '').trim() || assignedEmpId,
            hireDate:        document.getElementById('hire-date').value,
            salary:          document.getElementById('salary').value,
            empType:         document.getElementById('emp-type').value,
            empStatus:       document.getElementById('emp-status').value || 'Active',
            address:         document.getElementById('address').value.trim(),
            phoneNumber:     document.getElementById('phone-number').value.trim(),
            emergencyContact: document.getElementById('emergency-contact').value.trim(),
            workRecord:      document.getElementById('work-record').value.trim(),
            bankAccount:     document.getElementById('bank-account').value.trim(),
            photoUrl:        photoUrlInput?.value || existingRec?.photoUrl || ''
        };

        const isNew = !editingId;

        if (editingId) {
            const idx = employees.findIndex(e => e.id === editingId);
            if (idx !== -1) employees[idx] = empData;
            showMessage('✅ Employee updated successfully!');
        } else {
            employees.push(empData);
            showMessage('✅ Employee registered! Official ID Card generated.');
        }

        saveEmployees();
        renderTable();
        renderDashboard();
        renderIDCardsTab();
        clearForm();

        // Automatically give them an ID Card based on the redesigned specification!
        if (isNew && window.MullegeIDCard && window.MullegeIDCard.openModal) {
            setTimeout(() => {
                window.MullegeIDCard.openModal(empData, true);
            }, 250);
        }
    });

    updateBtn?.addEventListener('click', () =>
        form.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }))
    );

    const editEmployee = (emp) => {
        if (!emp) return;
        editingId = emp.id;
        document.getElementById('employee-name').value      = emp.name       || '';
        if (document.getElementById('employee-name-am')) document.getElementById('employee-name-am').value = emp.nameAm || '';
        document.getElementById('sex').value               = emp.sex        || '';
        document.getElementById('department').value         = emp.department || '';
        document.getElementById('position').value           = emp.position   || '';
        if (document.getElementById('position-am')) document.getElementById('position-am').value = emp.positionAm || '';
        if (document.getElementById('subcity')) document.getElementById('subcity').value = emp.subcity || '';
        if (document.getElementById('card-code')) document.getElementById('card-code').value = emp.cardCode || emp.empId || '';
        document.getElementById('hire-date').value          = emp.hireDate   || '';
        document.getElementById('salary').value             = emp.salary     || '';
        document.getElementById('emp-type').value           = emp.empType    || '';
        document.getElementById('emp-status').value         = emp.empStatus  || 'Active';
        document.getElementById('address').value            = emp.address           || '';
        document.getElementById('phone-number').value       = emp.phoneNumber       || '';
        document.getElementById('emergency-contact').value  = emp.emergencyContact  || '';
        document.getElementById('work-record').value        = emp.workRecord        || '';
        document.getElementById('bank-account').value       = emp.bankAccount       || '';
        updatePhotoPreview(emp.photoUrl || '');

        if (addBtn)    addBtn.style.display    = 'none';
        if (updateBtn) updateBtn.style.display = 'inline-block';
        if (formHeading) formHeading.textContent = `✏️ Edit: ${emp.name}`;
        switchTab('add-edit');
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.editEmployee = editEmployee;

    // =========================================================
    // TABLE ACTIONS — VIEW / EDIT / DELETE
    // =========================================================
    document.querySelector('#employee-table tbody')?.addEventListener('click', (e) => {
        const btn = e.target.closest('button');
        if (!btn) return;
        const row = btn.closest('tr');
        const id  = parseInt(row.dataset.id);
        const emp = employees.find(e => e.id === id);
        if (!emp) return;

        if (btn.classList.contains('view-btn')) {
            openModal(emp);
        }

        if (btn.classList.contains('idcard-btn')) {
            if (window.MullegeIDCard && window.MullegeIDCard.openModal) {
                window.MullegeIDCard.openModal(emp, false);
            }
        }

        if (btn.classList.contains('contract-btn')) {
            generateContract(emp);
        }

        if (btn.classList.contains('edit-btn')) {
            editEmployee(emp);
        }

        if (btn.classList.contains('resign-btn')) {
            openResignModal(emp);
        }

        if (btn.classList.contains('checklist-btn')) {
            openChecklistModal(emp);
        }

        if (btn.classList.contains('docs-btn')) {
            openDocsModal(emp);
        }

        if (btn.classList.contains('delete-btn')) {
            if (confirm(`Delete "${emp.name}"? This cannot be undone.`)) {
                employees = employees.filter(e => e.id !== id);
                saveEmployees();
                renderTable();
                renderDashboard();
                renderIDCardsTab();
            }
        }
    });

    // =========================================================
    // ID CARDS GALLERY TAB RENDER
    // =========================================================
    const renderIDCardsTab = () => {
        const container = document.getElementById('portal-cards-list');
        const deptSel   = document.getElementById('portal-card-filter-dept');
        const statusSel = document.getElementById('portal-card-filter-status');
        const searchInp = document.getElementById('portal-card-search');
        const countEl   = document.getElementById('portal-card-count');
        if (!container) return;

        if (deptSel) {
            const cur = deptSel.value;
            const depts = [...new Set(employees.map(e => e.department).filter(Boolean))].sort();
            deptSel.innerHTML = '<option value="">All Departments</option>' +
                depts.map(d => `<option value="${d}"${d===cur?' selected':''}>${d}</option>`).join('');
        }

        const q = (searchInp?.value || '').toLowerCase();
        const selDept = deptSel?.value || '';
        const selStatus = statusSel?.value || '';

        let list = employees.slice();
        if (selDept) list = list.filter(e => e.department === selDept);
        if (selStatus) list = list.filter(e => (e.empStatus || 'Active') === selStatus);
        if (q) list = list.filter(e => ((e.name||'') + ' ' + (e.nameAm||'') + ' ' + (e.position||'') + ' ' + (e.positionAm||'') + ' ' + (e.department||'') + ' ' + (e.empId||'') + ' ' + (e.cardCode||'')).toLowerCase().includes(q));

        if (countEl) {
            countEl.textContent = `${list.length} Card${list.length !== 1 ? 's' : ''}`;
        }

        if (list.length === 0) {
            container.innerHTML = `
                <div class="empty-state">
                    <div class="empty-icon">🪪</div>
                    <p style="font-weight:600;margin-bottom:6px">No matching employee ID cards found.</p>
                    <p class="text-muted" style="font-size:0.85rem">Try clearing your filters or click "Add Employee &amp; Issue ID" to create a new badge.</p>
                </div>`;
            return;
        }

        container.innerHTML = list.map(emp => `
            <div class="card-section" style="margin-bottom:28px;background:var(--card-bg, #ffffff);border:1px solid var(--border,#e2e8f0);border-radius:12px;padding:16px;box-shadow:0 2px 8px rgba(0,0,0,0.04)">
                <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;padding:0 4px;flex-wrap:wrap;gap:10px">
                    <div>
                        <strong style="font-size:1.08rem;color:var(--text)">${emp.name}</strong>
                        ${emp.nameAm ? `<span style="font-size:0.92rem;color:var(--text-muted);margin-left:6px">(${emp.nameAm})</span>` : ''}
                        <div style="font-size:0.85rem;color:var(--text-muted);margin-top:2px">
                            <span>🏢 ${emp.department || '—'}</span> &nbsp;·&nbsp;
                            <span>💼 ${emp.position || '—'}</span> &nbsp;·&nbsp;
                            <span>🪪 ${emp.cardCode || emp.empId || '—'}</span> &nbsp;·&nbsp;
                            <span class="badge badge-${(emp.empStatus||'Active').toLowerCase().replace(' ','-')}">${emp.empStatus || 'Active'}</span>
                        </div>
                    </div>
                    <div style="display:flex;gap:8px;flex-wrap:wrap">
                        <button type="button" class="secondary" onclick="window.MullegeIDCard.openModal(employees.find(e=>e.id===${emp.id}))" style="font-size:0.82rem;padding:6px 14px;font-weight:600">🖨️ Print Single Card</button>
                        <button type="button" class="secondary" onclick="window.editEmployee(employees.find(e=>e.id===${emp.id}))" style="font-size:0.82rem;padding:6px 14px;background:#f0fdf4;color:#166534;border:1px solid #bbf7d0">✏️ Edit in Employee Form</button>
                    </div>
                </div>
                ${window.MullegeIDCard ? window.MullegeIDCard.renderCardHTML(emp) : ''}
            </div>
        `).join('');
    };

    document.getElementById('portal-card-search')?.addEventListener('input', renderIDCardsTab);
    document.getElementById('portal-card-filter-dept')?.addEventListener('change', renderIDCardsTab);
    document.getElementById('portal-card-filter-status')?.addEventListener('change', renderIDCardsTab);
    document.getElementById('btn-add-emp-from-idtab')?.addEventListener('click', () => switchTab('add-edit'));
    document.getElementById('btn-print-portal-cards')?.addEventListener('click', () => window.print());

    // =========================================================
    // TOAST UTILITY
    // =========================================================
    const showToast = (msg, type = 'success') => {
        const t = document.createElement('div');
        t.textContent = msg;
        t.style.cssText = [
            'position:fixed;bottom:24px;right:24px;z-index:9999;',
            `background:${type === 'success' ? '#16a34a' : '#dc2626'};`,
            'color:#fff;padding:12px 20px;border-radius:10px;',
            'font-size:.88rem;font-weight:600;',
            'box-shadow:0 4px 16px rgba(0,0,0,.22);',
            'animation:toastIn .3s ease;',
        ].join('');
        document.body.appendChild(t);
        setTimeout(() => t.remove(), 3200);
    };

    // =========================================================
    // RESIGN MODAL
    // =========================================================
    let resignEmpId = null;

    const openResignModal = (emp) => {
        resignEmpId = emp.id;
        const body = document.getElementById('resign-modal-body');
        if (!body) return;
        const today = new Date().toISOString().split('T')[0];
        body.innerHTML = `
            <div class="resign-warning">
                <span style="font-size:18px">⚠️</span>
                <span>You are about to process the resignation of <strong>${emp.name}</strong> (${emp.empId||'—'}).
                Their status will change to <em>Resigned</em>. You can reverse this by editing the employee record.</span>
            </div>
            <div class="form-grid" style="grid-template-columns:1fr;gap:14px;margin-top:14px">
                <div class="fg">
                    <label>Last Working Day <span class="req">*</span></label>
                    <input type="date" id="resign-date" value="${today}">
                </div>
                <div class="fg">
                    <label>Reason for Resignation <span class="req">*</span></label>
                    <select id="resign-reason-type">
                        <option value="">— Select reason —</option>
                        <option value="Voluntary Resignation">Voluntary Resignation</option>
                        <option value="Better Opportunity">Better Opportunity</option>
                        <option value="Personal Reasons">Personal Reasons</option>
                        <option value="Relocation">Relocation</option>
                        <option value="Health Reasons">Health Reasons</option>
                        <option value="Career Change">Career Change</option>
                        <option value="End of Contract">End of Contract</option>
                        <option value="Other">Other</option>
                    </select>
                </div>
                <div class="fg">
                    <label>Additional Notes (optional)</label>
                    <textarea id="resign-notes" rows="2" placeholder="Additional details…"></textarea>
                </div>
                <div style="display:flex;gap:10px">
                    <button id="resign-confirm-btn" style="flex:1;background:linear-gradient(135deg,#dc2626,#b91c1c);color:#fff;border:none;border-radius:8px;padding:10px;font-weight:700;cursor:pointer">🚪 Confirm Resignation</button>
                    <button id="resign-cancel-btn" class="secondary" style="flex:1">Cancel</button>
                </div>
            </div>`;
        document.getElementById('resign-modal').classList.add('open');

        document.getElementById('resign-confirm-btn').addEventListener('click', () => {
            const lastDay = document.getElementById('resign-date').value;
            const reason  = document.getElementById('resign-reason-type').value;
            const notes   = document.getElementById('resign-notes').value.trim();
            if (!lastDay) { alert('Please select the last working day.'); return; }
            if (!reason)  { alert('Please select a resignation reason.'); return; }
            const idx = employees.findIndex(e => e.id === resignEmpId);
            if (idx === -1) return;
            employees[idx].empStatus    = 'Resigned';
            employees[idx].resignedAt   = lastDay;
            employees[idx].resignReason = reason + (notes ? ` — ${notes}` : '');
            saveEmployees();

            // Auto-create offboarding checklist if not already exists
            if (!checklists.find(c => c.empId === resignEmpId)) {
                checklists.push({
                    id:        Date.now(),
                    empId:     resignEmpId,
                    createdAt: new Date().toISOString(),
                    items:     OFFBOARDING_ITEMS.map(i => ({ ...i, done: false, doneAt: null })),
                });
                saveChecklists();
            }

            document.getElementById('resign-modal').classList.remove('open');
            renderTable();
            renderDashboard();
            showToast(`${employees[idx].name} has been marked as Resigned. Offboarding checklist created.`);
        });

        document.getElementById('resign-cancel-btn').addEventListener('click', () => {
            document.getElementById('resign-modal').classList.remove('open');
        });
    };

    document.getElementById('resign-modal-close')?.addEventListener('click', () => {
        document.getElementById('resign-modal').classList.remove('open');
    });
    document.getElementById('resign-modal')?.addEventListener('click', (e) => {
        if (e.target === e.currentTarget) e.currentTarget.classList.remove('open');
    });

    // =========================================================
    // DOCS MODAL
    // =========================================================
    let docsEmpId = null;

    const fileIcon = (type) => {
        if (!type) return '📎';
        if (type.includes('pdf'))   return '📄';
        if (type.includes('image')) return '🖼️';
        if (type.includes('word') || type.includes('document')) return '📝';
        if (type.includes('sheet') || type.includes('excel'))   return '📊';
        if (type.includes('text')) return '📃';
        return '📎';
    };

    const formatSize = (bytes) => {
        if (bytes < 1024)       return `${bytes} B`;
        if (bytes < 1024*1024)  return `${(bytes/1024).toFixed(1)} KB`;
        return `${(bytes/1024/1024).toFixed(1)} MB`;
    };

    const renderDocsModal = (emp) => {
        const body    = document.getElementById('docs-modal-body');
        if (!body) return;
        const empDocs = docs.filter(d => d.empId === emp.id);

        body.innerHTML = `
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px">
                <div style="font-size:0.82rem;color:var(--text-muted)">
                    ${empDocs.length} document${empDocs.length !== 1 ? 's' : ''} for <strong>${emp.name}</strong>
                </div>
                <label class="upload-doc-btn" for="doc-file-input">📤 Upload</label>
                <input type="file" id="doc-file-input" style="display:none"
                    accept=".pdf,.doc,.docx,.jpg,.jpeg,.png,.xls,.xlsx,.txt,.csv">
            </div>
            <div style="font-size:0.72rem;color:#92400e;background:#fffbeb;border:1px solid #fde68a;border-radius:6px;padding:7px 10px;margin-bottom:14px">
                ⚠️ Files are stored in your browser. Keep each file under 2 MB to avoid storage limits.
            </div>
            ${empDocs.length === 0
                ? `<div class="empty-state" style="padding:24px 0"><div class="empty-icon">📎</div><p>No documents yet. Click Upload to add the first one.</p></div>`
                : empDocs.map(d => `
                    <div class="doc-item">
                        <div class="doc-icon">${fileIcon(d.type)}</div>
                        <div class="doc-info">
                            <div class="doc-name" title="${d.name}">${d.name}</div>
                            <div class="doc-meta">${formatSize(d.size)} · ${d.uploadedBy} · ${new Date(d.uploadedAt).toLocaleDateString('en-GB',{day:'2-digit',month:'short',year:'numeric'})}</div>
                        </div>
                        <div class="doc-actions">
                            <button class="doc-download-btn" data-did="${d.id}" title="Download">⬇️</button>
                            <button class="doc-delete-btn"   data-did="${d.id}" title="Delete">🗑️</button>
                        </div>
                    </div>`).join('')}`;

        document.getElementById('doc-file-input')?.addEventListener('change', (e) => {
            const file = e.target.files[0];
            if (!file) return;
            if (file.size > 2 * 1024 * 1024) {
                alert('File is larger than 2 MB. Please upload a smaller file.');
                return;
            }
            const reader = new FileReader();
            reader.onload = (ev) => {
                const u = typeof Auth !== 'undefined' ? Auth.getUser() : null;
                docs.push({
                    id:         Date.now(),
                    empId:      emp.id,
                    name:       file.name,
                    type:       file.type,
                    size:       file.size,
                    data:       ev.target.result,
                    uploadedBy: u ? u.name : 'HR Manager',
                    uploadedAt: new Date().toISOString(),
                });
                saveDocs();
                renderDocsModal(emp);
                renderTable();
            };
            reader.readAsDataURL(file);
        });

        body.querySelectorAll('.doc-download-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const doc = docs.find(d => d.id === parseInt(btn.dataset.did));
                if (!doc) return;
                const a = document.createElement('a');
                a.href = doc.data;
                a.download = doc.name;
                a.click();
            });
        });

        body.querySelectorAll('.doc-delete-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const doc = docs.find(d => d.id === parseInt(btn.dataset.did));
                if (!doc || !confirm(`Delete "${doc.name}"?`)) return;
                docs = docs.filter(d => d.id !== parseInt(btn.dataset.did));
                saveDocs();
                renderDocsModal(emp);
                renderTable();
            });
        });
    };

    const openDocsModal = (emp) => {
        docsEmpId = emp.id;
        renderDocsModal(emp);
        document.getElementById('docs-modal').classList.add('open');
    };

    document.getElementById('docs-modal-close')?.addEventListener('click', () => {
        document.getElementById('docs-modal').classList.remove('open');
    });
    document.getElementById('docs-modal')?.addEventListener('click', (e) => {
        if (e.target === e.currentTarget) e.currentTarget.classList.remove('open');
    });

    // =========================================================
    // OFFBOARDING CHECKLIST MODAL
    // =========================================================
    const renderChecklistModal = (emp) => {
        const body = document.getElementById('ob-modal-body');
        if (!body) return;

        let cl = checklists.find(c => c.empId === emp.id);
        if (!cl) {
            cl = {
                id:        Date.now(),
                empId:     emp.id,
                createdAt: new Date().toISOString(),
                items:     OFFBOARDING_ITEMS.map(i => ({ ...i, done: false, doneAt: null })),
            };
            checklists.push(cl);
            saveChecklists();
        }

        const done  = cl.items.filter(i => i.done).length;
        const total = cl.items.length;
        const pct   = Math.round((done / total) * 100);
        const complete = done === total;

        const statusPill = complete
            ? `<span class="ob-status-pill" style="background:#dcfce7;color:#166534;border:1px solid #bbf7d0">✅ Complete</span>`
            : `<span class="ob-status-pill" style="background:#fef9c3;color:#854d0e;border:1px solid #fde68a">⏳ In Progress — ${done}/${total}</span>`;

        body.innerHTML = `
            <div style="display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:12px;gap:10px;flex-wrap:wrap">
                <div>
                    <div style="font-weight:700;font-size:0.95rem;color:var(--text)">${emp.name} <span style="font-size:0.78rem;color:var(--text-muted);font-weight:400">${emp.empId||''}</span></div>
                    <div style="font-size:0.78rem;color:var(--text-muted);margin-top:2px">Last Day: ${emp.resignedAt||'—'} · ${emp.resignReason||'—'}</div>
                </div>
                <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
                    ${statusPill}
                    <button class="ob-print-btn" id="ob-print-btn">🖨️ Print</button>
                </div>
            </div>

            <div style="display:flex;justify-content:space-between;font-size:0.76rem;color:var(--text-muted);margin-bottom:2px">
                <span>Progress</span><span>${pct}%</span>
            </div>
            <div class="ob-progress-wrap">
                <div class="ob-progress-bar" style="width:${pct}%"></div>
            </div>
            <div style="font-size:0.72rem;color:var(--text-muted);margin-bottom:14px;text-align:right">${done} of ${total} tasks completed</div>

            <div id="ob-items-list">
                ${cl.items.map((item, idx) => `
                    <div class="ob-item ${item.done ? 'done' : ''}" data-iidx="${idx}">
                        <div class="ob-cb">${item.done ? '✓' : ''}</div>
                        <div style="flex:1">
                            <div class="ob-text">${item.text}</div>
                            ${item.done && item.doneAt ? `<div style="font-size:0.7rem;color:#16a34a;margin-top:2px">Completed ${new Date(item.doneAt).toLocaleDateString('en-GB',{day:'2-digit',month:'short',year:'numeric'})}</div>` : ''}
                        </div>
                    </div>`).join('')}
            </div>

            <div style="margin-top:16px;display:flex;gap:10px">
                <button id="ob-mark-all-btn" class="secondary" style="font-size:0.8rem;padding:7px 14px">${complete ? '↩ Reset All' : '✅ Mark All Done'}</button>
            </div>`;

        // Toggle item
        body.querySelectorAll('.ob-item').forEach(el => {
            el.addEventListener('click', () => {
                const iidx = parseInt(el.dataset.iidx);
                cl.items[iidx].done  = !cl.items[iidx].done;
                cl.items[iidx].doneAt = cl.items[iidx].done ? new Date().toISOString() : null;
                saveChecklists();
                renderChecklistModal(emp);
                renderTable();
            });
        });

        // Mark all / reset all
        document.getElementById('ob-mark-all-btn')?.addEventListener('click', () => {
            const nowDone = !complete;
            cl.items.forEach(i => { i.done = nowDone; i.doneAt = nowDone ? new Date().toISOString() : null; });
            saveChecklists();
            renderChecklistModal(emp);
            renderTable();
        });

        // Print
        document.getElementById('ob-print-btn')?.addEventListener('click', () => {
            const win = window.open('', '_blank', 'width=700,height=900');
            win.document.write(`<!DOCTYPE html><html><head><title>Offboarding Checklist – ${emp.name}</title>
            <style>
                body{font-family:Arial,sans-serif;padding:32px;color:#111;max-width:680px;margin:0 auto}
                h2{font-size:1.1rem;margin-bottom:4px}
                .meta{font-size:.8rem;color:#666;margin-bottom:20px}
                .item{display:flex;align-items:center;gap:10px;padding:8px 0;border-bottom:1px solid #eee;font-size:.85rem}
                .cb{width:16px;height:16px;border:2px solid #ccc;border-radius:3px;display:inline-flex;align-items:center;justify-content:center;font-size:10px;flex-shrink:0;background:${complete?'#16a34a':'#fff'}}
                .done-text{text-decoration:line-through;color:#999}
                .progress{background:#e5e7eb;border-radius:99px;height:8px;margin-bottom:20px;overflow:hidden}
                .bar{height:100%;background:#16a34a;border-radius:99px;width:${pct}%}
                .footer{margin-top:24px;font-size:.72rem;color:#999}
            </style></head><body>
            <h2>Offboarding Checklist — ${emp.name} (${emp.empId||''})</h2>
            <div class="meta">Department: ${emp.department||'—'} &nbsp;|&nbsp; Last Day: ${emp.resignedAt||'—'} &nbsp;|&nbsp; Reason: ${emp.resignReason||'—'}</div>
            <div class="progress"><div class="bar"></div></div>
            <p style="font-size:.8rem;margin-bottom:12px;color:#555">Progress: ${done}/${total} (${pct}%)</p>
            ${cl.items.map(i=>`<div class="item">
                <div class="cb" style="background:${i.done?'#16a34a':'#fff'};border-color:${i.done?'#16a34a':'#ccc'};color:#fff">${i.done?'✓':''}</div>
                <span class="${i.done?'done-text':''}">${i.text}</span>
                ${i.done&&i.doneAt?`<span style="margin-left:auto;font-size:.68rem;color:#16a34a">${new Date(i.doneAt).toLocaleDateString('en-GB')}</span>`:''}
            </div>`).join('')}
            <div class="footer">Generated ${new Date().toLocaleString('en-GB')} — Mullege Coffee Exporter Plc</div>
            </body></html>`);
            win.document.close();
            win.print();
        });
    };

    const openChecklistModal = (emp) => {
        renderChecklistModal(emp);
        document.getElementById('ob-modal').classList.add('open');
    };

    document.getElementById('ob-modal-close')?.addEventListener('click', () => {
        document.getElementById('ob-modal').classList.remove('open');
    });
    document.getElementById('ob-modal')?.addEventListener('click', (e) => {
        if (e.target === e.currentTarget) e.currentTarget.classList.remove('open');
    });

    // =========================================================
    // BANK TOGGLE
    // =========================================================
    document.getElementById('toggle-bank-btn')?.addEventListener('click', () => {
        if (showBank) {
            showBank = false;
            renderTable();
            document.getElementById('toggle-bank-btn').textContent = '🔒 Show Bank Accounts';
            return;
        }
        const pw = prompt('Enter password to view bank accounts:');
        if (pw === 'Finance@23') {
            showBank = true;
            renderTable();
            document.getElementById('toggle-bank-btn').textContent = '🔓 Hide Bank Accounts';
        } else if (pw !== null) {
            alert('Incorrect password!');
        }
    });

    // =========================================================
    // EXPORT EXCEL (employees)
    // =========================================================
    document.getElementById('export-excel')?.addEventListener('click', () => {
        if (employees.length === 0) return;
        const data = employees.map(e => ({
            'Employee ID':         e.empId        || '',
            'Full Name':           e.name         || '',
            'Sex':                 e.sex          || '',
            'Department':          e.department   || '',
            'Position':            e.position     || '',
            'Hire Date':           e.hireDate     || '',
            'Salary (ETB)':        e.salary       || '',
            'Employment Type':     e.empType      || '',
            'Employment Status':   e.empStatus    || 'Active',
            'Address':             e.address      || '',
            'Phone Number':        e.phoneNumber  || '',
            'Emergency Contact':   e.emergencyContact || '',
            'Work Record':         e.workRecord   || '',
            'Bank Account':        e.bankAccount  || '',
        }));
        const ws = XLSX.utils.json_to_sheet(data);
        const wb = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(wb, ws, 'Employees');
        XLSX.writeFile(wb, 'Mullege_Employees.xlsx');
    });

    // =========================================================
    // CLEAR ALL
    // =========================================================
    document.getElementById('clear-data')?.addEventListener('click', () => {
        if (confirm('Delete ALL employee records? This cannot be undone.')) {
            employees = [];
            saveEmployees();
            renderTable();
            renderDashboard();
            renderDeptSummary();
            renderPayroll();
        }
    });

    // =========================================================
    // DEPARTMENT SUMMARY
    // =========================================================
    const renderDeptSummary = () => {
        const tbody  = document.getElementById('dept-tbody');
        const tfoot  = document.getElementById('dept-tfoot');
        const empty  = document.getElementById('dept-empty');
        if (!tbody) return;

        if (employees.length === 0) {
            tbody.innerHTML = '';
            tfoot.innerHTML = '';
            if (empty) empty.style.display = 'block';
            return;
        }
        if (empty) empty.style.display = 'none';

        const deptMap = {};
        employees.forEach(e => {
            const dept = e.department || 'Unassigned';
            if (!deptMap[dept]) deptMap[dept] = { count:0, male:0, female:0, payroll:0, active:0 };
            deptMap[dept].count++;
            if (e.sex === 'Male')   deptMap[dept].male++;
            if (e.sex === 'Female') deptMap[dept].female++;
            if ((e.empStatus||'Active') === 'Active') deptMap[dept].active++;
            deptMap[dept].payroll += Number(e.salary) || 0;
        });

        const totalPayroll = Object.values(deptMap).reduce((s,d) => s + d.payroll, 0);
        const maxPayroll   = Math.max(...Object.values(deptMap).map(d => d.payroll));
        const sorted       = Object.entries(deptMap).sort((a,b) => b[1].payroll - a[1].payroll);

        tbody.innerHTML = '';
        sorted.forEach(([dept, d]) => {
            const avg  = d.count > 0 ? Math.round(d.payroll / d.count) : 0;
            const pct  = totalPayroll > 0 ? ((d.payroll / totalPayroll) * 100).toFixed(1) : '0.0';
            const barW = maxPayroll  > 0 ? Math.round((d.payroll / maxPayroll) * 100) : 0;
            const tr   = document.createElement('tr');
            tr.innerHTML = `
                <td style="font-weight:600">${dept}</td>
                <td class="td-center">${d.count}</td>
                <td class="td-center"><span class="badge badge-male">${d.male}</span></td>
                <td class="td-center"><span class="badge badge-female">${d.female}</span></td>
                <td class="td-center"><span class="badge badge-active">${d.active}</span></td>
                <td class="td-right">ETB ${d.payroll.toLocaleString()}</td>
                <td class="td-right">ETB ${avg.toLocaleString()}</td>
                <td class="td-right">
                    <div class="payroll-bar-wrap">
                        <span>${pct}%</span>
                        <div class="payroll-bar"><div class="payroll-bar-fill" style="width:${barW}%"></div></div>
                    </div>
                </td>
            `;
            tbody.appendChild(tr);
        });

        const totCount  = employees.length;
        const totMale   = employees.filter(e => e.sex === 'Male').length;
        const totFemale = employees.filter(e => e.sex === 'Female').length;
        const totActive = employees.filter(e => (e.empStatus||'Active') === 'Active').length;
        const totAvg    = totCount > 0 ? Math.round(totalPayroll / totCount) : 0;
        tfoot.innerHTML = `
            <tr>
                <td>Total (${sorted.length} dept${sorted.length!==1?'s':''})</td>
                <td class="td-center">${totCount}</td>
                <td class="td-center">${totMale}</td>
                <td class="td-center">${totFemale}</td>
                <td class="td-center">${totActive}</td>
                <td class="td-right">ETB ${totalPayroll.toLocaleString()}</td>
                <td class="td-right">ETB ${totAvg.toLocaleString()}</td>
                <td class="td-right">100%</td>
            </tr>
        `;
    };

    // =========================================================
    // PERFORMANCE REVIEWS
    // =========================================================
    const PR_CATS = [
        { key: 'attendance',    label: 'Attendance & Punctuality' },
        { key: 'workQuality',   label: 'Quality of Work'          },
        { key: 'teamwork',      label: 'Teamwork & Collaboration' },
        { key: 'communication', label: 'Communication Skills'      },
        { key: 'initiative',    label: 'Initiative & Innovation'   },
        { key: 'adherence',     label: 'Policy Adherence'         },
    ];

    const prRatings = {};   // current form star ratings
    PR_CATS.forEach(c => { prRatings[c.key] = 0; });

    const starsHTML = (rating, max = 5, cls = '') =>
        Array.from({ length: max }, (_, i) =>
            `<span style="color:${i < rating ? '#f59e0b' : '#d1d5db'};font-size:13px">★</span>`
        ).join('');

    const scoreColor = (s) => {
        if (s >= 4.5) return { bg:'#dcfce7', color:'#166534', border:'#bbf7d0' };
        if (s >= 3.5) return { bg:'#eff6ff', color:'#1e40af', border:'#bfdbfe' };
        if (s >= 2.5) return { bg:'#fef9c3', color:'#854d0e', border:'#fde68a' };
        return { bg:'#fee2e2', color:'#991b1b', border:'#fecaca' };
    };

    const prUpdateOverall = () => {
        const vals = Object.values(prRatings).filter(v => v > 0);
        const avg  = vals.length ? (vals.reduce((a, b) => a + b, 0) / PR_CATS.length) : 0;
        const starsEl = document.getElementById('pr-ov-stars');
        const numEl   = document.getElementById('pr-ov-num');
        if (starsEl) starsEl.innerHTML = avg > 0 ? starsHTML(Math.round(avg)) : '——';
        if (numEl)   numEl.textContent  = avg > 0 ? avg.toFixed(1) : '—';
    };

    const buildStarWidget = (catKey, container) => {
        const wrap = document.createElement('div');
        wrap.className = 'pr-stars';
        wrap.dataset.cat = catKey;
        for (let i = 1; i <= 5; i++) {
            const s = document.createElement('span');
            s.textContent = '★';
            s.dataset.val = i;
            s.addEventListener('click', () => {
                prRatings[catKey] = i;
                wrap.querySelectorAll('span').forEach((sp, idx) => {
                    sp.classList.toggle('filled', idx < i);
                });
                prUpdateOverall();
            });
            wrap.appendChild(s);
        }
        container.appendChild(wrap);
    };

    const renderPerformance = () => {
        const catsEl = document.getElementById('pr-cats');
        if (catsEl && !catsEl.dataset.built) {
            catsEl.dataset.built = '1';
            PR_CATS.forEach(c => {
                const row = document.createElement('div');
                row.className = 'pr-cat-row';
                row.innerHTML = `<span class="pr-cat-label">${c.label}</span>`;
                buildStarWidget(c.key, row);
                catsEl.appendChild(row);
            });
        }

        // Set current year default
        const yrEl = document.getElementById('pr-year');
        if (yrEl && !yrEl.value) yrEl.value = new Date().getFullYear();

        // Auto-fill reviewer from session
        const revEl = document.getElementById('pr-reviewer');
        if (revEl && !revEl.value) {
            const u = typeof Auth !== 'undefined' ? Auth.getUser() : null;
            revEl.value = u ? u.name : 'HR Manager';
        }

        // Populate employee selectors
        const empSel      = document.getElementById('pr-emp');
        const filterEmpSel = document.getElementById('pr-filter-emp');
        if (empSel) {
            const prev = empSel.value;
            empSel.innerHTML = '<option value="">— Select employee —</option>';
            employees.filter(e => (e.empStatus||'Active') === 'Active').forEach(e => {
                empSel.innerHTML += `<option value="${e.id}">${e.name} (${e.empId||'—'})</option>`;
            });
            if (prev) empSel.value = prev;
        }
        if (filterEmpSel) {
            const prev = filterEmpSel.value;
            filterEmpSel.innerHTML = '<option value="">All Employees</option>';
            employees.forEach(e => {
                filterEmpSel.innerHTML += `<option value="${e.id}">${e.name}</option>`;
            });
            if (prev) filterEmpSel.value = prev;
        }

        renderReviewHistory();
    };

    const renderReviewHistory = () => {
        const container = document.getElementById('pr-history');
        const emptyEl   = document.getElementById('pr-empty');
        const chipsEl   = document.getElementById('pr-chips');
        if (!container) return;

        const filterEmp    = document.getElementById('pr-filter-emp')?.value || '';
        const filterPeriod = document.getElementById('pr-filter-period')?.value || '';
        const filterYear   = document.getElementById('pr-filter-year')?.value || '';

        let filtered = reviews.slice();
        if (filterEmp)    filtered = filtered.filter(r => String(r.empId) === filterEmp);
        if (filterPeriod) filtered = filtered.filter(r => r.period === filterPeriod);
        if (filterYear)   filtered = filtered.filter(r => String(r.year) === filterYear);

        // Sort newest first
        filtered.sort((a, b) => b.id - a.id);

        if (filtered.length === 0) {
            container.innerHTML = '';
            if (emptyEl) emptyEl.style.display = 'block';
            if (chipsEl) chipsEl.innerHTML = '';
            return;
        }
        if (emptyEl) emptyEl.style.display = 'none';

        // Stats chips
        const avgOverall = filtered.reduce((a, r) => a + r.overall, 0) / filtered.length;
        const best = filtered.reduce((a, b) => a.overall >= b.overall ? a : b);
        const bestEmp = employees.find(e => e.id === best.empId);
        if (chipsEl) chipsEl.innerHTML = `
            <div class="pr-chip"><div class="prc-val">${filtered.length}</div><div class="prc-lbl">Total Reviews</div></div>
            <div class="pr-chip"><div class="prc-val">${avgOverall.toFixed(1)} ⭐</div><div class="prc-lbl">Avg Score</div></div>
            <div class="pr-chip"><div class="prc-val" style="font-size:0.88rem">${bestEmp ? bestEmp.name.split(' ')[0] : '—'}</div><div class="prc-lbl">Top Performer</div></div>
        `;

        container.innerHTML = filtered.map(r => {
            const emp   = employees.find(e => e.id === r.empId);
            const sc    = scoreColor(r.overall);
            const cats  = PR_CATS.map(c => `
                <div class="review-cat-item">
                    <span class="review-cat-name">${c.label.split(' ')[0]}</span>
                    <span class="review-cat-stars">${starsHTML(r.categories[c.key] || 0)}</span>
                </div>`).join('');
            const date  = new Date(r.createdAt).toLocaleDateString('en-GB', { day:'2-digit', month:'short', year:'numeric' });
            return `
            <div class="review-card">
                <div class="review-card-header">
                    <div>
                        <div class="review-card-title">${emp ? emp.name : 'Unknown'} <span style="font-size:0.75rem;color:var(--text-muted);font-weight:400">${emp ? (emp.empId||'') : ''}</span></div>
                        <div class="review-card-meta">${r.period} ${r.year} · ${emp ? (emp.department||'—') : '—'}</div>
                    </div>
                    <div class="review-score-pill" style="background:${sc.bg};color:${sc.color};border:1px solid ${sc.border}">
                        ${starsHTML(Math.round(r.overall))} ${r.overall.toFixed(1)}
                    </div>
                </div>
                <div class="review-cats-grid">${cats}</div>
                ${r.comments ? `<div class="review-comment">${r.comments}</div>` : ''}
                <div class="review-footer">
                    <span class="review-reviewer">Reviewed by <strong>${r.reviewer}</strong> · ${date}</span>
                    <button class="review-del-btn" data-rid="${r.id}">🗑 Delete</button>
                </div>
            </div>`;
        }).join('');

        container.querySelectorAll('.review-del-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                if (!confirm('Delete this review?')) return;
                reviews = reviews.filter(r => r.id !== parseInt(btn.dataset.rid));
                saveReviews();
                renderReviewHistory();
            });
        });
    };

    // Form submit
    document.getElementById('pr-submit')?.addEventListener('click', () => {
        const empId  = parseInt(document.getElementById('pr-emp')?.value);
        const period = document.getElementById('pr-period')?.value;
        const year   = parseInt(document.getElementById('pr-year')?.value);
        const comments  = document.getElementById('pr-comments')?.value.trim();
        const reviewer  = document.getElementById('pr-reviewer')?.value.trim() || 'HR Manager';

        if (!empId)  { alert('Please select an employee.'); return; }
        if (!year)   { alert('Please enter a year.');       return; }

        const vals = Object.values(prRatings).filter(v => v > 0);
        if (vals.length < PR_CATS.length) {
            alert('Please rate all 6 performance categories before saving.');
            return;
        }

        const overall = Math.round((vals.reduce((a, b) => a + b, 0) / PR_CATS.length) * 10) / 10;

        reviews.push({
            id:         Date.now(),
            empId,
            period,
            year,
            categories: { ...prRatings },
            overall,
            comments,
            reviewer,
            createdAt:  new Date().toISOString(),
        });
        saveReviews();

        // Reset form
        PR_CATS.forEach(c => { prRatings[c.key] = 0; });
        document.querySelectorAll('#pr-cats .pr-stars span').forEach(s => s.classList.remove('filled'));
        prUpdateOverall();
        document.getElementById('pr-emp').value      = '';
        document.getElementById('pr-comments').value = '';

        renderReviewHistory();

        const btn = document.getElementById('pr-submit');
        const orig = btn.textContent;
        btn.textContent = '✅ Review Saved!';
        btn.style.background = '#16a34a';
        setTimeout(() => { btn.textContent = orig; btn.style.background = ''; }, 2000);
    });

    // Filter events
    ['pr-filter-emp','pr-filter-period','pr-filter-year'].forEach(id => {
        document.getElementById(id)?.addEventListener('change', renderReviewHistory);
        document.getElementById(id)?.addEventListener('input',  renderReviewHistory);
    });
    document.getElementById('pr-filter-clear')?.addEventListener('click', () => {
        ['pr-filter-emp','pr-filter-period','pr-filter-year'].forEach(id => {
            const el = document.getElementById(id);
            if (el) el.value = '';
        });
        renderReviewHistory();
    });

    // =========================================================
    // PAYROLL TAB
    // =========================================================

    // Initialise pay period to current month
    const payrollMonthInput = document.getElementById('payroll-month');
    if (payrollMonthInput) {
        const now = new Date();
        payrollMonthInput.value = `${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,'0')}`;
    }

    const getPayPeriodLabel = () => {
        const val = payrollMonthInput?.value;
        if (!val) return new Date().toLocaleString('default', { month: 'long', year: 'numeric' });
        const [y, m] = val.split('-');
        return new Date(+y, +m - 1, 1).toLocaleString('default', { month: 'long', year: 'numeric' });
    };

    const renderPayroll = () => {
        const tbody         = document.getElementById('payroll-tbody');
        const tfoot         = document.getElementById('payroll-tfoot');
        const chips         = document.getElementById('payroll-chips');
        const empty         = document.getElementById('payroll-empty');
        const exportBtn     = document.getElementById('export-payroll');
        const printBtn2     = document.getElementById('print-payroll');
        const payslipAllBtn = document.getElementById('payslip-all-btn');
        if (!tbody) return;

        const active = employees.filter(e => (e.empStatus||'Active') === 'Active');
        if (active.length === 0) {
            tbody.innerHTML = '';
            tfoot.innerHTML = '';
            if (chips) chips.innerHTML = '';
            if (empty) empty.style.display = 'block';
            [exportBtn, printBtn2, payslipAllBtn].forEach(b => { if (b) b.disabled = true; });
            return;
        }
        if (empty) empty.style.display = 'none';
        [exportBtn, printBtn2, payslipAllBtn].forEach(b => { if (b) b.disabled = false; });

        let totGross = 0, totTax = 0, totEmpPension = 0, totNetPay = 0, totEmrPension = 0;

        tbody.innerHTML = '';
        active.forEach((emp, i) => {
            const gross      = Number(emp.salary) || 0;
            const tax        = Math.round(calcTax(gross) * 100) / 100;
            const empPension = Math.round(gross * 0.07 * 100) / 100;
            const emrPension = Math.round(gross * 0.11 * 100) / 100;
            const deductions = tax + empPension;
            const netPay     = gross - deductions;

            totGross      += gross;
            totTax        += tax;
            totEmpPension += empPension;
            totNetPay     += netPay;
            totEmrPension += emrPension;

            const tr = document.createElement('tr');
            tr.dataset.empid = emp.id;
            tr.innerHTML = `
                <td class="td-center">${i + 1}</td>
                <td style="font-size:0.78rem;color:var(--text-muted)">${emp.empId||'—'}</td>
                <td style="font-weight:600">${emp.name}</td>
                <td>${emp.department||'—'}</td>
                <td>${emp.empType?`<span class="badge badge-${emp.empType.toLowerCase()}">${emp.empType}</span>`:'—'}</td>
                <td class="td-right">ETB ${gross.toLocaleString()}</td>
                <td class="td-right" style="color:#dc2626">ETB ${tax.toFixed(2)}</td>
                <td class="td-right" style="color:#d97706">ETB ${empPension.toFixed(2)}</td>
                <td class="td-right" style="color:#7c3aed">ETB ${deductions.toFixed(2)}</td>
                <td class="td-right" style="color:#16a34a;font-weight:700">ETB ${netPay.toFixed(2)}</td>
                <td class="td-right" style="color:#0e7490">ETB ${emrPension.toFixed(2)}</td>
                <td class="td-center">
                    <button class="payslip-btn" style="padding:5px 10px;font-size:0.78rem;background:linear-gradient(135deg,#f59e0b,#d97706);box-shadow:0 1px 4px rgba(245,158,11,.3)">🧾 Payslip</button>
                </td>
            `;
            tbody.appendChild(tr);
        });

        tfoot.innerHTML = `
            <tr>
                <td colspan="5">Totals (${active.length} active employees)</td>
                <td class="td-right">ETB ${totGross.toLocaleString()}</td>
                <td class="td-right">ETB ${totTax.toFixed(2)}</td>
                <td class="td-right">ETB ${totEmpPension.toFixed(2)}</td>
                <td class="td-right">ETB ${(totTax+totEmpPension).toFixed(2)}</td>
                <td class="td-right">ETB ${totNetPay.toFixed(2)}</td>
                <td class="td-right">ETB ${totEmrPension.toFixed(2)}</td>
                <td></td>
            </tr>
        `;

        if (chips) chips.innerHTML = `
            <div class="p-chip"><div class="p-val">ETB ${totGross.toLocaleString()}</div><div class="p-lbl">Total Gross</div></div>
            <div class="p-chip"><div class="p-val" style="color:#dc2626">ETB ${totTax.toFixed(0)}</div><div class="p-lbl">Total Income Tax</div></div>
            <div class="p-chip"><div class="p-val" style="color:#d97706">ETB ${totEmpPension.toFixed(0)}</div><div class="p-lbl">Employee Pension (7%)</div></div>
            <div class="p-chip"><div class="p-val" style="color:#16a34a">ETB ${totNetPay.toFixed(0)}</div><div class="p-lbl">Total Net Pay</div></div>
            <div class="p-chip"><div class="p-val" style="color:#0e7490">ETB ${totEmrPension.toFixed(0)}</div><div class="p-lbl">Employer Pension (11%)</div></div>
        `;
    };

    // Wire month-change now that renderPayroll is defined
    payrollMonthInput?.addEventListener('change', renderPayroll);

    // Per-row payslip button clicks
    document.getElementById('payroll-tbody')?.addEventListener('click', (e) => {
        if (!e.target.classList.contains('payslip-btn')) return;
        const row  = e.target.closest('tr');
        const id   = parseInt(row.dataset.empid);
        const emp  = employees.find(e => e.id === id);
        if (emp) openPayslip(emp, getPayPeriodLabel());
    });

    // All payslips in one window
    document.getElementById('payslip-all-btn')?.addEventListener('click', () => {
        const active = employees.filter(e => (e.empStatus||'Active') === 'Active');
        if (!active.length) return;
        openPayslip(active, getPayPeriodLabel(), true);
    });

    // =========================================================
    // PAYSLIP GENERATOR
    // =========================================================
    const openPayslip = (empOrArr, payPeriod, bulk = false) => {
        const list  = bulk ? empOrArr : [empOrArr];
        const now   = new Date();
        const printDate = now.toLocaleDateString('en-GB', { day:'2-digit', month:'long', year:'numeric' });

        // Determine tax band label
        const taxBandLabel = (gross) => {
            if (gross <= 600)   return '0%  (0 – 600)';
            if (gross <= 1650)  return '10% (601 – 1,650)';
            if (gross <= 3200)  return '15% (1,651 – 3,200)';
            if (gross <= 5250)  return '20% (3,201 – 5,250)';
            if (gross <= 7800)  return '25% (5,251 – 7,800)';
            if (gross <= 10900) return '30% (7,801 – 10,900)';
            return '35% (10,901+)';
        };

        const slipHTML = (emp) => {
            const gross      = Number(emp.salary) || 0;
            const tax        = Math.round(calcTax(gross) * 100) / 100;
            const empPension = Math.round(gross * 0.07 * 100) / 100;
            const emrPension = Math.round(gross * 0.11 * 100) / 100;
            const deductions = tax + empPension;
            const netPay     = gross - deductions;
            const totalCost  = gross + emrPension;
            const band       = taxBandLabel(gross);

            return `
<div class="payslip">
  <!-- ── HEADER ── -->
  <div class="ps-header">
    <div class="ps-brand">
      <div class="ps-logo"><img src="images/mullege-logo.png" alt="Mullege Logo" style="width:34px;height:34px;object-fit:contain;border-radius:6px;background:#fff;padding:2px;display:block;"></div>
      <div>
        <div class="ps-company">Mullege Coffee Exporter Plc</div>
        <div class="ps-address">Addis Ababa, Ethiopia &nbsp;·&nbsp; info@mullege.com</div>
      </div>
    </div>
    <div class="ps-title-block">
      <div class="ps-title">PAYSLIP</div>
      <div class="ps-period">${payPeriod}</div>
    </div>
  </div>

  <!-- ── EMPLOYEE INFO ── -->
  <div class="ps-info-grid">
    <div class="ps-info-col">
      <div class="ps-info-row"><span class="ps-lbl">Employee Name</span><span class="ps-val">${emp.name}</span></div>
      <div class="ps-info-row"><span class="ps-lbl">Employee ID</span><span class="ps-val">${emp.empId||'—'}</span></div>
      <div class="ps-info-row"><span class="ps-lbl">Department</span><span class="ps-val">${emp.department||'—'}</span></div>
      <div class="ps-info-row"><span class="ps-lbl">Position</span><span class="ps-val">${emp.position||'—'}</span></div>
    </div>
    <div class="ps-info-col">
      <div class="ps-info-row"><span class="ps-lbl">Employment Type</span><span class="ps-val">${emp.empType||'—'}</span></div>
      <div class="ps-info-row"><span class="ps-lbl">Hire Date</span><span class="ps-val">${emp.hireDate||'—'}</span></div>
      <div class="ps-info-row"><span class="ps-lbl">Bank Account</span><span class="ps-val">${emp.bankAccount ? '••••' + emp.bankAccount.slice(-4) : '—'}</span></div>
      <div class="ps-info-row"><span class="ps-lbl">Print Date</span><span class="ps-val">${printDate}</span></div>
    </div>
  </div>

  <!-- ── EARNINGS & DEDUCTIONS ── -->
  <div class="ps-tables">

    <div class="ps-section">
      <div class="ps-section-title ps-earn-title">EARNINGS</div>
      <table class="ps-table">
        <thead><tr><th>Description</th><th class="r">Amount (ETB)</th></tr></thead>
        <tbody>
          <tr><td>Basic Salary</td><td class="r bold">${gross.toLocaleString('en-US', {minimumFractionDigits:2})}</td></tr>
          <tr class="total-row"><td>Gross Pay</td><td class="r bold">${gross.toLocaleString('en-US', {minimumFractionDigits:2})}</td></tr>
        </tbody>
      </table>
    </div>

    <div class="ps-section">
      <div class="ps-section-title ps-ded-title">DEDUCTIONS</div>
      <table class="ps-table">
        <thead><tr><th>Description</th><th class="r">Amount (ETB)</th></tr></thead>
        <tbody>
          <tr><td>Income Tax <span class="band">${band}</span></td><td class="r" style="color:#c0392b">${tax.toLocaleString('en-US', {minimumFractionDigits:2})}</td></tr>
          <tr><td>Employee Pension (7%)</td><td class="r" style="color:#e67e22">${empPension.toLocaleString('en-US', {minimumFractionDigits:2})}</td></tr>
          <tr class="total-row"><td>Total Deductions</td><td class="r bold" style="color:#c0392b">${deductions.toLocaleString('en-US', {minimumFractionDigits:2})}</td></tr>
        </tbody>
      </table>
    </div>
  </div>

  <!-- ── NET PAY BANNER ── -->
  <div class="ps-netpay">
    <span class="ps-net-lbl">NET PAY</span>
    <span class="ps-net-val">ETB ${netPay.toLocaleString('en-US', {minimumFractionDigits:2})}</span>
  </div>

  <!-- ── EMPLOYER COST ── -->
  <div class="ps-employer">
    <span class="ps-emp-lbl">Employer Pension Contribution (11%): <strong>ETB ${emrPension.toLocaleString('en-US', {minimumFractionDigits:2})}</strong></span>
    <span class="ps-emp-lbl">Total Employment Cost: <strong>ETB ${totalCost.toLocaleString('en-US', {minimumFractionDigits:2})}</strong></span>
  </div>

  <!-- ── SIGNATURES ── -->
  <div class="ps-sigs">
    <div class="ps-sig"><div class="ps-sig-line"></div><div class="ps-sig-lbl">Employee Signature</div></div>
    <div class="ps-sig"><div class="ps-sig-line"></div><div class="ps-sig-lbl">HR Manager</div></div>
    <div class="ps-sig"><div class="ps-sig-line"></div><div class="ps-sig-lbl">Finance Manager</div></div>
  </div>

  <div class="ps-footer">This payslip is computer-generated and is valid without a physical signature. · Confidential — For addressee only.</div>
</div>`;
        };

        const allSlips = list.map(slipHTML).join('<div class="page-break"></div>');

        const html = `<!DOCTYPE html><html lang="en"><head>
<meta charset="UTF-8">
<title>Payslip — ${bulk ? 'All Employees' : list[0].name} — ${payPeriod}</title>
<style>
  @page { size: A4 portrait; margin: 14mm 14mm 12mm; }
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { font-family: 'Arial', sans-serif; font-size: 10.5px; color: #1e293b; background: #f8fafc; }
  .page-break { page-break-after: always; }

  .payslip {
    background: #fff;
    border-radius: 10px;
    overflow: hidden;
    box-shadow: 0 2px 12px rgba(0,0,0,.08);
    margin-bottom: 20px;
    border: 1px solid #e2e8f0;
  }

  /* Header */
  .ps-header {
    background: linear-gradient(135deg, #0d47a1 0%, #1565c0 60%, #1976d2 100%);
    color: #fff;
    padding: 18px 22px;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
  .ps-brand { display: flex; align-items: center; gap: 12px; }
  .ps-logo  { font-size: 26px; }
  .ps-company { font-size: 14px; font-weight: 700; letter-spacing: -.2px; }
  .ps-address { font-size: 9px; opacity: .8; margin-top: 2px; }
  .ps-title-block { text-align: right; }
  .ps-title  { font-size: 20px; font-weight: 700; letter-spacing: 3px; opacity: .95; }
  .ps-period { font-size: 10px; opacity: .8; margin-top: 4px; text-transform: uppercase; letter-spacing: .08em; }

  /* Info grid */
  .ps-info-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 0;
    padding: 16px 22px;
    background: #f8fafc;
    border-bottom: 1px solid #e2e8f0;
  }
  .ps-info-col:first-child { border-right: 1px solid #e2e8f0; padding-right: 18px; }
  .ps-info-col:last-child  { padding-left: 18px; }
  .ps-info-row { display: flex; justify-content: space-between; padding: 5px 0; border-bottom: 1px dashed #f1f5f9; font-size: 10px; }
  .ps-info-row:last-child { border-bottom: none; }
  .ps-lbl { color: #64748b; font-weight: 600; text-transform: uppercase; font-size: 8.5px; letter-spacing: .04em; }
  .ps-val { color: #1e293b; font-weight: 600; text-align: right; max-width: 55%; }

  /* Tables */
  .ps-tables { display: grid; grid-template-columns: 1fr 1fr; gap: 0; padding: 16px 22px; gap: 16px; }
  .ps-section-title { font-size: 9px; font-weight: 700; letter-spacing: .1em; text-transform: uppercase; padding: 6px 10px; border-radius: 4px 4px 0 0; margin-bottom: -1px; }
  .ps-earn-title { background: #dcfce7; color: #166534; border: 1px solid #bbf7d0; }
  .ps-ded-title  { background: #fee2e2; color: #991b1b; border: 1px solid #fecaca; }
  .ps-table { width: 100%; border-collapse: collapse; font-size: 10px; border: 1px solid #e2e8f0; }
  .ps-table thead tr { background: #f1f5f9; }
  .ps-table th { padding: 7px 10px; text-align: left; font-size: 8.5px; font-weight: 700; text-transform: uppercase; letter-spacing: .04em; color: #475569; border-bottom: 1px solid #e2e8f0; }
  .ps-table td { padding: 7px 10px; border-bottom: 1px solid #f1f5f9; color: #334155; }
  .ps-table tr:last-child td { border-bottom: none; }
  .ps-table .total-row td { background: #f8fafc; font-weight: 700; border-top: 1px solid #e2e8f0; }
  .r    { text-align: right; font-variant-numeric: tabular-nums; }
  .bold { font-weight: 700; }
  .band { font-size: 8px; color: #64748b; font-weight: 400; margin-left: 4px; }

  /* Net pay banner */
  .ps-netpay {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin: 0 22px 14px;
    padding: 14px 20px;
    background: linear-gradient(135deg, #0d47a1, #1565c0);
    border-radius: 8px;
    color: #fff;
  }
  .ps-net-lbl { font-size: 11px; font-weight: 700; letter-spacing: .12em; text-transform: uppercase; opacity: .9; }
  .ps-net-val { font-size: 18px; font-weight: 700; letter-spacing: -.3px; }

  /* Employer cost */
  .ps-employer {
    display: flex;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 8px;
    padding: 8px 22px 14px;
    font-size: 9px;
    color: #64748b;
  }
  .ps-emp-lbl strong { color: #1e293b; }

  /* Signatures */
  .ps-sigs {
    display: flex;
    justify-content: space-between;
    padding: 18px 22px 12px;
    border-top: 1px solid #e2e8f0;
    gap: 20px;
  }
  .ps-sig { flex: 1; }
  .ps-sig-line { border-top: 1px solid #94a3b8; margin-bottom: 5px; }
  .ps-sig-lbl  { font-size: 9px; color: #64748b; text-align: center; }

  /* Footer */
  .ps-footer {
    background: #f1f5f9;
    padding: 7px 22px;
    font-size: 8.5px;
    color: #94a3b8;
    text-align: center;
    border-top: 1px solid #e2e8f0;
  }
</style>
</head><body>
${allSlips}
<script>window.onload=()=>{window.print();window.onafterprint=()=>window.close()};<\/script>
</body></html>`;

        const win = window.open('', '_blank', 'width=860,height=900');
        if (win) { win.document.write(html); win.document.close(); }
    };

    // =========================================================
    // EXPORT PAYROLL EXCEL
    // =========================================================
    document.getElementById('export-payroll')?.addEventListener('click', () => {
        const active = employees.filter(e => (e.empStatus||'Active') === 'Active');
        if (active.length === 0) return;
        const rows = active.map((emp, i) => {
            const gross      = Number(emp.salary) || 0;
            const tax        = Math.round(calcTax(gross) * 100) / 100;
            const empPension = Math.round(gross * 0.07 * 100) / 100;
            const emrPension = Math.round(gross * 0.11 * 100) / 100;
            const netPay     = gross - tax - empPension;
            return {
                '#':                  i + 1,
                'Employee ID':        emp.empId      || '',
                'Name':               emp.name       || '',
                'Department':         emp.department || '',
                'Type':               emp.empType    || '',
                'Gross Salary (ETB)': gross,
                'Income Tax (ETB)':   tax,
                'Emp. Pension 7% (ETB)': empPension,
                'Total Deductions (ETB)': tax + empPension,
                'Net Pay (ETB)':      netPay,
                'Employer Pension 11% (ETB)': emrPension,
            };
        });
        const ws = XLSX.utils.json_to_sheet(rows);
        const wb = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(wb, ws, 'Payroll');
        const month = new Date().toLocaleString('default', { month: 'long', year: 'numeric' });
        XLSX.writeFile(wb, `Mullege_Payroll_${month}.xlsx`);
    });

    // =========================================================
    // PRINT PAYROLL
    // =========================================================
    document.getElementById('print-payroll')?.addEventListener('click', () => {
        const active = employees.filter(e => (e.empStatus||'Active') === 'Active');
        if (active.length === 0) return;
        const now     = new Date();
        const dateStr = now.toLocaleDateString('en-GB', { day:'2-digit', month:'long', year:'numeric' });
        let totGross = 0, totTax = 0, totEmpPension = 0, totNetPay = 0;

        const rows = active.map((emp, i) => {
            const gross      = Number(emp.salary) || 0;
            const tax        = Math.round(calcTax(gross) * 100) / 100;
            const empPension = Math.round(gross * 0.07 * 100) / 100;
            const netPay     = gross - tax - empPension;
            totGross += gross; totTax += tax; totEmpPension += empPension; totNetPay += netPay;
            return `<tr>
                <td class="center">${i+1}</td>
                <td>${emp.empId||'—'}</td>
                <td class="name">${emp.name}</td>
                <td>${emp.department||'—'}</td>
                <td class="right">ETB ${gross.toLocaleString()}</td>
                <td class="right">${tax.toFixed(2)}</td>
                <td class="right">${empPension.toFixed(2)}</td>
                <td class="right bold">${netPay.toFixed(2)}</td>
            </tr>`;
        }).join('');

        const html = `<!DOCTYPE html><html><head><meta charset="UTF-8">
<title>Payroll — Mullege Plc</title>
<style>
  @page{size:A4 landscape;margin:18mm 14mm 14mm}
  *{box-sizing:border-box;margin:0;padding:0}
  body{font-family:Arial,sans-serif;font-size:10px;color:#1e293b}
  .hdr{display:flex;justify-content:space-between;border-bottom:3px solid #0d47a1;padding-bottom:10px;margin-bottom:14px}
  .hdr h1{font-size:15px;font-weight:700;color:#0d47a1}
  .hdr .meta{text-align:right;font-size:9px;color:#64748b;line-height:1.7}
  table{width:100%;border-collapse:collapse}
  thead tr{background:#0d47a1;color:#fff}
  th{padding:7px 8px;font-size:8.5px;font-weight:700;letter-spacing:.05em;text-transform:uppercase}
  td{padding:6px 8px;border-bottom:1px solid #e2e8f0;font-size:9.5px}
  tbody tr:nth-child(even){background:#f8fafc}
  tfoot tr{background:#0d47a1;color:#fff;font-weight:700}
  tfoot td{padding:7px 8px;border-bottom:none}
  .center{text-align:center}.right{text-align:right}.name{font-weight:600}.bold{font-weight:700}
  .sig{display:flex;justify-content:space-between;margin-top:28px}
  .sig-b{text-align:center;width:180px}
  .sig-l{border-top:1px solid #334155;margin-bottom:5px}
  .sig-t{font-size:9px;color:#64748b}
  .footer{margin-top:14px;border-top:1px solid #e2e8f0;padding-top:8px;display:flex;justify-content:space-between;font-size:8.5px;color:#94a3b8}
</style></head><body>
<div class="hdr">
  <div><h1>Mullege Coffee Exporter Plc</h1><p style="font-size:9px;color:#64748b">Monthly Payroll — Confidential</p></div>
  <div class="meta"><div>Date: <strong>${dateStr}</strong></div><div>Employees: <strong>${active.length}</strong></div><div>Prepared by: <strong>HR &amp; Admin</strong></div></div>
</div>
<table>
  <thead><tr>
    <th class="center" style="width:28px">#</th>
    <th style="width:8%">ID</th>
    <th style="width:18%">Name</th>
    <th style="width:15%">Department</th>
    <th class="right" style="width:11%">Gross</th>
    <th class="right" style="width:10%">Tax</th>
    <th class="right" style="width:11%">Emp. Pension</th>
    <th class="right" style="width:11%">Net Pay</th>
  </tr></thead>
  <tbody>${rows}</tbody>
  <tfoot><tr>
    <td colspan="4">TOTALS (${active.length} employees)</td>
    <td class="right">ETB ${totGross.toLocaleString()}</td>
    <td class="right">${totTax.toFixed(2)}</td>
    <td class="right">${totEmpPension.toFixed(2)}</td>
    <td class="right">ETB ${totNetPay.toFixed(2)}</td>
  </tr></tfoot>
</table>
<div class="sig">
  <div class="sig-b"><div class="sig-l"></div><div class="sig-t">Prepared By</div></div>
  <div class="sig-b"><div class="sig-l"></div><div class="sig-t">Finance Manager</div></div>
  <div class="sig-b"><div class="sig-l"></div><div class="sig-t">General Manager</div></div>
</div>
<div class="footer"><span>© ${now.getFullYear()} Mullege Coffee Exporter Plc — Confidential</span><span>Generated by HR Portal</span></div>
<script>window.onload=()=>{window.print();window.onafterprint=()=>window.close()}<\/script>
</body></html>`;
        const win = window.open('', '_blank', 'width=1100,height=750');
        win.document.write(html);
        win.document.close();
    });

    // =========================================================
    // EMPLOYEE DETAIL MODAL
    // =========================================================
    const openModal = (emp) => {
        const overlay = document.getElementById('emp-modal');
        const body    = document.getElementById('modal-body');
        if (!overlay || !body) return;

        const status    = emp.empStatus || 'Active';
        const statusCls = { 'Active':'badge-active','On Leave':'badge-onleave','Resigned':'badge-resigned','Terminated':'badge-terminated' };
        const typeCls   = { 'Permanent':'badge-permanent','Contract':'badge-contract','Probation':'badge-probation','Casual':'badge-casual' };

        const gross      = Number(emp.salary) || 0;
        const tax        = Math.round(calcTax(gross) * 100) / 100;
        const empPension = Math.round(gross * 0.07 * 100) / 100;
        const netPay     = gross - tax - empPension;

        body.innerHTML = `
            <div class="modal-name-row">
                <div class="modal-avatar">${(emp.name||'?').charAt(0).toUpperCase()}</div>
                <div class="modal-name-info">
                    <h4>${emp.name}</h4>
                    <p>${emp.position||'—'} · ${emp.department||'—'}</p>
                    <div style="margin-top:6px;display:flex;gap:6px;flex-wrap:wrap">
                        <span class="badge ${statusCls[status]||''}">${status}</span>
                        ${emp.empType ? `<span class="badge ${typeCls[emp.empType]||''}">${emp.empType}</span>` : ''}
                        ${emp.sex ? `<span class="badge ${emp.sex==='Male'?'badge-male':'badge-female'}">${emp.sex}</span>` : ''}
                    </div>
                </div>
            </div>
            <div class="modal-grid">
                <div class="modal-field"><label>Employee ID</label><div class="field-value">${emp.empId||'—'}</div></div>
                <div class="modal-field"><label>Hire Date</label><div class="field-value">${emp.hireDate||'—'}</div></div>
                <div class="modal-field"><label>Gross Salary</label><div class="field-value">ETB ${gross.toLocaleString()}</div></div>
                <div class="modal-field"><label>Net Pay (after tax & pension)</label><div class="field-value" style="color:#16a34a;font-weight:700">ETB ${netPay.toFixed(2)}</div></div>
                <div class="modal-field"><label>Income Tax</label><div class="field-value" style="color:#dc2626">ETB ${tax.toFixed(2)}</div></div>
                <div class="modal-field"><label>Employee Pension (7%)</label><div class="field-value" style="color:#d97706">ETB ${empPension.toFixed(2)}</div></div>
                <div class="modal-field"><label>Phone Number</label><div class="field-value">${emp.phoneNumber||'—'}</div></div>
                <div class="modal-field"><label>Emergency Contact</label><div class="field-value">${emp.emergencyContact||'—'}</div></div>
                <div class="modal-field"><label>Address</label><div class="field-value">${emp.address||'—'}</div></div>
                <div class="modal-field"><label>Work Record</label><div class="field-value">${emp.workRecord||'—'}</div></div>
            </div>

            ${(() => {
                const empDocs = docs.filter(d => d.empId === emp.id);
                if (empDocs.length === 0) return `
                    <div style="margin-top:16px;padding-top:14px;border-top:1px solid var(--border)">
                        <div style="font-size:0.78rem;font-weight:700;color:var(--text-muted);text-transform:uppercase;letter-spacing:.06em;margin-bottom:6px">📎 Documents</div>
                        <div style="font-size:0.82rem;color:var(--text-muted);font-style:italic">No documents attached. Use the 📎 Docs button to upload files.</div>
                    </div>`;
                return `
                    <div style="margin-top:16px;padding-top:14px;border-top:1px solid var(--border)">
                        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px">
                            <div style="font-size:0.78rem;font-weight:700;color:var(--text-muted);text-transform:uppercase;letter-spacing:.06em">📎 Documents (${empDocs.length})</div>
                        </div>
                        ${empDocs.map(d => {
                            const icon = d.type?.includes('pdf')?'📄':d.type?.includes('image')?'🖼️':d.type?.includes('word')||d.type?.includes('document')?'📝':'📎';
                            const sz = d.size < 1024 ? d.size+' B' : d.size < 1048576 ? (d.size/1024).toFixed(1)+' KB' : (d.size/1048576).toFixed(1)+' MB';
                            return `<div style="display:flex;align-items:center;gap:8px;padding:6px 0;border-bottom:1px solid var(--border)">
                                <span style="font-size:16px">${icon}</span>
                                <span style="flex:1;font-size:0.8rem;font-weight:600;color:var(--text);overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${d.name}</span>
                                <span style="font-size:0.72rem;color:var(--text-muted);white-space:nowrap">${sz}</span>
                            </div>`;
                        }).join('')}
                        <div style="font-size:0.74rem;color:var(--text-muted);margin-top:6px">Open 📎 Docs to download or manage files.</div>
                    </div>`;
            })()}

            ${(() => {
                const empReviews = reviews.filter(r => r.empId === emp.id).sort((a,b) => b.id - a.id);
                if (empReviews.length === 0) return `
                    <div style="margin-top:16px;padding-top:14px;border-top:1px solid var(--border)">
                        <div style="font-size:0.78rem;font-weight:700;color:var(--text-muted);text-transform:uppercase;letter-spacing:.06em;margin-bottom:8px">⭐ Performance Reviews</div>
                        <div style="font-size:0.82rem;color:var(--text-muted);font-style:italic">No reviews yet. Add one from the Performance tab.</div>
                    </div>`;
                const avgAll = empReviews.reduce((a,r)=>a+r.overall,0)/empReviews.length;
                const sc = (s) => s>=4.5?'#16a34a':s>=3.5?'#1d4ed8':s>=2.5?'#d97706':'#dc2626';
                const tlItems = empReviews.slice(0,5).map(r=>`
                    <div class="tl-item">
                        <div class="tl-dot" style="background:${sc(r.overall)}"></div>
                        <div class="tl-body">
                            <div class="tl-period">${r.period} ${r.year} <span style="color:${sc(r.overall)};font-weight:700">${r.overall.toFixed(1)}/5</span></div>
                            <div class="tl-stars">${Array.from({length:5},(_,i)=>`<span style="color:${i<Math.round(r.overall)?'#f59e0b':'#d1d5db'}">★</span>`).join('')}</div>
                            ${r.comments?`<div class="tl-note">"${r.comments.substring(0,80)}${r.comments.length>80?'…':''}"</div>`:''}
                        </div>
                    </div>`).join('');
                return `
                    <div style="margin-top:16px;padding-top:14px;border-top:1px solid var(--border)">
                        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px">
                            <div style="font-size:0.78rem;font-weight:700;color:var(--text-muted);text-transform:uppercase;letter-spacing:.06em">⭐ Performance Reviews (${empReviews.length})</div>
                            <div style="font-size:0.82rem;font-weight:700;color:${sc(avgAll)}">Avg: ${avgAll.toFixed(1)}/5</div>
                        </div>
                        <div class="review-timeline">${tlItems}</div>
                    </div>`;
            })()}

            <div style="margin-top:18px;padding-top:16px;border-top:1px solid var(--border);display:flex;gap:10px;flex-wrap:wrap">
                <button onclick="window.MullegeIDCard.openModal(employees.find(e=>e.id===${emp.id}))" style="padding:9px 18px;font-size:0.85rem;background:linear-gradient(135deg,#0A1F38,#1E76BF);color:#fff;border:none;border-radius:8px;cursor:pointer;font-weight:600;box-shadow:0 2px 8px rgba(10,31,56,.25)">🪪 Official ID Card</button>
                <button onclick="generateContract(employees.find(e=>e.id===${emp.id}))" style="padding:9px 18px;font-size:0.85rem;background:linear-gradient(135deg,#0d47a1,#1565c0);color:#fff;border:none;border-radius:8px;cursor:pointer;font-weight:600;box-shadow:0 2px 8px rgba(13,71,161,.25)">📋 Generate Contract</button>
                <button onclick="openPayslip(employees.find(e=>e.id===${emp.id}),getPayPeriodLabel())" style="padding:9px 18px;font-size:0.85rem;background:linear-gradient(135deg,#f59e0b,#d97706);color:#fff;border:none;border-radius:8px;cursor:pointer;font-weight:600;box-shadow:0 2px 8px rgba(245,158,11,.25)">🧾 Payslip</button>
            </div>
        `;
        overlay.classList.add('open');
    };

    document.getElementById('modal-close')?.addEventListener('click', () =>
        document.getElementById('emp-modal')?.classList.remove('open')
    );
    document.getElementById('emp-modal')?.addEventListener('click', (e) => {
        if (e.target === e.currentTarget) e.currentTarget.classList.remove('open');
    });

    // =========================================================
    // MIGRATE LEGACY DATA (add missing fields to old records)
    // =========================================================
    let migrated = false;
    employees = employees.map(e => {
        if (!e.empId) { e.empId = generateEmpId(); migrated = true; }
        if (!e.empStatus) { e.empStatus = 'Active'; migrated = true; }
        return e;
    });
    // Re-generate IDs properly (sequential)
    if (migrated) {
        let counter = 1;
        employees = employees.map(e => ({
            ...e,
            empId: e.empId.startsWith('MUL-') ? e.empId : 'MUL-' + String(counter++).padStart(4,'0')
        }));
        saveEmployees();
    }

    // =========================================================
    // INITIAL RENDER
    // =========================================================
    renderDashboard();
    renderTable();

    // Expose functions needed by modal inline handlers
    window.generateContract  = generateContract;
    window.openPayslip       = openPayslip;
    window.getPayPeriodLabel = getPayPeriodLabel;
    window.switchHRTab       = switchTab;

    // Check hash or URL search param for tab navigation inside HR portal
    const hashTab = (window.location.hash || '').replace('#tab-', '').replace('#', '');
    const urlParams = new URLSearchParams(window.location.search);
    const queryTab = urlParams.get('tab');
    const targetTab = queryTab || (hashTab && ['dashboard','employees','add-edit','id-cards','departments','performance','leave-requests','payroll','documents','settings'].includes(hashTab) ? hashTab : null);
    if (targetTab) {
        switchTab(targetTab);
    }

    const searchQuery = urlParams.get('q') || urlParams.get('search');
    if (searchQuery) {
        const searchInput = document.getElementById('search-input');
        if (searchInput) {
            searchInput.value = searchQuery;
            searchInput.dispatchEvent(new Event('input', { bubbles: true }));
            const empTable = document.getElementById('employee-table');
            if (empTable) {
                empTable.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        }
    }

});

// =========================================================
// EMPLOYMENT CONTRACT GENERATOR
// (kept outside closure so onclick attrs in modal can reach it)
// =========================================================
function generateContract(emp) {
    if (!emp) return;

    const today      = new Date();
    const dateStr    = today.toLocaleDateString('en-GB', { day: '2-digit', month: 'long', year: 'numeric' });
    const hireDate   = emp.hireDate
        ? new Date(emp.hireDate).toLocaleDateString('en-GB', { day: '2-digit', month: 'long', year: 'numeric' })
        : '____________________';

    const gross      = Number(emp.salary) || 0;

    const typeLabel  = {
        Permanent:  'Indefinite Period (Permanent)',
        Contract:   'Fixed-Term Contract',
        Probation:  'Probation',
        Casual:     'Casual / Part-Time',
        Internship: 'Internship'
    }[emp.empType] || (emp.empType || 'Indefinite Period');

    const contractBodyHTML = `
<div class="contract-doc-wrapper" id="printable-contract" style="max-width:760px;margin:0 auto;background:#fff;border:1px solid #d1d5db;border-radius:8px;overflow:hidden;box-shadow:0 4px 24px rgba(0,0,0,.08);font-family:'Times New Roman',Times,serif;font-size:11pt;color:#1a1a2e;text-align:left;line-height:1.75">
  <!-- Letterhead -->
  <div style="background:linear-gradient(135deg,#0d47a1 0%,#1565c0 55%,#1976d2 100%);color:#fff;padding:22px 32px 18px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px">
    <div style="display:flex;align-items:center;gap:14px">
      <div style="display:flex;align-items:center"><img src="images/mullege-logo.png" alt="Mullege Logo" style="width:40px;height:40px;object-fit:contain;border-radius:8px;background:#fff;padding:3px;box-shadow:0 2px 6px rgba(0,0,0,0.2);"></div>
      <div>
        <div style="font-size:15pt;font-weight:700;font-family:Arial,sans-serif;letter-spacing:-.2px">Mullege Coffee Exporter Plc</div>
        <div style="font-size:8.5pt;opacity:.85;margin-top:3px;font-family:Arial,sans-serif">Addis Ababa, Ethiopia &nbsp;·&nbsp; info@mullege.com &nbsp;·&nbsp; Trade License: MUL-EXP</div>
      </div>
    </div>
    <div style="text-align:right;font-family:Arial,sans-serif;font-size:9pt;opacity:.9;line-height:1.7">
      <strong style="font-size:10pt">EMPLOYMENT CONTRACT</strong><br>
      Ref: ${emp.empId||'MUL-XXXX'}/EMP/${today.getFullYear()}<br>
      Date: ${dateStr}
    </div>
  </div>

  <!-- Title -->
  <div style="text-align:center;padding:18px 32px 10px;border-bottom:2px solid #1565c0">
    <div style="font-size:14pt;font-weight:700;font-family:Arial,sans-serif;letter-spacing:1px;text-transform:uppercase;color:#0d47a1">Individual Employment Contract</div>
    <div style="font-size:8.5pt;color:#64748b;margin-top:4px;font-family:Arial,sans-serif">Issued pursuant to Ethiopian Labour Proclamation No. 1156/2019</div>
  </div>

  <!-- Body -->
  <div style="padding:22px 32px 20px">
    <p style="margin-bottom:12px;text-align:justify">This Individual Employment Contract ("Contract") is entered into on <strong>${dateStr}</strong> between the parties identified below, and sets out the terms and conditions of employment agreed upon by both parties.</p>

    <!-- Parties -->
    <div style="margin:20px 0 8px;font-family:Arial,sans-serif;font-size:11pt;font-weight:700;color:#0d47a1;border-left:3px solid #1565c0;padding-left:10px">Article 1 — Parties</div>
    <table style="width:100%;border-collapse:collapse;margin:12px 0 16px;font-size:10pt">
      <tr>
        <td style="padding:8px 12px;vertical-align:top;border:1px solid #e2e8f0;background:#eff6ff;font-weight:700;color:#1e40af;width:28%;font-family:Arial,sans-serif;font-size:9pt;text-transform:uppercase;letter-spacing:.04em">Employer</td>
        <td style="padding:8px 12px;vertical-align:top;border:1px solid #e2e8f0"><strong>Mullege Coffee Exporter Plc</strong><br>Registered Office: Addis Ababa, Ethiopia<br>Trade License No.: MUL-EXP | TIN: 0019482751</td>
      </tr>
      <tr>
        <td style="padding:8px 12px;vertical-align:top;border:1px solid #e2e8f0;background:#eff6ff;font-weight:700;color:#1e40af;width:28%;font-family:Arial,sans-serif;font-size:9pt;text-transform:uppercase;letter-spacing:.04em">Employee</td>
        <td style="padding:8px 12px;vertical-align:top;border:1px solid #e2e8f0"><strong>${emp.name}</strong> (${emp.nameAm||''})<br>
          Employee ID: ${emp.empId||'—'} &nbsp;|&nbsp; Sex: ${emp.sex||'—'}<br>
          Address: ${emp.address||'Addis Ababa, Ethiopia'}<br>
          Phone: ${emp.phoneNumber||'—'}
        </td>
      </tr>
    </table>

    <!-- Employment details -->
    <div style="margin:20px 0 8px;font-family:Arial,sans-serif;font-size:11pt;font-weight:700;color:#0d47a1;border-left:3px solid #1565c0;padding-left:10px">Article 2 — Employment Details</div>
    <div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:6px;padding:14px 16px;margin-bottom:14px">
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;font-size:10pt">
        <div>
          <div><span style="color:#64748b;font-weight:700;font-size:8.5pt;font-family:Arial,sans-serif;text-transform:uppercase">Position:</span> <strong>${emp.position||'—'}</strong></div>
          <div style="margin-top:6px"><span style="color:#64748b;font-weight:700;font-size:8.5pt;font-family:Arial,sans-serif;text-transform:uppercase">Department:</span> <strong>${emp.department||'—'}</strong></div>
          <div style="margin-top:6px"><span style="color:#64748b;font-weight:700;font-size:8.5pt;font-family:Arial,sans-serif;text-transform:uppercase">Contract Type:</span> <strong>${typeLabel}</strong></div>
        </div>
        <div>
          <div><span style="color:#64748b;font-weight:700;font-size:8.5pt;font-family:Arial,sans-serif;text-transform:uppercase">Start Date:</span> <strong>${hireDate}</strong></div>
          <div style="margin-top:6px"><span style="color:#64748b;font-weight:700;font-size:8.5pt;font-family:Arial,sans-serif;text-transform:uppercase">Work Location:</span> <strong>Addis Ababa, Ethiopia</strong></div>
          <div style="margin-top:6px"><span style="color:#64748b;font-weight:700;font-size:8.5pt;font-family:Arial,sans-serif;text-transform:uppercase">Status:</span> <strong>${emp.empStatus||'Active'}</strong></div>
        </div>
      </div>
    </div>

    <!-- Probation -->
    <div style="margin:20px 0 8px;font-family:Arial,sans-serif;font-size:11pt;font-weight:700;color:#0d47a1;border-left:3px solid #1565c0;padding-left:10px">Article 3 — Probation Period</div>
    <p style="margin-bottom:12px;text-align:justify">The Employee shall serve a probationary period of <strong>60 (Sixty) working days</strong> commencing from the Start Date specified in Article 2 above. During the probationary period, either party may terminate this Contract without notice and without payment of severance. Upon successful completion of the probationary period, the Employee's appointment shall be confirmed.</p>

    <!-- Salary -->
    <div style="margin:20px 0 8px;font-family:Arial,sans-serif;font-size:11pt;font-weight:700;color:#0d47a1;border-left:3px solid #1565c0;padding-left:10px">Article 4 — Remuneration</div>
    <div style="background:linear-gradient(135deg,#eff6ff,#dbeafe);border:1px solid #bfdbfe;border-radius:8px;padding:14px 18px;margin-bottom:14px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px">
      <div>
        <div style="font-family:Arial,sans-serif;font-size:9pt;font-weight:700;color:#1e40af;text-transform:uppercase;letter-spacing:.06em">Monthly Gross Salary</div>
        <div style="font-family:Arial,sans-serif;font-size:16pt;font-weight:700;color:#1d4ed8">ETB ${gross.toLocaleString('en-US', { minimumFractionDigits: 2 })}</div>
        <div style="font-size:8pt;color:#64748b;font-family:Arial,sans-serif;margin-top:2px">Subject to applicable Ethiopian Income Tax and Pension deductions</div>
      </div>
      <div style="text-align:right">
        <div style="font-family:Arial,sans-serif;font-size:9pt;font-weight:700;color:#1e40af;text-transform:uppercase;letter-spacing:.06em">Payment Method</div>
        <div style="font-family:Arial,sans-serif;font-size:10pt;font-weight:700;color:#1e293b;margin-top:4px">Bank Transfer</div>
        <div style="font-size:8pt;color:#64748b;font-family:Arial,sans-serif;margin-top:2px">Monthly, last working day</div>
      </div>
    </div>
    <p style="margin-bottom:12px;text-align:justify">The salary shall be subject to statutory deductions in accordance with Ethiopian law, including Income Tax (PAYE) and Pension contributions (Employee: 7%, Employer: 11%). Any changes to the salary shall be made in writing and signed by both parties.</p>

    <!-- Working hours -->
    <div style="margin:20px 0 8px;font-family:Arial,sans-serif;font-size:11pt;font-weight:700;color:#0d47a1;border-left:3px solid #1565c0;padding-left:10px">Article 5 — Working Hours</div>
    <p style="margin-bottom:12px;text-align:justify">The Employee shall work <strong>eight (8) hours per day</strong> and a maximum of <strong>forty-eight (48) hours per week</strong>, in accordance with Article 61 of Labour Proclamation No. 1156/2019. Normal working hours shall be from 08:00 to 17:00, Monday to Saturday, with one (1) hour lunch break. Overtime shall be compensated at the rate prescribed by law.</p>

    <!-- Leave -->
    <div style="margin:20px 0 8px;font-family:Arial,sans-serif;font-size:11pt;font-weight:700;color:#0d47a1;border-left:3px solid #1565c0;padding-left:10px">Article 6 — Annual Leave</div>
    <p style="margin-bottom:12px;text-align:justify">The Employee is entitled to <strong>sixteen (16) working days of paid annual leave</strong> per year upon completion of the first year of continuous service, as provided under Article 76 of Labour Proclamation No. 1156/2019. Annual leave entitlement shall accrue at the rate of one (1) additional day per year of service beyond the first year. Leave must be taken at a time agreed with the Employer.</p>

    <!-- Duties -->
    <div style="margin:20px 0 8px;font-family:Arial,sans-serif;font-size:11pt;font-weight:700;color:#0d47a1;border-left:3px solid #1565c0;padding-left:10px">Article 7 — Duties and Obligations</div>
    <p style="margin-bottom:12px;text-align:justify">The Employee agrees to: (a) faithfully and diligently perform all duties assigned to the position stated in Article 2; (b) comply with all lawful instructions from the Employer; (c) maintain confidentiality of all proprietary, commercial, and personal information acquired during employment; (d) observe the Employer's internal policies, code of conduct, and safety regulations; and (e) not engage in any other employment or business that may conflict with the Employer's interests without prior written consent.</p>

    <!-- Termination -->
    <div style="margin:20px 0 8px;font-family:Arial,sans-serif;font-size:11pt;font-weight:700;color:#0d47a1;border-left:3px solid #1565c0;padding-left:10px">Article 8 — Termination</div>
    <p style="margin-bottom:12px;text-align:justify">This Contract may be terminated by either party giving <strong>one (1) calendar month's written notice</strong>. The Employer may terminate without notice for just cause as defined in Article 27 of Labour Proclamation No. 1156/2019. In the event of termination by the Employer without just cause, the Employee shall be entitled to severance pay as prescribed by the applicable law. The Employee may resign at any time by giving the required notice in writing.</p>

    <!-- Governing law -->
    <div style="margin:20px 0 8px;font-family:Arial,sans-serif;font-size:11pt;font-weight:700;color:#0d47a1;border-left:3px solid #1565c0;padding-left:10px">Article 9 — Governing Law & Dispute Resolution</div>
    <p style="margin-bottom:12px;text-align:justify">This Contract shall be governed by and construed in accordance with the laws of the Federal Democratic Republic of Ethiopia. Any dispute arising from or related to this Contract shall first be referred to internal HR mediation. If unresolved, the dispute shall be submitted to the competent Labour Relations Board or court of jurisdiction in Addis Ababa.</p>

    <!-- Entire agreement -->
    <div style="margin:20px 0 8px;font-family:Arial,sans-serif;font-size:11pt;font-weight:700;color:#0d47a1;border-left:3px solid #1565c0;padding-left:10px">Article 10 — Entire Agreement</div>
    <p style="margin-bottom:12px;text-align:justify">This Contract constitutes the entire agreement between the parties with respect to the subject matter hereof and supersedes all prior negotiations, representations, or agreements. Amendments to this Contract shall only be valid if made in writing and signed by both parties.</p>

    <!-- Signatures -->
    <div style="margin-top:28px;padding-top:18px;border-top:2px solid #e2e8f0">
      <div style="font-family:Arial,sans-serif;font-size:9pt;font-weight:700;color:#0d47a1;text-transform:uppercase;letter-spacing:.08em;margin-bottom:16px">Signatures — Agreement by Both Parties</div>
      <p style="font-size:10pt;margin-bottom:20px">By signing below, both parties acknowledge that they have read, understood, and agree to all terms and conditions set forth in this Employment Contract.</p>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:24px;margin-bottom:20px;font-family:Arial,sans-serif">
        <div>
          <div style="border-top:1px solid #94a3b8;margin-top:32px;margin-bottom:6px"></div>
          <div style="font-weight:700;font-size:10pt;color:#1e293b">${emp.name}</div>
          <div style="font-size:8.5pt;color:#64748b">Employee — ${emp.position||'—'}</div>
          <div style="font-size:8.5pt;color:#64748b;margin-top:4px">Date: ____________________</div>
        </div>
        <div>
          <div style="border-top:1px solid #94a3b8;margin-top:32px;margin-bottom:6px"></div>
          <div style="font-weight:700;font-size:10pt;color:#1e293b">Mullege Management</div>
          <div style="font-size:8.5pt;color:#64748b">General Manager — Mullege Coffee Exporter Plc</div>
          <div style="font-size:8.5pt;color:#64748b;margin-top:4px">Date: ____________________</div>
        </div>
        <div>
          <div style="border-top:1px solid #94a3b8;margin-top:32px;margin-bottom:6px"></div>
          <div style="font-weight:700;font-size:10pt;color:#1e293b">HR Department</div>
          <div style="font-size:8.5pt;color:#64748b">HR &amp; Admin Manager — Mullege Plc</div>
          <div style="font-size:8.5pt;color:#64748b;margin-top:4px">Date: ____________________</div>
        </div>
        <div>
          <div style="border-top:1px solid #94a3b8;margin-top:32px;margin-bottom:6px"></div>
          <div style="font-weight:700;font-size:10pt;color:#1e293b">Witness Signature</div>
          <div style="font-size:8.5pt;color:#64748b">Witness</div>
          <div style="font-size:8.5pt;color:#64748b;margin-top:4px">Date: ____________________</div>
        </div>
      </div>
    </div>

  </div><!-- /body -->

  <div style="background:#f1f5f9;padding:8px 32px;font-size:8pt;color:#94a3b8;text-align:center;font-family:Arial,sans-serif;border-top:1px solid #e2e8f0">
    Mullege Coffee Exporter Plc &nbsp;·&nbsp; Addis Ababa, Ethiopia &nbsp;·&nbsp; Ref: ${emp.empId||'MUL-XXXX'}/EMP/${today.getFullYear()} &nbsp;·&nbsp; Issued: ${dateStr}
  </div>
</div>
`;

    // Open inside HR Portal modal directly
    let contractModal = document.getElementById('contract-portal-modal');
    if (!contractModal) {
        contractModal = document.createElement('div');
        contractModal.id = 'contract-portal-modal';
        contractModal.className = 'modal-overlay';
        contractModal.innerHTML = `
            <div class="modal-box" style="max-width:920px;width:95%;max-height:94vh;overflow-y:auto;background:var(--surface,#f8fafc);padding:0">
                <div class="modal-header no-print" style="display:flex;justify-content:space-between;align-items:center;padding:14px 24px;border-bottom:1px solid var(--border,#e2e8f0);background:#fff;position:sticky;top:0;z-index:20">
                    <div style="display:flex;align-items:center;gap:10px">
                        <h3 style="margin:0;font-size:1.15rem;color:#0d47a1">📋 Employment Contract Studio</h3>
                    </div>
                    <div style="display:flex;align-items:center;gap:10px">
                        <button type="button" id="contract-modal-print-btn" style="padding:8px 18px;background:linear-gradient(135deg,#0d47a1,#1565c0);color:#fff;border:none;border-radius:8px;font-weight:600;cursor:pointer;display:inline-flex;align-items:center;gap:6px;box-shadow:0 2px 8px rgba(13,71,161,.25)">
                            🖨️ Print / Save as PDF
                        </button>
                        <button type="button" class="secondary" id="contract-modal-close-btn" style="padding:8px 16px;cursor:pointer">✕ Close</button>
                    </div>
                </div>
                <div class="modal-body" id="contract-modal-body" style="padding:24px 20px;background:#f4f6fb">
                    <!-- Contract content -->
                </div>
            </div>
        `;
        document.body.appendChild(contractModal);

        document.getElementById('contract-modal-close-btn')?.addEventListener('click', () => contractModal.classList.remove('open'));
        contractModal.addEventListener('click', (e) => {
            if (e.target === contractModal) contractModal.classList.remove('open');
        });
    }

    const bodyEl = document.getElementById('contract-modal-body');
    if (bodyEl) {
        bodyEl.innerHTML = contractBodyHTML;
    }

    const printBtn = document.getElementById('contract-modal-print-btn');
    if (printBtn) {
        printBtn.onclick = () => {
            window.print();
        };
    }

    contractModal.classList.add('open');
}

// =========================================================
// COMPANY HISTORY & CERTIFICATIONS TAB LOGIC
// =========================================================
const CERT_DOSSIERS = {
    usda: {
        title: 'USDA National Organic Program (NOP)',
        icon: '🌿',
        standard: '7 CFR Part 205 (USDA Organic Regulations)',
        body: 'ECOCERT SA & Control Union Certifications',
        certNo: 'NOP-ETH-2024-00918',
        issuedDate: 'January 12, 2024',
        validUntil: 'January 11, 2027 (Annual Audit Renewed)',
        scope: 'Production, processing, and handling of 100% Organic shade-grown Arabica green coffee beans from Bita Estate and certified outgrower cluster (650+ smallholders).',
        complianceNotes: 'Zero synthetic nitrogen fertilizer; soil conservation via organic compost mulch; biological shade canopy preservation.'
    },
    eu: {
        title: 'European Union Organic Farming (EU Bio)',
        icon: '🇪🇺',
        standard: 'Regulation (EU) 2018/848 and (EU) 2021/1698',
        body: 'CERES GmbH & ECOCERT International',
        certNo: 'EU-BIO-140-ETH-2024-88',
        issuedDate: 'February 05, 2024',
        validUntil: 'February 04, 2027',
        scope: 'Export certification of green coffee beans into Germany, Switzerland, Netherlands, UK, Sweden, and Nordic specialty buyers.',
        complianceNotes: 'Full batch traceability from washing station raised drying bed to export sea container seal.'
    },
    rfa: {
        title: 'Rainforest Alliance Sustainable Agriculture Standard',
        icon: '🐸',
        standard: 'Rainforest Alliance Standard v1.3 (Farm & Supply Chain)',
        body: 'Rainforest Alliance Certification Division',
        certNo: 'RFA-CERT-2023-83921',
        issuedDate: 'October 15, 2023',
        validUntil: 'October 14, 2026',
        scope: 'Estate plantations and participating washing stations in Kaffa, Guji, and Sidama.',
        complianceNotes: 'Protection of native forest buffer strips along riverbanks, living wage assessment, and prohibition of deforestation.'
    },
    flo: {
        title: 'Fairtrade International (FLO)',
        icon: '⚖️',
        standard: 'Fairtrade Standard for Small-scale Producer Organizations',
        body: 'FLOCERT GmbH (ISO 17065 accredited)',
        certNo: 'FLO ID 38412',
        issuedDate: 'March 20, 2023',
        validUntil: 'March 19, 2026',
        scope: 'Fairtrade certified green coffee trade and social development premium administration.',
        complianceNotes: 'Guaranteed floor price protection plus dedicated Fairtrade social development premium paid directly to community committees.'
    },
    '4c': {
        title: '4C Code of Conduct Verification',
        icon: '🤝',
        standard: '4C Code of Conduct Version 4.0',
        body: '4C Services GmbH (Bonn, Germany)',
        certNo: '4C-VER-2023-9941',
        issuedDate: 'June 01, 2023',
        validUntil: 'May 31, 2026',
        scope: 'Good agricultural and management practices across regional outgrower units.',
        complianceNotes: 'Verified elimination of primary social risks, decent working conditions, safe agrochemical storage, and soil protection.'
    },
    cafe: {
        title: 'Starbucks C.A.F.E. Practices',
        icon: '☕',
        standard: 'Coffee and Farmer Equity Practices Guidelines',
        body: 'SCS Global Services & Verité Human Rights Audits',
        certNo: 'CAFE-SCS-MLG-7740',
        issuedDate: 'August 18, 2023',
        validUntil: 'August 17, 2026',
        scope: 'Strategic certified export supplier for washed and unwashed Ethiopian Arabica.',
        complianceNotes: 'Scored 98.4% on comprehensive third-party economic transparency audits, verified payment receipts, and ecological conservation.'
    },
    iso: {
        title: 'ISO 22000:2018 / HACCP Food Safety',
        icon: '🛡️',
        standard: 'ISO 22000:2018 Food Safety Management Systems',
        body: 'DQS Management Systems & Ethiopian Conformity Assessment',
        certNo: 'FSMS-MLG-2023-018',
        issuedDate: 'November 10, 2023',
        validUntil: 'November 09, 2026',
        scope: 'Receiving, mechanical cleaning, electronic optical sorting, density grading, bagging, storage, and container stuffing of green coffee beans.',
        complianceNotes: 'Pest prevention, atmospheric moisture calibration (9.5-11.5%), zero foreign object tolerance, and HACCP critical control point monitoring.'
    },
    ecta: {
        title: 'Ethiopian Coffee and Tea Authority (ECTA) Premier License',
        icon: '🇪🇹',
        standard: 'Federal Democratic Republic of Ethiopia Coffee Quality & Marketing Proclamation',
        body: 'Ethiopian Coffee and Tea Authority',
        certNo: 'ECTA/EXP/002',
        issuedDate: 'Annual Official Government License',
        validUntil: 'Permanent Premier Grade 1 Status',
        scope: 'Authorized export of Ethiopian Commercial and Specialty Grade Arabica coffee to international buyers.',
        complianceNotes: 'Accredited liquoring and sensory cupping laboratory certified by licensed CQI / SCAA Q-Graders.'
    }
};

let companyTabInitialized = false;

function initCompanyTab() {
    if (companyTabInitialized) return;
    companyTabInitialized = true;

    // Filter Buttons logic
    const filterBtns = document.querySelectorAll('.company-filter-btn');
    const sections = {
        timeline: document.getElementById('company-sec-timeline'),
        certs: document.getElementById('company-sec-certs'),
        esg: document.getElementById('company-sec-esg'),
        licenses: document.getElementById('company-sec-licenses')
    };

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filter = btn.getAttribute('data-filter');
            Object.entries(sections).forEach(([key, sec]) => {
                if (!sec) return;
                if (filter === 'all' || filter === key) {
                    sec.style.display = 'block';
                } else {
                    sec.style.display = 'none';
                }
            });
        });
    });

    // Decade Scrubber Logic
    const decadeBtns = document.querySelectorAll('#hr-timeline-scrubber .decade-btn');
    decadeBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const targetId = btn.getAttribute('data-target');
            const targetEl = document.getElementById(targetId);
            if (targetEl) {
                decadeBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                targetEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
                targetEl.style.transition = 'all 0.3s ease';
                targetEl.style.boxShadow = '0 0 0 3px #c2872f';
                setTimeout(() => { targetEl.style.boxShadow = ''; }, 1800);
            }
        });
    });

    // Real-Time Search & Filter
    const searchInput = document.getElementById('hr-company-search-input');
    const searchClear = document.getElementById('hr-company-search-clear');
    const countBadge = document.getElementById('hr-company-count-badge');
    const searchableItems = document.querySelectorAll('#tab-company [data-search]');

    searchInput?.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase().trim();
        if (searchClear) searchClear.style.display = query ? 'block' : 'none';

        let visibleCount = 0;
        searchableItems.forEach(item => {
            const text = (item.getAttribute('data-search') || '') + ' ' + item.textContent.toLowerCase();
            const match = !query || text.includes(query);
            item.style.display = match ? '' : 'none';
            if (match) visibleCount++;
        });

        if (countBadge) {
            countBadge.textContent = query ? `${visibleCount} Results matched` : '8 Milestones · 8 Standards';
        }
    });

    searchClear?.addEventListener('click', () => {
        if (searchInput) {
            searchInput.value = '';
            searchInput.dispatchEvent(new Event('input'));
            searchInput.focus();
        }
    });

    // Verification modal setup
    const certModal = document.getElementById('cert-modal');
    const certModalBody = document.getElementById('cert-modal-body');
    const certModalClose = document.getElementById('cert-modal-close');

    const certLogoMap = {
        usda: 'images/certs/usda_organic.svg',
        eu: 'images/certs/eu_organic.svg',
        ra: 'images/certs/rainforest_alliance.svg',
        rfa: 'images/certs/rainforest_alliance.svg',
        fairtrade: 'images/certs/fairtrade.svg',
        flo: 'images/certs/fairtrade.svg',
        '4c': 'images/certs/4c_coffee.svg',
        cafe: 'images/certs/cafe_practices.svg',
        iso: 'images/certs/iso_22000.svg',
        ecta: 'images/certs/ecta_ethiopia.svg'
    };

    const openCertModal = (certKey) => {
        const item = CERT_DOSSIERS[certKey];
        if (!item || !certModal || !certModalBody) return;

        const logoSrc = certLogoMap[certKey] || '';

        certModalBody.innerHTML = `
            <div class="cert-modal-seal-wrap">
                <div class="cert-modal-seal-badge">
                    ${logoSrc ? `<img src="${logoSrc}" alt="${item.title} Official Seal">` : `<span style="font-size:2.5rem">${item.icon}</span>`}
                </div>
                <div style="flex:1;">
                    <div style="display:flex;align-items:center;gap:8px;margin-bottom:6px;flex-wrap:wrap;">
                        <span class="cert-audit-stamp">OFFICIALLY AUDITED &amp; APPROVED</span>
                        <span style="font-size:0.75rem;color:#16a34a;font-weight:700;background:#f0fdf4;padding:3px 10px;border-radius:999px;border:1px solid #bbf7d0;">
                            <span class="pulse-beacon"></span> Live Good Standing
                        </span>
                    </div>
                    <h4 class="cert-modal-title" style="margin:0 0 2px;font-size:1.15rem;font-weight:800;color:var(--text);">${item.title}</h4>
                    <p class="cert-modal-sub" style="margin:0;font-size:0.82rem;color:var(--text-muted);font-weight:600;">${item.standard}</p>
                </div>
            </div>

            <table class="cert-dossier-table">
                <tr><td>Registration / Cert No:</td><td><strong style="color:var(--primary);font-family:monospace;font-size:0.9rem;">${item.certNo}</strong></td></tr>
                <tr><td>Auditing Authority:</td><td>${item.body}</td></tr>
                <tr><td>Issued Date:</td><td>${item.issuedDate}</td></tr>
                <tr><td>Validity Status:</td><td><span style="color:#16a34a;font-weight:700">● ${item.validUntil}</span></td></tr>
                <tr><td>Certified Scope:</td><td>${item.scope}</td></tr>
                <tr><td>Compliance Focus:</td><td>${item.complianceNotes}</td></tr>
            </table>

            <div style="display:flex;gap:10px;justify-content:flex-end;margin-top:16px;">
                <button type="button" class="secondary" id="cert-modal-print-btn" style="display:inline-flex;align-items:center;gap:6px;">
                    <span>🖨️</span> <span>Print Dossier Summary</span>
                </button>
                <button type="button" class="primary" id="cert-modal-dismiss-btn">
                    <span>Close</span>
                </button>
            </div>
        `;

        document.getElementById('cert-modal-print-btn')?.addEventListener('click', () => {
            window.print();
        });
        document.getElementById('cert-modal-dismiss-btn')?.addEventListener('click', () => {
            certModal.classList.remove('open');
        });

        certModal.classList.add('open');
    };

    document.querySelectorAll('.cert-verify-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const certKey = btn.getAttribute('data-cert');
            openCertModal(certKey);
        });
    });

    certModalClose?.addEventListener('click', () => {
        certModal?.classList.remove('open');
    });

    certModal?.addEventListener('click', (e) => {
        if (e.target === certModal) certModal.classList.remove('open');
    });
}


