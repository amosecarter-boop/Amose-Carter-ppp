document.addEventListener('DOMContentLoaded', () => {
    const printBtn  = document.getElementById('print-pdf');
    const exportBtn = document.getElementById('export-excel');
    if (!printBtn || !exportBtn) return;

    // Keep print button in sync with export button's disabled state
    const syncPrint = () => { printBtn.disabled = exportBtn.disabled; };
    const observer  = new MutationObserver(syncPrint);
    observer.observe(exportBtn, { attributes: true, attributeFilter: ['disabled'] });
    syncPrint(); // Sync on load immediately

    printBtn.addEventListener('click', () => {
        const employees = JSON.parse(localStorage.getItem('employees')) || [];
        if (employees.length === 0) return;

        const now     = new Date();
        const dateStr = now.toLocaleDateString('en-GB', { day: '2-digit', month: 'long', year: 'numeric' });

        const totalMale   = employees.filter(e => e.sex === 'Male').length;
        const totalFemale = employees.filter(e => e.sex === 'Female').length;
        const totalActive = employees.filter(e => (e.empStatus || 'Active') === 'Active').length;

        const statusStyle = {
            'Active':     'background:#dcfce7;color:#166534',
            'On Leave':   'background:#fef9c3;color:#854d0e',
            'Resigned':   'background:#fee2e2;color:#991b1b',
            'Terminated': 'background:#f1f5f9;color:#475569',
        };

        const rows = employees.map((emp, i) => {
            const status = emp.empStatus || 'Active';
            const sstyle = statusStyle[status] || '';
            return `
            <tr>
                <td class="center">${i + 1}</td>
                <td style="font-size:8.5px;color:#64748b">${emp.empId || '—'}</td>
                <td class="name">${emp.name}</td>
                <td class="center">${emp.sex || '—'}</td>
                <td>${emp.department || '—'}</td>
                <td>${emp.position || '—'}</td>
                <td class="center">${emp.hireDate || '—'}</td>
                <td class="right">ETB ${Number(emp.salary || 0).toLocaleString()}</td>
                <td>${emp.empType || '—'}</td>
                <td class="center"><span style="padding:2px 7px;border-radius:99px;font-size:8px;font-weight:700;${sstyle}">${status}</span></td>
                <td>${emp.phoneNumber || '—'}</td>
            </tr>`;
        }).join('');

        const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<title>Employee Roster — Mullege Plc</title>
<style>
  @page { size: A4 landscape; margin: 18mm 14mm 14mm; }
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { font-family: Arial, sans-serif; font-size: 10px; color: #1e293b; background: #fff; }
  .report-header { display: flex; align-items: flex-start; justify-content: space-between; border-bottom: 3px solid #0d47a1; padding-bottom: 10px; margin-bottom: 14px; }
  .report-header h1 { font-size: 15px; font-weight: 700; color: #0d47a1; }
  .report-header p  { font-size: 9px; color: #64748b; margin-top: 2px; }
  .meta { text-align: right; font-size: 9px; color: #64748b; line-height: 1.7; }
  .meta strong { color: #1e293b; }
  .summary { display: flex; gap: 10px; margin-bottom: 12px; }
  .chip { padding: 5px 14px; border-radius: 99px; font-size: 9.5px; font-weight: 700; letter-spacing: .04em; text-transform: uppercase; }
  .chip-total  { background: #eff6ff; color: #1d4ed8; border: 1px solid #bfdbfe; }
  .chip-male   { background: #dbeafe; color: #1e40af; border: 1px solid #93c5fd; }
  .chip-female { background: #fce7f3; color: #9d174d; border: 1px solid #f9a8d4; }
  .chip-active { background: #dcfce7; color: #166534; border: 1px solid #bbf7d0; }
  table { width: 100%; border-collapse: collapse; }
  thead tr { background: #0d47a1; color: #fff; }
  th { padding: 7px 8px; font-size: 8.5px; font-weight: 700; letter-spacing: .06em; text-transform: uppercase; text-align: left; }
  td { padding: 6px 8px; border-bottom: 1px solid #e2e8f0; font-size: 9.5px; vertical-align: middle; }
  tbody tr:nth-child(even) { background: #f8fafc; }
  tbody tr:last-child td { border-bottom: none; }
  .center { text-align: center; }
  .right  { text-align: right; }
  .name   { font-weight: 600; }
  .signatures { display: flex; justify-content: space-between; margin-top: 28px; }
  .sig-block { text-align: center; width: 180px; }
  .sig-line  { border-top: 1px solid #334155; margin-bottom: 5px; }
  .sig-label { font-size: 9px; color: #64748b; }
  .report-footer { margin-top: 14px; border-top: 1px solid #e2e8f0; padding-top: 8px; display: flex; justify-content: space-between; font-size: 8.5px; color: #94a3b8; }
</style>
</head>
<body>

<div class="report-header">
  <div>
    <h1>Mullege Coffee Exporter Plc</h1>
    <p>Employee Roster — Confidential Internal Document</p>
  </div>
  <div class="meta">
    <div>Printed: <strong>${dateStr}</strong></div>
    <div>Prepared by: <strong>HR &amp; Admin Department</strong></div>
    <div>Addis Ababa, Ethiopia</div>
  </div>
</div>

<div class="summary">
  <span class="chip chip-total">Total: ${employees.length}</span>
  <span class="chip chip-active">Active: ${totalActive}</span>
  <span class="chip chip-male">Male: ${totalMale}</span>
  <span class="chip chip-female">Female: ${totalFemale}</span>
</div>

<table>
  <thead>
    <tr>
      <th class="center" style="width:28px">#</th>
      <th style="width:7%">Emp. ID</th>
      <th style="width:16%">Full Name</th>
      <th class="center" style="width:40px">Sex</th>
      <th style="width:14%">Department</th>
      <th style="width:12%">Position</th>
      <th class="center" style="width:76px">Hire Date</th>
      <th class="right" style="width:90px">Salary</th>
      <th style="width:9%">Type</th>
      <th class="center" style="width:70px">Status</th>
      <th>Phone</th>
    </tr>
  </thead>
  <tbody>
    ${rows}
  </tbody>
</table>

<div class="signatures">
  <div class="sig-block"><div class="sig-line"></div><div class="sig-label">Prepared By</div></div>
  <div class="sig-block"><div class="sig-line"></div><div class="sig-label">HR Manager</div></div>
  <div class="sig-block"><div class="sig-line"></div><div class="sig-label">General Manager</div></div>
</div>

<div class="report-footer">
  <span>© ${now.getFullYear()} Mullege Coffee Exporter Plc — Confidential</span>
  <span>Generated by HR Portal</span>
</div>

<script>window.onload = () => { window.print(); window.onafterprint = () => window.close(); };<\/script>
</body>
</html>`;

        const win = window.open('', '_blank', 'width=1100,height=750');
        if (win) { win.document.write(html); win.document.close(); }
    });
});
