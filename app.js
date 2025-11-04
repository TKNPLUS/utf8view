
document.addEventListener('DOMContentLoaded', () => {
    // --- DATA (from generate-codepoints.js) ---
    const blocks = [
      { name: "Basic Latin", start: 0x0000, end: 0x007F },
      { name: "Latin-1 Supplement", start: 0x0080, end: 0x00FF },
      { name: "Latin Extended-A", start: 0x0100, end: 0x017F },
      { name: "Latin Extended-B", start: 0x0180, end: 0x024F },
      { name: "IPA Extensions", start: 0x0250, end: 0x02AF },
      { name: "Spacing Modifier Letters", start: 0x02B0, end: 0x02FF },
      { name: "Combining Diacritical Marks", start: 0x0300, end: 0x036F },
      { name: "Greek and Coptic", start: 0x0370, end: 0x03FF },
      { name: "Cyrillic", start: 0x0400, end: 0x04FF },
      { name: "Cyrillic Supplement", start: 0x0500, end: 0x052F },
      { name: "Armenian", start: 0x0530, end: 0x058F },
      { name: "Hebrew", start: 0x0590, end: 0x05FF },
      { name: "Arabic", start: 0x0600, end: 0x06FF },
      { name: "Syriac", start: 0x0700, end: 0x074F },
      { name: "Arabic Supplement", start: 0x0750, end: 0x077F },
      { name: "Thaana", start: 0x0780, end: 0x07BF },
      { name: "Devanagari", start: 0x0900, end: 0x097F },
      { name: "Bengali", start: 0x0980, end: 0x09FF },
      { name: "Gurmukhi", start: 0x0A00, end: 0x0A7F },
      { name: "Gujarati", start: 0x0A80, end: 0x0AFF },
      { name: "Oriya", start: 0x0B00, end: 0x0B7F },
      { name: "Tamil", start: 0x0B80, end: 0x0BFF },
      { name: "Telugu", start: 0x0C00, end: 0x0C7F },
      { name: "Kannada", start: 0x0C80, end: 0x0CFF },
      { name: "Malayalam", start: 0x0D00, end: 0x0D7F },
      { name: "Sinhala", start: 0x0D80, end: 0x0DFF },
      { name: "Thai", start: 0x0E00, end: 0x0E7F },
      { name: "Lao", start: 0x0E80, end: 0x0EFF },
      { name: "Tibetan", start: 0x0F00, end: 0x0FFF },
      { name: "Myanmar", start: 0x1000, end: 0x109F },
      { name: "Georgian", start: 0x10A0, end: 0x10FF },
      { name: "Hangul Jamo", start: 0x1100, end: 0x11FF },
      { name: "Ethiopic", start: 0x1200, end: 0x137F },
      { name: "Cherokee", start: 0x13A0, end: 0x13FF },
      { name: "Unified Canadian Aboriginal Syllabics", start: 0x1400, end: 0x167F },
      { name: "Ogham", start: 0x1680, end: 0x169F },
      { name: "Runic", start: 0x16A0, end: 0x16FF },
      { name: "Tagalog", start: 0x1700, end: 0x171F },
      { name: "Khmer", start: 0x1780, end: 0x17FF },
      { name: "Mongolian", start: 0x1800, end: 0x18AF },
      { name: "Latin Extended Additional", start: 0x1E00, end: 0x1EFF },
      { name: "Greek Extended", start: 0x1F00, end: 0x1FFF },
      { name: "General Punctuation", start: 0x2000, end: 0x206F },
      { name: "Superscripts and Subscripts", start: 0x2070, end: 0x209F },
      { name: "Currency Symbols", start: 0x20A0, end: 0x20CF },
      { name: "Combining Diacritical Marks for Symbols", start: 0x20D0, end: 0x20FF },
      { name: "Letterlike Symbols", start: 0x2100, end: 0x214F },
      { name: "Number Forms", start: 0x2150, end: 0x218F },
      { name: "Arrows", start: 0x2190, end: 0x21FF },
      { name: "Mathematical Operators", start: 0x2200, end: 0x22FF },
      { name: "Miscellaneous Technical", start: 0x2300, end: 0x23FF },
      { name: "Control Pictures", start: 0x2400, end: 0x243F },
      { name: "Optical Character Recognition", start: 0x2440, end: 0x245F },
      { name: "Enclosed Alphanumerics", start: 0x2460, end: 0x24FF },
      { name: "Box Drawing", start: 0x2500, end: 0x257F },
      { name: "Block Elements", start: 0x2580, end: 0x259F },
      { name: "Geometric Shapes", start: 0x25A0, end: 0x25FF },
      { name: "Miscellaneous Symbols", start: 0x2600, end: 0x26FF },
      { name: "Dingbats", start: 0x2700, end: 0x27BF },
      { name: "Miscellaneous Mathematical Symbols-A", start: 0x27C0, end: 0x27EF },
      { name: "Supplemental Arrows-A", start: 0x27F0, end: 0x27FF },
      { name: "Braille Patterns", start: 0x2800, end: 0x28FF },
      { name: "Supplemental Arrows-B", start: 0x2900, end: 0x297F },
      { name: "Miscellaneous Mathematical Symbols-B", start: 0x2980, end: 0x29FF },
      { name: "Supplemental Mathematical Operators", start: 0x2A00, end: 0x2AFF },
      { name: "CJK Radicals Supplement", start: 0x2E80, end: 0x2EFF },
      { name: "Kangxi Radicals", start: 0x2F00, end: 0x2FDF },
      { name: "Ideographic Description Characters", start: 0x2FF0, end: 0x2FFF },
      { name: "CJK Symbols and Punctuation", start: 0x3000, end: 0x303F },
      { name: "Hiragana", start: 0x3040, end: 0x309F },
      { name: "Katakana", start: 0x30A0, end: 0x30FF },
      { name: "Bopomofo", start: 0x3100, end: 0x312F },
      { name: "Hangul Compatibility Jamo", start: 0x3130, end: 0x318F },
      { name: "Kanbun", start: 0x3190, end: 0x319F },
      { name: "Bopomofo Extended", start: 0x31A0, end: 0x31BF },
      { name: "CJK Strokes", start: 0x31C0, end: 0x31EF },
      { name: "Katakana Phonetic Extensions", start: 0x31F0, end: 0x31FF },
      { name: "Enclosed CJK Letters and Months", start: 0x3200, end: 0x32FF },
      { name: "CJK Compatibility", start: 0x3300, end: 0x33FF },
      { name: "CJK Unified Ideographs Extension A", start: 0x3400, end: 0x4DBF },
      { name: "Yijing Hexagram Symbols", start: 0x4DC0, end: 0x4DFF },
      { name: "CJK Unified Ideographs", start: 0x4E00, end: 0x9FFF },
      { name: "Yi Syllables", start: 0xA000, end: 0xA48F },
      { name: "Yi Radicals", start: 0xA490, end: 0xA4CF },
      { name: "Hangul Syllables", start: 0xAC00, end: 0xD7AF },
      { name: "High Surrogates", start: 0xD800, end: 0xDB7F },
      { name: "High Private Use Surrogates", start: 0xDB80, end: 0xDBFF },
      { name: "Low Surrogates", start: 0xDC00, end: 0xDFFF },
      { name: "Private Use Area", start: 0xE000, end: 0xF8FF },
      { name: "CJK Compatibility Ideographs", start: 0xF900, end: 0xFAFF },
      { name: "Alphabetic Presentation Forms", start: 0xFB00, end: 0xFB4F },
      { name: "Arabic Presentation Forms-A", start: 0xFB50, end: 0xFDFF },
      { name: "Variation Selectors", start: 0xFE00, end: 0xFE0F },
      { name: "Vertical Forms", start: 0xFE10, end: 0xFE1F },
      { name: "Combining Half Marks", start: 0xFE20, end: 0xFE2F },
      { name: "CJK Compatibility Forms", start: 0xFE30, end: 0xFE4F },
      { name: "Small Form Variants", start: 0xFE50, end: 0xFE6F },
      { name: "Arabic Presentation Forms-B", start: 0xFE70, end: 0xFEFF },
      { name: "Halfwidth and Fullwidth Forms", start: 0xFF00, end: 0xFFEF },
      { name: "Specials", start: 0xFFF0, end: 0xFFFF },
      { name: "Linear B Syllabary", start: 0x10000, end: 0x1007F },
      { name: "Linear B Ideograms", start: 0x10080, end: 0x100FF },
      { name: "Aegean Numbers", start: 0x10100, end: 0x1013F },
      { name: "Ancient Greek Numbers", start: 0x10140, end: 0x1018F },
      { name: "Ancient Symbols", start: 0x10190, end: 0x101CF },
      { name: "Phaistos Disc", start: 0x101D0, end: 0x101FF },
      { name: "Lycian", start: 0x10280, end: 0x1029F },
      { name: "Carian", start: 0x102A0, end: 0x102DF },
      { name: "Old Italic", start: 0x10300, end: 0x1032F },
      { name: "Gothic", start: 0x10330, end: 0x1034F },
      { name: "Ugaritic", start: 0x10380, end: 0x1039F },
      { name: "Old Persian", start: 0x103A0, end: 0x103DF },
      { name: "Deseret", start: 0x10400, end: 0x1044F },
      { name: "Shavian", start: 0x10450, end: 0x1047F },
      { name: "Osmanya", start: 0x10480, end: 0x104AF },
      { name: "Cypriot Syllabary", start: 0x10800, end: 0x1083F },
      { name: "Imperial Aramaic", start: 0x10840, end: 0x1085F },
      { name: "Phoenician", start: 0x10900, end: 0x1091F },
      { name: "Lydian", start: 0x10920, end: 0x1093F },
      { name: "Kharoshthi", start: 0x10A00, end: 0x10A5F },
      { name: "Old South Arabian", start: 0x10A60, end: 0x10A7F },
      { name: "Avestan", start: 0x10B00, end: 0x10B3F },
      { name: "Inscriptional Parthian", start: 0x10B40, end: 0x10B5F },
      { name: "Inscriptional Pahlavi", start: 0x10B60, end: 0x10B7F },
      { name: "Old Turkic", start: 0x10C00, end: 0x10C4F },
      { name: "Rumi Numeral Symbols", start: 0x10E60, end: 0x10E7F },
      { name: "Brahmi", start: 0x11000, end: 0x1107F },
      { name: "Kaithi", start: 0x11080, end: 0x110CF },
      { name: "Cuneiform", start: 0x12000, end: 0x123FF },
      { name: "Cuneiform Numbers and Punctuation", start: 0x12400, end: 0x1247F },
      { name: "Egyptian Hieroglyphs", start: 0x13000, end: 0x1342F },
      { name: "Bamum Supplement", start: 0x16800, end: 0x16A3F },
      { name: "Kana Supplement", start: 0x1B000, end: 0x1B0FF },
      { name: "Byzantine Musical Symbols", start: 0x1D000, end: 0x1D0FF },
      { name: "Musical Symbols", start: 0x1D100, end: 0x1D1FF },
      { name: "Ancient Greek Musical Notation", start: 0x1D200, end: 0x1D24F },
      { name: "Tai Xuan Jing Symbols", start: 0x1D300, end: 0x1D35F },
      { name: "Counting Rod Numerals", start: 0x1D360, end: 0x1D37F },
      { name: "Mathematical Alphanumeric Symbols", start: 0x1D400, end: 0x1D7FF },
      { name: "Mahjong Tiles", start: 0x1F000, end: 0x1F02F },
      { name: "Domino Tiles", start: 0x1F030, end: 0x1F09F },
      { name: "Playing Cards", start: 0x1F0A0, end: 0x1F0FF },
      { name: "Enclosed Alphanumeric Supplement", start: 0x1F100, end: 0x1F1FF },
      { name: "Enclosed Ideographic Supplement", start: 0x1F200, end: 0x1F2FF },
      { name: "Miscellaneous Symbols and Pictographs", start: 0x1F300, end: 0x1F5FF },
      { name: "Emoticons", start: 0x1F600, end: 0x1F64F },
      { name: "Transport and Map Symbols", start: 0x1F680, end: 0x1F6FF },
      { name: "Alchemical Symbols", start: 0x1F700, end: 0x1F77F },
      { name: "Geometric Shapes Extended", start: 0x1F780, end: 0x1F7FF },
      { name: "Supplemental Arrows-C", start: 0x1F800, end: 0x1F8FF },
      { name: "Supplemental Symbols and Pictographs", start: 0x1F900, end: 0x1F9FF },
      { name: "Symbols and Pictographs Extended-A", start: 0x1FA70, end: 0x1FAFF },
      { name: "CJK Unified Ideographs Extension B", start: 0x20000, end: 0x2A6DF },
      { name: "CJK Unified Ideographs Extension C", start: 0x2A700, end: 0x2B73F },
      { name: "CJK Unified Ideographs Extension D", start: 0x2B740, end: 0x2B81F },
      { name: "CJK Unified Ideographs Extension E", start: 0x2B820, end: 0x2CEAF },
      { name: "CJK Unified Ideographs Extension F", start: 0x2CEB0, end: 0x2EBEF },
      { name: "CJK Compatibility Ideographs Supplement", start: 0x2F800, end: 0x2FA1F },
      { name: "Tags", start: 0xE0000, end: 0xE007F },
      { name: "Variation Selectors Supplement", start: 0xE0100, end: 0xE01EF },
      { name: "Supplementary Private Use Area-A", start: 0xF0000, end: 0xFFFFF },
      { name: "Supplementary Private Use Area-B", start: 0x100000, end: 0x10FFFF },
    ];

    // --- DOM Elements ---
    const sliders = {
        plane: document.getElementById('slider-plane'),
        a: document.getElementById('slider-a'),
        b: document.getElementById('slider-b'),
        c: document.getElementById('slider-c'),
        d: document.getElementById('slider-d'),
    };
    const planeToggle = document.getElementById('optional-plane-toggle');
    const planeSliderContainer = document.getElementById('plane-slider-container');
    const charDisplayWrapper = document.getElementById('char-display-wrapper');
    const charDisplay = document.getElementById('char-display');
    const blockNameDisplay = document.getElementById('block-name');
    const codepointHex = document.getElementById('codepoint-hex');
    const codepointDec = document.getElementById('codepoint-dec');
    const wiktionaryLink = document.getElementById('wiktionary-link');
    const codepointsLink = document.getElementById('codepoints-link');
    const randomBtn = document.getElementById('random-btn');
    const jumpInput = document.getElementById('jump-input');
    const rangeViewer = document.getElementById('range-viewer');
    const rangeIndicator = document.getElementById('range-indicator');
    const blockTooltip = document.getElementById('block-tooltip');
    const blockTooltipLarge = document.getElementById('block-tooltip-large');

    const FONT_CHECK_FAMILY = "10em 'Noto Sans', 'Noto Sans Arabic', 'Noto Naskh Arabic', 'Noto Sans JP', 'Noto Sans KR', 'Noto Sans SC', 'Noto Sans TC', 'Noto Emoji', 'Noto Sans Symbols', 'Noto Sans Symbols 2', 'Noto Sans Math', 'Noto Sans Mono'";
    const MAX_CODEPOINT = 0x10FFFF;
    let isPlaneMode = false;

    // --- Functions ---

    function isGlyphAvailable(char) {
        if (typeof document.fonts?.check !== 'function') return true; // Fallback for browsers that don't support document.fonts.check
        return document.fonts.check(FONT_CHECK_FAMILY, char); // Check if the character is renderable with the specified font stack
    }
    
    function update(codePoint, fromSlider = false) {
        // Normalize and clamp
        codePoint = Number(codePoint) || 0;
        if (codePoint < 0) codePoint = 0;
        if (codePoint > MAX_CODEPOINT) codePoint = MAX_CODEPOINT;

        // If a codepoint in a supplementary plane is selected, ensure plane mode is active
        if (codePoint > 0xFFFF) {
            if (!isPlaneMode) {
                planeToggle.checked = true;
                togglePlaneMode(true);
            }
            sliders.plane.value = (codePoint >> 16) & 0x1F;
        } else {
            // keep plane slider at 0 when not in plane mode
            if (!isPlaneMode) sliders.plane.value = 0;
        }

        // Update sliders unless the change originated from them
        if (!fromSlider) {
            sliders.a.value = (codePoint >> 12) & 0xF;
            // for vertical sliders we store the raw thumb position inverted so
            // visual top corresponds to F and bottom to 0
            const bNib = (codePoint >> 8) & 0xF;
            const dNib = codePoint & 0xF;
            sliders.b.value = 15 - bNib;
            sliders.c.value = (codePoint >> 4) & 0xF;
            sliders.d.value = 15 - dNib;
        }

        // Gather block information
        const info = findBlockInfo(codePoint);
        const blockName = info ? info.name : 'No Block';
        const hex = codePoint.toString(16).toUpperCase().padStart(4, '0');
        const dec = codePoint.toString(10);

        // Determine whether the character should be shown (controls, private/non-renderable ranges are treated as unassigned)
        const isNonRenderable = (codePoint <= 0x1F) || (codePoint >= 0x7F && codePoint <= 0x9F) || (codePoint >= 0x200B && codePoint <= 0x200F) || (codePoint >= 0xD800 && codePoint <= 0xDFFF);
        const shouldShowChar = !isNonRenderable && blockName !== 'No Block';

        if (shouldShowChar) {
            const char = String.fromCodePoint(codePoint);
            charDisplayWrapper.classList.remove('unassigned');
            charDisplay.classList.remove('unassigned');
            charDisplay.textContent = char;
        } else {
            charDisplayWrapper.classList.add('unassigned');
            charDisplay.classList.add('unassigned');
            charDisplay.textContent = 'Unassigned';
        }

        // Update info displays and external links
        blockNameDisplay.textContent = blockName;
        codepointHex.textContent = hex;
        codepointDec.textContent = dec;
        // Prefer linking to the character page on Wiktionary when printable; fall back to U+ page
        if (!isNonRenderable && blockName !== 'No Block') {
            try {
                const ch = String.fromCodePoint(codePoint);
                wiktionaryLink.href = `https://en.wiktionary.org/wiki/${encodeURIComponent(ch)}`;
            } catch (e) {
                wiktionaryLink.href = `https://en.wiktionary.org/wiki/U+${hex}`;
            }
        } else {
            wiktionaryLink.href = `https://en.wiktionary.org/wiki/U+${hex}`;
        }
        codepointsLink.href = `https://codepoints.net/U+${hex}`;

        // Update range viewer indicator (respect plane mode)
        const effectiveMax = isPlaneMode ? MAX_CODEPOINT : 0xFFFF;
        const percent = (codePoint / effectiveMax) * 100;
        rangeIndicator.style.top = `${percent}%`;
    }

    function getCodePointFromSliders() {
        const planeVal = isPlaneMode ? parseInt(sliders.plane.value, 10) : 0;
        const a = parseInt(sliders.a.value, 10) || 0;
        // slider-b is the left vertical slider; invert its value so numeric increase matches other sliders
        const bRaw = parseInt(sliders.b.value, 10) || 0;
        const b = 15 - bRaw; // invert 0..15 -> 15..0
        const c = parseInt(sliders.c.value, 10) || 0;
        const dRaw = parseInt(sliders.d.value, 10) || 0;
        const d = 15 - dRaw; // invert right vertical slider to match visual top=F
        return (planeVal << 16) | (a << 12) | (b << 8) | (c << 4) | d;
    }

    function togglePlaneMode(force = false) {
        isPlaneMode = force || planeToggle.checked;
        planeSliderContainer.style.display = isPlaneMode ? 'flex' : 'none';
        // animate fade-out, regenerate, then fade-in to make the switch smooth
        const viewport = rangeViewer.querySelector('.range-viewport');
        if (viewport) {
            const onTransitionEnd = (ev) => {
                if (ev.propertyName !== 'opacity') return;
                viewport.removeEventListener('transitionend', onTransitionEnd);
                // regenerate content (pass initialFaded = true so new viewport starts hidden)
                generateRangeViewer(true);
                // remove fading from the new viewport on next frame to trigger fade-in
                requestAnimationFrame(() => {
                    const newVp = rangeViewer.querySelector('.range-viewport');
                    if (newVp) newVp.classList.remove('fading');
                });
            };
            viewport.addEventListener('transitionend', onTransitionEnd);
            // start fade-out
            viewport.classList.add('fading');
        } else {
            // no existing viewport -> just generate immediately
            generateRangeViewer();
        }
        update(getCodePointFromSliders());
    }

    function generateRangeViewer(initialFaded = false) {
        // Render the range viewer relative to the currently active range
        // (BMP when plane mode is off, full unicode when on).
        const effectiveMax = isPlaneMode ? MAX_CODEPOINT : 0xFFFF;
        const totalRange = effectiveMax + 1; // inclusive count

        // Build new viewport with blocks
        const viewport = document.createElement('div');
        viewport.className = 'range-viewport';
        if (initialFaded) viewport.classList.add('fading');

        const colors = blocks.map((_, i) => `hsl(${(i * 21) % 360}, 50%, 20%)`);
        let lastCp = 0;
        blocks.forEach((block, i) => {
            const start = Math.max(block.start, 0);
            const end = Math.min(block.end, effectiveMax);
            if (end < start) return;

            if (start > lastCp) {
                const emptySpaceHeight = ((start - lastCp) / totalRange) * 100;
                const emptyDiv = document.createElement('div');
                emptyDiv.classList.add('range-block');
                emptyDiv.style.height = `${emptySpaceHeight}%`;
                emptyDiv.dataset.name = 'Unassigned';
                viewport.appendChild(emptyDiv);
            }

            const height = ((end - start + 1) / totalRange) * 100;
            const blockDiv = document.createElement('div');
            blockDiv.classList.add('range-block');
            blockDiv.style.height = `${height}%`;
            blockDiv.style.backgroundColor = colors[i % colors.length];
            blockDiv.dataset.name = block.name;
            blockDiv.dataset.start = block.start;
            blockDiv.dataset.end = block.end;
            viewport.appendChild(blockDiv);

            lastCp = end + 1;
        });

        if (lastCp <= effectiveMax) {
            const remainingHeight = ((effectiveMax - lastCp + 1) / totalRange) * 100;
            const remDiv = document.createElement('div');
            remDiv.classList.add('range-block');
            remDiv.style.height = `${remainingHeight}%`;
            remDiv.dataset.name = 'Unassigned';
            viewport.appendChild(remDiv);
        }

        // Replace existing viewport if present, otherwise insert before indicator
        const old = rangeViewer.querySelector('.range-viewport');
        if (old) {
            rangeViewer.replaceChild(viewport, old);
        } else {
            // ensure rangeIndicator is appended after viewport
            rangeViewer.insertBefore(viewport, rangeIndicator);
        }
        // ensure indicator is still present and on top
        if (!rangeViewer.contains(rangeIndicator)) rangeViewer.appendChild(rangeIndicator);
    }

    function findBlockInfo(cp) {
        for (const block of blocks) {
            if (cp >= block.start && cp <= block.end) return block;
        }
        return null;
    }

    // --- Event Listeners ---
    Object.values(sliders).forEach(slider => {
        slider.addEventListener('input', () => update(getCodePointFromSliders(), true));
    });

    planeToggle.addEventListener('change', () => togglePlaneMode());

    randomBtn.addEventListener('click', () => {
        const max = isPlaneMode ? MAX_CODEPOINT : 0xFFFF;
        let randomCodePoint;
        do {
            randomCodePoint = Math.floor(Math.random() * (max + 1));
        } while (randomCodePoint >= 0xD800 && randomCodePoint <= 0xDFFF); // Avoid surrogates
        update(randomCodePoint);
    });

    jumpInput.addEventListener('input', (e) => {
        const value = e.target.value;
        if (value) {
            const cp = value.codePointAt(0);
            if (cp !== undefined) {
                update(cp);
                e.target.value = String.fromCodePoint(cp);
            }
        }
    });

    rangeViewer.addEventListener('mousemove', e => {
        const rect = rangeViewer.getBoundingClientRect();
        const y = e.clientY - rect.top;
        const percent = y / rect.height;
        const effectiveMax = isPlaneMode ? MAX_CODEPOINT : 0xFFFF;
        const targetCp = Math.round(percent * effectiveMax);
        const info = findBlockInfo(targetCp);
        // compute indicator-based codepoint for large tooltip
        const indicatorTopStyle = rangeIndicator.style.top || '0%';
        const indicatorPercent = parseFloat(indicatorTopStyle.replace('%','')) / 100 || 0;
    const cpAtIndicator = Math.round(indicatorPercent * effectiveMax);
        const indicatorInfo = findBlockInfo(cpAtIndicator);

        if (info) {
            // small tooltip: block name
            blockTooltip.style.display = 'block';
            blockTooltip.textContent = info.name;
            let left = e.clientX + 15;
            let top = e.clientY;
            // adjust if tooltip would go off screen
            if (left + blockTooltip.offsetWidth > window.innerWidth) left = e.clientX - blockTooltip.offsetWidth - 15;
            if (top + blockTooltip.offsetHeight > window.innerHeight) top = window.innerHeight - blockTooltip.offsetHeight - 10;
            blockTooltip.style.left = `${left}px`;
            blockTooltip.style.top = `${top}px`;

            // large tooltip: show the values corresponding to the indicator "mouth"
            if (indicatorInfo) {
                const hex = cpAtIndicator.toString(16).toUpperCase().padStart(4, '0');
                const dec = cpAtIndicator.toString(10);
                const largeText = `Indicator → U+${hex} (${dec})\n${indicatorInfo.name}`;
                blockTooltipLarge.style.display = 'block';
                blockTooltipLarge.textContent = largeText;
                // position large tooltip to the left of the range viewer aligned to indicator
                const rvRect = rangeViewer.getBoundingClientRect();
                const indicatorTopPx = rvRect.top + (indicatorPercent * rvRect.height);
                let largeLeft = rvRect.left - blockTooltipLarge.offsetWidth - 12;
                if (largeLeft < 8) largeLeft = rvRect.right + 12; // fallback to right side
                let largeTop = indicatorTopPx - (blockTooltipLarge.offsetHeight / 2);
                if (largeTop < 8) largeTop = 8;
                if (largeTop + blockTooltipLarge.offsetHeight > window.innerHeight) largeTop = window.innerHeight - blockTooltipLarge.offsetHeight - 8;
                blockTooltipLarge.style.left = `${Math.round(largeLeft)}px`;
                blockTooltipLarge.style.top = `${Math.round(largeTop)}px`;
            } else {
                blockTooltipLarge.style.display = 'none';
            }
        } else {
            blockTooltip.style.display = 'block';
            blockTooltip.textContent = 'Unassigned';
            blockTooltip.style.left = `${e.clientX + 15}px`;
            blockTooltip.style.top = `${e.clientY}px`;
            blockTooltipLarge.style.display = 'none';
        }
    });

    rangeViewer.addEventListener('mouseleave', () => {
        blockTooltip.style.display = 'none';
        blockTooltipLarge.style.display = 'none';
    });

    // Click-to-copy on the character display
    charDisplayWrapper.style.cursor = 'pointer';
    charDisplayWrapper.addEventListener('click', async () => {
        if (charDisplayWrapper.classList.contains('unassigned')) return;
        const cp = parseInt(codepointDec.textContent, 10);
        if (Number.isNaN(cp)) return;
        const ch = String.fromCodePoint(cp);
        // copy to clipboard with fallback
        try {
            if (navigator.clipboard && navigator.clipboard.writeText) {
                await navigator.clipboard.writeText(ch);
            } else {
                const ta = document.createElement('textarea');
                ta.value = ch;
                document.body.appendChild(ta);
                ta.select();
                document.execCommand('copy');
                document.body.removeChild(ta);
            }
            // show transient confirmation in the large tooltip
            const hex = cp.toString(16).toUpperCase().padStart(4, '0');
            blockTooltipLarge.textContent = `Copied: ${ch}  U+${hex}`;
            blockTooltipLarge.style.display = 'block';
            // position near center of charDisplayWrapper
            const rect = charDisplayWrapper.getBoundingClientRect();
            let left = rect.left + (rect.width / 2) - (blockTooltipLarge.offsetWidth / 2);
            let top = rect.top - blockTooltipLarge.offsetHeight - 8;
            if (left < 8) left = 8;
            if (top < 8) top = rect.bottom + 8;
            blockTooltipLarge.style.left = `${Math.round(left)}px`;
            blockTooltipLarge.style.top = `${Math.round(top)}px`;
            setTimeout(() => { blockTooltipLarge.style.display = 'none'; }, 1100);
        } catch (err) {
            // ignore copy errors silently
        }
    });

    rangeViewer.addEventListener('click', e => {
        const rect = rangeViewer.getBoundingClientRect();
        const y = e.clientY - rect.top;
        const percent = y / rect.height;
        const effectiveMax = isPlaneMode ? MAX_CODEPOINT : 0xFFFF;
        const targetCp = Math.round(percent * effectiveMax);
        update(targetCp);
    });

    // --- Initial Load ---
    generateRangeViewer();
    update(0x0041); // Start with 'A'
});