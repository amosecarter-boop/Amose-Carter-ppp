(function() {
    // --- Element Selection ---
    const fySelect = document.getElementById('fiscal-year');
    const bulkInput = document.getElementById('bulk-input');
    const csvUpload = document.getElementById('csv-upload');
    const bulkBtn = document.getElementById('bulk-calc');
    const resetBtn = document.getElementById('reset');
    const exportBtn = document.getElementById('export-excel');
    const table = document.getElementById('results-table');
    const tbody = table.querySelector('tbody');
    const theadRow = table.querySelector('thead tr');
    const loadingDiv = document.getElementById('loading');

    // --- Ethiopian Calendar Helper Functions ---
    const isEtDateLTE = (a, b) => { // Checks if date 'a' is less than or equal to 'b'
        if (a.year !== b.year) return a.year < b.year;
        if (a.month !== b.month) return a.month < b.month;
        return a.day <= b.day;
    };
    const etSerialDay = et => et.year * 365 + (et.month - 1) * 30 + et.day;
    const daysBetweenEt = (a, b) => Math.max(0, etSerialDay(b) - etSerialDay(a));
    const getFiscalYearBounds = fy => ({
        start: { day: 1, month: 12, year: fy - 1 },
        end: { day: 30, month: 11, year: fy }
    });
    const countCompletedFiscalYears = (start, fyStart) => {
        if (isEtDateLTE(fyStart, start)) return 0;
        let yearCursor = start.year;
        if (start.month >= 12) yearCursor++;
        let completed = 0;
        while (true) {
            const prevFyEnd = { day: 30, month: 11, year: yearCursor };
            if (isEtDateLTE(prevFyEnd, fyStart)) {
                completed++;
                yearCursor++;
            } else break;
        }
        return completed;
    };
    const baseLeaveForFY = fy => (fy <= 2011 ? 14 : 16);

    // --- Initial UI Setup ---
    (function populateFiscalYears() {
        const currentGCYear = new Date().getFullYear();
        const currentECYear = currentGCYear - 7;
        for (let y = currentECYear + 1; y >= 2011; y--) {
            const opt = document.createElement('option');
            opt.value = y;
            opt.textContent = `${y} E.C. (Hamle ${y - 1} - Sene ${y})`;
            fySelect.appendChild(opt);
        }
        fySelect.value = currentECYear;
    })();

    // --- Core Logic ---
    const parseDateParts = (parts) => {
        if (parts.length >= 2) {
            const name = parts[0].trim();
            const dateStr = parts.slice(1).join('/').replace(/,/g, '/');
            const [d, m, y] = dateStr.split(/[\/]/).map(n => n.trim());
            if (!d || !m || !y || isNaN(d) || isNaN(m) || isNaN(y)) {
                throw new Error('Invalid date parts');
            }
            return { name, day: +d, month: +m, year: +y };
        }
        throw new Error('Invalid format');
    };

    const calculateLeave = (fy, start) => {
        const { start: fyStart, end: fyEnd } = getFiscalYearBounds(fy);
        if (!isEtDateLTE(start, fyEnd)) {
            return { error: 'Start date is after this fiscal year ends.' };
        }
        const base = baseLeaveForFY(fy);
        const completed = countCompletedFiscalYears(start, fyStart);
        const bonus = completed;
        const fullLeave = base + bonus;

        if (isEtDateLTE(fyStart, start)) {
            const daysWorked = daysBetweenEt(start, fyEnd) + 1;
            const prorated = (daysWorked / 365) * base;
            return { leave: prorated.toFixed(1), details: `Pro-rata: ${base} days × ${daysWorked}/365` };
        } else {
            return { leave: fullLeave, details: `Base ${base} + Bonus ${bonus}` };
        }
    };

    // --- Rendering ---
    const renderResults = () => {
        loadingDiv.style.display = 'block';
        table.hidden = true;

        setTimeout(() => { // Simulate processing for better UX
            const startFY = parseInt(fySelect.value, 10);
            const fiscalYears = [startFY, startFY + 1, startFY + 2];
            tbody.innerHTML = '';

            // Update table headers with dynamic years
            theadRow.innerHTML = '<th>Name</th><th>Start Date</th>';
            fiscalYears.forEach((fy, index) => {
                theadRow.innerHTML += `<th>Leave (FY${index+1} ${fy} E.C.)</th><th>Details (FY${index+1} ${fy} E.C.)</th>`;
            });

            const lines = bulkInput.value.trim().split(/\n+/).filter(Boolean);
            const emptyEl = document.getElementById('leave-empty');
            if (lines.length === 0) {
                loadingDiv.style.display = 'none';
                table.hidden = true;
                exportBtn.hidden = true;
                if (emptyEl) emptyEl.style.display = 'block';
                return;
            }
            if (emptyEl) emptyEl.style.display = 'none';

            lines.forEach(line => {
                let parsed;
                let errorMsg = '';
                try {
                    const normalized = line.replace(/\s*[,\/]+\s*/g, ',');
                    const parts = normalized.split(',').map(p => p.trim()).filter(Boolean);
                    parsed = parseDateParts(parts);
                } catch (e) {
                    errorMsg = 'Invalid Format. Use: Name, Day, Month, Year';
                }

                const tr = document.createElement('tr');
                if (parsed) {
                    const { name, day, month, year } = parsed;
                    const start = { day, month, year };
                    let resultsHTML = '';
                    fiscalYears.forEach(fy => {
                        const res = calculateLeave(fy, start);
                        resultsHTML += `<td>${res.leave || '-'}</td><td>${res.details || res.error}</td>`;
                    });
                    tr.innerHTML = `<td style="font-family: 'Noto Sans Ethiopic', Arial, sans-serif">${name}</td><td>${day}/${month}/${year}</td>${resultsHTML}`;
                } else {
                    const totalColumns = 2 + (fiscalYears.length * 2);
                    tr.innerHTML = `<td colspan="${totalColumns}" style="color: red;">Error parsing line: "${line}". ${errorMsg}</td>`;
                }
                tbody.appendChild(tr);
            });
            
            loadingDiv.style.display = 'none';
            table.hidden = false;
            exportBtn.hidden = false;
        }, 300); // 300ms delay
    };

    // --- Event Listeners ---
    bulkBtn.addEventListener('click', renderResults);

    resetBtn.addEventListener('click', () => {
        bulkInput.value = '';
        tbody.innerHTML = '';
        table.hidden = true;
        exportBtn.hidden = true;
        csvUpload.value = '';
    });

    csvUpload.addEventListener('change', e => {
        const file = e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = evt => {
            bulkInput.value = evt.target.result.trim();
            renderResults();
        };
        reader.onerror = () => {
            alert('Error reading the file. Please ensure it is a valid UTF-8 text file.');
        };
        reader.readAsText(file, 'UTF-8');
    });

    exportBtn.addEventListener('click', () => {
        const startFY = fySelect.value;
        const endFY = parseInt(startFY, 10) + 2;
        const wb = XLSX.utils.book_new();
        const ws = XLSX.utils.table_to_sheet(table, { raw: true });
        XLSX.utils.book_append_sheet(wb, ws, 'Annual Leave');
        XLSX.writeFile(wb, `Annual_Leave_${startFY}-${endFY}_EC.xlsx`);
    });
})();