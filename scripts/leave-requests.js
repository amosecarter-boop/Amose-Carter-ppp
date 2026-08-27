(function () {
    'use strict';

    const REQUESTS_KEY = 'leave_requests';
    const getEmployees = () => JSON.parse(localStorage.getItem('employees')) || [];
    const getRequests = () => JSON.parse(localStorage.getItem(REQUESTS_KEY)) || [];
    const saveRequests = (requests) => localStorage.setItem(REQUESTS_KEY, JSON.stringify(requests));
    const esc = (value) => String(value ?? '').replace(/[&<>"']/g, char => ({
        '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[char]));
    const today = () => new Date().toISOString().split('T')[0];

    const workingDays = (start, end) => {
        if (!start || !end || end < start) return 0;
        let count = 0;
        const cursor = new Date(`${start}T00:00:00`);
        const last = new Date(`${end}T00:00:00`);
        while (cursor <= last) {
            const weekday = cursor.getDay();
            if (weekday !== 0 && weekday !== 6) count++;
            cursor.setDate(cursor.getDate() + 1);
        }
        return count;
    };

    const entitlementFor = (emp) => {
        if (!emp || !emp.hireDate) return 16;
        const start = new Date(`${emp.hireDate}T00:00:00`);
        const years = Math.max(0, Math.floor((Date.now() - start.getTime()) / (365.25 * 86400000)));
        return 16 + Math.max(0, years - 1);
    };

    const approvedAnnualDays = (empId, year) => getRequests()
        .filter(r => r.empId === empId && r.type === 'Annual' && r.status === 'Approved' &&
            String(r.startDate || '').startsWith(String(year)))
        .reduce((sum, request) => sum + Number(request.days || 0), 0);

    const requestCard = (request, employees) => {
        const emp = employees.find(e => e.id === request.empId);
        const status = String(request.status || 'Pending').toLowerCase();
        return `
            <div class="leave-request-card status-${status}">
                <div class="leave-request-head">
                    <div>
                        <div class="leave-request-title">${esc(emp?.name || request.employeeName || 'Unknown employee')} · ${esc(request.type)} Leave</div>
                        <div class="leave-request-meta">${esc(request.startDate)} to ${esc(request.endDate)} · ${Number(request.days || 0)} working day${Number(request.days || 0) === 1 ? '' : 's'}</div>
                    </div>
                    <span class="leave-status ${status}">${esc(request.status || 'Pending')}</span>
                </div>
                <div class="leave-request-reason">${esc(request.reason || 'No reason provided')}</div>
                ${request.decisionNote ? `<div class="leave-request-meta" style="margin-top:6px"><strong>HR note:</strong> ${esc(request.decisionNote)}</div>` : ''}
                <div class="leave-request-meta" style="margin-top:7px">Submitted ${request.submittedAt ? new Date(request.submittedAt).toLocaleDateString() : '—'}</div>
            </div>`;
    };

    const initSubmission = () => {
        const form = document.getElementById('leave-request-form');
        if (!form) return;
        const empSelect = document.getElementById('lr-employee');
        const typeSelect = document.getElementById('lr-type');
        const startInput = document.getElementById('lr-start');
        const endInput = document.getElementById('lr-end');
        const preview = document.getElementById('lr-days-preview');
        const balance = document.getElementById('lr-balance');
        const history = document.getElementById('lr-history');
        const empty = document.getElementById('lr-history-empty');
        const filter = document.getElementById('lr-history-filter');
        const message = document.getElementById('lr-message');

        const populateEmployees = () => {
            const current = empSelect.value;
            const employees = getEmployees().filter(e => !['Resigned', 'Terminated'].includes(e.empStatus));
            empSelect.innerHTML = '<option value="">— Select employee —</option>' +
                employees.map(e => `<option value="${e.id}">${esc(e.name)} · ${esc(e.empId || '—')}</option>`).join('');
            if (employees.some(e => String(e.id) === current)) empSelect.value = current;
        };

        const renderBalance = () => {
            const emp = getEmployees().find(e => String(e.id) === empSelect.value);
            const year = startInput.value ? new Date(`${startInput.value}T00:00:00`).getFullYear() : new Date().getFullYear();
            const entitled = emp ? entitlementFor(emp) : null;
            const used = emp ? approvedAnnualDays(emp.id, year) : null;
            const remaining = entitled === null ? null : entitled - used;
            const values = balance.querySelectorAll('.lbc-value');
            [entitled, used, remaining].forEach((value, index) => { values[index].textContent = value === null ? '—' : value; });
            const days = workingDays(startInput.value, endInput.value);
            preview.textContent = days
                ? `${days} working day${days === 1 ? '' : 's'} requested (weekends excluded).`
                : 'Choose valid dates to calculate working days.';
            preview.style.borderColor = typeSelect.value === 'Annual' && remaining !== null && days > remaining ? '#fca5a5' : '';
            preview.style.background = typeSelect.value === 'Annual' && remaining !== null && days > remaining ? '#fef2f2' : '';
            preview.style.color = typeSelect.value === 'Annual' && remaining !== null && days > remaining ? '#991b1b' : '';
        };

        const renderHistory = () => {
            const requests = getRequests().sort((a, b) => String(b.submittedAt).localeCompare(String(a.submittedAt)));
            const selectedStatus = filter.value;
            const visible = requests.filter(r => !selectedStatus || r.status === selectedStatus);
            history.innerHTML = visible.slice(0, 12).map(r => requestCard(r, getEmployees())).join('');
            empty.style.display = visible.length ? 'none' : 'block';
        };

        populateEmployees();
        startInput.value = today();
        endInput.value = today();
        renderBalance();
        renderHistory();

        [empSelect, typeSelect, startInput, endInput].forEach(input => {
            input.addEventListener('change', renderBalance);
            input.addEventListener('input', renderBalance);
        });
        filter.addEventListener('change', renderHistory);

        form.addEventListener('submit', (event) => {
            event.preventDefault();
            const emp = getEmployees().find(e => String(e.id) === empSelect.value);
            const days = workingDays(startInput.value, endInput.value);
            if (!emp) return;
            if (!days) {
                message.textContent = 'Please choose a valid date range with at least one weekday.';
                message.className = 'message error';
                message.style.display = 'block';
                return;
            }
            const year = new Date(`${startInput.value}T00:00:00`).getFullYear();
            const remaining = entitlementFor(emp) - approvedAnnualDays(emp.id, year);
            if (typeSelect.value === 'Annual' && days > remaining) {
                message.textContent = `This request exceeds the employee's remaining annual balance of ${remaining} day${remaining === 1 ? '' : 's'}.`;
                message.className = 'message error';
                message.style.display = 'block';
                return;
            }
            const requests = getRequests();
            requests.push({
                id: Date.now(),
                empId: emp.id,
                employeeName: emp.name,
                type: typeSelect.value,
                startDate: startInput.value,
                endDate: endInput.value,
                days,
                reason: document.getElementById('lr-reason').value.trim(),
                contact: document.getElementById('lr-contact').value.trim(),
                status: 'Pending',
                submittedAt: new Date().toISOString(),
                decidedAt: null,
                decidedBy: null,
                decisionNote: ''
            });
            saveRequests(requests);
            message.textContent = '✅ Leave request submitted for HR review.';
            message.className = 'message success';
            message.style.display = 'block';
            form.reset();
            startInput.value = today();
            endInput.value = today();
            populateEmployees();
            renderBalance();
            renderHistory();
            setTimeout(() => { message.style.display = 'none'; }, 4000);
        });

        window.addEventListener('storage', () => {
            populateEmployees();
            renderBalance();
            renderHistory();
        });
    };

    const initHrReview = () => {
        const panel = document.getElementById('tab-leave-requests');
        if (!panel) return;
        const render = () => {
            const employees = getEmployees();
            const requests = getRequests().sort((a, b) => String(b.submittedAt).localeCompare(String(a.submittedAt)));
            const statusFilter = document.getElementById('leave-review-status')?.value || '';
            const empFilter = document.getElementById('leave-review-employee')?.value || '';
            const visible = requests.filter(r => (!statusFilter || r.status === statusFilter) && (!empFilter || String(r.empId) === empFilter));
            const pending = requests.filter(r => r.status === 'Pending').length;
            const approved = requests.filter(r => r.status === 'Approved').length;
            const days = requests.filter(r => r.status === 'Approved').reduce((sum, r) => sum + Number(r.days || 0), 0);
            document.getElementById('lr-pending-count').textContent = pending;
            document.getElementById('lr-approved-count').textContent = approved;
            document.getElementById('lr-approved-days').textContent = days;
            const body = document.getElementById('leave-review-tbody');
            const empty = document.getElementById('leave-review-empty');
            body.innerHTML = visible.map(request => {
                const emp = employees.find(e => e.id === request.empId);
                const status = String(request.status || 'Pending').toLowerCase();
                return `<tr>
                    <td style="font-weight:600">${esc(emp?.name || request.employeeName || 'Unknown')}</td>
                    <td>${esc(request.type)}</td>
                    <td>${esc(request.startDate)} → ${esc(request.endDate)}</td>
                    <td class="td-center">${Number(request.days || 0)}</td>
                    <td><span class="leave-status ${status}">${esc(request.status || 'Pending')}</span></td>
                    <td>${request.status === 'Pending' ? `<div class="actions"><button class="leave-approve-btn" data-id="${request.id}">✅ Approve</button><button class="leave-reject-btn" data-id="${request.id}">✕ Reject</button></div>` : `<span class="text-muted" style="font-size:.75rem">${esc(request.decidedBy || 'HR')} · ${request.decidedAt ? new Date(request.decidedAt).toLocaleDateString() : '—'}</span>`}</td>
                </tr>`;
            }).join('');
            empty.style.display = visible.length ? 'none' : 'block';

            const balanceBody = document.getElementById('leave-balance-tbody');
            const balanceEmpty = document.getElementById('leave-balance-empty');
            const year = new Date().getFullYear();
            balanceBody.innerHTML = employees
                .filter(e => !['Resigned', 'Terminated'].includes(e.empStatus))
                .map(emp => {
                    const entitled = entitlementFor(emp);
                    const used = approvedAnnualDays(emp.id, year);
                    const remaining = entitled - used;
                    const color = remaining < 0 ? '#dc2626' : remaining <= 3 ? '#d97706' : '#166534';
                    return `<tr>
                        <td style="font-weight:600">${esc(emp.name)}</td>
                        <td class="td-center">${entitled}</td>
                        <td class="td-center">${used}</td>
                        <td class="td-center" style="font-weight:700;color:${color}">${remaining}</td>
                    </tr>`;
                }).join('');
            balanceEmpty.style.display = employees.length ? 'none' : 'block';
        };

        const empFilter = document.getElementById('leave-review-employee');
        empFilter.innerHTML = '<option value="">All Employees</option>' +
            getEmployees().map(e => `<option value="${e.id}">${esc(e.name)}</option>`).join('');
        document.getElementById('leave-review-status')?.addEventListener('change', render);
        empFilter.addEventListener('change', render);
        panel.addEventListener('click', (event) => {
            const button = event.target.closest('.leave-approve-btn, .leave-reject-btn');
            if (!button) return;
            const requests = getRequests();
            const index = requests.findIndex(r => String(r.id) === button.dataset.id);
            if (index === -1) return;
            const approve = button.classList.contains('leave-approve-btn');
            const note = prompt(approve ? 'Optional approval note:' : 'Reason for rejection (optional):', '') || '';
            requests[index].status = approve ? 'Approved' : 'Rejected';
            requests[index].decidedAt = new Date().toISOString();
            requests[index].decidedBy = window.Auth?.getUser()?.name || 'HR Manager';
            requests[index].decisionNote = note.trim();
            saveRequests(requests);
            render();
        });
        document.querySelector('.hr-tab[data-tab="leave-requests"]')?.addEventListener('click', render);
        window.addEventListener('storage', render);
        render();
    };

    document.addEventListener('DOMContentLoaded', () => {
        initSubmission();
        initHrReview();
    });
})();