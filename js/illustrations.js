/**
 * SortSaathi — Custom Eco-Friendly Vector Illustrations
 * Scalable, crisp multi-tone SVG illustrations synchronized with active theme CSS tokens.
 */

const Illustrations = {
  /**
   * Hero Eco-Electronics Scene
   */
  hero() {
    return `
      <svg class="eco-illustration eco-illustration--hero" viewBox="0 0 560 420" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Illustrated electronic devices, circuit board, recycling loop, and botanical leaves representing e-waste value">
        <defs>
          <linearGradient id="heroBgGrad" x1="0" y1="0" x2="560" y2="420" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="var(--color-pale-sage, #DCF0E4)"/>
            <stop offset="100%" stop-color="#F9FBF7"/>
          </linearGradient>
          <linearGradient id="screenGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="var(--color-sage, #1F6E43)"/>
            <stop offset="100%" stop-color="var(--color-eco-accent, #2E9E5B)"/>
          </linearGradient>
        </defs>

        <!-- Soft Organic Backdrop -->
        <rect x="10" y="10" width="540" height="400" rx="28" fill="url(#heroBgGrad)" stroke="var(--color-sage, #1F6E43)" stroke-opacity="0.16" stroke-width="2"/>
        <circle cx="445" cy="95" r="78" fill="var(--color-eco-accent, #2E9E5B)" fill-opacity="0.1"/>
        <circle cx="115" cy="325" r="65" fill="var(--color-terracotta, #D96B34)" fill-opacity="0.1"/>

        <!-- Botanical Leaves -->
        <path d="M88 188C54 152 52 106 86 84C114 106 116 146 88 188Z" fill="var(--color-eco-accent, #2E9E5B)" fill-opacity="0.25"/>
        <path d="M88 188C88 150 86 116 86 84" stroke="var(--color-sage, #1F6E43)" stroke-width="2.5" stroke-linecap="round"/>
        <path d="M468 318C502 288 512 246 488 218C456 232 448 274 468 318Z" fill="var(--color-eco-accent, #2E9E5B)" fill-opacity="0.28"/>
        <path d="M468 318C476 286 482 252 488 218" stroke="var(--color-sage, #1F6E43)" stroke-width="2.5" stroke-linecap="round"/>

        <!-- Recycling Orbit Ring -->
        <circle cx="280" cy="210" r="142" stroke="var(--color-sage, #1F6E43)" stroke-opacity="0.22" stroke-width="2.5" stroke-dasharray="10 8"/>

        <!-- Laptop (Back Left) -->
        <g transform="translate(88, 128)">
          <rect x="14" y="0" width="166" height="108" rx="10" fill="#252B2A"/>
          <rect x="22" y="8" width="150" height="90" rx="5" fill="url(#screenGrad)"/>
          <circle cx="97" cy="53" r="24" fill="#FFFFFF" fill-opacity="0.18"/>
          <path d="M87 53L94 60L109 45" stroke="#FFFFFF" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M0 110H194L206 124C207 126 205 129 202 129H-8C-11 129 -13 126 -12 124L0 110Z" fill="#DCE4DA" stroke="#252B2A" stroke-width="2"/>
          <rect x="78" y="114" width="38" height="6" rx="3" fill="#252B2A" fill-opacity="0.25"/>
        </g>

        <!-- Circuit Board (Top Right) -->
        <g transform="translate(310, 74)">
          <rect x="0" y="0" width="136" height="94" rx="12" fill="var(--color-sage, #1F6E43)" stroke="#252B2A" stroke-width="2"/>
          <rect x="44" y="26" width="48" height="42" rx="6" fill="#252B2A"/>
          <rect x="54" y="36" width="28" height="22" rx="3" fill="var(--color-terracotta, #D96B34)"/>
          <path d="M18 22H44M18 47H44M18 72H44M92 22H118M92 47H118M92 72H118" stroke="#F6C453" stroke-width="2.5" stroke-linecap="round"/>
          <circle cx="16" cy="22" r="4" fill="#F6C453"/>
          <circle cx="16" cy="47" r="4" fill="#F6C453"/>
          <circle cx="16" cy="72" r="4" fill="#F6C453"/>
          <circle cx="120" cy="22" r="4" fill="#F6C453"/>
          <circle cx="120" cy="47" r="4" fill="#F6C453"/>
          <circle cx="120" cy="72" r="4" fill="#F6C453"/>
        </g>

        <!-- Smartphone (Center Front) -->
        <g transform="translate(226, 152)">
          <rect x="0" y="0" width="108" height="190" rx="18" fill="#252B2A"/>
          <rect x="7" y="12" width="94" height="162" rx="11" fill="#FFFFFF"/>
          <rect x="14" y="22" width="80" height="58" rx="8" fill="var(--color-pale-sage, #DCF0E4)"/>
          <circle cx="54" cy="51" r="18" fill="var(--color-sage, #1F6E43)"/>
          <text x="54" y="57" text-anchor="middle" fill="#FFFFFF" font-size="18" font-weight="800" font-family="Inter, sans-serif">₹</text>
          <rect x="16" y="92" width="76" height="10" rx="5" fill="#252B2A" fill-opacity="0.16"/>
          <rect x="24" y="110" width="60" height="8" rx="4" fill="#252B2A" fill-opacity="0.12"/>
          <rect x="18" y="132" width="72" height="28" rx="14" fill="var(--color-terracotta, #D96B34)"/>
          <text x="54" y="150" text-anchor="middle" fill="#FFFFFF" font-size="11" font-weight="700" font-family="Inter, sans-serif">VALUE</text>
        </g>

        <!-- Battery Pack & Braided Cable (Bottom Left & Right) -->
        <g transform="translate(96, 286)">
          <rect x="0" y="10" width="88" height="52" rx="10" fill="#FFFFFF" stroke="#252B2A" stroke-width="2"/>
          <rect x="88" y="24" width="8" height="24" rx="3" fill="#252B2A"/>
          <rect x="10" y="20" width="22" height="32" rx="4" fill="var(--color-eco-accent, #2E9E5B)"/>
          <rect x="36" y="20" width="22" height="32" rx="4" fill="var(--color-eco-accent, #2E9E5B)" fill-opacity="0.7"/>
          <path d="M72 26L66 36H73L68 46" stroke="var(--color-terracotta, #D96B34)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
        </g>

        <g transform="translate(362, 240)">
          <path d="M12 52C12 24 68 24 68 52C68 80 12 80 12 108" stroke="var(--color-terracotta, #D96B34)" stroke-width="7" stroke-linecap="round"/>
          <rect x="6" y="104" width="14" height="18" rx="3" fill="#252B2A"/>
          <rect x="8" y="122" width="10" height="8" rx="1" fill="#C5B9A3"/>
          <circle cx="88" cy="48" r="32" fill="#FFFFFF" stroke="var(--color-sage, #1F6E43)" stroke-width="2.5"/>
          <path d="M77 48L84 55L100 39" stroke="var(--color-sage, #1F6E43)" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
        </g>

        <!-- Floating Value Tag -->
        <g transform="translate(46, 52)">
          <rect x="0" y="0" width="114" height="38" rx="19" fill="#FFFFFF" stroke="var(--color-sage, #1F6E43)" stroke-width="1.5"/>
          <circle cx="20" cy="19" r="10" fill="var(--color-terracotta, #D96B34)"/>
          <text x="20" y="23" text-anchor="middle" fill="#FFFFFF" font-size="11" font-weight="700" font-family="Inter, sans-serif">₹</text>
          <text x="38" y="23" fill="#252B2A" font-size="11" font-weight="700" font-family="Inter, sans-serif">Fair Value</text>
        </g>

        <g transform="translate(392, 342)">
          <rect x="0" y="0" width="128" height="38" rx="19" fill="var(--color-sage, #1F6E43)"/>
          <text x="64" y="23" text-anchor="middle" fill="#FFFFFF" font-size="11" font-weight="700" font-family="Inter, sans-serif">Eco Certified</text>
        </g>
      </svg>
    `;
  },

  /**
   * Step Illustrations for "How to Dispose" (1..5)
   */
  disposalStep(stepNumber) {
    const svgs = {
      1: `<svg viewBox="0 0 96 96" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="8" y="8" width="80" height="80" rx="20" fill="var(--color-pale-sage, #DCF0E4)"/>
            <rect x="26" y="20" width="32" height="52" rx="6" fill="#FFFFFF" stroke="#252B2A" stroke-width="2.5"/>
            <rect x="31" y="27" width="22" height="34" rx="3" fill="var(--color-sage, #1F6E43)" fill-opacity="0.18"/>
            <circle cx="58" cy="56" r="16" fill="#FFFFFF" stroke="var(--color-terracotta, #D96B34)" stroke-width="3"/>
            <path d="M70 68L78 76" stroke="var(--color-terracotta, #D96B34)" stroke-width="3.5" stroke-linecap="round"/>
            <text x="58" y="61" text-anchor="middle" fill="var(--color-sage, #1F6E43)" font-size="14" font-weight="800" font-family="Inter, sans-serif">₹</text>
          </svg>`,
      2: `<svg viewBox="0 0 96 96" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="8" y="8" width="80" height="80" rx="20" fill="var(--color-pale-sage, #DCF0E4)"/>
            <rect x="24" y="20" width="44" height="56" rx="8" fill="#FFFFFF" stroke="#252B2A" stroke-width="2.5"/>
            <rect x="36" y="15" width="20" height="10" rx="4" fill="var(--color-sage, #1F6E43)"/>
            <path d="M33 38L37 42L45 34" stroke="var(--color-sage, #1F6E43)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
            <line x1="50" y1="38" x2="60" y2="38" stroke="#252B2A" stroke-width="2.5" stroke-linecap="round"/>
            <path d="M33 52L37 56L45 48" stroke="var(--color-sage, #1F6E43)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
            <line x1="50" y1="52" x2="60" y2="52" stroke="#252B2A" stroke-width="2.5" stroke-linecap="round"/>
            <circle cx="68" cy="64" r="13" fill="var(--color-terracotta, #D96B34)"/>
            <path d="M63 64L67 68L74 60" stroke="#FFFFFF" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>`,
      3: `<svg viewBox="0 0 96 96" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="8" y="8" width="80" height="80" rx="20" fill="var(--color-pale-sage, #DCF0E4)"/>
            <rect x="18" y="34" width="38" height="28" rx="5" fill="var(--color-sage, #1F6E43)"/>
            <path d="M56 42H70L78 52V62H56V42Z" fill="var(--color-terracotta, #D96B34)"/>
            <circle cx="32" cy="66" r="7" fill="#252B2A" stroke="#FFFFFF" stroke-width="2"/>
            <circle cx="67" cy="66" r="7" fill="#252B2A" stroke="#FFFFFF" stroke-width="2"/>
            <path d="M32 24C32 18.5 36.5 14 42 14C47.5 14 52 18.5 52 24C52 30 42 38 42 38C42 38 32 30 32 24Z" fill="#FFFFFF" stroke="var(--color-sage, #1F6E43)" stroke-width="2"/>
            <circle cx="42" cy="24" r="3" fill="var(--color-terracotta, #D96B34)"/>
          </svg>`,
      4: `<svg viewBox="0 0 96 96" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="8" y="8" width="80" height="80" rx="20" fill="var(--color-pale-sage, #DCF0E4)"/>
            <rect x="26" y="32" width="44" height="30" rx="6" fill="#FFFFFF" stroke="#252B2A" stroke-width="2.5"/>
            <circle cx="48" cy="47" r="10" fill="var(--color-terracotta, #D96B34)"/>
            <text x="48" y="51" text-anchor="middle" fill="#FFFFFF" font-size="12" font-weight="800" font-family="Inter, sans-serif">₹</text>
            <path d="M22 68H74" stroke="var(--color-sage, #1F6E43)" stroke-width="4" stroke-linecap="round"/>
            <path d="M36 22L48 30L60 22" stroke="var(--color-sage, #1F6E43)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>`,
      5: `<svg viewBox="0 0 96 96" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="8" y="8" width="80" height="80" rx="20" fill="var(--color-pale-sage, #DCF0E4)"/>
            <circle cx="48" cy="48" r="24" stroke="var(--color-sage, #1F6E43)" stroke-width="4" stroke-dasharray="14 6"/>
            <path d="M48 32C58 32 64 40 62 50C54 56 44 54 40 46C38 38 42 32 48 32Z" fill="var(--color-eco-accent, #2E9E5B)"/>
            <path d="M40 58L48 48L56 38" stroke="#FFFFFF" stroke-width="2.5" stroke-linecap="round"/>
          </svg>`,
    };
    return svgs[stepNumber] || svgs[1];
  },

  /**
   * Safety Group Illustrations (0..3)
   */
  safetyGroup(index) {
    const svgs = [
      `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="64" height="64" rx="16" fill="var(--color-pale-sage, #DCF0E4)"/>
        <rect x="20" y="12" width="24" height="40" rx="5" fill="#FFFFFF" stroke="#252B2A" stroke-width="2"/>
        <circle cx="44" cy="42" r="10" fill="var(--color-sage, #1F6E43)"/>
        <path d="M40 42L43 45L49 39" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>`,
      `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="64" height="64" rx="16" fill="#FEF3C7"/>
        <rect x="14" y="22" width="32" height="20" rx="4" fill="#FFFFFF" stroke="#D97706" stroke-width="2"/>
        <rect x="46" y="27" width="4" height="10" rx="1.5" fill="#D97706"/>
        <path d="M31 26L26 33H31L28 39" stroke="#D97706" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>`,
      `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="64" height="64" rx="16" fill="var(--color-pale-sage, #DCF0E4)"/>
        <path d="M18 38C18 24 46 24 46 38C46 48 22 48 22 36" stroke="var(--color-terracotta, #D96B34)" stroke-width="4" stroke-linecap="round"/>
        <rect x="14" y="38" width="8" height="10" rx="2" fill="#252B2A"/>
        <rect x="42" y="38" width="8" height="10" rx="2" fill="#252B2A"/>
      </svg>`,
      `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="64" height="64" rx="16" fill="var(--color-pale-sage, #DCF0E4)"/>
        <rect x="14" y="16" width="36" height="24" rx="4" fill="#FFFFFF" stroke="#252B2A" stroke-width="2"/>
        <path d="M26 48H38M32 40V48" stroke="#252B2A" stroke-width="2" stroke-linecap="round"/>
        <circle cx="32" cy="28" r="6" fill="var(--color-sage, #1F6E43)"/>
      </svg>`,
    ];
    return svgs[index] || svgs[0];
  },

  /**
   * Educational Infographic SVG for Learn Section
   */
  learnInfographic() {
    return `
      <div class="learn-infographic-banner">
        <div class="learn-infographic-card">
          <svg viewBox="0 0 480 180" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="E-waste lifecycle from household device to authorized recycling and recovered materials">
            <rect x="2" y="2" width="476" height="176" rx="18" fill="var(--color-pale-sage, #DCF0E4)" stroke="var(--color-sage, #1F6E43)" stroke-opacity="0.2" stroke-width="2"/>
            <!-- Node 1 -->
            <circle cx="72" cy="76" r="32" fill="#FFFFFF" stroke="var(--color-sage, #1F6E43)" stroke-width="2.5"/>
            <rect x="61" y="56" width="22" height="38" rx="4" fill="var(--color-sage, #1F6E43)"/>
            <rect x="65" y="61" width="14" height="25" rx="2" fill="#FFFFFF"/>
            <text x="72" y="132" text-anchor="middle" fill="#252B2A" font-size="12" font-weight="700" font-family="Inter, sans-serif">1. Old Device</text>
            <text x="72" y="148" text-anchor="middle" fill="#525B58" font-size="10" font-family="Inter, sans-serif">Kept Intact</text>

            <path d="M114 76H164" stroke="var(--color-terracotta, #D96B34)" stroke-width="3" stroke-linecap="round" stroke-dasharray="5 4"/>
            <path d="M158 70L166 76L158 82" stroke="var(--color-terracotta, #D96B34)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>

            <!-- Node 2 -->
            <circle cx="204" cy="76" r="32" fill="#FFFFFF" stroke="var(--color-sage, #1F6E43)" stroke-width="2.5"/>
            <rect x="188" y="62" width="32" height="24" rx="4" fill="var(--color-terracotta, #D96B34)"/>
            <circle cx="196" cy="90" r="4" fill="#252B2A"/>
            <circle cx="212" cy="90" r="4" fill="#252B2A"/>
            <text x="204" y="132" text-anchor="middle" fill="#252B2A" font-size="12" font-weight="700" font-family="Inter, sans-serif">2. Cart / Booth</text>
            <text x="204" y="148" text-anchor="middle" fill="#525B58" font-size="10" font-family="Inter, sans-serif">Fair Value Paid</text>

            <path d="M246 76H296" stroke="var(--color-terracotta, #D96B34)" stroke-width="3" stroke-linecap="round" stroke-dasharray="5 4"/>
            <path d="M290 70L298 76L290 82" stroke="var(--color-terracotta, #D96B34)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>

            <!-- Node 3 -->
            <circle cx="336" cy="76" r="32" fill="#FFFFFF" stroke="var(--color-sage, #1F6E43)" stroke-width="2.5"/>
            <path d="M324 76L332 84L350 66" stroke="var(--color-sage, #1F6E43)" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
            <text x="336" y="132" text-anchor="middle" fill="#252B2A" font-size="12" font-weight="700" font-family="Inter, sans-serif">3. Safe Sorting</text>
            <text x="336" y="148" text-anchor="middle" fill="#525B58" font-size="10" font-family="Inter, sans-serif">Authorised Handlers</text>

            <path d="M376 76H410" stroke="var(--color-terracotta, #D96B34)" stroke-width="3" stroke-linecap="round" stroke-dasharray="5 4"/>
            <path d="M404 70L412 76L404 82" stroke="var(--color-terracotta, #D96B34)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>

            <!-- Node 4 -->
            <circle cx="436" cy="76" r="24" fill="var(--color-sage, #1F6E43)"/>
            <text x="436" y="81" text-anchor="middle" fill="#FFFFFF" font-size="16" font-weight="800" font-family="Inter, sans-serif">♻</text>
            <text x="436" y="132" text-anchor="middle" fill="#252B2A" font-size="12" font-weight="700" font-family="Inter, sans-serif">4. Reuse</text>
            <text x="436" y="148" text-anchor="middle" fill="#525B58" font-size="10" font-family="Inter, sans-serif">Metals Recovered</text>
          </svg>
        </div>
      </div>
    `;
  },
};
