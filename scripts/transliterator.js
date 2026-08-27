(function() {
    // --- Amharic to English Transliteration Logic ---
    const VOWELS = ['e', 'u', 'i', 'a', 'e', '', 'o'];
    const translitMap = {};
    const addSeries = (map, firstOrderChar, latinRoot) => {
        const base = firstOrderChar.codePointAt(0);
        for (let i = 0; i < 7; i++) {
            map[String.fromCodePoint(base + i)] = latinRoot + VOWELS[i];
        }
    };
    // Initialize the main transliteration map
    (function buildAmToEnMap() {
        const series = [
            ['ሀ', 'h'], ['ለ', 'l'], ['ሐ', 'h'], ['መ', 'm'], ['ሠ', 's'], ['ረ', 'r'],
            ['ሰ', 's'], ['ሸ', 'sh'], ['ቀ', 'q'], ['በ', 'b'], ['ቨ', 'v'], ['ተ', 't'],
            ['ቸ', 'ch'], ['ኀ', 'h'], ['ነ', 'n'], ['ኘ', 'ny'], ['ከ', 'k'], ['ኸ', 'h'],
            ['ወ', 'w'], ['ዘ', 'z'], ['ዠ', 'zh'], ['የ', 'y'], ['ደ', 'd'], ['ጀ', 'j'],
            ['ገ', 'g'], ['ጠ', 't'], ['ጨ', 'ch'], ['ጰ', 'p'], ['ጸ', 's'], ['ፀ', 'ts'],
            ['ፈ', 'f'], ['ፐ', 'p']
        ];
        series.forEach(([am, en]) => addSeries(translitMap, am, en));
        // Special vowel series for 'አ' and 'ዐ'
        const aSeries = ['a', 'u', 'i', 'a', 'e', 'e', 'o'];
        for (let i = 0; i < 7; i++) {
            translitMap[String.fromCodePoint('አ'.codePointAt(0) + i)] = aSeries[i];
            translitMap[String.fromCodePoint('ዐ'.codePointAt(0) + i)] = aSeries[i];
        }
        // "Wa" and labial sounds
        const waSpecials = { 'ሏ':'lwa', 'ሟ':'mwa', 'ሯ':'rwa', 'ሷ':'swa', 'ሿ':'shwa', 'ቇ':'qwa', 'ቧ':'bwa', 'ቯ':'vwa', 'ቷ':'twa', 'ቿ':'chwa', 'ኗ':'nwa', 'ኧ':'a', 'ኟ':'nywa', 'ኯ':'kwe', 'ዟ':'zhwa', 'ዧ':'ywa', 'ዷ':'dwa', 'ጇ':'jwa', 'ጏ':'gwa', 'ጧ':'twa', 'ጯ':'chwa', 'ጷ':'pwa', 'ጿ':'swa', 'ፇ':'fwa', 'ፗ':'pwa' };
        Object.assign(translitMap, waSpecials);
        const LAB_VOWELS = ['e', 'i', 'a', 'e', ''];
        const labSeries = [{ start: 'ቈ', latin: 'qw' }, { start: 'ኰ', latin: 'kw' }, { start: 'ጐ', latin: 'gw' }];
        labSeries.forEach(({ start, latin }) => {
            const base = start.codePointAt(0);
            translitMap[String.fromCodePoint(base)] = latin + LAB_VOWELS[0];
            for (let i = 1; i < LAB_VOWELS.length; i++) {
                translitMap[String.fromCodePoint(base + i + 1)] = latin + LAB_VOWELS[i];
            }
        });
    })();

    const overrides = { 'አዲስ አበባ': 'Addis Ababa', 'ባሕር ዳር': 'Bahir Dar', 'ጎንደር': 'Gondar', 'አክሱም': 'Axum', 'ላሊበላ': 'Lalibela' };
    const isAmharic = (str) => /[\u1200-\u137F]/.test(str);
    const transliterateTokenAmToEn = (token) => {
        if (overrides[token]) return overrides[token];
        let out = '';
        for (const ch of token) {
            out += (translitMap[ch] !== undefined ? translitMap[ch] : ch);
        }
        return out;
    };
    const transliterateLineAmToEn = (line) => {
        if (!isAmharic(line)) return line;
        return line.split(/(\s+)/).map(tok => isAmharic(tok) ? transliterateTokenAmToEn(tok) : tok).join('');
    };

    // --- English to Amharic Transliteration Logic ---
    let mode = 'am-to-en'; // 'am-to-en' or 'en-to-am'
    const enToAmMap = { 'ha':'ሀ','hu':'ሁ','hi':'ሂ','he':'ሄ','ho':'ሆ','la':'ላ','lu':'ሉ','li':'ሊ','le':'ሌ','lo':'ሎ','ma':'ማ','mu':'ሙ','mi':'ሚ','me':'ሜ','mo':'ሞ','ra':'ራ','ru':'ሩ','ri':'ሪ','re':'ሬ','ro':'ሮ','sa':'ሳ','su':'ሱ','si':'ሲ','se':'ሴ','so':'ሶ','sha':'ሻ','shu':'ሹ','shi':'ሺ','she':'ሼ','sho':'ሾ','qa':'ቃ','qu':'ቁ','qi':'ቂ','qe':'ቄ','qo':'ቆ','ba':'ባ','bu':'ቡ','bi':'ቢ','be':'ቤ','bo':'ቦ','va':'ቫ','vu':'ቩ','vi':'ቪ','ve':'ቬ','vo':'ቮ','ta':'ታ','tu':'ቱ','ti':'ቲ','te':'ቴ','to':'ቶ','cha':'ቻ','chu':'ቹ','chi':'ቺ','che':'ቼ','cho':'ቾ','na':'ና','nu':'ኑ','ni':'ኒ','ne':'ኔ','no':'ኖ','nya':'ኛ','nyu':'ኙ','nyi':'ኚ','nye':'ኜ','nyo':'ኞ','ka':'ካ','ku':'ኩ','ki':'ኪ','ke':'ኬ','ko':'ኮ','za':'ዛ','zu':'ዙ','zi':'ዚ','ze':'ዜ','zo':'ዞ','zha':'ዣ','zhu':'ዡ','zhi':'ዢ','zhe':'ዤ','zho':'ዦ','ya':'ያ','yu':'ዩ','yi':'ዪ','ye':'ዬ','yo':'ዮ','da':'ዳ','du':'ዱ','di':'ዲ','de':'ዴ','do':'ዶ','ja':'ጃ','ju':'ጁ','ji':'ጂ','je':'ጄ','jo':'ጆ','ga':'ጋ','gu':'ጉ','gi':'ጊ','ge':'ጌ','go':'ጎ','pa':'ፓ','pu':'ፑ','pi':'ፒ','pe':'ፔ','po':'ፖ','fa':'ፋ','fu':'ፉ','fi':'ፊ','fe':'ፌ','fo':'ፎ','Ta':'ጣ','Tu':'ጡ','Ti':'ጢ','Te':'ጤ','To':'ጦ','Ca':'ጫ','Cu':'ጩ','Ci':'ጪ','Ce':'ጬ','Co':'ጮ','tsa':'ጻ','tsu':'ጹ','tsi':'ጺ','tse':'ጼ','tso':'ጾ','qwa':'ቋ','gwa':'ጓ','kwa':'ኳ','qwe':'ቌ','gwe':'ጔ','kwe':'ኳ','qwi':'ቊ','gwi':'ጒ','kwi':'ኲ','a':'አ','e':'ኤ','i':'ኢ','o':'ኦ','u':'ኡ','h':'ህ','l':'ል','m':'ም','r':'ር','s':'ስ','sh':'ሽ','q':'ቅ','b':'ብ','v':'ቭ','t':'ት','ch':'ች','n':'ን','ny':'ኝ','k':'ክ','w':'ው','z':'ዝ','zh':'ዥ','y':'ይ','d':'ድ','j':'ጅ','g':'ግ','p':'ፕ','f':'ፍ','T':'ጥ','C':'ጭ','ts':'ጽ' };
    const enToAmKeys = Object.keys(enToAmMap).sort((a, b) => b.length - a.length);
    const transliterateLineEnToAm = (text) => {
        let result = '';
        let i = 0;
        while (i < text.length) {
            let match = enToAmKeys.find(key => text.substring(i, i + key.length) === key);
            if (match) {
                result += enToAmMap[match];
                i += match.length;
            } else {
                result += text[i];
                i++;
            }
        }
        return result;
    };

    // Expose globally for ID Card and other HR Portal modules
    window.MullegeTranslit = {
        transliterateLineAmToEn,
        transliterateLineEnToAm,
        isAmharic
    };

    // --- DOM Manipulation and Event Handling ---
    const ta = document.getElementById('input-names');
    const btnConvert = document.getElementById('btn-convert');
    const btnExport = document.getElementById('btn-export');
    const btnReset = document.getElementById('btn-reset');
    const btnToggle = document.getElementById('btn-toggle');
    const table = document.getElementById('results');
    const tbody = table ? table.querySelector('tbody') : null;
    const toolTitle = document.getElementById('tool-title');
    const thOriginal = document.getElementById('th-original');
    const thTransliterated = document.getElementById('th-transliterated');
    const schemeInfo = document.getElementById('scheme-info');
    const csvUpload = document.getElementById('csv-upload');

    if (!ta || !btnConvert) return; // Exit gracefully if not on translate.html

    const updateUIForMode = () => {
        btnReset.click();
        if (mode === 'am-to-en') {
            toolTitle.textContent = 'Amharic → English Name Transliterator';
            ta.placeholder = 'e.g.\nአበበ ወልደ ጊዮርጊስ\nHanna መኮንን\nዳንኤል ኪዳነ ምህረት';
            btnToggle.innerHTML = '🔄 Switch to English → Amharic';
            thOriginal.textContent = "Original Amharic";
            thTransliterated.textContent = "Transliterated English";
            schemeInfo.textContent = 'Scheme: simplified English‑friendly (e.g., ሀ→ha, ሸ→sh, ጠ→t).';
        } else {
            toolTitle.textContent = 'English → Amharic Name Transliterator';
            ta.placeholder = 'e.g.\nAbebe Welde Giorgis\nHanna Mekonnen\nUse capital T for ጠ/ጥ, C for ጨ/ጭ, ts for ጸ/ጽ.';
            btnToggle.innerHTML = '🔄 Switch to Amharic → English';
            thOriginal.textContent = "Original English";
            thTransliterated.textContent = "Transliterated Amharic";
            schemeInfo.textContent = 'Scheme: Case-sensitive. Use T for ጠ/ጥ, C for ጨ/ጭ, ts for ጸ/ጽ.';
        }
        ta.focus();
    };

    const renderPreview = () => {
        const lines = ta.value.split(/\n+/).map(s => s.trim()).filter(Boolean);
        tbody.innerHTML = '';
        lines.forEach((orig, idx) => {
            const tr = document.createElement('tr');
            let trans, originalStyle, transliteratedStyle;
            if (mode === 'am-to-en') {
                trans = transliterateLineAmToEn(orig);
                originalStyle = `style="font-family:'Noto Sans Ethiopic', Arial, sans-serif"`;
                transliteratedStyle = '';
            } else {
                trans = transliterateLineEnToAm(orig);
                originalStyle = '';
                transliteratedStyle = `style="font-family:'Noto Sans Ethiopic', Arial, sans-serif"`;
            }
            tr.innerHTML = `<td>${idx + 1}</td><td ${originalStyle}>${orig}</td><td ${transliteratedStyle}>${trans}</td>`;
            tbody.appendChild(tr);
        });
        table.hidden = lines.length === 0;
        btnExport.disabled = lines.length === 0;
        const emptyEl = document.getElementById('trans-empty');
        if (emptyEl) emptyEl.style.display = lines.length === 0 ? 'block' : 'none';
    };

    btnToggle.addEventListener('click', () => {
        mode = (mode === 'am-to-en') ? 'en-to-am' : 'am-to-en';
        updateUIForMode();
    });

    btnConvert.addEventListener('click', renderPreview);

    btnExport.addEventListener('click', () => {
        const headers = mode === 'am-to-en' ? ["Original Amharic Name", "English Name"] : ["Original English Name", "Amharic Name"];
        const rows = Array.from(tbody.querySelectorAll('tr')).map(tr => [tr.cells[1].textContent, tr.cells[2].textContent]);
        const ws = XLSX.utils.aoa_to_sheet([headers, ...rows]);
        const wb = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(wb, ws, 'Transliterated Names');
        const filename = mode === 'am-to-en' ? 'Amharic_to_English_Names.xlsx' : 'English_to_Amharic_Names.xlsx';
        XLSX.writeFile(wb, filename);
    });

    btnReset.addEventListener('click', () => {
        ta.value = '';
        tbody.innerHTML = '';
        table.hidden = true;
        btnExport.disabled = true;
        csvUpload.value = '';
        ta.focus();
    });

    csvUpload.addEventListener('change', e => {
        const file = e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = evt => {
            ta.value = evt.target.result.trim();
            btnConvert.click();
        };
        reader.onerror = () => {
            alert('Could not read the file. Please ensure it is saved with UTF-8 encoding.');
        };
        reader.readAsText(file, 'UTF-8');
    });

    // Initialize
    updateUIForMode();
})();