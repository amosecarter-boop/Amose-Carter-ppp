(function () {
    'use strict';

    // =========================================================
    // DATA HELPERS
    // =========================================================
    const getEmployees = () => JSON.parse(localStorage.getItem('employees')) || [];
    const getAttendance = () => JSON.parse(localStorage.getItem('attendance')) || [];
    const saveAttendance = (data) => localStorage.setItem('attendance', JSON.stringify(data));

    // Only active employees appear in daily register
    const activeEmployees = () => getEmployees().filter(e => (e.empStatus || 'Active') === 'Active');

    // Format date as YYYY-MM-DD
    const fmtDate = (d) => {
        const dt = d instanceof Date ? d : new Date(d);
        return dt.toISOString().split('T')[0];
    };

    const today = fmtDate(new Date());

    // Status short codes for calendar
    const STATUS_CODE = {
        'Present': 'P', 'Absent': 'A', 'Late': 'L',
        'Half Day': 'H', 'On Leave': 'O', 'Holiday': 'X'
    };
    const STATUS_CLASS = {
        'Present': 'present', 'Absent': 'absent', 'Late': 'late',
        'Half Day': 'halfday', 'On Leave': 'onleave', 'Holiday': 'holiday'
    };
    const STATUS_LIST = ['Present', 'Absent', 'Late', 'Half Day', 'On Leave', 'Holiday'];

    // =========================================================
    // TAB SWITCHING
    // =========================================================
    const tabs   = document.querySelectorAll('.att-tab');
    const panels = document.querySelectorAll('.tab-panel');

    const switchTab = (id) => {
        tabs.forEach(t => t.classList.toggle('active', t.dataset.tab === id));
        panels.forEach(p => p.classList.toggle('active', p.id === 'tab-' + id));
        if (id === 'daily')        renderDailyRegister();
        if (id === 'monthly')      renderMonthlySummary();
        if (id === 'leave-balance') renderLeaveBalance();
        if (id === 'reports')      initReports();
    };

    window.switchAttTab = switchTab;

    tabs.forEach(t => t.addEventListener('click', () => switchTab(t.dataset.tab)));

    // Handle initial tab from query param
    const attUrlTab = new URLSearchParams(window.location.search).get('tab') || window.location.hash.replace('#tab-', '').replace('#', '');
    if (attUrlTab && document.querySelector(`.att-tab[data-tab="${attUrlTab}"]`)) {
        setTimeout(() => switchTab(attUrlTab), 50);
    }

    // =========================================================
    // DAILY REGISTER
    // =========================================================
    const dateInput  = document.getElementById('att-date');
    const dailyTbody = document.getElementById('daily-tbody');
    const dailyEmpty = document.getElementById('daily-empty');
    const saveMsgEl  = document.getElementById('att-save-msg');

    dateInput.value = today;

    const getDayRecords = (date) => {
        const att = getAttendance();
        return att.filter(r => r.date === date);
    };

    const renderDayStats = (records) => {
        const strip = document.getElementById('daily-stats');
        if (!strip) return;
        const counts = { Present: 0, Absent: 0, Late: 0, 'Half Day': 0, 'On Leave': 0, Holiday: 0 };
        records.forEach(r => { if (counts[r.status] !== undefined) counts[r.status]++; });
        const total = records.length;
        const attRate = total > 0
            ? Math.round(((counts.Present + counts.Late + counts['Half Day'] * 0.5) / total) * 100)
            : 0;

        strip.innerHTML = `
            <div class="att-stat att-s-present"><div class="ast-val">${counts.Present}</div><div class="ast-lbl">Present</div></div>
            <div class="att-stat att-s-absent"><div class="ast-val">${counts.Absent}</div><div class="ast-lbl">Absent</div></div>
            <div class="att-stat att-s-late"><div class="ast-val">${counts.Late}</div><div class="ast-lbl">Late</div></div>
            <div class="att-stat att-s-halfday"><div class="ast-val">${counts['Half Day']}</div><div class="ast-lbl">Half Day</div></div>
            <div class="att-stat att-s-onleave"><div class="ast-val">${counts['On Leave']}</div><div class="ast-lbl">On Leave</div></div>
            <div class="att-stat att-s-rate"><div class="ast-val">${attRate}%</div><div class="ast-lbl">Att. Rate</div></div>
        `;
    };

    const renderDailyRegister = () => {
        const date    = dateInput.value || today;
        const emps    = activeEmployees();
        const records = getDayRecords(date);

        // Build lookup: empId → record
        const recMap = {};
        records.forEach(r => { recMap[r.empId] = r; });

        dailyTbody.innerHTML = '';
        renderDayStats(records);

        if (emps.length === 0) {
            dailyEmpty.style.display = 'block';
            return;
        }
        dailyEmpty.style.display = 'none';

        emps.forEach((emp, i) => {
            const rec    = recMap[emp.empId] || {};
            const status = rec.status || '';
            const note   = rec.note   || '';
            const rowCls = status ? `att-${STATUS_CLASS[status] || ''}` : '';

            const btnHTML = STATUS_LIST.map(s => {
                const selected = status === s ? `selected-${STATUS_CLASS[s]}` : '';
                return `<button type="button" class="status-btn ${selected}" data-status="${s}">${s}</button>`;
            }).join('');

            const tr = document.createElement('tr');
            tr.className = rowCls;
            tr.dataset.empid = emp.empId;
            tr.innerHTML = `
                <td class="td-center">${i + 1}</td>
                <td style="font-size:0.78rem;color:var(--text-muted)">${emp.empId || '—'}</td>
                <td style="font-weight:600">${emp.name}</td>
                <td>${emp.department || '—'}</td>
                <td><div class="status-btn-group">${btnHTML}</div></td>
                <td><input class="note-input" type="text" placeholder="Optional note…" value="${note}"></td>
            `;
            dailyTbody.appendChild(tr);
        });

        // Status button click handler
        dailyTbody.querySelectorAll('.status-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const row    = btn.closest('tr');
                const grp    = btn.closest('.status-btn-group');
                const status = btn.dataset.status;

                // Toggle: click same again to deselect
                const alreadySelected = btn.classList.contains(`selected-${STATUS_CLASS[status]}`);
                grp.querySelectorAll('.status-btn').forEach(b => {
                    STATUS_LIST.forEach(s => b.classList.remove(`selected-${STATUS_CLASS[s]}`));
                });
                if (!alreadySelected) {
                    btn.classList.add(`selected-${STATUS_CLASS[status]}`);
                    row.className = `att-${STATUS_CLASS[status]}`;
                } else {
                    row.className = '';
                }
            });
        });
    };

    dateInput.addEventListener('change', renderDailyRegister);

    document.getElementById('att-prev-day')?.addEventListener('click', () => {
        const d = new Date(dateInput.value || today);
        d.setDate(d.getDate() - 1);
        dateInput.value = fmtDate(d);
        renderDailyRegister();
    });
    document.getElementById('att-next-day')?.addEventListener('click', () => {
        const d = new Date(dateInput.value || today);
        d.setDate(d.getDate() + 1);
        dateInput.value = fmtDate(d);
        renderDailyRegister();
    });
    document.getElementById('att-today')?.addEventListener('click', () => {
        dateInput.value = today;
        renderDailyRegister();
    });

    document.getElementById('mark-all-present')?.addEventListener('click', () => {
        dailyTbody.querySelectorAll('tr').forEach(row => {
            const grp = row.querySelector('.status-btn-group');
            if (!grp) return;
            grp.querySelectorAll('.status-btn').forEach(b => {
                STATUS_LIST.forEach(s => b.classList.remove(`selected-${STATUS_CLASS[s]}`));
            });
            const presentBtn = grp.querySelector('[data-status="Present"]');
            if (presentBtn) presentBtn.classList.add('selected-present');
            row.className = 'att-present';
        });
    });

    document.getElementById('save-attendance')?.addEventListener('click', () => {
        const date  = dateInput.value || today;
        let att     = getAttendance().filter(r => r.date !== date); // clear this day first
        const emps  = activeEmployees();
        const empMap = {};
        emps.forEach(e => { empMap[e.empId] = e; });

        const rows = dailyTbody.querySelectorAll('tr');
        rows.forEach(row => {
            const empId   = row.dataset.empid;
            const emp     = empMap[empId];
            if (!emp) return;
            const selBtn  = row.querySelector('.status-btn[class*="selected-"]');
            const status  = selBtn ? selBtn.dataset.status : null;
            if (!status) return; // skip unmarked rows
            const note    = row.querySelector('.note-input')?.value.trim() || '';
            att.push({
                id:         `${empId}_${date}`,
                date,
                empId:      emp.empId,
                empName:    emp.name,
                department: emp.department || '',
                status,
                note,
            });
        });

        saveAttendance(att);
        renderDayStats(att.filter(r => r.date === date));
        showSaveMsg('✅ Attendance saved for ' + new Date(date + 'T00:00:00').toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }));
    });

    const showSaveMsg = (text, type = 'success') => {
        if (!saveMsgEl) return;
        saveMsgEl.textContent = text;
        saveMsgEl.className   = `message ${type}`;
        saveMsgEl.style.display = 'block';
        setTimeout(() => saveMsgEl.style.display = 'none', 3500);
    };

    // =========================================================
    // MONTHLY SUMMARY
    // =========================================================
    const monthEmpSel = document.getElementById('month-emp');
    const monthInput  = document.getElementById('month-select');

    // Default month-select to current month
    const nowDate = new Date();
    monthInput.value = `${nowDate.getFullYear()}-${String(nowDate.getMonth() + 1).padStart(2, '0')}`;

    const populateEmpSelects = () => {
        const emps = getEmployees();
        const opts = '<option value="">All Employees</option>' +
            emps.map(e => `<option value="${e.empId}">${e.name} (${e.empId || '—'})</option>`).join('');
        if (monthEmpSel) monthEmpSel.innerHTML = opts;
        const repEmpSel = document.getElementById('rep-emp');
        if (repEmpSel) repEmpSel.innerHTML = opts;
    };

    const renderMonthlySummary = () => {
        populateEmpSelects();
        const att     = getAttendance();
        const month   = monthInput.value; // YYYY-MM
        const empId   = monthEmpSel.value;

        const monthRecords = att.filter(r => r.date.startsWith(month));
        const empFilter    = empId ? monthRecords.filter(r => r.empId === empId) : monthRecords;

        // Calendar view for single employee
        const calSection = document.getElementById('calendar-section');
        if (empId) {
            calSection.style.display = 'block';
            renderCalendar(month, empFilter);
        } else {
            calSection.style.display = 'none';
        }

        // Build per-employee totals
        const emps    = getEmployees();
        const empMap  = {};
        emps.forEach(e => { empMap[e.empId] = e; });

        // Days in month
        const [yr, mo] = month.split('-').map(Number);
        const daysInMonth = new Date(yr, mo, 0).getDate();
        // Count weekdays (Mon-Fri) = working days
        let workingDays = 0;
        for (let d = 1; d <= daysInMonth; d++) {
            const dow = new Date(yr, mo - 1, d).getDay();
            if (dow !== 0 && dow !== 6) workingDays++;
        }

        const empIds = empId ? [empId] : [...new Set(empFilter.map(r => r.empId))];
        const tbody  = document.getElementById('monthly-tbody');
        const empty  = document.getElementById('monthly-empty');
        const statsEl = document.getElementById('monthly-stats');

        tbody.innerHTML = '';
        if (empIds.length === 0) {
            empty.style.display = 'block';
            if (statsEl) statsEl.innerHTML = '';
            return;
        }
        empty.style.display = 'none';

        let totPresent = 0, totAbsent = 0, totLate = 0, totHalf = 0, totLeave = 0;

        empIds.forEach(eid => {
            const emp  = empMap[eid] || { name: eid, department: '—', empId: eid };
            const recs = empFilter.filter(r => r.empId === eid);
            const c    = { Present: 0, Absent: 0, Late: 0, 'Half Day': 0, 'On Leave': 0, Holiday: 0 };
            recs.forEach(r => { if (c[r.status] !== undefined) c[r.status]++; });

            const recorded = recs.length;
            const attRate  = workingDays > 0
                ? Math.round(((c.Present + c.Late + c['Half Day'] * 0.5) / workingDays) * 100)
                : 0;
            const rateColor = attRate >= 90 ? '#166534' : attRate >= 75 ? '#713f12' : '#991b1b';

            totPresent += c.Present;
            totAbsent  += c.Absent;
            totLate    += c.Late;
            totHalf    += c['Half Day'];
            totLeave   += c['On Leave'];

            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td style="font-weight:600">${emp.name}</td>
                <td>${emp.department || '—'}</td>
                <td class="td-center">${workingDays}</td>
                <td class="td-center"><span class="badge badge-active">${c.Present}</span></td>
                <td class="td-center"><span class="badge badge-resigned">${c.Absent}</span></td>
                <td class="td-center">${c.Late}</td>
                <td class="td-center">${c['Half Day']}</td>
                <td class="td-center">${c['On Leave']}</td>
                <td class="td-right" style="color:${rateColor};font-weight:700">${attRate}%</td>
            `;
            tbody.appendChild(tr);
        });

        if (statsEl) {
            const avgRate = empIds.length > 0
                ? Math.round(((totPresent + totLate + totHalf * 0.5) / (empIds.length * workingDays || 1)) * 100)
                : 0;
            statsEl.innerHTML = `
                <div class="att-stat att-s-present"><div class="ast-val">${totPresent}</div><div class="ast-lbl">Total Present</div></div>
                <div class="att-stat att-s-absent"><div class="ast-val">${totAbsent}</div><div class="ast-lbl">Total Absent</div></div>
                <div class="att-stat att-s-late"><div class="ast-val">${totLate}</div><div class="ast-lbl">Total Late</div></div>
                <div class="att-stat att-s-onleave"><div class="ast-val">${totLeave}</div><div class="ast-lbl">On Leave</div></div>
                <div class="att-stat att-s-rate"><div class="ast-val">${avgRate}%</div><div class="ast-lbl">Avg. Att. Rate</div></div>
            `;
        }
    };

    const renderCalendar = (month, records) => {
        const calEl = document.getElementById('att-calendar');
        if (!calEl) return;
        const [yr, mo] = month.split('-').map(Number);
        const daysInMonth = new Date(yr, mo, 0).getDate();
        const firstDow    = new Date(yr, mo - 1, 1).getDay(); // 0=Sun

        // Build date→status map
        const dayMap = {};
        records.forEach(r => {
            const d = parseInt(r.date.split('-')[2], 10);
            dayMap[d] = STATUS_CODE[r.status] || '';
        });

        const dayNames = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
        let html = dayNames.map(d => `<div class="cal-day-head">${d}</div>`).join('');

        // Empty cells before first day
        for (let i = 0; i < firstDow; i++) html += '<div class="cal-day empty"></div>';

        for (let d = 1; d <= daysInMonth; d++) {
            const code  = dayMap[d] || '';
            const dateStr = `${yr}-${String(mo).padStart(2,'0')}-${String(d).padStart(2,'0')}`;
            const isToday = dateStr === today;
            html += `<div class="cal-day ${code}${isToday ? ' today' : ''}" title="${dateStr}">
                ${d}
                ${code ? `<div class="cal-dot"></div>` : ''}
            </div>`;
        }
        calEl.innerHTML = html;
    };

    monthInput.addEventListener('change', renderMonthlySummary);
    monthEmpSel.addEventListener('change', renderMonthlySummary);

    // =========================================================
    // LEAVE BALANCE
    // =========================================================
    const lbYearSel = document.getElementById('lb-year');

    // Populate year dropdown
    (() => {
        const curYear = new Date().getFullYear();
        for (let y = curYear; y >= curYear - 5; y--) {
            const opt = document.createElement('option');
            opt.value = y;
            opt.textContent = y;
            lbYearSel.appendChild(opt);
        }
    })();

    const calcLeaveEntitlement = (hireDateStr) => {
        if (!hireDateStr) return 16;
        const hired       = new Date(hireDateStr);
        const yearsService = (new Date().getFullYear() - hired.getFullYear());
        const base        = 16;
        const bonus       = Math.max(0, yearsService - 1);
        return base + bonus;
    };

    const renderLeaveBalance = () => {
        const year  = parseInt(lbYearSel.value, 10);
        const emps  = getEmployees();
        const att   = getAttendance();
        const tbody = document.getElementById('lb-tbody');
        const empty = document.getElementById('lb-empty');

        tbody.innerHTML = '';
        if (emps.length === 0) { empty.style.display = 'block'; return; }
        empty.style.display = 'none';

        // Count "On Leave" records in this calendar year per employee
        const usedMap = {};
        att.forEach(r => {
            if (r.status === 'On Leave' && r.date.startsWith(String(year))) {
                usedMap[r.empId] = (usedMap[r.empId] || 0) + 1;
            }
        });

        emps.forEach(emp => {
            const entitlement = calcLeaveEntitlement(emp.hireDate);
            const used        = usedMap[emp.empId] || 0;
            const remaining   = entitlement - used;
            const pct         = Math.min(100, Math.round((used / entitlement) * 100));
            const fillClass   = pct >= 100 ? 'over' : pct >= 75 ? 'warn' : '';
            const remColor    = remaining < 0 ? '#dc2626' : remaining <= 3 ? '#d97706' : '#166534';

            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td style="font-size:0.78rem;color:var(--text-muted)">${emp.empId || '—'}</td>
                <td style="font-weight:600">${emp.name}</td>
                <td>${emp.department || '—'}</td>
                <td>${emp.hireDate || '—'}</td>
                <td class="td-center">${entitlement}</td>
                <td class="td-center">${used}</td>
                <td class="td-center" style="font-weight:700;color:${remColor}">${remaining}</td>
                <td class="td-right">
                    <div style="display:flex;align-items:center;gap:8px;justify-content:flex-end">
                        <span style="font-size:0.8rem;font-weight:600">${pct}%</span>
                        <div class="lb-progress">
                            <div class="lb-progress-fill ${fillClass}" style="width:${pct}%"></div>
                        </div>
                    </div>
                </td>
            `;
            tbody.appendChild(tr);
        });
    };

    lbYearSel.addEventListener('change', renderLeaveBalance);

    // =========================================================
    // REPORTS TAB
    // =========================================================
    const initReports = () => {
        populateEmpSelects();
        // Default range: last 30 days
        const repFrom = document.getElementById('rep-from');
        const repTo   = document.getElementById('rep-to');
        if (!repFrom.value) {
            const d = new Date();
            d.setDate(d.getDate() - 30);
            repFrom.value = fmtDate(d);
        }
        if (!repTo.value) repTo.value = today;
        document.getElementById('report-empty').style.display = 'block';
    };

    document.getElementById('gen-report')?.addEventListener('click', () => {
        const from  = document.getElementById('rep-from').value;
        const to    = document.getElementById('rep-to').value;
        const empId = document.getElementById('rep-emp').value;
        if (!from || !to) { alert('Please select a date range.'); return; }

        const att    = getAttendance();
        let filtered = att.filter(r => r.date >= from && r.date <= to);
        if (empId) filtered = filtered.filter(r => r.empId === empId);
        filtered.sort((a, b) => a.date.localeCompare(b.date) || a.empName.localeCompare(b.empName));

        const tbody  = document.getElementById('report-tbody');
        const empty  = document.getElementById('report-empty');
        const stats  = document.getElementById('report-stats');
        const expBtn = document.getElementById('export-report');

        tbody.innerHTML = '';
        if (filtered.length === 0) {
            empty.style.display = 'block';
            if (stats) stats.innerHTML = '';
            if (expBtn) expBtn.disabled = true;
            return;
        }
        empty.style.display = 'none';
        if (expBtn) expBtn.disabled = false;

        filtered.forEach(r => {
            const cls = `att-${STATUS_CLASS[r.status] || ''}`;
            const tr  = document.createElement('tr');
            tr.className = cls;
            tr.innerHTML = `
                <td>${new Date(r.date + 'T00:00:00').toLocaleDateString('en-GB', { day:'2-digit', month:'short', year:'numeric' })}</td>
                <td style="font-size:0.78rem;color:var(--text-muted)">${r.empId || '—'}</td>
                <td style="font-weight:600">${r.empName}</td>
                <td>${r.department || '—'}</td>
                <td><span class="badge badge-${STATUS_CLASS[r.status] || 'active'}">${r.status}</span></td>
                <td>${r.note || '—'}</td>
            `;
            tbody.appendChild(tr);
        });

        // Stats
        const counts = { Present:0, Absent:0, Late:0, 'Half Day':0, 'On Leave':0, Holiday:0 };
        filtered.forEach(r => { if (counts[r.status] !== undefined) counts[r.status]++; });
        const total   = filtered.length;
        const attRate = total > 0
            ? Math.round(((counts.Present + counts.Late + counts['Half Day'] * 0.5) / total) * 100)
            : 0;
        if (stats) stats.innerHTML = `
            <div class="att-stat att-s-present"><div class="ast-val">${counts.Present}</div><div class="ast-lbl">Present</div></div>
            <div class="att-stat att-s-absent"><div class="ast-val">${counts.Absent}</div><div class="ast-lbl">Absent</div></div>
            <div class="att-stat att-s-late"><div class="ast-val">${counts.Late}</div><div class="ast-lbl">Late</div></div>
            <div class="att-stat att-s-onleave"><div class="ast-val">${counts['On Leave']}</div><div class="ast-lbl">On Leave</div></div>
            <div class="att-stat att-s-rate"><div class="ast-val">${attRate}%</div><div class="ast-lbl">Att. Rate</div></div>
            <div class="att-stat att-s-rate" style="border-color:var(--border);background:var(--surface-2);color:var(--text-muted)"><div class="ast-val">${filtered.length}</div><div class="ast-lbl">Total Records</div></div>
        `;

        // Store for export
        document._reportData = filtered;
    });

    // Export report to Excel
    document.getElementById('export-report')?.addEventListener('click', () => {
        const data = document._reportData;
        if (!data || data.length === 0) return;
        const rows = data.map(r => ({
            'Date':        r.date,
            'Employee ID': r.empId,
            'Name':        r.empName,
            'Department':  r.department,
            'Status':      r.status,
            'Note':        r.note || '',
        }));
        const ws = XLSX.utils.json_to_sheet(rows);
        const wb = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(wb, ws, 'Attendance');
        const from = document.getElementById('rep-from').value;
        const to   = document.getElementById('rep-to').value;
        XLSX.writeFile(wb, `Mullege_Attendance_${from}_to_${to}.xlsx`);
    });

    // =========================================================
    // INITIAL RENDER
    // =========================================================
    populateEmpSelects();
    renderDailyRegister();

})();
