/* Bộ 60 hình minh họa SVG nội tuyến 100% offline — Phong cách Chiến Binh Khám Phá (Bé trai lớp 6) */
(function () {
  const S = (inner, bg = "#E8F2FC") =>
    `<svg viewBox="0 0 160 120" xmlns="http://www.w3.org/2000/svg" role="img" class="ta6-svg">` +
    `<rect x="4" y="4" width="152" height="112" rx="18" fill="${bg}"/>` +
    inner +
    `</svg>`;

  window.TA6_SVG = {
    /* ===== 5 NHÂN VẬT ĐỒNG HÀNH ===== */
    mascot_robot: S(`
      <circle cx="30" cy="24" r="6" fill="#D4A13E" opacity="0.28" class="svg-pulse"/>
      <circle cx="132" cy="28" r="4" fill="#0D9488" opacity="0.35" class="svg-pulse"/>
      <g class="svg-float">
        <line x1="80" y1="20" x2="80" y2="32" stroke="#182F46" stroke-width="4" stroke-linecap="round"/>
        <circle cx="80" cy="17" r="6" fill="#D4A13E" class="svg-pulse"/>
        <rect x="44" y="44" width="12" height="24" rx="6" fill="#D4A13E"/>
        <rect x="104" y="44" width="12" height="24" rx="6" fill="#D4A13E"/>
        <path d="M52 44C52 28 108 28 108 44" fill="none" stroke="#182F46" stroke-width="5" stroke-linecap="round"/>
        <rect x="52" y="34" width="56" height="44" rx="16" fill="#FFFFFF" stroke="#182F46" stroke-width="4"/>
        <rect x="60" y="44" width="40" height="20" rx="10" fill="#182F46"/>
        <circle cx="71" cy="54" r="4.5" fill="#38BDF8" class="svg-pulse"/>
        <circle cx="89" cy="54" r="4.5" fill="#38BDF8" class="svg-pulse"/>
        <path d="M73 70Q80 74 87 70" fill="none" stroke="#0D9488" stroke-width="3" stroke-linecap="round"/>
        <rect x="60" y="81" width="40" height="24" rx="10" fill="#2563EB" stroke="#182F46" stroke-width="3.5"/>
        <circle cx="80" cy="93" r="6" fill="#F6D365"/>
        <path d="M78 93L80 90L82 93L80 96Z" fill="#182F46"/>
        <rect x="45" y="84" width="12" height="18" rx="6" fill="#0D9488" stroke="#182F46" stroke-width="2.5"/>
        <rect x="103" y="84" width="12" height="18" rx="6" fill="#0D9488" stroke="#182F46" stroke-width="2.5"/>
      </g>
    `, "#E8F2FC"),

    mascot_explorer: S(`
      <circle cx="130" cy="24" r="14" fill="#FDE68A" class="svg-pulse"/>
      <path d="M12 104Q50 82 90 96T148 92V112H12Z" fill="#0D9488" opacity="0.2"/>
      <g class="svg-float">
        <rect x="48" y="64" width="24" height="34" rx="8" fill="#D4A13E" stroke="#182F46" stroke-width="3"/>
        <circle cx="82" cy="44" r="19" fill="#FCD5B5" stroke="#182F46" stroke-width="3.5"/>
        <path d="M62 40C64 20 100 20 102 40Z" fill="#182F46"/>
        <path d="M58 39H106" stroke="#D4A13E" stroke-width="5" stroke-linecap="round"/>
        <circle cx="76" cy="44" r="2.8" fill="#182F46"/>
        <circle cx="89" cy="44" r="2.8" fill="#182F46"/>
        <path d="M77 52Q82.5 57 88 52" fill="none" stroke="#182F46" stroke-width="2.5" stroke-linecap="round"/>
        <rect x="66" y="64" width="32" height="34" rx="10" fill="#2563EB" stroke="#182F46" stroke-width="3.5"/>
        <path d="M68 78H96" stroke="#F6D365" stroke-width="4"/>
        <rect x="97" y="72" width="18" height="8" rx="4" fill="#182F46" transform="rotate(-18 97 72)"/>
        <circle cx="117" cy="68" r="6" fill="#38BDF8" stroke="#182F46" stroke-width="2.5"/>
        <rect x="70" y="96" width="10" height="14" rx="4" fill="#182F46"/>
        <rect x="84" y="96" width="10" height="14" rx="4" fill="#182F46"/>
      </g>
    `, "#E6F6EE"),

    mascot_footballer: S(`
      <path d="M12 96H148V112H12Z" fill="#1E8E5A" opacity="0.22"/>
      <line x1="20" y1="96" x2="140" y2="96" stroke="#FFFFFF" stroke-width="3"/>
      <g class="svg-float">
        <circle cx="74" cy="34" r="16" fill="#FCD5B5" stroke="#182F46" stroke-width="3.5"/>
        <path d="M58 31C59 17 89 17 90 31C84 26 64 26 58 31Z" fill="#182F46"/>
        <circle cx="69" cy="34" r="2.5" fill="#182F46"/>
        <circle cx="80" cy="34" r="2.5" fill="#182F46"/>
        <path d="M70 42Q74.5 46 79 42" fill="none" stroke="#182F46" stroke-width="2.4" stroke-linecap="round"/>
        <rect x="59" y="51" width="30" height="28" rx="8" fill="#2563EB" stroke="#182F46" stroke-width="3"/>
        <text x="74" y="70" text-anchor="middle" font-size="14" font-weight="800" fill="#FFFFFF" font-family="sans-serif">10</text>
        <rect x="61" y="79" width="12" height="15" rx="3" fill="#FFFFFF" stroke="#182F46" stroke-width="2.5"/>
        <rect x="76" y="79" width="12" height="15" rx="3" fill="#FFFFFF" stroke="#182F46" stroke-width="2.5"/>
        <path d="M58 55L45 66M90 55L103 48" stroke="#FCD5B5" stroke-width="7" stroke-linecap="round"/>
        <path d="M67 94L62 104M82 94L92 100" stroke="#182F46" stroke-width="6" stroke-linecap="round"/>
      </g>
      <g class="svg-pulse">
        <circle cx="118" cy="86" r="14" fill="#FFFFFF" stroke="#182F46" stroke-width="3"/>
        <polygon points="118,78 124,82 122,89 114,89 112,82" fill="#182F46"/>
      </g>
      <path d="M98 92L104 90M100 98L106 96" stroke="#D4A13E" stroke-width="3" stroke-linecap="round"/>
    `, "#E6F6EE"),

    mascot_astronaut: S(`
      <rect x="10" y="10" width="140" height="100" rx="14" fill="#182F46"/>
      <circle cx="28" cy="28" r="2.2" fill="#FDE68A" class="svg-pulse"/>
      <circle cx="130" cy="26" r="2.8" fill="#FFFFFF" class="svg-pulse"/>
      <circle cx="122" cy="78" r="2" fill="#38BDF8" class="svg-pulse"/>
      <circle cx="38" cy="84" r="2.5" fill="#FDE68A"/>
      <g class="svg-float">
        <path d="M114 30C124 42 124 58 114 70L104 60L104 40Z" fill="#F97316"/>
        <rect x="102" y="34" width="24" height="36" rx="12" fill="#FFFFFF" stroke="#94A3B8" stroke-width="2"/>
        <polygon points="114,18 126,38 102,38" fill="#D64545"/>
        <circle cx="114" cy="48" r="5" fill="#38BDF8"/>
        <path d="M108 70L114 84L120 70Z" fill="#F6D365" class="svg-pulse"/>
        <circle cx="62" cy="44" r="21" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="3"/>
        <rect x="46" y="33" width="32" height="21" rx="10" fill="#0E1726" stroke="#38BDF8" stroke-width="2.5"/>
        <circle cx="56" cy="43" r="3.5" fill="#38BDF8"/>
        <circle cx="68" cy="43" r="3.5" fill="#38BDF8"/>
        <rect x="44" y="66" width="36" height="30" rx="12" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="3"/>
        <rect x="53" y="74" width="18" height="12" rx="4" fill="#2563EB"/>
        <circle cx="58" cy="80" r="2.2" fill="#F6D365"/>
        <circle cx="66" cy="80" r="2.2" fill="#1E8E5A"/>
      </g>
    `, "#0E1726"),

    mascot_robodog: S(`
      <ellipse cx="80" cy="100" rx="44" ry="8" fill="#182F46" opacity="0.12"/>
      <g class="svg-float">
        <path d="M36 68L22 52" stroke="#D4A13E" stroke-width="5" stroke-linecap="round"/>
        <circle cx="20" cy="49" r="5" fill="#0D9488" class="svg-pulse"/>
        <rect x="42" y="58" width="56" height="26" rx="12" fill="#2563EB" stroke="#182F46" stroke-width="3.5"/>
        <rect x="50" y="66" width="22" height="8" rx="4" fill="#F6D365"/>
        <rect x="86" y="32" width="40" height="34" rx="13" fill="#FFFFFF" stroke="#182F46" stroke-width="3.5"/>
        <rect x="92" y="40" width="28" height="14" rx="7" fill="#182F46"/>
        <circle cx="101" cy="47" r="3.2" fill="#38BDF8" class="svg-pulse"/>
        <circle cx="112" cy="47" r="3.2" fill="#38BDF8" class="svg-pulse"/>
        <ellipse cx="92" cy="30" rx="6" ry="12" fill="#D4A13E" stroke="#182F46" stroke-width="2.5" transform="rotate(-18 92 30)"/>
        <rect x="122" y="50" width="8" height="6" rx="3" fill="#182F46"/>
        <rect x="48" y="82" width="12" height="18" rx="5" fill="#FFFFFF" stroke="#182F46" stroke-width="3"/>
        <rect x="80" y="82" width="12" height="18" rx="5" fill="#FFFFFF" stroke="#182F46" stroke-width="3"/>
        <rect x="92" y="82" width="10" height="18" rx="5" fill="#0D9488" stroke="#182F46" stroke-width="3"/>
      </g>
    `, "#FEF3C7"),

    /* ===== UNIT 1: MY NEW SCHOOL (5) ===== */
    u1_backpack: S(`
      <g class="svg-float">
        <path d="M64 26C64 16 96 16 96 26" fill="none" stroke="#182F46" stroke-width="6" stroke-linecap="round"/>
        <rect x="42" y="34" width="12" height="44" rx="6" fill="#0D9488" stroke="#182F46" stroke-width="3"/>
        <rect x="106" y="34" width="12" height="44" rx="6" fill="#0D9488" stroke="#182F46" stroke-width="3"/>
        <rect x="48" y="24" width="64" height="78" rx="18" fill="#2563EB" stroke="#182F46" stroke-width="4"/>
        <rect x="58" y="56" width="44" height="34" rx="10" fill="#182F46"/>
        <rect x="64" y="64" width="32" height="6" rx="3" fill="#D4A13E"/>
        <rect x="73" y="36" width="14" height="12" rx="4" fill="#F6D365"/>
        <circle cx="80" cy="42" r="2.5" fill="#182F46"/>
      </g>
      <circle cx="126" cy="24" r="6" fill="#D4A13E" class="svg-pulse"/>
    `, "#E8F2FC"),

    u1_calculator: S(`
      <g class="svg-float">
        <rect x="48" y="14" width="64" height="92" rx="12" fill="#182F46" stroke="#0E1726" stroke-width="3"/>
        <rect x="56" y="24" width="48" height="22" rx="6" fill="#D1FAE5" stroke="#0D9488" stroke-width="2.5"/>
        <text x="98" y="40" text-anchor="end" font-size="14" font-weight="800" fill="#182F46" font-family="monospace">6 + 6</text>
        <rect x="57" y="54" width="12" height="10" rx="3" fill="#FFFFFF"/>
        <rect x="74" y="54" width="12" height="10" rx="3" fill="#FFFFFF"/>
        <rect x="91" y="54" width="12" height="10" rx="3" fill="#D4A13E"/>
        <rect x="57" y="69" width="12" height="10" rx="3" fill="#FFFFFF"/>
        <rect x="74" y="69" width="12" height="10" rx="3" fill="#FFFFFF"/>
        <rect x="91" y="69" width="12" height="10" rx="3" fill="#2563EB"/>
        <rect x="57" y="84" width="29" height="10" rx="3" fill="#0D9488"/>
        <rect x="91" y="84" width="12" height="10" rx="3" fill="#F97316"/>
      </g>
    `, "#E6F6EE"),

    u1_bicycle: S(`
      <line x1="16" y1="98" x2="144" y2="98" stroke="#94A3B8" stroke-width="3" stroke-linecap="round"/>
      <g class="svg-float">
        <circle cx="44" cy="76" r="21" fill="none" stroke="#182F46" stroke-width="5"/>
        <circle cx="44" cy="76" r="6" fill="#D4A13E"/>
        <circle cx="116" cy="76" r="21" fill="none" stroke="#182F46" stroke-width="5"/>
        <circle cx="116" cy="76" r="6" fill="#D4A13E"/>
        <path d="M44 76L72 76L98 48L62 48ZM72 76L62 48M98 48L116 76" fill="none" stroke="#2563EB" stroke-width="4.5" stroke-linejoin="round"/>
        <line x1="54" y1="42" x2="70" y2="42" stroke="#182F46" stroke-width="5" stroke-linecap="round"/>
        <path d="M98 48L94 34L108 34" fill="none" stroke="#182F46" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
      </g>
      <path d="M18 58H28M14 66H26" stroke="#0D9488" stroke-width="3" stroke-linecap="round" class="svg-pulse"/>
    `, "#FEF3C7"),

    u1_schoolyard: S(`
      <circle cx="130" cy="24" r="12" fill="#F6D365" class="svg-pulse"/>
      <rect x="26" y="46" width="108" height="54" rx="6" fill="#FFFFFF" stroke="#182F46" stroke-width="3.5"/>
      <polygon points="18,48 80,22 142,48" fill="#2563EB" stroke="#182F46" stroke-width="3.5"/>
      <rect x="66" y="68" width="28" height="32" rx="4" fill="#D4A13E" stroke="#182F46" stroke-width="3"/>
      <rect x="38" y="58" width="18" height="16" rx="3" fill="#BAE6FD" stroke="#182F46" stroke-width="2.5"/>
      <rect x="104" y="58" width="18" height="16" rx="3" fill="#BAE6FD" stroke="#182F46" stroke-width="2.5"/>
      <line x1="80" y1="8" x2="80" y2="22" stroke="#182F46" stroke-width="3"/>
      <polygon points="80,8 96,13 80,18" fill="#D64545"/>
      <rect x="14" y="100" width="132" height="10" rx="5" fill="#1E8E5A" opacity="0.35"/>
    `, "#E8F2FC"),

    u1_compass_ruler: S(`
      <g class="svg-float">
        <rect x="22" y="76" width="116" height="22" rx="5" fill="#F6D365" stroke="#182F46" stroke-width="3"/>
        <path d="M36 76V84M50 76V88M64 76V84M78 76V88M92 76V84M106 76V88M120 76V84" stroke="#182F46" stroke-width="2.5"/>
        <circle cx="80" cy="24" r="8" fill="#2563EB" stroke="#182F46" stroke-width="3"/>
        <line x1="76" y1="31" x2="54" y2="74" stroke="#182F46" stroke-width="5" stroke-linecap="round"/>
        <line x1="84" y1="31" x2="106" y2="74" stroke="#0D9488" stroke-width="5" stroke-linecap="round"/>
        <path d="M62 56Q80 64 98 56" fill="none" stroke="#D64545" stroke-width="3"/>
        <rect x="108" y="24" width="32" height="10" rx="4" fill="#F97316" stroke="#182F46" stroke-width="2.5" transform="rotate(35 124 29)"/>
      </g>
    `, "#EDE9FE"),

    /* ===== UNIT 2: MY HOUSE (5) ===== */
    u2_villa: S(`
      <circle cx="132" cy="26" r="11" fill="#F6D365" class="svg-pulse"/>
      <polygon points="24,58 80,22 136,58" fill="#D4A13E" stroke="#182F46" stroke-width="3.5"/>
      <rect x="34" y="58" width="92" height="44" rx="4" fill="#FFFFFF" stroke="#182F46" stroke-width="3.5"/>
      <rect x="46" y="70" width="22" height="18" rx="3" fill="#BAE6FD" stroke="#182F46" stroke-width="2.5"/>
      <rect x="92" y="70" width="22" height="18" rx="3" fill="#BAE6FD" stroke="#182F46" stroke-width="2.5"/>
      <rect x="72" y="74" width="16" height="28" rx="3" fill="#2563EB" stroke="#182F46" stroke-width="2.5"/>
      <circle cx="18" cy="84" r="14" fill="#1E8E5A"/>
      <rect x="15" y="92" width="6" height="12" fill="#78350F"/>
      <rect x="12" y="102" width="136" height="8" rx="4" fill="#1E8E5A" opacity="0.3"/>
    `, "#E6F6EE"),

    u2_stilt_house: S(`
      <path d="M16 92Q48 76 92 84T144 82V108H16Z" fill="#1E8E5A" opacity="0.25"/>
      <line x1="46" y1="74" x2="46" y2="104" stroke="#78350F" stroke-width="6"/>
      <line x1="80" y1="74" x2="80" y2="104" stroke="#78350F" stroke-width="6"/>
      <line x1="114" y1="74" x2="114" y2="104" stroke="#78350F" stroke-width="6"/>
      <line x1="60" y1="74" x2="72" y2="104" stroke="#D4A13E" stroke-width="4"/>
      <rect x="34" y="46" width="92" height="30" rx="4" fill="#FDE68A" stroke="#78350F" stroke-width="3.5"/>
      <polygon points="22,48 80,18 138,48" fill="#0D9488" stroke="#182F46" stroke-width="3.5"/>
      <rect x="48" y="54" width="16" height="14" rx="2" fill="#182F46"/>
      <rect x="96" y="54" width="16" height="14" rx="2" fill="#182F46"/>
    `, "#FEF3C7"),

    u2_bedroom_desk: S(`
      <rect x="20" y="68" width="60" height="28" rx="6" fill="#2563EB" stroke="#182F46" stroke-width="3"/>
      <rect x="24" y="60" width="22" height="12" rx="4" fill="#FFFFFF" stroke="#182F46" stroke-width="2.5"/>
      <rect x="18" y="50" width="10" height="50" rx="4" fill="#182F46"/>
      <rect x="92" y="64" width="50" height="8" rx="3" fill="#D4A13E" stroke="#182F46" stroke-width="2.5"/>
      <rect x="96" y="72" width="6" height="28" fill="#182F46"/>
      <rect x="132" y="72" width="6" height="28" fill="#182F46"/>
      <rect x="102" y="38" width="30" height="22" rx="4" fill="#182F46"/>
      <rect x="106" y="42" width="22" height="14" rx="2" fill="#38BDF8" class="svg-pulse"/>
      <rect x="40" y="20" width="36" height="24" rx="4" fill="#FFFFFF" stroke="#0D9488" stroke-width="3"/>
      <polygon points="46,40 58,28 70,40" fill="#0D9488"/>
    `, "#E8F2FC"),

    u2_living_room: S(`
      <rect x="24" y="58" width="78" height="32" rx="10" fill="#0D9488" stroke="#182F46" stroke-width="3"/>
      <rect x="18" y="68" width="14" height="24" rx="6" fill="#182F46"/>
      <rect x="94" y="68" width="14" height="24" rx="6" fill="#182F46"/>
      <rect x="36" y="66" width="22" height="16" rx="5" fill="#F6D365"/>
      <rect x="66" y="66" width="22" height="16" rx="5" fill="#FFFFFF"/>
      <line x1="126" y1="38" x2="126" y2="96" stroke="#182F46" stroke-width="4"/>
      <polygon points="112,38 140,38 134,22 118,22" fill="#F6D365" stroke="#182F46" stroke-width="2.5" class="svg-pulse"/>
      <rect x="114" y="94" width="24" height="6" rx="3" fill="#182F46"/>
    `, "#FEF3C7"),

    u2_kitchen_fridge: S(`
      <rect x="36" y="18" width="44" height="84" rx="8" fill="#FFFFFF" stroke="#182F46" stroke-width="3.5"/>
      <line x1="36" y1="48" x2="80" y2="48" stroke="#182F46" stroke-width="3"/>
      <line x1="70" y1="28" x2="70" y2="42" stroke="#2563EB" stroke-width="4" stroke-linecap="round"/>
      <line x1="70" y1="56" x2="70" y2="74" stroke="#2563EB" stroke-width="4" stroke-linecap="round"/>
      <rect x="92" y="54" width="44" height="48" rx="6" fill="#E2E8F0" stroke="#182F46" stroke-width="3"/>
      <rect x="98" y="66" width="32" height="24" rx="4" fill="#182F46"/>
      <circle cx="102" cy="59" r="3" fill="#D64545"/>
      <circle cx="112" cy="59" r="3" fill="#0D9488"/>
      <circle cx="114" cy="40" r="8" fill="#F97316" class="svg-pulse"/>
      <path d="M104 48H124" stroke="#182F46" stroke-width="4" stroke-linecap="round"/>
    `, "#E8F2FC"),

    /* ===== UNIT 3: MY FRIENDS (5) ===== */
    u3_camping_friends: S(`
      <polygon points="80,26 32,94 128,94" fill="#0D9488" stroke="#182F46" stroke-width="3.5" stroke-linejoin="round"/>
      <polygon points="80,26 62,94 98,94" fill="#182F46"/>
      <circle cx="32" cy="30" r="10" fill="#F6D365" class="svg-pulse"/>
      <circle cx="114" cy="64" r="8" fill="#FCD5B5" stroke="#182F46" stroke-width="2.5"/>
      <circle cx="46" cy="64" r="8" fill="#FCD5B5" stroke="#182F46" stroke-width="2.5"/>
      <path d="M18 96Q80 86 142 96V110H18Z" fill="#1E8E5A" opacity="0.28"/>
      <path d="M74 96L80 80L86 96Z" fill="#F97316" class="svg-pulse"/>
    `, "#E6F6EE"),

    u3_glasses_boy: S(`
      <g class="svg-float">
        <circle cx="80" cy="54" r="28" fill="#FCD5B5" stroke="#182F46" stroke-width="3.5"/>
        <path d="M52 46C54 20 106 20 108 46C96 34 64 34 52 46Z" fill="#182F46"/>
        <rect x="57" y="47" width="18" height="14" rx="5" fill="#E8F2FC" stroke="#2563EB" stroke-width="3.5"/>
        <rect x="85" y="47" width="18" height="14" rx="5" fill="#E8F2FC" stroke="#2563EB" stroke-width="3.5"/>
        <line x1="75" y1="53" x2="85" y2="53" stroke="#2563EB" stroke-width="3.5"/>
        <circle cx="66" cy="54" r="2.6" fill="#182F46"/>
        <circle cx="94" cy="54" r="2.6" fill="#182F46"/>
        <path d="M70 69Q80 76 90 69" fill="none" stroke="#182F46" stroke-width="3" stroke-linecap="round"/>
        <rect x="58" y="84" width="44" height="24" rx="10" fill="#0D9488" stroke="#182F46" stroke-width="3"/>
      </g>
    `, "#E8F2FC"),

    u3_sporty_friends: S(`
      <g class="svg-float">
        <circle cx="54" cy="36" r="14" fill="#FCD5B5" stroke="#182F46" stroke-width="3"/>
        <rect x="40" y="52" width="28" height="36" rx="8" fill="#2563EB" stroke="#182F46" stroke-width="3"/>
        <circle cx="106" cy="36" r="14" fill="#FCD5B5" stroke="#182F46" stroke-width="3"/>
        <rect x="92" y="52" width="28" height="36" rx="8" fill="#F97316" stroke="#182F46" stroke-width="3"/>
        <path d="M68 62L92 54" stroke="#FCD5B5" stroke-width="7" stroke-linecap="round"/>
        <polygon points="80,20 84,30 94,30 86,36 89,46 80,40 71,46 74,36 66,30 76,30" fill="#D4A13E" class="svg-pulse"/>
      </g>
    `, "#FEF3C7"),

    u3_guitar_creative: S(`
      <g class="svg-float">
        <ellipse cx="64" cy="76" rx="28" ry="22" fill="#D4A13E" stroke="#182F46" stroke-width="3.5" transform="rotate(-25 64 76)"/>
        <circle cx="66" cy="75" r="9" fill="#182F46"/>
        <rect x="80" y="34" width="12" height="44" rx="4" fill="#78350F" stroke="#182F46" stroke-width="2.5" transform="rotate(42 86 56)"/>
        <rect x="108" y="20" width="18" height="16" rx="4" fill="#182F46" transform="rotate(42 117 28)"/>
        <circle cx="34" cy="32" r="5" fill="#2563EB" class="svg-pulse"/>
        <circle cx="130" cy="78" r="6" fill="#0D9488" class="svg-pulse"/>
        <path d="M36 32V20L46 18V28" fill="none" stroke="#2563EB" stroke-width="3"/>
      </g>
    `, "#EDE9FE"),

    u3_confident_team: S(`
      <path d="M80 18L114 30V58C114 78 99 94 80 102C61 94 46 78 46 58V30L80 18Z" fill="#2563EB" stroke="#182F46" stroke-width="4"/>
      <polygon points="80,38 87,54 104,55 91,66 95,82 80,73 65,82 69,66 56,55 73,54" fill="#F6D365" class="svg-pulse"/>
      <circle cx="30" cy="40" r="6" fill="#0D9488" class="svg-pulse"/>
      <circle cx="130" cy="40" r="6" fill="#D4A13E" class="svg-pulse"/>
    `, "#E8F2FC"),

    /* ===== UNIT 4: MY NEIGHBOURHOOD (4) ===== */
    u4_city_map: S(`
      <polygon points="22,26 60,18 98,28 138,18 138,94 98,104 60,94 22,104" fill="#FFFFFF" stroke="#182F46" stroke-width="3.5" stroke-linejoin="round"/>
      <line x1="60" y1="18" x2="60" y2="94" stroke="#CBD5E1" stroke-width="2.5"/>
      <line x1="98" y1="28" x2="98" y2="104" stroke="#CBD5E1" stroke-width="2.5"/>
      <path d="M36 74Q62 34 86 64T124 44" fill="none" stroke="#0D9488" stroke-width="5" stroke-dasharray="8 5"/>
      <g class="svg-float">
        <path d="M80 28C68 28 60 36 60 47C60 61 80 78 80 78C80 78 100 61 100 47C100 36 92 28 80 28Z" fill="#D64545" stroke="#182F46" stroke-width="3"/>
        <circle cx="80" cy="47" r="7" fill="#FFFFFF"/>
      </g>
    `, "#E8F2FC"),

    u4_park_bench: S(`
      <circle cx="42" cy="44" r="22" fill="#1E8E5A"/>
      <rect x="38" y="64" width="8" height="32" fill="#78350F"/>
      <rect x="66" y="64" width="66" height="14" rx="4" fill="#D4A13E" stroke="#182F46" stroke-width="3"/>
      <rect x="62" y="80" width="74" height="8" rx="3" fill="#B45309" stroke="#182F46" stroke-width="2.5"/>
      <line x1="72" y1="88" x2="72" y2="100" stroke="#182F46" stroke-width="4"/>
      <line x1="126" y1="88" x2="126" y2="100" stroke="#182F46" stroke-width="4"/>
      <circle cx="122" cy="24" r="10" fill="#F6D365" class="svg-pulse"/>
    `, "#E6F6EE"),

    u4_railway_station: S(`
      <g class="svg-float">
        <rect x="26" y="34" width="108" height="46" rx="14" fill="#2563EB" stroke="#182F46" stroke-width="3.5"/>
        <rect x="38" y="46" width="22" height="16" rx="4" fill="#BAE6FD"/>
        <rect x="69" y="46" width="22" height="16" rx="4" fill="#BAE6FD"/>
        <rect x="100" y="46" width="22" height="16" rx="4" fill="#BAE6FD"/>
        <rect x="26" y="68" width="108" height="6" fill="#F6D365"/>
        <circle cx="48" cy="84" r="8" fill="#182F46"/>
        <circle cx="112" cy="84" r="8" fill="#182F46"/>
      </g>
      <line x1="12" y1="95" x2="148" y2="95" stroke="#182F46" stroke-width="4"/>
    `, "#FEF3C7"),

    u4_crossroads_sign: S(`
      <rect x="76" y="20" width="8" height="84" rx="4" fill="#182F46"/>
      <polygon points="34,30 112,30 124,42 112,54 34,54" fill="#0D9488" stroke="#182F46" stroke-width="3"/>
      <text x="74" y="47" text-anchor="middle" font-size="11" font-weight="800" fill="#FFFFFF" font-family="sans-serif">TURN RIGHT</text>
      <polygon points="126,60 48,60 36,72 48,84 126,84" fill="#D4A13E" stroke="#182F46" stroke-width="3"/>
      <text x="86" y="77" text-anchor="middle" font-size="11" font-weight="800" fill="#182F46" font-family="sans-serif">GO STRAIGHT</text>
    `, "#E8F2FC"),

    /* ===== UNIT 5: NATURAL WONDERS OF VIET NAM (5) ===== */
    u5_halong_bay: S(`
      <circle cx="128" cy="28" r="13" fill="#F6D365" class="svg-pulse"/>
      <path d="M22 76Q38 30 62 76Z" fill="#0D9488" stroke="#182F46" stroke-width="2.5"/>
      <path d="M52 78Q82 18 112 78Z" fill="#1E8E5A" stroke="#182F46" stroke-width="2.5"/>
      <path d="M98 78Q120 42 142 78Z" fill="#0D9488" stroke="#182F46" stroke-width="2.5"/>
      <rect x="8" y="74" width="144" height="38" rx="10" fill="#2563EB" opacity="0.82"/>
      <path d="M20 88Q36 82 52 88T84 88T116 88T144 88" fill="none" stroke="#FFFFFF" stroke-width="3" class="svg-pulse"/>
      <polygon points="62,72 90,72 84,82 68,82" fill="#D4A13E"/>
      <polygon points="76,48 90,70 76,70" fill="#FFFFFF"/>
    `, "#E8F2FC"),

    u5_fansipan_peak: S(`
      <polygon points="18,98 66,34 114,98" fill="#475569" stroke="#182F46" stroke-width="3"/>
      <polygon points="56,98 98,22 144,98" fill="#182F46"/>
      <polygon points="84,48 98,22 112,48 103,44 98,50 92,44" fill="#FFFFFF"/>
      <line x1="98" y1="10" x2="98" y2="24" stroke="#D4A13E" stroke-width="3"/>
      <polygon points="98,10 116,15 98,20" fill="#D64545" class="svg-pulse"/>
      <rect x="20" y="96" width="120" height="10" rx="5" fill="#1E8E5A" opacity="0.4"/>
    `, "#E8F2FC"),

    u5_compass_explorer: S(`
      <g class="svg-float">
        <circle cx="80" cy="60" r="38" fill="#D4A13E" stroke="#182F46" stroke-width="4"/>
        <circle cx="80" cy="60" r="30" fill="#FFFFFF" stroke="#182F46" stroke-width="2.5"/>
        <text x="80" y="42" text-anchor="middle" font-size="11" font-weight="800" fill="#182F46" font-family="sans-serif">N</text>
        <text x="80" y="85" text-anchor="middle" font-size="11" font-weight="800" fill="#475569" font-family="sans-serif">S</text>
        <text x="58" y="64" text-anchor="middle" font-size="11" font-weight="800" fill="#475569" font-family="sans-serif">W</text>
        <text x="102" y="64" text-anchor="middle" font-size="11" font-weight="800" fill="#475569" font-family="sans-serif">E</text>
        <polygon points="80,44 86,60 80,58 74,60" fill="#D64545"/>
        <polygon points="80,76 86,60 80,62 74,60" fill="#182F46"/>
        <circle cx="80" cy="60" r="4" fill="#D4A13E"/>
      </g>
    `, "#FEF3C7"),

    u5_flashlight_tent: S(`
      <polygon points="24,84 58,34 92,84" fill="#F97316" stroke="#182F46" stroke-width="3"/>
      <polygon points="58,34 46,84 70,84" fill="#182F46"/>
      <polygon points="96,42 146,24 146,72 96,54" fill="#FDE68A" opacity="0.7" class="svg-pulse"/>
      <rect x="80" y="44" width="26" height="14" rx="5" fill="#182F46"/>
      <rect x="102" y="41" width="8" height="20" rx="3" fill="#D4A13E"/>
    `, "#0E1726"),

    u5_cave_waterfall: S(`
      <rect x="16" y="18" width="128" height="84" rx="14" fill="#182F46"/>
      <path d="M26 102V54C26 30 134 30 134 54V102Z" fill="#0D9488" opacity="0.35"/>
      <rect x="64" y="34" width="32" height="68" rx="6" fill="#38BDF8"/>
      <path d="M72 44V90M88 44V90" stroke="#FFFFFF" stroke-width="3" stroke-dasharray="10 8" class="svg-pulse"/>
      <ellipse cx="80" cy="100" rx="34" ry="8" fill="#E8F2FC"/>
    `, "#E8F2FC"),

    /* ===== UNIT 6: OUR TET HOLIDAY (4) ===== */
    u6_banh_chung: S(`
      <g class="svg-float">
        <rect x="44" y="26" width="72" height="68" rx="12" fill="#1E8E5A" stroke="#182F46" stroke-width="4"/>
        <line x1="68" y1="26" x2="68" y2="94" stroke="#F6D365" stroke-width="4"/>
        <line x1="92" y1="26" x2="92" y2="94" stroke="#F6D365" stroke-width="4"/>
        <line x1="44" y1="48" x2="116" y2="48" stroke="#F6D365" stroke-width="4"/>
        <line x1="44" y1="72" x2="116" y2="72" stroke="#F6D365" stroke-width="4"/>
      </g>
      <circle cx="130" cy="24" r="6" fill="#D64545" class="svg-pulse"/>
    `, "#FEF3C7"),

    u6_tet_fireworks: S(`
      <rect x="10" y="10" width="140" height="100" rx="14" fill="#182F46"/>
      <g class="svg-pulse">
        <circle cx="54" cy="44" r="4" fill="#F6D365"/>
        <path d="M54 20V32M54 56V68M30 44H42M66 44H78M38 28L46 36M62 52L70 60M70 28L62 36M46 52L38 60" stroke="#F6D365" stroke-width="3.5" stroke-linecap="round"/>
      </g>
      <g class="svg-float">
        <circle cx="108" cy="56" r="4" fill="#38BDF8"/>
        <path d="M108 32V44M108 68V80M84 56H96M120 56H132M92 40L100 48M116 64L124 72M124 40L116 48M100 64L92 72" stroke="#F97316" stroke-width="3.5" stroke-linecap="round"/>
      </g>
    `, "#0E1726"),

    u6_apricot_peach: S(`
      <path d="M22 96Q66 64 134 28" fill="none" stroke="#78350F" stroke-width="7" stroke-linecap="round"/>
      <path d="M74 64L108 82" fill="none" stroke="#78350F" stroke-width="5" stroke-linecap="round"/>
      <g class="svg-pulse">
        <circle cx="56" cy="68" r="11" fill="#F6D365" stroke="#D4A13E" stroke-width="2"/>
        <circle cx="56" cy="68" r="3.5" fill="#D64545"/>
        <circle cx="96" cy="46" r="12" fill="#FDE047" stroke="#D4A13E" stroke-width="2"/>
        <circle cx="96" cy="46" r="3.5" fill="#D64545"/>
        <circle cx="110" cy="80" r="10" fill="#FB7185" stroke="#D64545" stroke-width="2"/>
        <circle cx="110" cy="80" r="3" fill="#F6D365"/>
        <circle cx="126" cy="30" r="10" fill="#FB7185" stroke="#D64545" stroke-width="2"/>
      </g>
    `, "#FDECEC"),

    u6_lucky_money: S(`
      <g class="svg-float">
        <rect x="44" y="18" width="72" height="84" rx="10" fill="#D64545" stroke="#182F46" stroke-width="3.5"/>
        <path d="M44 26L80 54L116 26" fill="#B91C1C" stroke="#F6D365" stroke-width="3"/>
        <circle cx="80" cy="62" r="16" fill="#F6D365" stroke="#FFFFFF" stroke-width="2.5"/>
        <rect x="74" y="56" width="12" height="12" rx="2" fill="#D64545"/>
      </g>
    `, "#FEF3C7"),

    /* ===== UNIT 7: TELEVISION (4) ===== */
    u7_smart_tv: S(`
      <rect x="22" y="22" width="116" height="72" rx="10" fill="#182F46" stroke="#0E1726" stroke-width="3.5"/>
      <rect x="30" y="30" width="100" height="54" rx="5" fill="#2563EB"/>
      <polygon points="68,46 96,57 68,68" fill="#F6D365" class="svg-pulse"/>
      <rect x="66" y="94" width="28" height="8" rx="3" fill="#182F46"/>
      <rect x="52" y="100" width="56" height="5" rx="2.5" fill="#475569"/>
    `, "#E8F2FC"),

    u7_remote_control: S(`
      <g class="svg-float">
        <rect x="58" y="14" width="44" height="92" rx="14" fill="#182F46" stroke="#0E1726" stroke-width="3"/>
        <circle cx="80" cy="28" r="6" fill="#D64545" class="svg-pulse"/>
        <circle cx="80" cy="50" r="12" fill="#334155" stroke="#38BDF8" stroke-width="2.5"/>
        <circle cx="80" cy="50" r="4" fill="#F6D365"/>
        <rect x="67" y="70" width="10" height="8" rx="2" fill="#0D9488"/>
        <rect x="83" y="70" width="10" height="8" rx="2" fill="#2563EB"/>
        <rect x="67" y="84" width="10" height="8" rx="2" fill="#FFFFFF"/>
        <rect x="83" y="84" width="10" height="8" rx="2" fill="#FFFFFF"/>
      </g>
    `, "#EDE9FE"),

    u7_news_reporter: S(`
      <circle cx="70" cy="36" r="16" fill="#FCD5B5" stroke="#182F46" stroke-width="3"/>
      <rect x="50" y="54" width="40" height="44" rx="10" fill="#182F46"/>
      <polygon points="66,54 74,54 72,78 68,78" fill="#D4A13E"/>
      <rect x="100" y="42" width="16" height="24" rx="8" fill="#2563EB" stroke="#182F46" stroke-width="3"/>
      <rect x="105" y="66" width="6" height="20" fill="#182F46"/>
      <rect x="92" y="20" width="46" height="16" rx="4" fill="#D64545" class="svg-pulse"/>
      <text x="115" y="32" text-anchor="middle" font-size="9" font-weight="800" fill="#FFFFFF" font-family="sans-serif">ON AIR</text>
    `, "#E8F2FC"),

    u7_wildlife_doc: S(`
      <circle cx="80" cy="58" r="32" fill="#0D9488" stroke="#182F46" stroke-width="3.5"/>
      <circle cx="80" cy="58" r="18" fill="#182F46"/>
      <circle cx="74" cy="52" r="5" fill="#38BDF8" class="svg-pulse"/>
      <rect x="34" y="36" width="18" height="10" rx="4" fill="#D4A13E"/>
      <path d="M112 24C128 32 134 50 124 68" fill="none" stroke="#1E8E5A" stroke-width="5" stroke-linecap="round"/>
      <circle cx="128" cy="24" r="6" fill="#D64545" class="svg-pulse"/>
    `, "#E6F6EE"),

    /* ===== UNIT 8: SPORTS AND GAMES (5) ===== */
    u8_football_match: S(`
      <rect x="16" y="18" width="128" height="84" rx="10" fill="#1E8E5A"/>
      <rect x="24" y="26" width="112" height="68" fill="none" stroke="#FFFFFF" stroke-width="3"/>
      <line x1="80" y1="26" x2="80" y2="94" stroke="#FFFFFF" stroke-width="3"/>
      <circle cx="80" cy="60" r="16" fill="none" stroke="#FFFFFF" stroke-width="3"/>
      <g class="svg-float">
        <circle cx="80" cy="60" r="12" fill="#FFFFFF" stroke="#182F46" stroke-width="3"/>
        <polygon points="80,53 86,57 84,64 76,64 74,57" fill="#182F46"/>
      </g>
    `, "#E6F6EE"),

    u8_badminton: S(`
      <g class="svg-float">
        <ellipse cx="62" cy="44" rx="22" ry="26" fill="#E8F2FC" stroke="#2563EB" stroke-width="4" transform="rotate(-30 62 44)"/>
        <line x1="76" y1="66" x2="104" y2="100" stroke="#182F46" stroke-width="6" stroke-linecap="round"/>
        <path d="M108 32L126 52L116 58L102 44Z" fill="#FFFFFF" stroke="#182F46" stroke-width="2.5"/>
        <circle cx="102" cy="36" r="6" fill="#D4A13E" class="svg-pulse"/>
      </g>
    `, "#FEF3C7"),

    u8_karate_belt: S(`
      <g class="svg-float">
        <path d="M40 34H120L106 86H54Z" fill="#FFFFFF" stroke="#182F46" stroke-width="3.5" stroke-linejoin="round"/>
        <path d="M62 34L80 62L98 34" fill="none" stroke="#182F46" stroke-width="3.5"/>
        <rect x="46" y="64" width="68" height="10" rx="4" fill="#182F46"/>
        <path d="M74 74L60 98M86 74L100 98" stroke="#182F46" stroke-width="8" stroke-linecap="round"/>
        <circle cx="80" cy="69" r="5" fill="#D4A13E" class="svg-pulse"/>
      </g>
    `, "#E8F2FC"),

    u8_racing_bike: S(`
      <g class="svg-float">
        <circle cx="42" cy="78" r="22" fill="none" stroke="#182F46" stroke-width="5"/>
        <circle cx="118" cy="78" r="22" fill="none" stroke="#182F46" stroke-width="5"/>
        <path d="M42 78L72 78L104 50L58 50ZM72 78L58 50M104 50L118 78" fill="none" stroke="#F97316" stroke-width="5" stroke-linejoin="round"/>
        <path d="M104 50L118 40C124 44 124 52 114 54" fill="none" stroke="#182F46" stroke-width="4" stroke-linecap="round"/>
      </g>
      <path d="M14 48H32M10 60H26" stroke="#2563EB" stroke-width="4" stroke-linecap="round" class="svg-pulse"/>
    `, "#FEF3C7"),

    u8_gold_medal: S(`
      <polygon points="56,16 74,16 84,54 66,54" fill="#2563EB"/>
      <polygon points="104,16 86,16 76,54 94,54" fill="#D64545"/>
      <g class="svg-float">
        <circle cx="80" cy="72" r="28" fill="#F6D365" stroke="#D4A13E" stroke-width="5"/>
        <polygon points="80,52 86,66 101,67 89,77 93,91 80,83 67,91 71,77 59,67 74,66" fill="#FFFFFF" class="svg-pulse"/>
      </g>
    `, "#FEF3C7"),

    /* ===== UNIT 9: CITIES OF THE WORLD (5) ===== */
    u9_eiffel_tower: S(`
      <circle cx="128" cy="24" r="10" fill="#F6D365" class="svg-pulse"/>
      <path d="M52 102L74 36L80 14L86 36L108 102H94L80 68L66 102Z" fill="#D4A13E" stroke="#182F46" stroke-width="3" stroke-linejoin="round"/>
      <line x1="62" y1="68" x2="98" y2="68" stroke="#182F46" stroke-width="4"/>
      <line x1="68" y1="46" x2="92" y2="46" stroke="#182F46" stroke-width="3"/>
      <rect x="34" y="100" width="92" height="6" rx="3" fill="#182F46"/>
    `, "#E8F2FC"),

    u9_big_ben: S(`
      <rect x="64" y="34" width="32" height="70" fill="#D4A13E" stroke="#182F46" stroke-width="3"/>
      <polygon points="60,36 80,10 100,36" fill="#182F46"/>
      <rect x="60" y="38" width="40" height="28" rx="4" fill="#B45309" stroke="#182F46" stroke-width="3"/>
      <circle cx="80" cy="52" r="11" fill="#FFFFFF" stroke="#182F46" stroke-width="2.5"/>
      <line x1="80" y1="52" x2="80" y2="45" stroke="#182F46" stroke-width="2.5"/>
      <line x1="80" y1="52" x2="86" y2="54" stroke="#D64545" stroke-width="2.5"/>
      <rect x="26" y="76" width="38" height="28" fill="#E2E8F0" stroke="#182F46" stroke-width="2.5"/>
      <rect x="96" y="76" width="38" height="28" fill="#E2E8F0" stroke="#182F46" stroke-width="2.5"/>
    `, "#E8F2FC"),

    u9_sydney_opera: S(`
      <rect x="12" y="84" width="136" height="26" rx="6" fill="#2563EB" opacity="0.82"/>
      <path d="M26 84C30 48 54 34 66 84Z" fill="#FFFFFF" stroke="#182F46" stroke-width="3"/>
      <path d="M54 84C60 36 88 20 104 84Z" fill="#FFFFFF" stroke="#182F46" stroke-width="3"/>
      <path d="M90 84C98 52 120 42 134 84Z" fill="#FFFFFF" stroke="#182F46" stroke-width="3"/>
      <path d="M20 96Q40 90 60 96T100 96T140 96" fill="none" stroke="#FFFFFF" stroke-width="3" class="svg-pulse"/>
    `, "#E8F2FC"),

    u9_travel_postcard: S(`
      <g class="svg-float">
        <rect x="22" y="24" width="116" height="72" rx="8" fill="#FFFFFF" stroke="#182F46" stroke-width="3.5"/>
        <line x1="80" y1="34" x2="80" y2="86" stroke="#CBD5E1" stroke-width="2.5"/>
        <rect x="108" y="34" width="20" height="22" rx="3" fill="#0D9488"/>
        <circle cx="118" cy="45" r="5" fill="#F6D365"/>
        <line x1="34" y1="44" x2="68" y2="44" stroke="#2563EB" stroke-width="4" stroke-linecap="round"/>
        <line x1="34" y1="58" x2="64" y2="58" stroke="#94A3B8" stroke-width="3" stroke-linecap="round"/>
        <line x1="34" y1="70" x2="60" y2="70" stroke="#94A3B8" stroke-width="3" stroke-linecap="round"/>
        <line x1="90" y1="68" x2="128" y2="68" stroke="#D4A13E" stroke-width="3"/>
        <line x1="90" y1="78" x2="124" y2="78" stroke="#D4A13E" stroke-width="3"/>
      </g>
    `, "#FEF3C7"),

    u9_world_weather: S(`
      <circle cx="62" cy="48" r="20" fill="#F6D365" stroke="#D4A13E" stroke-width="3" class="svg-pulse"/>
      <g class="svg-float">
        <path d="M68 78H118C128 78 134 70 134 62C134 54 126 48 116 48C113 38 102 32 90 34C80 36 74 44 74 54C66 56 60 62 60 68C60 74 64 78 68 78Z" fill="#FFFFFF" stroke="#182F46" stroke-width="3"/>
      </g>
      <path d="M78 88L72 100M96 88L90 100M114 88L108 100" stroke="#2563EB" stroke-width="4" stroke-linecap="round" class="svg-pulse"/>
    `, "#E8F2FC"),

    /* ===== UNIT 10: OUR HOUSES IN THE FUTURE (4) ===== */
    u10_solar_smarthome: S(`
      <circle cx="130" cy="24" r="11" fill="#F6D365" class="svg-pulse"/>
      <rect x="30" y="54" width="100" height="48" rx="12" fill="#FFFFFF" stroke="#182F46" stroke-width="3.5"/>
      <polygon points="22,56 80,22 138,56" fill="#2563EB" stroke="#182F46" stroke-width="3.5"/>
      <path d="M56 38L80 28L104 38L96 48H64Z" fill="#38BDF8" stroke="#FFFFFF" stroke-width="2"/>
      <rect x="66" y="70" width="28" height="32" rx="6" fill="#0D9488" stroke="#182F46" stroke-width="2.5"/>
      <rect x="42" y="68" width="16" height="16" rx="4" fill="#BAE6FD" stroke="#182F46" stroke-width="2"/>
      <rect x="102" y="68" width="16" height="16" rx="4" fill="#BAE6FD" stroke="#182F46" stroke-width="2"/>
    `, "#E6F6EE"),

    u10_ufo_skyhouse: S(`
      <rect x="10" y="10" width="140" height="100" rx="14" fill="#0E1726"/>
      <circle cx="32" cy="28" r="2.5" fill="#F6D365" class="svg-pulse"/>
      <circle cx="128" cy="30" r="2.5" fill="#38BDF8" class="svg-pulse"/>
      <g class="svg-float">
        <path d="M48 58C48 34 112 34 112 58Z" fill="#38BDF8" stroke="#FFFFFF" stroke-width="2.5"/>
        <ellipse cx="80" cy="60" rx="52" ry="15" fill="#D4A13E" stroke="#FFFFFF" stroke-width="3"/>
        <circle cx="52" cy="60" r="4" fill="#182F46"/>
        <circle cx="80" cy="64" r="4" fill="#FFFFFF" class="svg-pulse"/>
        <circle cx="108" cy="60" r="4" fill="#182F46"/>
        <polygon points="62,74 98,74 110,98 50,98" fill="#38BDF8" opacity="0.32" class="svg-pulse"/>
      </g>
    `, "#0E1726"),

    u10_hi_tech_appliance: S(`
      <rect x="34" y="20" width="92" height="74" rx="14" fill="#182F46" stroke="#2563EB" stroke-width="3.5"/>
      <rect x="46" y="32" width="68" height="36" rx="8" fill="#0E1726" stroke="#38BDF8" stroke-width="2"/>
      <path d="M58 56Q70 38 80 50T102 44" fill="none" stroke="#0D9488" stroke-width="3.5" class="svg-pulse"/>
      <circle cx="58" cy="80" r="5" fill="#F6D365"/>
      <circle cx="80" cy="80" r="5" fill="#38BDF8"/>
      <circle cx="102" cy="80" r="5" fill="#1E8E5A"/>
    `, "#EDE9FE"),

    u10_ocean_dome: S(`
      <rect x="10" y="10" width="140" height="100" rx="14" fill="#0284C7"/>
      <path d="M26 88C26 42 134 42 134 88Z" fill="#E0F2FE" stroke="#FFFFFF" stroke-width="4"/>
      <rect x="52" y="66" width="56" height="22" rx="6" fill="#2563EB"/>
      <circle cx="68" cy="77" r="4" fill="#F6D365"/>
      <circle cx="92" cy="77" r="4" fill="#F6D365"/>
      <circle cx="38" cy="30" r="5" fill="#BAE6FD" class="svg-float"/>
      <circle cx="122" cy="36" r="4" fill="#BAE6FD" class="svg-float"/>
      <rect x="10" y="88" width="140" height="22" rx="8" fill="#182F46"/>
    `, "#E8F2FC"),

    /* ===== UNIT 11: OUR GREENER WORLD (4) ===== */
    u11_recycle_bins_3r: S(`
      <rect x="24" y="42" width="32" height="58" rx="6" fill="#1E8E5A" stroke="#182F46" stroke-width="3"/>
      <rect x="20" y="34" width="40" height="10" rx="4" fill="#0D9488" stroke="#182F46" stroke-width="2.5"/>
      <rect x="64" y="42" width="32" height="58" rx="6" fill="#2563EB" stroke="#182F46" stroke-width="3"/>
      <rect x="60" y="34" width="40" height="10" rx="4" fill="#38BDF8" stroke="#182F46" stroke-width="2.5"/>
      <rect x="104" y="42" width="32" height="58" rx="6" fill="#D4A13E" stroke="#182F46" stroke-width="3"/>
      <rect x="100" y="34" width="40" height="10" rx="4" fill="#F6D365" stroke="#182F46" stroke-width="2.5"/>
      <text x="40" y="76" text-anchor="middle" font-size="14" font-weight="800" fill="#FFFFFF" font-family="sans-serif">R1</text>
      <text x="80" y="76" text-anchor="middle" font-size="14" font-weight="800" fill="#FFFFFF" font-family="sans-serif">R2</text>
      <text x="120" y="76" text-anchor="middle" font-size="14" font-weight="800" fill="#182F46" font-family="sans-serif">R3</text>
    `, "#E6F6EE"),

    u11_green_earth: S(`
      <g class="svg-float">
        <circle cx="80" cy="60" r="38" fill="#2563EB" stroke="#182F46" stroke-width="4"/>
        <path d="M58 38Q72 34 78 52T64 76T52 56Z" fill="#1E8E5A"/>
        <path d="M90 30Q110 38 106 58T88 70Z" fill="#1E8E5A"/>
        <circle cx="80" cy="60" r="46" fill="none" stroke="#0D9488" stroke-width="3" stroke-dasharray="10 8" class="svg-pulse"/>
      </g>
    `, "#E6F6EE"),

    u11_planting_sapling: S(`
      <ellipse cx="80" cy="96" rx="46" ry="12" fill="#78350F"/>
      <g class="svg-float">
        <path d="M80 94V52" stroke="#1E8E5A" stroke-width="6" stroke-linecap="round"/>
        <path d="M80 68C60 66 52 52 54 40C68 40 78 50 80 68Z" fill="#0D9488" stroke="#182F46" stroke-width="2.5"/>
        <path d="M80 60C100 58 108 42 106 30C92 30 82 42 80 60Z" fill="#1E8E5A" stroke="#182F46" stroke-width="2.5"/>
      </g>
      <circle cx="122" cy="24" r="9" fill="#F6D365" class="svg-pulse"/>
    `, "#E6F6EE"),

    u11_reusable_bag: S(`
      <g class="svg-float">
        <path d="M62 40C62 18 98 18 98 40" fill="none" stroke="#0D9488" stroke-width="6" stroke-linecap="round"/>
        <path d="M44 40H116L122 102H38Z" fill="#FFFFFF" stroke="#182F46" stroke-width="3.5" stroke-linejoin="round"/>
        <circle cx="80" cy="70" r="16" fill="#E6F6EE" stroke="#1E8E5A" stroke-width="3"/>
        <path d="M72 72C74 60 88 58 90 66C86 76 76 78 72 72Z" fill="#1E8E5A"/>
      </g>
    `, "#E6F6EE"),

    /* ===== UNIT 12: ROBOTS (5) ===== */
    u12_rescue_robot: S(`
      <g class="svg-float">
        <rect x="48" y="24" width="64" height="36" rx="12" fill="#D64545" stroke="#182F46" stroke-width="3.5"/>
        <rect x="58" y="34" width="44" height="16" rx="8" fill="#182F46"/>
        <circle cx="70" cy="42" r="4" fill="#F6D365" class="svg-pulse"/>
        <circle cx="90" cy="42" r="4" fill="#F6D365" class="svg-pulse"/>
        <rect x="42" y="64" width="76" height="34" rx="12" fill="#FFFFFF" stroke="#182F46" stroke-width="3.5"/>
        <rect x="74" y="72" width="12" height="18" rx="2" fill="#D64545"/>
        <rect x="69" y="77" width="22" height="8" rx="2" fill="#D64545"/>
        <rect x="26" y="68" width="14" height="24" rx="6" fill="#D4A13E" stroke="#182F46" stroke-width="2.5"/>
        <rect x="120" y="68" width="14" height="24" rx="6" fill="#D4A13E" stroke="#182F46" stroke-width="2.5"/>
      </g>
    `, "#FDECEC"),

    u12_teacher_robot: S(`
      <rect x="18" y="20" width="66" height="44" rx="6" fill="#1E8E5A" stroke="#182F46" stroke-width="3"/>
      <text x="51" y="48" text-anchor="middle" font-size="14" font-weight="800" fill="#FFFFFF" font-family="sans-serif">A B C</text>
      <g class="svg-float">
        <rect x="86" y="34" width="44" height="32" rx="10" fill="#FFFFFF" stroke="#182F46" stroke-width="3"/>
        <rect x="93" y="42" width="30" height="12" rx="6" fill="#182F46"/>
        <circle cx="101" cy="48" r="3" fill="#38BDF8" class="svg-pulse"/>
        <circle cx="115" cy="48" r="3" fill="#38BDF8" class="svg-pulse"/>
        <rect x="90" y="70" width="36" height="30" rx="10" fill="#2563EB" stroke="#182F46" stroke-width="3"/>
        <line x1="88" y1="74" x2="64" y2="54" stroke="#D4A13E" stroke-width="5" stroke-linecap="round"/>
      </g>
    `, "#E8F2FC"),

    u12_home_robot: S(`
      <g class="svg-float">
        <rect x="52" y="20" width="56" height="34" rx="12" fill="#0D9488" stroke="#182F46" stroke-width="3"/>
        <rect x="60" y="30" width="40" height="14" rx="7" fill="#182F46"/>
        <circle cx="71" cy="37" r="3.5" fill="#38BDF8" class="svg-pulse"/>
        <circle cx="89" cy="37" r="3.5" fill="#38BDF8" class="svg-pulse"/>
        <rect x="46" y="58" width="68" height="34" rx="12" fill="#FFFFFF" stroke="#182F46" stroke-width="3"/>
        <circle cx="80" cy="75" r="8" fill="#D4A13E"/>
        <line x1="114" y1="68" x2="136" y2="96" stroke="#182F46" stroke-width="4" stroke-linecap="round"/>
        <rect x="128" y="92" width="18" height="8" rx="4" fill="#F97316"/>
      </g>
    `, "#E6F6EE"),

    u12_space_robot: S(`
      <rect x="10" y="10" width="140" height="100" rx="14" fill="#0E1726"/>
      <circle cx="30" cy="26" r="2.5" fill="#F6D365" class="svg-pulse"/>
      <circle cx="132" cy="28" r="2.5" fill="#38BDF8" class="svg-pulse"/>
      <g class="svg-float">
        <rect x="54" y="28" width="52" height="32" rx="12" fill="#FFFFFF" stroke="#38BDF8" stroke-width="3"/>
        <rect x="62" y="36" width="36" height="14" rx="7" fill="#182F46"/>
        <circle cx="72" cy="43" r="3.5" fill="#F6D365"/>
        <circle cx="88" cy="43" r="3.5" fill="#F6D365"/>
        <rect x="48" y="64" width="64" height="28" rx="10" fill="#2563EB" stroke="#FFFFFF" stroke-width="2.5"/>
        <circle cx="62" cy="94" r="8" fill="#D4A13E"/>
        <circle cx="80" cy="94" r="8" fill="#D4A13E"/>
        <circle cx="98" cy="94" r="8" fill="#D4A13E"/>
      </g>
    `, "#0E1726"),

    u12_doctor_robot: S(`
      <g class="svg-float">
        <rect x="50" y="22" width="60" height="36" rx="14" fill="#FFFFFF" stroke="#0D9488" stroke-width="3.5"/>
        <rect x="60" y="32" width="40" height="16" rx="8" fill="#182F46"/>
        <circle cx="71" cy="40" r="3.5" fill="#34D399" class="svg-pulse"/>
        <circle cx="89" cy="40" r="3.5" fill="#34D399" class="svg-pulse"/>
        <rect x="46" y="62" width="68" height="38" rx="12" fill="#E6F6EE" stroke="#0D9488" stroke-width="3.5"/>
        <path d="M62 80H72L76 70L84 90L88 80H98" fill="none" stroke="#1E8E5A" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" class="svg-pulse"/>
      </g>
    `, "#E6F6EE")
  };

  window.getTA6Svg = function (key, fallback) {
    return window.TA6_SVG[key] || window.TA6_SVG[fallback || "mascot_robot"] || "";
  };
})();
