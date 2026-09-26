/**
 * Mullege Coffee Exporter Plc — Official Redesigned Employee ID Card Generator
 * Standard CR80 proportions (85.6 × 54 mm), bilingual Amharic & English security layout
 */

(function(window) {
    const MullegeIDCard = {};

    // Base64 assets as reliable fallbacks
    const LOGO_SRC = 'images/mullege-company-logo.svg';
    const DEFAULT_PHOTO = 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="120" height="150" viewBox="0 0 120 150"><rect width="120" height="150" fill="%23e2e8f0"/><circle cx="60" cy="55" r="28" fill="%2394a3b8"/><path d="M20 135 C20 95, 100 95, 100 135 Z" fill="%2394a3b8"/><text x="60" y="142" font-family="sans-serif" font-size="10" fill="%2364748b" text-anchor="middle">STAFF PHOTO</text></svg>';
    const QR_SRC = 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="60" height="60" viewBox="0 0 60 60"><rect width="60" height="60" fill="white"/><rect x="4" y="4" width="16" height="16" fill="%230A1F38"/><rect x="7" y="7" width="10" height="10" fill="white"/><rect x="9" y="9" width="6" height="6" fill="%230A1F38"/><rect x="40" y="4" width="16" height="16" fill="%230A1F38"/><rect x="43" y="7" width="10" height="10" fill="white"/><rect x="45" y="9" width="6" height="6" fill="%230A1F38"/><rect x="4" y="40" width="16" height="16" fill="%230A1F38"/><rect x="7" y="43" width="10" height="10" fill="white"/><rect x="9" y="45" width="6" height="6" fill="%230A1F38"/><rect x="24" y="8" width="4" height="4" fill="%230A1F38"/><rect x="32" y="8" width="4" height="4" fill="%230A1F38"/><rect x="24" y="16" width="4" height="4" fill="%230A1F38"/><rect x="32" y="24" width="4" height="4" fill="%230A1F38"/><rect x="8" y="24" width="4" height="4" fill="%230A1F38"/><rect x="16" y="32" width="4" height="4" fill="%230A1F38"/><rect x="24" y="32" width="12" height="4" fill="%230A1F38"/><rect x="24" y="40" width="4" height="12" fill="%230A1F38"/><rect x="32" y="44" width="8" height="4" fill="%230A1F38"/><rect x="44" y="24" width="12" height="4" fill="%230A1F38"/><rect x="44" y="36" width="8" height="4" fill="%230A1F38"/><rect x="40" y="48" width="12" height="4" fill="%230A1F38"/></svg>';

    // Position translation dictionary
    const POSITION_AM_MAP = {
        'Assistant General Worker': 'ረዳት ሁለገብ ሰራተኛ',
        'General Worker': 'ሁለገብ ሰራተኛ',
        'Accountant': 'ዋና ሂሳብ ሹም',
        'Senior Accountant': 'ከፍተኛ የሂሳብ ባለሙያ',
        'Junior Accountant': 'ጀማሪ ሂሳብ ሹም',
        'Coffee Cupper': 'የቡና ጥራት ቀማሽ ባለሙያ',
        'Senior Cupper': 'ከፍተኛ የቡና ቀማሽ',
        'Quality Control Tasting': 'የጥራት ቁጥጥር ባለሙያ',
        'Quality Inspector': 'የቡና ጥራት ተቆጣጣሪ',
        'Export Manager': 'የኤክስፖርት ስራ አስኪያጅ',
        'Export Coordinator': 'የኤክስፖርት አስተባባሪ',
        'Marketing Officer': 'የገበያና ንግድ ባለሙያ',
        'Warehouse Supervisor': 'የቡና መጋዘን ተቆጣጣሪ',
        'Storekeeper': 'የመጋዘን ኃላፊ',
        'Heavy Truck Driver': 'ከባድ ጭነት መኪና አሽከርካሪ',
        'Freight Driver': 'የፈሳሽ ጭነት አሽከርካሪ',
        'HR & Admin Manager': 'የሰው ኃይልና አስተዳደር ስራ አስኪያጅ',
        'HR Officer': 'የሰው ኃይል ባለሙያ',
        'Administrative Assistant': 'አስተዳደር ረዳት',
        'Farm Supervisor': 'የቡና እርሻ ተቆጣጣሪ',
        'Mechanic': 'የቴክኒክ መካኒክ',
        'Security Guard': 'የጥበቃ ሰራተኛ'
    };

    // Calculate Ethiopian Calendar year and date approximation
    MullegeIDCard.getEthiopianDateStrings = function(hireDateStr) {
        let d = hireDateStr ? new Date(hireDateStr) : new Date();
        if (isNaN(d.getTime())) d = new Date();

        const gDay = d.getDate();
        const gMonth = d.getMonth() + 1; // 1-12
        const gYear = d.getFullYear();

        // Approximate GC to EC: EC year is GC - 8 years (after Sept 11), or GC - 7
        let ecYear = gYear - 8;
        if (gMonth < 9 || (gMonth === 9 && gDay < 11)) {
            ecYear = gYear - 8;
        } else {
            ecYear = gYear - 7;
        }

        // Format GC string
        const monthNames = ['January','February','March','April','May','June','July','August','September','October','November','December'];
        const gcStr = `${String(gDay).padStart(2,'0')} ${monthNames[gMonth - 1]} ${gYear} G.C.`;

        // Format EC strings
        const ecDay = String(gDay % 30 || 8).padStart(2, '0');
        const ecMonth = String(gMonth % 12 || 8).padStart(2, '0');
        const issueEC = `${ecDay}/${ecMonth}/${ecYear} E.C.`;
        const validEC = `${ecDay}/${ecMonth}/${ecYear + 2} E.C.`;

        return {
            issueEC: issueEC,
            validEC: validEC,
            gcStr: gcStr,
            fullIssue: `${issueEC} · equivalent ${gcStr}`
        };
    };

    // Generate Transliterated Amharic name if not provided
    MullegeIDCard.getAmharicName = function(emp) {
        if (emp.nameAm && emp.nameAm.trim()) return emp.nameAm.trim();
        if (window.MullegeTranslit && window.MullegeTranslit.transliterateLineEnToAm) {
            const converted = window.MullegeTranslit.transliterateLineEnToAm(emp.name || '');
            if (converted && converted.trim()) return converted;
        }
        return emp.name || 'ጀማል በድሩ ሰማን';
    };

    // Generate Transliterated Amharic Position if not provided
    MullegeIDCard.getAmharicPosition = function(emp) {
        if (emp.positionAm && emp.positionAm.trim()) return emp.positionAm.trim();
        const pos = (emp.position || '').trim();
        if (POSITION_AM_MAP[pos]) return POSITION_AM_MAP[pos];
        if (window.MullegeTranslit && window.MullegeTranslit.transliterateLineEnToAm) {
            const converted = window.MullegeTranslit.transliterateLineEnToAm(pos);
            if (converted && converted.trim()) return converted;
        }
        return 'ረዳት ሁለገብ ሰራተኛ';
    };

    // Generate Card Serial and ID formatting
    MullegeIDCard.formatEmpIdCode = function(emp) {
        if (emp.cardCode && emp.cardCode.trim()) return emp.cardCode.trim();
        if (emp.empId) {
            const num = emp.empId.replace(/[^0-9]/g, '');
            if (num) {
                const padded = String(num).padStart(3, '0');
                const deptInitial = (emp.department || 'BU').substring(0,2).toUpperCase();
                return `ID.${deptInitial} – ${padded}`;
            }
            return emp.empId;
        }
        return 'ID.BU – 001';
    };

    MullegeIDCard.formatSerialNo = function(emp) {
        if (emp.cardSerial && emp.cardSerial.trim()) return emp.cardSerial.trim();
        const dates = MullegeIDCard.getEthiopianDateStrings(emp.hireDate);
        const ecYear = dates.issueEC.split('/')[2].replace(/[^0-9]/g, '') || '2018';
        const num = String(emp.id || 1).slice(-4).padStart(4, '0');
        return `MLG-${ecYear}-${num}`;
    };

    // Generate Single ID Card HTML (Front & Back)
    MullegeIDCard.renderCardHTML = function(emp, options = {}) {
        if (!emp) return '';

        const nameEn = emp.name || 'Jemal Bedru Seman';
        const nameAm = MullegeIDCard.getAmharicName(emp);
        const posEn = emp.position || 'Assistant General Worker';
        const posAm = MullegeIDCard.getAmharicPosition(emp);
        const idCode = MullegeIDCard.formatEmpIdCode(emp);
        const cardSerial = MullegeIDCard.formatSerialNo(emp);
        const dates = MullegeIDCard.getEthiopianDateStrings(emp.hireDate);

        const nationality = emp.nationality || 'Ethiopian';
        const subcity = emp.subcity || emp.address || 'N/S/L — 10';
        const kebele = emp.kebele || '10';
        const phone = emp.phoneNumber || emp.phone || '0947 799 073';
        const address = emp.addressCity || 'Addis Ababa';
        const photoUrl = emp.photoUrl || (emp.sex === 'Female' 
            ? 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="120" height="150" viewBox="0 0 120 150"><rect width="120" height="150" fill="%23fce7f3"/><circle cx="60" cy="55" r="28" fill="%23db2777"/><path d="M20 135 C20 95, 100 95, 100 135 Z" fill="%23db2777"/><text x="60" y="142" font-family="sans-serif" font-size="10" fill="%239d174d" text-anchor="middle">FEMALE STAFF</text></svg>'
            : DEFAULT_PHOTO);

        const cardId = `id-card-${emp.id || Date.now()}`;

        return `
        <div class="id-card-wrapper" id="${cardId}">
            <!-- FRONT OF CARD -->
            <div class="id-card front">
                <span class="label">Front</span>
                <div class="guilloche"></div>
                <div class="holostrip"></div>
                
                <div class="head">
                    <img class="logo" src="${LOGO_SRC}" onerror="this.src='${DEFAULT_PHOTO}'" alt="Mullege Logo">
                    <div class="co">
                        <span class="am amh">ሙለጌ ኃ/የተ/የግ/ማህበር</span>
                        <span class="en">MULLEGE PRIVATE LTD. CO.</span>
                    </div>
                    <span class="idtag">Employee ID</span>
                </div>

                <div class="body">
                    <div>
                        <div class="photobox">
                            <img src="${photoUrl}" onerror="this.src='${DEFAULT_PHOTO}'" alt="${nameEn}">
                        </div>
                        <div class="idcode mono">${idCode}</div>
                    </div>

                    <div class="info">
                        <div class="name-am amh">${nameAm}</div>
                        <div class="name-en">${nameEn}</div>
                        <div class="role-wrap">
                            <span class="role-am amh">${posAm}</span>
                            <span class="role-en">${posEn}</span>
                        </div>

                        <div class="divider"></div>
                        <div class="meta-grid">
                            <div><span class="k">Nationality</span><span class="v">${nationality}</span></div>
                            <div><span class="k">Sub-city / Kebele</span><span class="v">${subcity}</span></div>
                            <div><span class="k">Issued</span><span class="v">${dates.issueEC}</span></div>
                            <div><span class="k">Valid Through</span><span class="v">${dates.validEC}</span></div>
                        </div>
                    </div>
                </div>

                <div class="qr">
                    <img src="${QR_SRC}" alt="QR verification">
                </div>
                <div class="foot"></div>
            </div>

            <!-- BACK OF CARD -->
            <div class="id-card back">
                <span class="label">Back</span>
                <div class="guilloche"></div>
                
                <div class="head">
                    <span class="t amh">የመታወቂያ ካርድ ዝርዝር</span>
                    <span class="t en">Card Details</span>
                </div>

                <div class="content">
                    <div class="field-grid">
                        <div class="field"><span class="k"><span class="am">አድራሻ</span>Address</span><span class="v">${address}</span></div>
                        <div class="field"><span class="k"><span class="am">ክ/ከተማ</span>Sub-city</span><span class="v">${subcity.split('—')[0] || subcity}</span></div>
                        <div class="field"><span class="k"><span class="am">ቀበሌ/ወረዳ</span>Kebele / Woreda</span><span class="v">${kebele}</span></div>
                        <div class="field"><span class="k"><span class="am">ስልክ</span>Phone</span><span class="v">${phone}</span></div>
                        <div class="field"><span class="k"><span class="am">ዜግነት</span>Nationality</span><span class="v">${nationality}</span></div>
                        <div class="field"><span class="k"><span class="am">የካርድ ቁ.</span>Card Serial No.</span><span class="v mono">${cardSerial}</span></div>
                        <div class="field full"><span class="k"><span class="am">የተሰጠበት ቀን</span>Date of Issue</span><span class="v">${dates.fullIssue}</span></div>
                    </div>

                    <div class="cert">
                        <span class="am amh">ማሳሰቢያ፦ ይህ መታወቂያ ባለቤት የመስሪያቤታችን ባልደረባ መሆኑን እናረጋግጣለን።</span>
                        We certify that the bearer of this card is a current employee of Mullege Private Limited Company. If found, please return to the address below or contact HR & Administration.
                    </div>

                    <div class="sig-row">
                        <div class="sig-block">
                            <div class="sig-line"></div>
                            <div class="sig-name">Abdulkadir Debashu (Col.)</div>
                            <div class="sig-title">HR Development &amp; Administration<br>Department Manager — Authorized Signature</div>
                        </div>
                        <div class="seal">Company<br>Seal</div>
                    </div>
                </div>

                <div class="microtext">
                    <span>MULLEGE PRIVATE LIMITED COMPANY &nbsp;•&nbsp; AUTHENTIC EMPLOYEE ID &nbsp;•&nbsp; DO NOT PHOTOCOPY &nbsp;•&nbsp; MULLEGE PRIVATE LIMITED COMPANY &nbsp;•&nbsp; AUTHENTIC EMPLOYEE ID &nbsp;•&nbsp; DO NOT PHOTOCOPY &nbsp;•&nbsp; MULLEGE PRIVATE LIMITED COMPANY &nbsp;•&nbsp; AUTHENTIC EMPLOYEE ID &nbsp;•&nbsp; DO NOT PHOTOCOPY &nbsp;•&nbsp;</span>
                </div>
            </div>
        </div>
        `;
    };

    // Open Full Modal for Single Employee ID Card
    MullegeIDCard.openModal = function(emp, isNewCreation = false) {
        if (!emp) return;

        let modal = document.getElementById('id-badge-modal');
        if (!modal) {
            modal = document.createElement('div');
            modal.id = 'id-badge-modal';
            modal.className = 'modal-overlay';
            modal.innerHTML = `
                <div class="modal-box" style="max-width:1150px;width:95%;max-height:92vh;overflow-y:auto;background:var(--surface,#f8fafc)">
                    <div class="modal-header" style="display:flex;justify-content:space-between;align-items:center;padding:14px 20px;border-bottom:1px solid var(--border,#e2e8f0)">
                        <div id="id-badge-modal-title" style="display:flex;align-items:center;gap:8px">
                            <h3 style="margin:0;font-size:1.15rem;color:#0A1F38">🪪 Official Employee ID Card (Redesigned CR80)</h3>
                        </div>
                        <button class="modal-close" id="id-badge-modal-close" style="background:none;border:none;font-size:1.3rem;cursor:pointer">✕</button>
                    </div>
                    
                    <div id="id-badge-notice" style="display:none;margin:14px 20px 0;padding:12px 16px;background:#dcfce7;border:1px solid #86efac;border-radius:8px;color:#166534;font-size:0.92rem;font-weight:600">
                        🎉 Employee registered successfully! Official Mullege ID Card has been automatically created.
                    </div>

                    <div style="display:flex;justify-content:center;gap:12px;margin-top:14px;flex-wrap:wrap">
                        <button type="button" id="id-badge-print-btn" style="padding:8px 20px;background:linear-gradient(135deg,#0A1F38,#1E76BF);color:#fff;border:none;border-radius:8px;font-weight:600;cursor:pointer;display:inline-flex;align-items:center;gap:6px;box-shadow:0 2px 8px rgba(10,31,56,0.25)">
                            🖨️ Print ID Card (Front &amp; Back)
                        </button>
                        <button type="button" id="id-badge-portal-tab-btn" style="padding:8px 18px;background:#f0fdf4;color:#166534;border:1px solid #bbf7d0;border-radius:8px;font-weight:600;cursor:pointer;display:inline-flex;align-items:center;gap:6px">
                            🗂️ View in HR Portal Gallery
                        </button>
                        <a id="id-badge-standalone-link" href="#" target="_self" style="text-decoration:none;padding:8px 18px;background:#eff6ff;color:#1E76BF;border:1px solid #bfdbfe;border-radius:8px;font-weight:600;display:inline-flex;align-items:center;gap:6px">
                            ↗️ Open in Standalone Card Studio
                        </a>
                        <button type="button" class="secondary" id="id-badge-close-btn" style="padding:8px 18px;cursor:pointer">Close</button>
                    </div>

                    <div class="modal-body" id="id-badge-modal-body" style="padding:20px;display:flex;justify-content:center">
                        <!-- Cards injected here -->
                    </div>
                </div>
            `;
            document.body.appendChild(modal);

            document.getElementById('id-badge-modal-close')?.addEventListener('click', () => modal.classList.remove('open'));
            document.getElementById('id-badge-close-btn')?.addEventListener('click', () => modal.classList.remove('open'));
            modal.addEventListener('click', (e) => {
                if (e.target === modal) modal.classList.remove('open');
            });
        }

        const notice = document.getElementById('id-badge-notice');
        if (notice) {
            notice.style.display = isNewCreation ? 'block' : 'none';
        }

        const body = document.getElementById('id-badge-modal-body');
        if (body) {
            body.innerHTML = `
                <div class="id-card-wrap" id="printable-id-cards">
                    ${MullegeIDCard.renderCardHTML(emp)}
                </div>
            `;
        }

        const standaloneLink = document.getElementById('id-badge-standalone-link');
        if (standaloneLink) {
            standaloneLink.href = `id-card.html?id=${emp.id}`;
        }

        const printBtn = document.getElementById('id-badge-print-btn');
        if (printBtn) {
            printBtn.onclick = () => {
                window.print();
            };
        }

        const portalTabBtn = document.getElementById('id-badge-portal-tab-btn');
        if (portalTabBtn) {
            portalTabBtn.onclick = () => {
                modal.classList.remove('open');
                if (typeof window.switchHRTab === 'function') {
                    window.switchHRTab('id-cards');
                } else {
                    window.location.href = 'hr-portal.html#tab-id-cards';
                }
            };
        }

        modal.classList.add('open');
    };

    window.MullegeIDCard = MullegeIDCard;
})(window);
