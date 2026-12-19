(() => {
  'use strict';

  // =========================================================
  // 1. CONSTANTS & WORLD CONFIG
  // =========================================================
  const WORLD_W = 2760;
  const WORLD_H = 1040;
  const INK = '#57554B';

  const ZONES = [
    {
      id: 0,
      sub: 'ZONE 01 · NY-ÅLESUND HARBOR PIER',
      title: '① 뉘올레순(니알슨) 부두 · 아라온호 정박지',
      minX: 0,
      maxX: 900,
      spawn: { x: 630, y: 530 },
    },
    {
      id: 1,
      sub: 'ZONE 02 · BASECAMP',
      title: '② 다산과학기지 베이스캠프',
      minX: 900,
      maxX: 1800,
      spawn: { x: 1225, y: 545 },
    },
    {
      id: 2,
      sub: 'ZONE 03 · ARCTIC FIELD',
      title: '③ 북극 탐험 필드 (툰드라·해빙·빙하)',
      minX: 1800,
      maxX: 2760,
      spawn: { x: 1930, y: 535 },
    },
  ];

  // =========================================================
  // 2. CRISP INLINE SVG PORTRAITS & SPECIMENS
  // =========================================================
  const PORTRAITS = {
    player: `
      <svg viewBox="0 0 80 80">
        <circle cx="40" cy="40" r="35" fill="#DCEEF5"/>
        <ellipse cx="40" cy="68" rx="22" ry="11" fill="#E34F4B" stroke="#57554B" stroke-width="2.2"/>
        <circle cx="40" cy="39" r="21" fill="#FBF7EE" stroke="#57554B" stroke-width="2.2"/>
        <circle cx="40" cy="39" r="15" fill="#FCE1CE" stroke="#57554B" stroke-width="2"/>
        <path d="M25 34 Q40 24 55 34" fill="#4B4944" stroke="#57554B" stroke-width="2"/>
        <circle cx="34" cy="40" r="2.2" fill="#4A4439"/>
        <circle cx="46" cy="40" r="2.2" fill="#4A4439"/>
        <ellipse cx="30" cy="44" rx="3" ry="1.8" fill="#F4A3A3"/>
        <ellipse cx="50" cy="44" rx="3" ry="1.8" fill="#F4A3A3"/>
        <path d="M37 45 Q40 48 43 45" fill="none" stroke="#57554B" stroke-width="1.8" stroke-linecap="round"/>
      </svg>`,
    captain: `
      <svg viewBox="0 0 80 80">
        <rect width="80" height="80" rx="18" fill="#F4E4D4"/>
        <ellipse cx="40" cy="70" rx="24" ry="13" fill="#D94B43" stroke="#57554B" stroke-width="2.2"/>
        <path d="M23 58 Q40 65 57 58" fill="#FBF7EE" stroke="#57554B" stroke-width="2"/>
        <circle cx="40" cy="40" r="17" fill="#FAD8C0" stroke="#57554B" stroke-width="2.2"/>
        <path d="M22 33 Q40 14 58 33 Z" fill="#4A6B82" stroke="#57554B" stroke-width="2.2"/>
        <rect x="27" y="25" width="26" height="8" rx="4" fill="#EDD99A" stroke="#57554B" stroke-width="1.8"/>
        <circle cx="34" cy="41" r="2.1" fill="#4A4439"/>
        <circle cx="46" cy="41" r="2.1" fill="#4A4439"/>
        <path d="M31 48 Q40 53 49 48" fill="#EFEAE2" stroke="#57554B" stroke-width="1.8"/>
      </svg>`,
    tern: `
      <svg viewBox="0 0 80 80">
        <rect width="80" height="80" rx="18" fill="#D9EEF5"/>
        <ellipse cx="40" cy="52" rx="20" ry="17" fill="#FFFFFF" stroke="#57554B" stroke-width="2.2"/>
        <circle cx="40" cy="34" r="14" fill="#FFFFFF" stroke="#57554B" stroke-width="2.2"/>
        <path d="M26 31 Q40 16 54 31 Q46 27 40 27 Q34 27 26 31Z" fill="#4F5259" stroke="#57554B" stroke-width="2"/>
        <polygon points="48,35 64,38 48,41" fill="#E65C4F" stroke="#57554B" stroke-width="1.8" stroke-linejoin="round"/>
        <circle cx="44" cy="34" r="2.2" fill="#3D3A34"/>
      </svg>`,
    fox: `
      <svg viewBox="0 0 80 80">
        <rect width="80" height="80" rx="18" fill="#E8EED8"/>
        <polygon points="22,33 27,13 38,27" fill="#FFFDF8" stroke="#57554B" stroke-width="2.2" stroke-linejoin="round"/>
        <polygon points="58,33 53,13 42,27" fill="#FFFDF8" stroke="#57554B" stroke-width="2.2" stroke-linejoin="round"/>
        <polygon points="26,28 28,18 35,26" fill="#F4C7C3"/>
        <polygon points="54,28 52,18 45,26" fill="#F4C7C3"/>
        <ellipse cx="40" cy="46" rx="22" ry="18" fill="#FFFDF8" stroke="#57554B" stroke-width="2.2"/>
        <circle cx="32" cy="43" r="2.4" fill="#4A4439"/>
        <circle cx="48" cy="43" r="2.4" fill="#4A4439"/>
        <ellipse cx="28" cy="48" rx="3.4" ry="2" fill="#F6B8B8"/>
        <ellipse cx="52" cy="48" rx="3.4" ry="2" fill="#F6B8B8"/>
        <ellipse cx="40" cy="50" rx="3.5" ry="2.6" fill="#4E4A42"/>
        <path d="M36 54 Q40 57 44 54" fill="none" stroke="#57554B" stroke-width="1.8" stroke-linecap="round"/>
      </svg>`,
    saxifrage: `
      <svg viewBox="0 0 80 80">
        <rect width="80" height="80" rx="18" fill="#E3ECD4"/>
        <ellipse cx="40" cy="56" rx="24" ry="14" fill="#9BB073" stroke="#57554B" stroke-width="2.2"/>
        <g transform="translate(28,36)">
          <circle cx="0" cy="-7" r="5" fill="#B68CE2" stroke="#57554B" stroke-width="1.5"/>
          <circle cx="7" cy="-2" r="5" fill="#B68CE2" stroke="#57554B" stroke-width="1.5"/>
          <circle cx="4" cy="6" r="5" fill="#B68CE2" stroke="#57554B" stroke-width="1.5"/>
          <circle cx="-4" cy="6" r="5" fill="#B68CE2" stroke="#57554B" stroke-width="1.5"/>
          <circle cx="-7" cy="-2" r="5" fill="#B68CE2" stroke="#57554B" stroke-width="1.5"/>
          <circle cx="0" cy="0" r="4" fill="#F5DF8D" stroke="#57554B" stroke-width="1.4"/>
        </g>
        <g transform="translate(51,42) scale(0.85)">
          <circle cx="0" cy="-7" r="5" fill="#C9A5EC" stroke="#57554B" stroke-width="1.5"/>
          <circle cx="7" cy="-2" r="5" fill="#C9A5EC" stroke="#57554B" stroke-width="1.5"/>
          <circle cx="4" cy="6" r="5" fill="#C9A5EC" stroke="#57554B" stroke-width="1.5"/>
          <circle cx="-4" cy="6" r="5" fill="#C9A5EC" stroke="#57554B" stroke-width="1.5"/>
          <circle cx="-7" cy="-2" r="5" fill="#C9A5EC" stroke="#57554B" stroke-width="1.5"/>
          <circle cx="0" cy="0" r="4" fill="#F5DF8D" stroke="#57554B" stroke-width="1.4"/>
        </g>
        <circle cx="36" cy="57" r="1.8" fill="#4A4439"/>
        <circle cx="45" cy="57" r="1.8" fill="#4A4439"/>
      </svg>`,
    willow: `
      <svg viewBox="0 0 80 80">
        <rect width="80" height="80" rx="18" fill="#E6ECD8"/>
        <path d="M18 58 Q36 52 60 56" fill="none" stroke="#8C6E54" stroke-width="5" stroke-linecap="round"/>
        <ellipse cx="28" cy="46" rx="10" ry="6" transform="rotate(-24 28 46)" fill="#A4BD8A" stroke="#57554B" stroke-width="1.8"/>
        <ellipse cx="43" cy="42" rx="11" ry="6.5" transform="rotate(14 43 42)" fill="#B4CA9B" stroke="#57554B" stroke-width="1.8"/>
        <ellipse cx="55" cy="48" rx="9" ry="5.5" transform="rotate(28 55 48)" fill="#9BB380" stroke="#57554B" stroke-width="1.8"/>
        <ellipse cx="36" cy="31" rx="6" ry="8" fill="#FBF7EE" stroke="#57554B" stroke-width="1.8"/>
        <ellipse cx="50" cy="32" rx="5.5" ry="7.5" fill="#FBF7EE" stroke="#57554B" stroke-width="1.8"/>
      </svg>`,
    lichen: `
      <svg viewBox="0 0 80 80">
        <rect width="80" height="80" rx="18" fill="#E7EBD9"/>
        <ellipse cx="40" cy="54" rx="26" ry="15" fill="#A9A59B" stroke="#57554B" stroke-width="2.2"/>
        <path d="M22 46 Q28 34 38 42 Q44 30 53 41 Q61 38 59 49 Q45 55 22 46 Z" fill="#D5DC9C" stroke="#57554B" stroke-width="2"/>
        <circle cx="33" cy="44" r="3" fill="#E8A96B"/>
        <circle cx="47" cy="42" r="2.6" fill="#E8A96B"/>
        <circle cx="38" cy="52" r="1.7" fill="#4A4439"/>
        <circle cx="46" cy="52" r="1.7" fill="#4A4439"/>
      </svg>`,
    seal: `
      <svg viewBox="0 0 80 80">
        <rect width="80" height="80" rx="18" fill="#CFE8F2"/>
        <ellipse cx="40" cy="58" rx="28" ry="12" fill="#4A89A6" stroke="#57554B" stroke-width="2"/>
        <ellipse cx="40" cy="44" rx="20" ry="18" fill="#D8E0E3" stroke="#57554B" stroke-width="2.2"/>
        <ellipse cx="30" cy="41" rx="4" ry="2.8" fill="none" stroke="#8A969C" stroke-width="1.8"/>
        <ellipse cx="50" cy="43" rx="3.5" ry="2.5" fill="none" stroke="#8A969C" stroke-width="1.8"/>
        <circle cx="33" cy="39" r="3" fill="#3B3832"/>
        <circle cx="47" cy="39" r="3" fill="#3B3832"/>
        <ellipse cx="40" cy="45" rx="3.8" ry="2.6" fill="#4B4842"/>
        <path d="M23 44 L14 42 M23 47 L14 48 M57 44 L66 42 M57 47 L66 48" stroke="#57554B" stroke-width="1.4" stroke-linecap="round"/>
      </svg>`,
    bear: `
      <svg viewBox="0 0 80 80">
        <rect width="80" height="80" rx="18" fill="#D5EEF8"/>
        <circle cx="24" cy="25" r="7" fill="#FBF8F0" stroke="#57554B" stroke-width="2.2"/>
        <circle cx="56" cy="25" r="7" fill="#FBF8F0" stroke="#57554B" stroke-width="2.2"/>
        <ellipse cx="40" cy="45" rx="23" ry="21" fill="#FBF8F0" stroke="#57554B" stroke-width="2.2"/>
        <ellipse cx="40" cy="51" rx="10" ry="8" fill="#F3ECE0"/>
        <circle cx="31" cy="40" r="2.6" fill="#3D3A34"/>
        <circle cx="49" cy="40" r="2.6" fill="#3D3A34"/>
        <ellipse cx="40" cy="48" rx="4.5" ry="3.4" fill="#4B473F"/>
        <path d="M36 54 Q40 57 44 54" fill="none" stroke="#57554B" stroke-width="1.8" stroke-linecap="round"/>
      </svg>`,
    alert: `
      <svg viewBox="0 0 80 80">
        <rect width="80" height="80" rx="18" fill="#FDE4DA"/>
        <polygon points="40,14 68,62 12,62" fill="#F4B254" stroke="#9C4235" stroke-width="3" stroke-linejoin="round"/>
        <line x1="40" y1="30" x2="40" y2="46" stroke="#57554B" stroke-width="4.5" stroke-linecap="round"/>
        <circle cx="40" cy="54" r="2.8" fill="#57554B"/>
      </svg>`,
    araon: `
      <svg viewBox="0 0 80 80">
        <rect width="80" height="80" rx="18" fill="#D2E8F2"/>
        <path d="M12 52 L68 52 L60 63 L18 63 Z" fill="#D94B43" stroke="#57554B" stroke-width="2.2" stroke-linejoin="round"/>
        <rect x="24" y="34" width="28" height="18" rx="3" fill="#FFFFFF" stroke="#57554B" stroke-width="2"/>
        <rect x="30" y="23" width="14" height="11" rx="2" fill="#FFFFFF" stroke="#57554B" stroke-width="2"/>
        <rect x="29" y="39" width="18" height="5" rx="1.5" fill="#77B8D6"/>
      </svg>`,
    iceCore: `
      <svg viewBox="0 0 80 80">
        <rect width="80" height="80" rx="18" fill="#D9F0F9"/>
        <rect x="28" y="12" width="24" height="56" rx="8" fill="#BCE8F7" stroke="#57554B" stroke-width="2.2"/>
        <ellipse cx="40" cy="18" rx="12" ry="4" fill="#FFFFFF" stroke="#57554B" stroke-width="1.6"/>
        <circle cx="36" cy="34" r="3" fill="#FFFFFF" stroke="#629DB8" stroke-width="1.3"/>
        <circle cx="44" cy="45" r="2.4" fill="#FFFFFF" stroke="#629DB8" stroke-width="1.3"/>
        <circle cx="38" cy="56" r="3.4" fill="#FFFFFF" stroke="#629DB8" stroke-width="1.3"/>
      </svg>`,
    permafrost: `
      <svg viewBox="0 0 80 80">
        <rect width="80" height="80" rx="18" fill="#E8E5D8"/>
        <rect x="16" y="18" width="48" height="14" rx="4" fill="#9BB374" stroke="#57554B" stroke-width="2"/>
        <rect x="16" y="32" width="48" height="16" rx="3" fill="#A6876B" stroke="#57554B" stroke-width="2"/>
        <rect x="16" y="48" width="48" height="18" rx="4" fill="#89BED4" stroke="#57554B" stroke-width="2"/>
        <path d="M26 56 L30 52 L34 56 L30 60 Z M48 58 L52 54 L56 58 L52 62 Z" fill="#FFFFFF"/>
      </svg>`,
    cod: `
      <svg viewBox="0 0 80 80">
        <rect width="80" height="80" rx="18" fill="#CDE8F4"/>
        <polygon points="55,40 70,29 67,40 70,51" fill="#8FB5C9" stroke="#57554B" stroke-width="2" stroke-linejoin="round"/>
        <ellipse cx="37" cy="40" rx="22" ry="13" fill="#A7CADC" stroke="#57554B" stroke-width="2.2"/>
        <path d="M22 44 Q37 50 53 42" fill="#E9F3F7"/>
        <circle cx="24" cy="37" r="3" fill="#FFF" stroke="#57554B" stroke-width="1.5"/>
        <circle cx="24" cy="37" r="1.4" fill="#3B3832"/>
        <path d="M36 27 Q42 20 47 28" fill="#8FB5C9" stroke="#57554B" stroke-width="1.8"/>
      </svg>`,
    krill: `
      <svg viewBox="0 0 80 80">
        <rect width="80" height="80" rx="18" fill="#D5ECF5"/>
        <path d="M22 46 Q35 26 55 34 Q63 39 58 47 Q45 39 30 50 Z" fill="#F29B8E" stroke="#57554B" stroke-width="2.2" stroke-linejoin="round"/>
        <circle cx="27" cy="39" r="2.2" fill="#3B3832"/>
        <path d="M21 40 L11 33 M21 43 L10 43" stroke="#D97468" stroke-width="1.6" stroke-linecap="round"/>
        <path d="M36 47 L34 56 M42 46 L41 55 M48 45 L48 53" stroke="#D97468" stroke-width="1.6" stroke-linecap="round"/>
      </svg>`,
    plankton: `
      <svg viewBox="0 0 80 80">
        <rect width="80" height="80" rx="18" fill="#D0EAF2"/>
        <ellipse cx="40" cy="42" rx="12" ry="18" fill="#BCE8DF" stroke="#57554B" stroke-width="2"/>
        <circle cx="36" cy="34" r="2.4" fill="#E36D65"/>
        <circle cx="44" cy="34" r="2.4" fill="#E36D65"/>
        <path d="M29 30 Q18 22 14 31 M51 30 Q62 22 66 31" fill="none" stroke="#57554B" stroke-width="1.8" stroke-linecap="round"/>
        <path d="M36 59 L33 68 M44 59 L47 68" stroke="#57554B" stroke-width="1.8" stroke-linecap="round"/>
      </svg>`,
    radioSign: `
      <svg viewBox="0 0 80 80">
        <rect width="80" height="80" rx="18" fill="#E4EEF4"/>
        <rect x="14" y="18" width="52" height="44" rx="8" fill="#FFFFFF" stroke="#45657E" stroke-width="2.6"/>
        <path d="M27 42 A18 18 0 0 1 53 42" fill="none" stroke="#5B9BC7" stroke-width="3" stroke-linecap="round"/>
        <path d="M33 47 A10 10 0 0 1 47 47" fill="none" stroke="#5B9BC7" stroke-width="3" stroke-linecap="round"/>
        <circle cx="40" cy="52" r="2.8" fill="#5B9BC7"/>
        <line x1="22" y1="24" x2="58" y2="56" stroke="#D94B43" stroke-width="3.6" stroke-linecap="round"/>
      </svg>`,
    freezer: `
      <svg viewBox="0 0 80 80">
        <rect width="80" height="80" rx="18" fill="#DCEEF5"/>
        <rect x="20" y="12" width="40" height="56" rx="7" fill="#F6FAFC" stroke="#57554B" stroke-width="2.2"/>
        <rect x="26" y="18" width="28" height="12" rx="3" fill="#3D4B56"/>
        <text x="40" y="27" text-anchor="middle" fill="#FF7C70" font-size="9" font-weight="bold">-80℃</text>
        <line x1="20" y1="42" x2="60" y2="42" stroke="#9CB6C4" stroke-width="2"/>
        <rect x="50" y="34" width="4" height="16" rx="2" fill="#7FB5CE"/>
      </svg>`,
    safetyGear: `
      <svg viewBox="0 0 80 80">
        <rect width="80" height="80" rx="18" fill="#F4E6D6"/>
        <rect x="18" y="18" width="24" height="34" rx="7" fill="#E34F4B" stroke="#57554B" stroke-width="2"/>
        <path d="M20 20 Q30 26 40 20" fill="#FBF7EE" stroke="#57554B" stroke-width="1.6"/>
        <rect x="48" y="22" width="16" height="11" rx="3" fill="#F0884E" stroke="#57554B" stroke-width="1.8"/>
        <rect x="48" y="32" width="5" height="13" rx="2" fill="#5C6268" stroke="#57554B" stroke-width="1.6"/>
        <path d="M22 62 L36 62 L33 56 L24 56 Z" fill="#6F7A82" stroke="#57554B" stroke-width="1.8"/>
      </svg>`,
    microscope: `
      <svg viewBox="0 0 80 80">
        <rect width="80" height="80" rx="18" fill="#D9ECF5"/>
        <rect x="22" y="58" width="36" height="9" rx="4" fill="#6F8696" stroke="#57554B" stroke-width="2"/>
        <path d="M46 58 Q56 40 45 24" fill="none" stroke="#57554B" stroke-width="5" stroke-linecap="round"/>
        <rect x="33" y="16" width="11" height="24" rx="4" transform="rotate(-20 38 28)" fill="#F7FAFC" stroke="#57554B" stroke-width="2"/>
        <rect x="24" y="46" width="24" height="5" rx="2" fill="#9BC9DF" stroke="#57554B" stroke-width="1.6"/>
      </svg>`,
    gasAnalyzer: `
      <svg viewBox="0 0 80 80">
        <rect width="80" height="80" rx="18" fill="#E2EDE5"/>
        <rect x="16" y="18" width="48" height="36" rx="7" fill="#FFFFFF" stroke="#57554B" stroke-width="2.2"/>
        <polyline points="22,46 32,44 42,40 56,24" fill="none" stroke="#D95D4E" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
        <rect x="24" y="54" width="32" height="10" rx="4" fill="#8EA6B4" stroke="#57554B" stroke-width="2"/>
      </svg>`,
    dualClock: `
      <svg viewBox="0 0 80 80">
        <rect width="80" height="80" rx="18" fill="#F2E7CF"/>
        <circle cx="26" cy="40" r="14" fill="#FFFDF8" stroke="#57554B" stroke-width="2.2"/>
        <line x1="26" y1="40" x2="26" y2="31" stroke="#D94B43" stroke-width="2.2" stroke-linecap="round"/>
        <line x1="26" y1="40" x2="33" y2="40" stroke="#57554B" stroke-width="2" stroke-linecap="round"/>
        <circle cx="54" cy="40" r="14" fill="#FFFDF8" stroke="#57554B" stroke-width="2.2"/>
        <line x1="54" y1="40" x2="54" y2="32" stroke="#4E8DAA" stroke-width="2.2" stroke-linecap="round"/>
        <line x1="54" y1="40" x2="48" y2="44" stroke="#57554B" stroke-width="2" stroke-linecap="round"/>
      </svg>`,
    seaIceMonitor: `
      <svg viewBox="0 0 80 80">
        <rect width="80" height="80" rx="18" fill="#D5E7F0"/>
        <rect x="14" y="16" width="52" height="38" rx="6" fill="#467A96" stroke="#57554B" stroke-width="2.2"/>
        <circle cx="40" cy="35" r="13" fill="#F5FAFD" stroke="#9AD5EC" stroke-width="2"/>
        <path d="M35 28 Q43 32 45 41" fill="none" stroke="#E26356" stroke-width="2" stroke-dasharray="3 2"/>
        <rect x="34" y="54" width="12" height="10" fill="#7D878E" stroke="#57554B" stroke-width="1.8"/>
      </svg>`,
    midnightSun: `
      <svg viewBox="0 0 80 80">
        <rect width="80" height="80" rx="18" fill="#FBE3C7"/>
        <circle cx="40" cy="36" r="15" fill="#F59B6C" stroke="#B85337" stroke-width="2"/>
        <path d="M10 56 Q40 44 70 56 L70 70 L10 70 Z" fill="#E8F3F8" stroke="#85B3C9" stroke-width="2"/>
        <text x="40" y="64" text-anchor="middle" fill="#6E4432" font-size="9" font-weight="bold">밤 12:00</text>
      </svg>`,
    polarNight: `
      <svg viewBox="0 0 80 80">
        <rect width="80" height="80" rx="18" fill="#1B304D"/>
        <path d="M12 34 Q28 14 44 28 T68 20" fill="none" stroke="#6CF5B8" stroke-width="5" stroke-linecap="round" opacity="0.85"/>
        <path d="M16 44 Q34 26 52 38 T68 30" fill="none" stroke="#B689FF" stroke-width="4" stroke-linecap="round" opacity="0.75"/>
        <circle cx="22" cy="18" r="1.8" fill="#FFF"/>
        <circle cx="58" cy="14" r="2" fill="#FFF"/>
        <path d="M12 62 L68 62 L68 70 L12 70 Z" fill="#7996B5"/>
      </svg>`,
    auroraDome: `
      <svg viewBox="0 0 80 80">
        <rect width="80" height="80" rx="18" fill="#213857"/>
        <path d="M18 54 A22 22 0 0 1 62 54 Z" fill="#F4F8FB" stroke="#57554B" stroke-width="2.2"/>
        <path d="M32 35 Q40 24 48 35" fill="none" stroke="#6CF5B8" stroke-width="4" stroke-linecap="round"/>
        <rect x="14" y="54" width="52" height="10" rx="4" fill="#D94B43" stroke="#57554B" stroke-width="2"/>
      </svg>`,
    calving: `
      <svg viewBox="0 0 80 80">
        <rect width="80" height="80" rx="18" fill="#CEE9F5"/>
        <polygon points="12,56 12,20 38,24 32,56" fill="#9FD8EC" stroke="#57554B" stroke-width="2"/>
        <polygon points="44,34 62,38 56,56 40,52" fill="#C2ECFA" stroke="#57554B" stroke-width="2"/>
        <path d="M36 62 Q50 54 68 62" fill="none" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round"/>
      </svg>`,
    diamondDust: `
      <svg viewBox="0 0 80 80">
        <rect width="80" height="80" rx="18" fill="#DCF0FA"/>
        <path d="M40 16 L43 31 L58 34 L43 37 L40 52 L37 37 L22 34 L37 31 Z" fill="#FFFFFF" stroke="#6EA8C4" stroke-width="1.8"/>
        <path d="M22 50 L24 56 L30 58 L24 60 L22 66 L20 60 L14 58 L20 56 Z" fill="#FFF9DC" stroke="#8EBCD1" stroke-width="1.4"/>
        <path d="M58 48 L60 54 L66 56 L60 58 L58 64 L56 58 L50 56 L56 54 Z" fill="#FFFFFF" stroke="#8EBCD1" stroke-width="1.4"/>
      </svg>`,
    patternedGround: `
      <svg viewBox="0 0 80 80">
        <rect width="80" height="80" rx="18" fill="#DDE5C9"/>
        <polygon points="40,18 59,29 59,51 40,62 21,51 21,29" fill="#C4CFA3" stroke="#7A776C" stroke-width="4" stroke-dasharray="6 3" stroke-linejoin="round"/>
        <circle cx="40" cy="40" r="7" fill="#9FB074"/>
      </svg>`,
    tundraQuadrat: `
      <svg viewBox="0 0 80 80">
        <rect width="80" height="80" rx="18" fill="#DBE5BE"/>
        <rect x="16" y="16" width="48" height="48" rx="4" fill="none" stroke="#8C6D46" stroke-width="4" stroke-dasharray="6 3"/>
        <line x1="40" y1="16" x2="40" y2="64" stroke="#8C6D46" stroke-width="1.6"/>
        <line x1="16" y1="40" x2="64" y2="40" stroke="#8C6D46" stroke-width="1.6"/>
        <circle cx="28" cy="28" r="6" fill="#A674D6"/>
        <circle cx="52" cy="52" r="7" fill="#82AC69"/>
      </svg>`,
    parka: `
      <svg viewBox="0 0 80 80">
        <rect width="80" height="80" rx="18" fill="#FBE6DF"/>
        <path d="M24 22 Q40 12 56 22 L64 40 L54 44 L54 64 L26 64 L26 44 L16 40 Z" fill="#DC443E" stroke="#57554B" stroke-width="2.2" stroke-linejoin="round"/>
        <path d="M30 22 Q40 28 50 22" fill="#FBF6EC" stroke="#57554B" stroke-width="2"/>
        <line x1="40" y1="26" x2="40" y2="64" stroke="#7A2220" stroke-width="2"/>
      </svg>`,
    bootsCrampons: `
      <svg viewBox="0 0 80 80">
        <rect width="80" height="80" rx="18" fill="#E6EEF4"/>
        <path d="M22 20 L38 20 L40 46 L58 50 L58 60 L20 60 Z" fill="#F2F4F7" stroke="#57554B" stroke-width="2.2" stroke-linejoin="round"/>
        <path d="M19 60 L59 60 L56 66 L52 61 L46 67 L40 61 L33 67 L26 61 L20 66 Z" fill="#5D6B75" stroke="#3B4248" stroke-width="1.6"/>
      </svg>`,
    gloves: `
      <svg viewBox="0 0 80 80">
        <rect width="80" height="80" rx="18" fill="#EAE6F5"/>
        <path d="M28 60 L24 38 Q22 24 34 22 Q44 20 46 32 L54 34 Q58 38 52 44 L46 44 L46 60 Z" fill="#3B4E6B" stroke="#2D333B" stroke-width="2.2" stroke-linejoin="round"/>
        <rect x="25" y="54" width="24" height="7" rx="3" fill="#D95D4E" stroke="#2D333B" stroke-width="1.6"/>
      </svg>`,
    flareGun: `
      <svg viewBox="0 0 80 80">
        <rect width="80" height="80" rx="18" fill="#FCECD8"/>
        <path d="M18 32 L58 32 L58 42 L34 42 L28 60 L18 58 L24 42 L18 42 Z" fill="#EF7B3E" stroke="#57554B" stroke-width="2.2" stroke-linejoin="round"/>
        <circle cx="63" cy="24" r="6" fill="#FFCE54" stroke="#E05D3B" stroke-width="2"/>
      </svg>`,
    domeTent: `
      <svg viewBox="0 0 80 80">
        <rect width="80" height="80" rx="18" fill="#DCECF4"/>
        <ellipse cx="40" cy="60" rx="28" ry="8" fill="#B6D1DF"/>
        <path d="M14 56 A26 26 0 0 1 66 56 Q40 62 14 56 Z" fill="#F29559" stroke="#57554B" stroke-width="2.2"/>
        <path d="M31 58 Q40 34 49 58 Z" fill="#FBE0C3" stroke="#57554B" stroke-width="2"/>
      </svg>`,
    snowmobile: `
      <svg viewBox="0 0 80 80">
        <rect width="80" height="80" rx="18" fill="#DDEBF2"/>
        <rect x="14" y="46" width="44" height="11" rx="5" fill="#4E5259" stroke="#3B3832" stroke-width="2"/>
        <rect x="18" y="31" width="46" height="18" rx="7" fill="#F0884E" stroke="#57554B" stroke-width="2"/>
        <rect x="46" y="24" width="13" height="11" rx="3.5" fill="#BDE3F2" stroke="#57554B" stroke-width="1.8"/>
        <path d="M54 57 L70 57 Q74 57 74 52" fill="none" stroke="#57554B" stroke-width="2.4" stroke-linecap="round"/>
      </svg>`,
    arcticDef: `
      <svg viewBox="0 0 80 80">
        <rect width="80" height="80" rx="18" fill="#CBE7F4"/>
        <circle cx="40" cy="40" r="24" fill="#6FB4CE" stroke="#45657E" stroke-width="2.2"/>
        <path d="M26 32 Q34 24 46 29 Q56 36 48 48 Q35 54 27 44 Z" fill="#F6FBFE" stroke="#85B8CE" stroke-width="1.8"/>
        <path d="M16 40 Q21 26 28 24 M54 24 Q62 32 62 46" fill="none" stroke="#8FB078" stroke-width="4" stroke-linecap="round"/>
      </svg>`,
    arcticCircle: `
      <svg viewBox="0 0 80 80">
        <rect width="80" height="80" rx="18" fill="#E3EDF7"/>
        <circle cx="40" cy="42" r="22" fill="#A5D2E8" stroke="#57554B" stroke-width="2"/>
        <ellipse cx="40" cy="30" rx="17" ry="6" fill="#FFFDF5" stroke="#D95D4E" stroke-width="2" stroke-dasharray="4 3"/>
        <text x="40" y="21" text-anchor="middle" fill="#B53E31" font-size="8.5" font-weight="bold">66°33′</text>
      </svg>`,
    arcticRoute: `
      <svg viewBox="0 0 80 80">
        <rect width="80" height="80" rx="18" fill="#E6F2EB"/>
        <path d="M14 58 Q42 64 64 50" fill="none" stroke="#909CA3" stroke-width="2.6" stroke-dasharray="4 3"/>
        <path d="M62 50 Q48 18 16 26" fill="none" stroke="#D94B43" stroke-width="3.4" stroke-linecap="round"/>
        <circle cx="62" cy="50" r="4" fill="#F29559" stroke="#57554B" stroke-width="1.5"/>
        <circle cx="16" cy="26" r="4" fill="#4E8DAA" stroke="#57554B" stroke-width="1.5"/>
      </svg>`,
    vlbiDish: `
      <svg viewBox="0 0 80 80">
        <rect width="80" height="80" rx="18" fill="#DCECF5"/>
        <path d="M32 66 L40 44 L48 66 Z" fill="#6D7D8A" stroke="#4A453A" stroke-width="2"/>
        <path d="M19 32 Q36 52 57 38" fill="#FFFFFF" stroke="#4A6B82" stroke-width="2.4"/>
        <ellipse cx="38" cy="35" rx="20" ry="11" transform="rotate(-18 38 35)" fill="#F7FAFC" stroke="#4A6B82" stroke-width="2.2"/>
        <line x1="38" y1="35" x2="48" y2="18" stroke="#D95D4E" stroke-width="2.2"/>
        <circle cx="49" cy="17" r="3" fill="#E8B84B"/>
      </svg>`,
    radiosonde: `
      <svg viewBox="0 0 80 80">
        <rect width="80" height="80" rx="18" fill="#DCEFF9"/>
        <circle cx="40" cy="28" r="15" fill="#FFFDF7" stroke="#57554B" stroke-width="2.2"/>
        <ellipse cx="35" cy="23" rx="5" ry="3" fill="#FFF" opacity="0.9"/>
        <line x1="40" y1="43" x2="40" y2="55" stroke="#6E6A5E" stroke-width="1.6"/>
        <rect x="33" y="55" width="14" height="11" rx="3" fill="#F29559" stroke="#57554B" stroke-width="1.8"/>
      </svg>`,
    triops: `
      <svg viewBox="0 0 80 80">
        <rect width="80" height="80" rx="18" fill="#D2EBF2"/>
        <ellipse cx="40" cy="42" rx="28" ry="20" fill="#89C7DA" stroke="#4A7E91" stroke-width="2"/>
        <path d="M28 40 Q40 20 52 40 Q40 46 28 40 Z" fill="#7D8C5B" stroke="#49453B" stroke-width="2"/>
        <path d="M36 44 L40 58 M40 44 L44 58" stroke="#49453B" stroke-width="2" stroke-linecap="round"/>
        <circle cx="36" cy="33" r="1.8" fill="#2A2721"/>
        <circle cx="44" cy="33" r="1.8" fill="#2A2721"/>
      </svg>`,
    fossilStream: `
      <svg viewBox="0 0 80 80">
        <rect width="80" height="80" rx="18" fill="#F0E4DA"/>
        <path d="M10 58 Q36 44 70 54 L70 72 L10 72 Z" fill="#C9654B" stroke="#85402E" stroke-width="2"/>
        <ellipse cx="42" cy="36" rx="22" ry="15" fill="#9E9B92" stroke="#57554B" stroke-width="2.2"/>
        <path d="M36 36 A6 6 0 1 1 48 36 A4 4 0 1 1 39 36" fill="none" stroke="#57554B" stroke-width="2"/>
      </svg>`,
    reindeer: `
      <svg viewBox="0 0 80 80">
        <rect width="80" height="80" rx="18" fill="#E3ECD4"/>
        <path d="M28 24 L20 12 M24 18 L28 11 M52 24 L60 12 M56 18 L52 11" stroke="#8C6D46" stroke-width="2.6" stroke-linecap="round"/>
        <ellipse cx="40" cy="46" rx="20" ry="17" fill="#D4BEA0" stroke="#57554B" stroke-width="2.2"/>
        <ellipse cx="40" cy="54" rx="11" ry="8" fill="#F6EFE2" stroke="#57554B" stroke-width="1.8"/>
        <circle cx="33" cy="42" r="2.2" fill="#3D3830"/>
        <circle cx="47" cy="42" r="2.2" fill="#3D3830"/>
        <ellipse cx="40" cy="52" rx="3.4" ry="2.4" fill="#57554B"/>
      </svg>`,
  };

  // Verified Wikimedia Commons Arctic Field Photographs (10 subjects)
  const REAL_ARCTIC_PHOTOS = [
    {
      id: 'araon',
      title: '① 쇄빙연구선 아라온호',
      sub: '대한민국 극지연구소 (KOPRI)',
      portrait: 'araon',
      photoUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/210717_Korean_icebreaker_Araon_(51324493682).jpg?width=640',
      searchQuery: '쇄빙연구선 아라온호 한국 극지연구소',
      caption: '2009년 취항한 우리나라 최초 쇄빙연구선이에요! 북극·남극을 오가며 활약해 왔고, 북위 80° 이상 고위도 북극해를 더 오래 연구할 차세대 쇄빙연구선(2030년 취항 목표)도 건조 중이랍니다.',
      sourceNote: '사진 출처: Wikimedia Commons (Korean icebreaker Araon)',
    },
    {
      id: 'dasan',
      title: '② 북극 다산과학기지 전경',
      sub: '노르웨이 스발바르 뉘올레순(니알슨 · 북위 78°55′)',
      portrait: 'captain',
      photoUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Ny-Aalesund_IMG_6479_DASAN_korea_IPEV_france.JPG?width=640',
      searchQuery: '북극 다산과학기지 뉘올레순',
      caption: '2002년 문을 연 우리나라의 북극 연구 기지예요! 실제 다산과학기지는 아담한 단층 건물이지만, 이 체험에서는 학습을 위해 1층 실험실과 2층 연구 지원실·관측 공간을 한 건물에 모아 구성했어요.',
      sourceNote: '사진 출처: Wikimedia Commons (Dasan Station, Ny-Ålesund)',
    },
    {
      id: 'iceCore',
      title: '③ 빙하 코어 시추 모습',
      sub: '수만 년 전 지구의 공기 타임캡슐',
      portrait: 'iceCore',
      photoUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Ice_core_researchers_from_AWI_drilling_at_the_EastGRIP_ice_core_site,_Greenland_2.jpg?width=640',
      searchQuery: '빙하 코어 시추 연구',
      caption: '과학자들이 거대한 드릴로 빙하 깊은 곳의 얼음 기둥을 뽑아내어 과거 지구의 기온과 온실가스 농도를 연구하는 모습이에요.',
      sourceNote: '사진 출처: Wikimedia Commons (Ice core drilling, EastGRIP)',
    },
    {
      id: 'bear',
      title: '④ 북극곰 (Ursus maritimus)',
      sub: '스발바르 해빙 위의 최상위 포식자',
      portrait: 'bear',
      photoUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Polar_bear_(Ursus_maritimus)_in_the_drift_ice_region_north_of_Svalbard.jpg?width=640',
      searchQuery: '북극곰 스발바르 야생 사진',
      caption: '색소 없이 투명하고 속이 빈 털이 빛을 반사해 하얗게 보이고, 속 피부는 햇빛 열을 모으는 검은색이에요! 해빙이 녹지 않게 지키는 것이 정말 중요해요.',
      sourceNote: '사진 출처: Wikimedia Commons (Polar bear north of Svalbard)',
    },
    {
      id: 'seal',
      title: '⑤ 고리무늬물범 (Pusa hispida)',
      sub: '해빙 위 동그란 고리 무늬를 띤 귀여운 물범',
      portrait: 'seal',
      photoUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Pusa_hispida_hispida_NOAA_2.jpg?width=640',
      searchQuery: '고리무늬물범 위키백과 ringed seal',
      caption: '등에 동그란 고리 무늬가 있고 얼음 숨구멍을 뚫어 숨을 쉬는 고리무늬물범이에요! 앞지느러미 발톱으로 얼음을 긁어 숨구멍을 유지한답니다.',
      sourceNote: '사진 출처: Wikimedia Commons (Pusa hispida hispida, NOAA)',
    },
    {
      id: 'fox',
      title: '⑥ 북극여우 (여름 털 · 갈색)',
      sub: '여름 툰드라의 바위·이끼색에 맞춘 갈색 여우 (극야 모드에선 하얀 여우!)',
      portrait: 'fox',
      photoUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Arctic_Fox_at_Svalbard.jpg?width=640',
      searchQuery: '북극여우 스발바르 여름 갈색 털',
      caption: '눈이 녹은 여름 백야 시기에는 툰드라 이끼·흙과 비슷한 갈색 털로 갈아입어 천적의 눈을 피해 사냥한답니다! (겨울 극야·오로라 모드를 켜면 하얀 여우 사진을 볼 수 있어요!)',
      sourceNote: '사진 출처: Wikimedia Commons (Arctic Fox at Svalbard)',
    },
    {
      id: 'tern',
      title: '⑦ 북극제비갈매기 (Sterna paradisaea)',
      sub: '지구에서 가장 멀리 여행하는 철새',
      portrait: 'tern',
      photoUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Sterna_paradisaea.jpg?width=640',
      searchQuery: '북극제비갈매기 Arctic tern',
      caption: '북극의 여름을 보낸 뒤 지구 반대편 남극까지 1년에 약 7만 km를 날아갔다 오는 놀라운 바닷새랍니다.',
      sourceNote: '사진 출처: Wikimedia Commons (Sterna paradisaea)',
    },
    {
      id: 'saxifrage',
      title: '⑧ 자주범의귀 (Saxifraga oppositifolia)',
      sub: '추운 툰드라에 가장 먼저 피는 보라색 꽃',
      portrait: 'saxifrage',
      photoUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Purpsaxifrage2.jpg?width=640',
      searchQuery: '자주범의귀 Saxifraga oppositifolia 북극',
      caption: '거센 바람을 이기기 위해 땅바닥에 낮게 뭉쳐 자라며, 진한 보라색 꽃잎으로 햇빛의 열을 모아 짧은 여름을 피워 내요.',
      sourceNote: '사진 출처: Wikimedia Commons (Purple saxifrage in Svalbard)',
    },
    {
      id: 'aurora',
      title: '⑨ 밤하늘의 실제 오로라',
      sub: '스발바르 뉘올레순 상공의 빛 커튼',
      portrait: 'polarNight',
      photoUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Night_Sky_Over_Ny-%C3%85lesund,_Svalbard_(45414074544).jpg?width=640',
      searchQuery: '스발바르 뉘올레순 오로라 실제 사진',
      caption: '태양풍 입자가 지구 상공의 산소·질소 대기와 부딪혀 초록빛과 보라빛 커튼처럼 춤추는 신비로운 극지 자연현상이에요!',
      sourceNote: '사진 출처: Wikimedia Commons (Night Sky Over Ny-Ålesund)',
    },
    {
      id: 'midnightSun',
      title: '⑩ 자정의 백야 태양',
      sub: '밤 12시에도 지지 않는 북극의 여름 태양',
      portrait: 'midnightSun',
      photoUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Midnight_Sun_at_Ekmanfjorden,_Svalbard.jpg?width=640',
      searchQuery: '스발바르 백야 자정 태양 사진',
      caption: '기울어진 지구의 자전축 때문에 여름에는 밤 12시(자정)에도 태양이 지평선 아래로 내려가지 않고 환하게 빛난답니다!',
      sourceNote: '사진 출처: Wikimedia Commons (Midnight Sun at Ekmanfjorden, Svalbard)',
    },
  ];

  // Additional verified Wikimedia Commons photos for indoor equipment, tundra plants, sea ice & polar bear cub
  const EXTRA_ARCTIC_PHOTOS = [
    {
      id: 'willow',
      title: '북극버들 (Salix arctica)',
      sub: '땅을 기며 자라는 세상에서 가장 작은 나무',
      portrait: 'willow',
      photoUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Salix_arctica_1997-08-05.jpg?width=640',
      searchQuery: 'Salix arctica 북극버들',
      caption: '거센 찬바람을 피하려고 키를 키우지 않고 바위와 흙 위를 낮게 기듯 자라요. 잎과 꽃에 난 보송보송한 솜털이 추위를 막아 준답니다!',
      sourceNote: '사진 출처: Wikimedia Commons (Salix arctica)',
    },
    {
      id: 'lichen',
      title: '북극 지의류 (Lichen · Xanthoria)',
      sub: '균류와 조류가 함께 사는 극지의 개척자',
      portrait: 'lichen',
      photoUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Lichen_in_Isfjord.JPG?width=640',
      searchQuery: '스발바르 북극 지의류 사진',
      caption: '흙이 거의 없는 차가운 돌 위에서도 햇빛과 물방울만으로 천천히 자라요. 겨울엔 순록의 소중한 먹이가 되지요!',
      sourceNote: '사진 출처: Wikimedia Commons (Lichen in Isfjord, Svalbard)',
    },
    {
      id: 'freezer',
      title: '초저온 냉동고 (-80℃) & 보관 시료',
      sub: '다산과학기지 1층 습식 실험실 핵심 장비',
      portrait: 'freezer',
      photoUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Revco_-80_freezer_pl.jpg?width=640',
      searchQuery: '초저온 냉동고 -80도 실험실',
      caption: '북극에서 채집한 바닷물·생물 시료와 빙하 얼음을 영하 80℃ 이하로 꽁꽁 얼려 연구실로 안전하게 옮길 때까지 보관해요!',
      sourceNote: '사진 출처: Wikimedia Commons (Ultra-low temperature -80°C freezer)',
    },
    {
      id: 'freezerSamples',
      title: '-80℃ 냉동 시료 보관함',
      sub: '얼려 둔 플랑크톤·바닷물 연구 시료',
      portrait: 'freezer',
      photoUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Samples_in_a_-80_freezer.jpg?width=640',
      searchQuery: '-80도 냉동고 시료 보관',
      caption: '번호를 붙인 시료 튜브들이 영하 80℃ 냉동고 안 선반에 가지런히 정리되어 있어요!',
      sourceNote: '사진 출처: Wikimedia Commons (Samples in a -80°C freezer)',
    },
    {
      id: 'seaIce1980',
      title: '북극해 해빙 위성 관측 (과거~최소 면적)',
      sub: 'NASA · NSIDC 극지 해빙 위성 비교 자료',
      portrait: 'seaIceMonitor',
      photoUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Arctic_Sea_Ice_Minimum.jpg?width=640',
      searchQuery: 'NASA Arctic Sea Ice Minimum comparison',
      caption: '1980년대에 넓게 퍼져 있던 여름철 북극 바다 얼음(해빙)이 해가 갈수록 눈에 띄게 줄어든 모습을 우주 위성으로 확인할 수 있어요.',
      sourceNote: '사진 출처: Wikimedia Commons (NASA Arctic Sea Ice Minimum)',
    },
    {
      id: 'seaIce2020',
      title: '북극해 해빙 위성 관측 (최근 2020년대)',
      sub: 'NSIDC 위성 일일 해빙 면적 지도',
      portrait: 'seaIceMonitor',
      photoUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Arctic_nsidc_2023262.jpg?width=640',
      searchQuery: 'NSIDC Arctic sea ice 2023 map',
      caption: '여름이 끝나는 9월 무렵 북극해 얼음이 크게 줄어 시베리아와 북아메리카 연안 바닷길이 넓게 열린 위성 사진이에요.',
      sourceNote: '사진 출처: Wikimedia Commons (NSIDC Arctic Sea Ice)',
    },
    {
      id: 'bearCub',
      title: '어미와 아기 북극곰',
      sub: '스발바르 해빙 위 야생 북극곰 가족',
      portrait: 'bear',
      photoUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Female_polar_bear_(Ursus_maritimus)_with_cub,_Svalbard.jpg?width=640',
      searchQuery: 'polar bear mother cub Svalbard',
      caption: '아기 북극곰이 엄마 곁을 바짝 따라다니며 얼음 위에서 살아가는 법을 배우고 있어요. 꼭 100m 밖에서 조용히 관찰해요!',
      sourceNote: '사진 출처: Wikimedia Commons (Female polar bear with cub, Svalbard)',
    },
    {
      id: 'gearParka',
      title: '대한민국 극지연구소 붉은 방한 파카',
      sub: 'KOPRI 마크가 부착된 실제 극지 대원 붉은 방한복',
      portrait: 'parka',
      photoUrl:
        'https://commons.wikimedia.org/wiki/Special:FilePath/Dr._In-Young_Ahn_at_the_Korean_Antarctic_Station,_King_Sejong_in_October_2015.jpg?width=640',
      searchQuery: '대한민국 극지연구소 붉은 방한 파카 피복',
      caption:
        '대한민국 극지연구소(KOPRI) 대원들이 실제 착용하는 붉은색 극지 방한 파카예요! 영하 수십 도 칼바람을 막고 눈밭에서도 멀리서 쉽게 눈에 띈답니다.',
      sourceNote: '사진 출처: Wikimedia Commons (대한민국 극지연구소 안인영 박사 · KOPRI)',
    },
    {
      id: 'gearBoots',
      title: '극지 설상화 (방수·내피 방한화)',
      sub: '두꺼운 보온 내피와 방수 고무 밑창 극지 방한 부츠',
      portrait: 'bootsCrampons',
      photoUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Boot.agr.jpg?width=640',
      searchQuery: '극지연구소 설상화 방한화 부츠',
      caption:
        '우리나라 극지 대원들이 눈과 빙하 위에서 신는 내피 일체·분리형 방한 부츠(설상화)예요! 고무 밑창이 물기를 막고 두꺼운 펠트 내피가 발을 따뜻하게 지켜 줘요.',
      sourceNote: '사진 출처: Wikimedia Commons (Insulated Winter Snow Boot)',
    },
    {
      id: 'gearCrampons',
      title: '빙하용 아이젠 (Crampons)',
      sub: '매끈한 얼음 언덕을 꽉 잡아 주는 금속 발톱',
      portrait: 'bootsCrampons',
      photoUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Crampon.JPG?width=640',
      searchQuery: '빙하 아이젠 crampons',
      caption:
        '방한화 바닥에 단단히 묶으면 날카로운 금속 발톱이 빙하 표면을 콕 찍어 미끄러지지 않고 안전하게 걸을 수 있답니다!',
      sourceNote: '사진 출처: Wikimedia Commons (Mountaineering Crampons)',
    },
    {
      id: 'gearGloves',
      title: '극지용 방풍·보온 방한 장갑',
      sub: '야외 관측과 장비 조작을 돕는 검은 방한 장갑',
      portrait: 'gloves',
      photoUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Skiglove.png?width=640',
      searchQuery: '극지 방한 장갑 고어텍스 겨울 장갑',
      caption:
        '극지 대원들이 방한 파카와 함께 착용하는 두꺼운 가죽·방풍 방한 장갑이에요! 추운 바람을 막고 차가운 금속 관측 장비를 안전하게 다룰 수 있답니다.',
      sourceNote: '사진 출처: Wikimedia Commons (Insulated Cold-Weather Gloves)',
    },
    {
      id: 'gearFlare',
      title: '비상용 신호탄 (플레어 건)',
      sub: '극지 조난·위급 상황 구조 요청 장비',
      portrait: 'flareGun',
      photoUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Molins_Number_1_signal_Pistol.jpg?width=640',
      searchQuery: 'flare gun signal pistol emergency',
      caption: '눈보라 속에서 길을 잃거나 야생 곰이 너무 가까이 접근했을 때 하늘 위로 밝은 불꽃·소리 신호를 쏘아 구조대에 위치를 알려요.',
      sourceNote: '사진 출처: Wikimedia Commons (Emergency Signal Flare Pistol)',
    },
    {
      id: 'polarTent',
      title: '극지 야영 돔 텐트 (설상 야영 캠프)',
      sub: '스발바르 등 극지 야외 조사 임시 숙소',
      portrait: 'domeTent',
      photoUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/12-249_Spitzbergen-Expedition_ersterSchnee.jpg?width=640',
      searchQuery: '스발바르 북극 야영 텐트 설상 캠프',
      caption: '강풍이 불어도 바람이 둥근 지붕을 타고 흘러가 잘 쓰러지지 않도록 만든 튼튼한 극지 야영 텐트예요! 기지 밖 탐사 시 대원들이 안전하게 쉬고 잠을 자는 곳입니다.',
      sourceNote: '사진 출처: Wikimedia Commons (Spitzbergen Expedition Tent in Snow)',
    },
    {
      id: 'snowmobile',
      title: '스노우모빌 (극지 설상차)',
      sub: '앞쪽 스키 날 + 뒤쪽 무한궤도로 눈 위를 달리는 이동 수단',
      portrait: 'snowmobile',
      photoUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Snowmobiles_on_Svalbard.jpg?width=640',
      searchQuery: '스발바르 북극 스노우모빌 설상차 사진',
      caption: '썰매가 아니라 앞쪽의 스키 날로 방향을 잡고 뒤쪽의 무한궤도 벨트로 눈밭과 얼음 위를 빠르게 달리는 극지 오토바이(설상차)예요! 뒤에 연구 짐 썰매를 연결해 끌고 다니기도 한답니다.',
      sourceNote: '사진 출처: Wikimedia Commons (Snowmobiles on Svalbard)',
    },
    {
      id: 'vlbiDish',
      title: '브랜달 VLBI 전파망원경 (니알슨)',
      sub: '수십억 광년 떨어진 퀘이사(은하 중심 블랙홀 주변에서 나오는 강력한 우주 전파)를 관측하는 20m 전파망원경',
      portrait: 'vlbiDish',
      photoUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/20m_radio_telescope_Ny-%C3%85lesund.jpg?width=640',
      searchQuery: 'Ny-Alesund VLBI radio telescope',
      caption: '뉘올레순(니알슨) 브랜달 천문대의 실제 20m VLBI 전파망원경이에요! 전 세계 망원경이 동시에 우주 전파를 받아 지구 움직임과 기후변화를 정밀 측정해요.',
      sourceNote: '사진 출처: Wikimedia Commons (20m radio telescope Ny-Ålesund)',
    },
    {
      id: 'radiosonde',
      title: '기상 관측 풍선 · 라디오존데',
      sub: '성층권까지 날아가 상층 날씨를 재는 무인 관측 장치',
      portrait: 'radiosonde',
      photoUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Radiosonde-wx-balloon.jpg?width=640',
      searchQuery: 'radiosonde weather balloon launch',
      caption: '헬륨을 채운 흰 기상 풍선 아래에 센서 상자(라디오존데)를 매달아 성층권까지 띄우면, 고도별 기온·습도·바람·기압을 실시간으로 기지에 전송해요!',
      sourceNote: '사진 출처: Wikimedia Commons (Weather Balloon & Radiosonde)',
    },
    {
      id: 'triops',
      title: '트리옵스 (Triops · 살아있는 화석)',
      sub: '2억 년 전 트라이아스기 모습을 간직한 투구새우 사촌',
      portrait: 'triops',
      photoUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Triops_longicaudatus2.jpg?width=640',
      searchQuery: 'Triops 긴꼬리투구새우 살아있는 화석',
      caption: '단단한 투구 모양 등딱지와 3개의 눈을 가진 트리옵스예요! 북극 툰드라의 얕은 물웅덩이에서 짧은 여름 동안 부지런히 살아간답니다.',
      sourceNote: '사진 출처: Wikimedia Commons (Triops macro)',
    },
    {
      id: 'fossilLeaf',
      title: '스발바르 고대 식물 화석',
      sub: '먼 옛날 스발바르가 따뜻한 숲이었음을 증명하는 화석',
      portrait: 'fossilStream',
      photoUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Svalbard-Fossil-Blatt.jpg?width=640',
      searchQuery: 'Svalbard fossil leaf plant 스발바르 화석',
      caption: '지금은 추운 북극 툰드라지만, 바위 속에 찍힌 커다란 활엽수 나뭇잎 화석을 보면 과거 스발바르가 아주 따뜻했음을 알 수 있어요!',
      sourceNote: '사진 출처: Wikimedia Commons (Svalbard Leaf Fossil)',
    },
    {
      id: 'reindeer',
      title: '스발바르 순록 (Rangifer tarandus platyrhynchus)',
      sub: '이끼와 지의류를 먹고 사는 북극의 순록',
      portrait: 'reindeer',
      photoUrl:
        'https://commons.wikimedia.org/wiki/Special:FilePath/Svalbard_reindeers_(Rangifer_tarandus_platyrhynchus)_in_the_Tundra_of_Reinsdyrflya.jpg?width=640',
      searchQuery: '스발바르 순록 Svalbard reindeer',
      caption: '스발바르 제도에 사는 아담하고 통통한 야생 순록이에요! 짧은 다리로 툰드라를 걸어 다니며 여름엔 이끼를, 겨울엔 눈을 파헤쳐 지의류를 먹어요.',
      sourceNote: '사진 출처: Wikimedia Commons (Svalbard Reindeers in Tundra)',
    },
    {
      id: 'foxWinter',
      title: '⑥ 북극여우 (겨울 털 · 하얀색)',
      sub: '겨울 눈밭에 맞춰 새하얗게 변신한 북극여우 (여름 백야 모드에선 갈색 여우!)',
      portrait: 'fox',
      photoUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Vulpes_lagopus_in_Iceland.jpg?width=640',
      searchQuery: '북극여우 하얀 겨울 털 눈밭',
      caption: '겨울 극야 시기에는 눈과 똑같은 새하얀 솜털로 갈아입어 체온을 지키고 눈에 띄지 않게 지낸답니다! (여름 백야 모드로 바꾸면 갈색 여우 사진을 볼 수 있어요!)',
      sourceNote: '사진 출처: Wikimedia Commons (Vulpes lagopus winter white coat)',
    },
    {
      id: 'vlbiDishDetail',
      title: '뉘올레순 VLBI 안테나 근접 사진',
      sub: '우주 퀘이사 전파를 받는 대형 파라볼라 접시 안테나',
      portrait: 'vlbiDish',
      photoUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/VLBI_antenna_in_Ny-%C3%85lesund.jpg?width=640',
      searchQuery: 'VLBI antenna Ny-Alesund radio telescope close up',
      caption: '가까이서 본 뉘올레순 VLBI 전파망원경이에요! 지름 약 20m의 거대한 접시 안테나가 미세한 우주 전파를 모아 지각판 이동과 해수면 기준점을 정밀하게 측정한답니다.',
      sourceNote: '사진 출처: Wikimedia Commons (VLBI antenna in Ny-Ålesund)',
    },
    {
      id: 'radiosondeDetail',
      title: '극지 기상 관측 · 라디오존데 발사 준비',
      sub: '헬륨 풍선과 낙하산, 전파 센서 상자를 연결해 띄우는 모습',
      portrait: 'radiosonde',
      photoUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Radiosonde-start_hg.jpg?width=640',
      searchQuery: 'AWI radiosonde weather balloon launch Arctic',
      caption: '뉘올레순과 같은 북극 기지에서 연구원이 풍선과 라디오존데 센서를 점검한 뒤 하늘로 날려 보내는 실제 현장 사진이에요!',
      sourceNote: '사진 출처: Wikimedia Commons (Alfred Wegener Institute, Radiosonde launch)',
    },
    {
      id: 'triopsFull',
      title: '트리옵스 (등·배 전체 모습)',
      sub: '투구 등딱지와 배 쪽 수많은 아가미 다리가 보이는 전체 사진',
      portrait: 'triops',
      photoUrl:
        'https://commons.wikimedia.org/wiki/Special:FilePath/Triops-longicaudatus-dorsal-ventral-edit2.jpg?width=640',
      searchQuery: 'Triops longicaudatus dorsal ventral 아가미다리',
      caption: '위(등)에서 본 단단한 투구 등딱지와 아래(배)에서 본 35쌍 이상의 부지런한 아가미 다리를 한눈에 볼 수 있어요! 다리로 헤엄치면서 동시에 숨 쉬고 먹이도 잡는답니다.',
      sourceNote: '사진 출처: Wikimedia Commons (Triops dorsal & ventral view)',
    },
    {
      id: 'hematiteStream',
      title: '스발바르 적철석(산화철) 붉은 강물',
      sub: '붉은 퇴적암 광물이 빙하 녹은 물에 섞여 흐르는 위성 사진',
      portrait: 'fossilStream',
      photoUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Svalbard_oli_2020236_detail.jpg?width=640',
      searchQuery: 'Svalbard red iron oxide glacial river meltwater',
      caption: '스발바르의 붉은 물웅덩이와 강물 위성 사진이에요! 환경오염이 아니라 데본기 붉은 사암 속 적철석(산화철) 광물이 빙하 녹은 물에 섞여 붉게 보인답니다.',
      sourceNote: '사진 출처: Wikimedia Commons (NASA Earth Observatory, Svalbard iron-rich meltwater)',
    },
    {
      id: 'tundraHabitat',
      title: '스발바르 툰드라 이끼·식물 군락',
      sub: '영구동토층 위 땅바닥에 낮게 깔려 자라는 실제 북극 툰드라 생태계',
      portrait: 'saxifrage',
      photoUrl:
        'https://commons.wikimedia.org/wiki/Special:FilePath/Tundra_of_Svalbard,_densely_growing_moss.jpg?width=640',
      searchQuery: 'Svalbard Arctic tundra moss plants Ny-Alesund',
      caption: '차가운 바람을 피하기 위해 땅바닥에 바짝 붙어 자라는 실제 스발바르 툰드라 식물 군락이에요! 이끼·북극버들·자주범의귀·지의류가 서로 기대어 살아간답니다.',
      sourceNote: '사진 출처: Wikimedia Commons (Tundra of Svalbard, densely growing moss)',
    },
    {
      id: 'marineSampling',
      title: '해양 생물 원뿔형 채집망(플랑크톤 네트) 조사',
      sub: '바닷속 동물성 플랑크톤·크릴·어류를 관찰하기 위해 채집망을 내리는 모습',
      portrait: 'krill',
      photoUrl:
        'https://commons.wikimedia.org/wiki/Special:FilePath/Photo_of_a_man_using_a_plankton_net.jpg?width=640',
      searchQuery: '북극 해양 생물 플랑크톤 채집망 조사 북극대구',
      caption: '실제 해양 연구원이 원뿔 모양의 촘촘한 채집망(플랑크톤 네트)을 바닷속으로 내려 동물성 플랑크톤과 크릴 등 해양 생물을 조심스럽게 채집해 관찰하는 모습이에요!',
      sourceNote: '사진 출처: Wikimedia Commons (Plankton net marine sampling)',
    },
    {
      id: 'patternedGround',
      title: '툰드라 구조토 (다각형 돌무늬 · 스발바르)',
      sub: '영구동토층 위 얼음과 물의 반복 작용으로 돌이 원·다각형으로 정렬된 지형',
      portrait: 'patternedGround',
      photoUrl:
        'https://commons.wikimedia.org/wiki/Special:FilePath/Permafrost_stone-rings_hg.jpg?width=640',
      searchQuery: '스발바르 북극 툰드라 구조토 sorted stone circles Svalbard',
      caption: '실제 스발바르 툰드라 현장에서 찍힌 구조토(Sorted Stone Circles)예요! 영구동토층 위 흙이 해마다 얼고 녹기를 반복하며 큰 돌을 바깥으로 밀어내 돌고리 무늬를 만든답니다.',
      sourceNote: '사진 출처: Wikimedia Commons (Hannes Grobe, Permafrost stone-rings in Svalbard)',
    },
  ];

  function getPhotoById(photoId) {
    if (photoId === 'fox' && typeof state !== 'undefined' && state.season === 'polarNight') {
      return EXTRA_ARCTIC_PHOTOS.find((item) => item.id === 'foxWinter') || REAL_ARCTIC_PHOTOS.find((item) => item.id === 'fox');
    }
    return (
      REAL_ARCTIC_PHOTOS.find((item) => item.id === photoId) ||
      EXTRA_ARCTIC_PHOTOS.find((item) => item.id === photoId) ||
      null
    );
  }

  // =========================================================
  // 3. WEB AUDIO API (ANIMAL CROSSING VOICE + EFFECTS)
  // =========================================================
  class SoundEngine {
    constructor() {
      this.ctx = null;
      this.enabled = true;
      this.lastStepTime = 0;
    }

    unlock() {
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (AudioCtx) this.ctx = new AudioCtx();
      }
      if (this.ctx && this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
    }

    toggle() {
      this.enabled = !this.enabled;
      return this.enabled;
    }

    playVoiceBlip(basePitch = 460) {
      if (!this.enabled || !this.ctx) return;
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      const jitter = (Math.random() - 0.5) * 85;
      osc.frequency.setValueAtTime(basePitch + jitter, now);
      osc.frequency.exponentialRampToValueAtTime(basePitch + jitter + 45, now + 0.045);
      gain.gain.setValueAtTime(0.05, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + 0.055);
    }

    playStep() {
      if (!this.enabled || !this.ctx) return;
      const now = performance.now();
      if (now - this.lastStepTime < 260) return;
      this.lastStepTime = now;
      const t = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(160 + Math.random() * 40, t);
      osc.frequency.exponentialRampToValueAtTime(75, t + 0.045);
      gain.gain.setValueAtTime(0.028, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.05);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(t);
      osc.stop(t + 0.055);
    }

    playAlert() {
      if (!this.enabled || !this.ctx) return;
      const t = this.ctx.currentTime;
      [540, 410].forEach((freq, idx) => {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, t + idx * 0.11);
        gain.gain.setValueAtTime(0.085, t + idx * 0.11);
        gain.gain.exponentialRampToValueAtTime(0.001, t + idx * 0.11 + 0.11);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(t + idx * 0.11);
        osc.stop(t + idx * 0.11 + 0.12);
      });
    }

    playChime() {
      if (!this.enabled || !this.ctx) return;
      const t = this.ctx.currentTime;
      [523.25, 659.25, 783.99, 1046.5].forEach((freq, i) => {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, t + i * 0.065);
        gain.gain.setValueAtTime(0.06, t + i * 0.065);
        gain.gain.exponentialRampToValueAtTime(0.001, t + i * 0.065 + 0.2);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(t + i * 0.065);
        osc.stop(t + i * 0.065 + 0.22);
      });
    }

    playShutter() {
      if (!this.enabled || !this.ctx) return;
      const t = this.ctx.currentTime;
      [880, 1320].forEach((freq, i) => {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'square';
        osc.frequency.setValueAtTime(freq, t + i * 0.04);
        gain.gain.setValueAtTime(0.04, t + i * 0.04);
        gain.gain.exponentialRampToValueAtTime(0.001, t + i * 0.04 + 0.06);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(t + i * 0.04);
        osc.stop(t + i * 0.04 + 0.07);
      });
    }

    playIceCrack() {
      if (!this.enabled || !this.ctx) return;
      const t = this.ctx.currentTime;
      // Low hull crunch + crisp ice shard chimes
      const crunch = this.ctx.createOscillator();
      const crunchGain = this.ctx.createGain();
      crunch.type = 'sawtooth';
      crunch.frequency.setValueAtTime(140, t);
      crunch.frequency.exponentialRampToValueAtTime(48, t + 0.18);
      crunchGain.gain.setValueAtTime(0.09, t);
      crunchGain.gain.exponentialRampToValueAtTime(0.001, t + 0.2);
      crunch.connect(crunchGain);
      crunchGain.connect(this.ctx.destination);
      crunch.start(t);
      crunch.stop(t + 0.22);

      [1180, 1480, 960].forEach((freq, i) => {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, t + i * 0.03);
        osc.frequency.exponentialRampToValueAtTime(freq * 0.72, t + i * 0.03 + 0.12);
        gain.gain.setValueAtTime(0.055, t + i * 0.03);
        gain.gain.exponentialRampToValueAtTime(0.001, t + i * 0.03 + 0.13);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(t + i * 0.03);
        osc.stop(t + i * 0.03 + 0.14);
      });
    }

    playShipHorn() {
      if (!this.enabled || !this.ctx) return;
      const t = this.ctx.currentTime;
      [196, 246.94].forEach((freq) => {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, t);
        gain.gain.setValueAtTime(0.001, t);
        gain.gain.linearRampToValueAtTime(0.06, t + 0.08);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.55);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(t);
        osc.stop(t + 0.58);
      });
    }

    playDoor() {
      if (!this.enabled || !this.ctx) return;
      const t = this.ctx.currentTime;
      [330, 440].forEach((freq, i) => {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, t + i * 0.08);
        gain.gain.setValueAtTime(0.055, t + i * 0.08);
        gain.gain.exponentialRampToValueAtTime(0.001, t + i * 0.08 + 0.14);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(t + i * 0.08);
        osc.stop(t + i * 0.08 + 0.15);
      });
    }
  }

  const sound = new SoundEngine();

  // =========================================================
  // 3B. KOREAN TTS, HIGHLIGHT MARKUP & QUIZ COOLDOWN HELPERS
  // =========================================================
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function stripMarkup(str) {
    return String(str || '')
      .replace(/<<[^|>]+?\|([^>]+?)>>/g, '$1')
      .replace(/\[\[([^\]]+?)\]\]/g, '$1');
  }

  function formatRichText(raw) {
    const src = String(raw || '');
    const tokens = src.split(/(\[\[[^\]]+?\]\]|<<[^|>]+?\|[^>]+?>>)/g);
    return tokens
      .map((tok) => {
        if (tok.startsWith('[[') && tok.endsWith(']]')) {
          return `<span class="kw-hl">${escapeHtml(tok.slice(2, -2))}</span>`;
        }
        if (tok.startsWith('<<') && tok.endsWith('>>')) {
          const barIdx = tok.indexOf('|');
          if (barIdx > 2) {
            const clueId = tok.slice(2, barIdx);
            const inner = tok.slice(barIdx + 1, -2);
            return `<span class="clue-target" data-clue="${escapeHtml(clueId)}">${formatRichText(inner)}</span>`;
          }
        }
        return escapeHtml(tok);
      })
      .join('');
  }

  const tts = {
    enabled: true,
    supported:
      typeof window !== 'undefined' &&
      'speechSynthesis' in window &&
      typeof SpeechSynthesisUtterance !== 'undefined',

    cleanForSpeech(raw) {
      return stripMarkup(raw)
        .replace(/<[^>]*>/g, ' ')
        .replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\uFE0F]/gu, '')
        .replace(/CO₂/g, '이산화탄소')
        .replace(/CH₄/g, '메탄가스')
        .replace(/℃/g, '도')
        .replace(/ppm/gi, '피피엠')
        .replace(/\s+/g, ' ')
        .trim();
    },

    stop() {
      if (!this.supported) return;
      try {
        window.speechSynthesis.cancel();
      } catch (_) {}
    },

    speak(rawText, force = false) {
      if (!this.supported || (!this.enabled && !force)) return;
      const text = this.cleanForSpeech(rawText);
      if (!text) return;
      this.stop();
      try {
        const utter = new SpeechSynthesisUtterance(text);
        utter.lang = 'ko-KR';
        utter.rate = 1.03;
        utter.pitch = 1.04;
        window.speechSynthesis.speak(utter);
      } catch (_) {}
    },

    syncButtons() {
      if (ui.ttsBtn) {
        ui.ttsBtn.textContent = this.enabled ? '🔊 낭독 ON' : '🔇 낭독 OFF';
        ui.ttsBtn.classList.toggle('active', this.enabled);
        ui.ttsBtn.setAttribute('aria-pressed', String(this.enabled));
      }
      if (ui.prologueTtsBtn) {
        ui.prologueTtsBtn.textContent = this.enabled ? '🔊 음성 낭독 ON' : '🔇 음성 낭독 OFF';
        ui.prologueTtsBtn.classList.toggle('active', this.enabled);
        ui.prologueTtsBtn.setAttribute('aria-pressed', String(this.enabled));
      }
    },

    toggle() {
      this.enabled = !this.enabled;
      if (!this.enabled) this.stop();
      this.syncButtons();
      return this.enabled;
    },
  };

  /**
   * Anti-guessing guard for 3-option quizzes:
   * On wrong choice -> flashes clue spans + disables options for 2.0s re-read cooldown.
   */
  function attachGuardedQuiz({ buttons, options, msgEl, clueContainer, onCorrect, defaultWrongMsg }) {
    let cooldownActive = false;
    let cooldownInterval = null;
    let solved = false;

    const triggerClueFlash = (clueKey) => {
      if (!clueContainer) return;
      const selector = clueKey ? `.clue-target[data-clue="${clueKey}"]` : '.clue-target';
      let targets = Array.from(clueContainer.querySelectorAll(selector));
      if (!targets.length) targets = Array.from(clueContainer.querySelectorAll('.clue-target'));
      targets.forEach((el) => {
        el.classList.remove('clue-flash');
        void el.offsetWidth;
        el.classList.add('clue-flash');
      });
    };

    buttons.forEach((btn, idx) => {
      btn.addEventListener('click', () => {
        if (cooldownActive || solved) return;
        const opt = options[idx];
        if (!opt) return;

        if (opt.correct) {
          solved = true;
          if (cooldownInterval) clearInterval(cooldownInterval);
          btn.classList.add('correct');
          buttons.forEach((b) => {
            b.disabled = true;
          });
          onCorrect(btn, idx);
          return;
        }

        btn.classList.add('wrong');
        sound.playAlert();
        triggerClueFlash(opt.clueKey);

        cooldownActive = true;
        buttons.forEach((b) => {
          b.disabled = true;
          b.classList.add('cooldown');
        });

        let remain = 2;
        const hintLine = opt.hint || defaultWrongMsg || '위 설명의 노란 단서를 다시 읽어 보세요!';
        if (msgEl) {
          msgEl.innerHTML = `⏳ <strong>${remain}초</strong> 동안 위 설명의 노란 단서를 다시 확인해 보세요! (${hintLine})`;
        }

        cooldownInterval = setInterval(() => {
          remain--;
          if (remain > 0) {
            if (msgEl) {
              msgEl.innerHTML = `⏳ <strong>${remain}초</strong> 동안 위 설명의 노란 단서를 다시 확인해 보세요! (${hintLine})`;
            }
          } else {
            clearInterval(cooldownInterval);
            cooldownInterval = null;
            cooldownActive = false;
            if (!solved) {
              buttons.forEach((b) => {
                b.disabled = false;
                b.classList.remove('cooldown');
              });
              if (msgEl) {
                msgEl.innerHTML = `💡 다시 선택할 수 있어요! 노란 형광펜 단서를 보고 정답을 골라 보세요.`;
              }
            }
          }
        }, 1000);
      });
    });

    return () => {
      if (cooldownInterval) clearInterval(cooldownInterval);
    };
  }

  // =========================================================
  // 4. NPCS, RESEARCH SPOTS & FRIENDLY COLLOQUIAL DIALOGUES
  // =========================================================
  const MISSIONS = [
    {
      id: 'iceCore',
      title: '1. 빙하 코어 시추',
      giver: '다산기지 대장님',
      zoneId: 2,
      spot: { x: 2320, y: 315 },
      hint: '동쪽 빙하 시추 지점에서 얼음 기둥을 뽑아 과거(1만 년 전)와 현재 공기 방울의 CO₂ 차이를 비교해요.',
    },
    {
      id: 'marine',
      title: '2. 숨구멍 바닷속 채집망 조사',
      giver: '고리무늬물범 동글이',
      zoneId: 2,
      spot: { x: 2265, y: 780 },
      hint: '물범 숨구멍 아래 3단 수심에서 미세플라스틱을 피해 북극대구·크릴·플랑크톤을 채집하고 방생해요.',
    },
    {
      id: 'permafrost',
      title: '3. 영구동토층 토양 코어 시추',
      giver: '북극여우 뽀송이',
      zoneId: 2,
      spot: { x: 2120, y: 345 },
      hint: '이끼·활동층·영구동토층 3단계 오거 시추 후 가스 탐침봉으로 메탄(CH₄) 수치를 측정해요.',
    },
    {
      id: 'tundraPlants',
      title: '4. 툰드라 식물 3종 비파괴 스캔',
      giver: '툰드라 현장 3종 식물',
      zoneId: 2,
      spot: { x: 2045, y: 265 },
      hint: '툰드라 지역 곳곳에 자라는 자주범의귀·북극버들·지의류를 직접 찾아 눌러서 비파괴 스캔 후 도감에 3종 모두 저장해요.',
    },
    {
      id: 'bearWatch',
      title: '5. 북극곰 망원경 원거리 관측',
      giver: '북극제비갈매기 티니',
      zoneId: 2,
      spot: { x: 2275, y: 495 },
      hint: '100m 이상 안전 거리를 지키며 움직이는 어미·아기 북극곰을 따라가 초점을 맞춰 촬영해요.',
    },
    {
      id: 'microscope',
      title: '6. 현미경 미세플라스틱 분석 (기지 1F)',
      giver: '다산기지 1층 습식 실험실',
      zoneId: 1,
      spot: { x: 1342, y: 360 },
      isIndoorMission: true,
      hint: '다산과학기지 1층 암시야 실체 현미경으로 북극 크릴과 미세플라스틱 3종을 세밀하게 판독해요.',
    },
    {
      id: 'gasGraph',
      title: '7. 빙하 코어 해동 온실가스 실험 (기지 1F)',
      giver: '다산기지 1층 건식 분석대',
      zoneId: 1,
      spot: { x: 1342, y: 360 },
      isIndoorMission: true,
      hint: '진공 챔버에서 빙하 얼음을 녹여 산업혁명 이전(280ppm) vs 현재(420ppm) 그래프를 비교해요.',
    },
  ];

  const NPCS = [
    {
      id: 'captain',
      name: '다산기지 대장님',
      tagColor: '#D95D4E',
      portrait: 'captain',
      photoId: 'dasan',
      voicePitch: 310,
      x: 1185,
      y: 468,
      baseX: 1185,
      baseY: 468,
      radius: 26,
      interactRadius: 88,
      missionAction: { id: 'iceCore', label: '빙하 시추 지점으로 안내받기' },
      lines: [
        '안녕, 새 대원! 여기는 우리나라 북극 기지 [[다산과학기지]]란다.',
        '동쪽 빙하에서 [[빙하 코어]]를 뽑아 옛날 [[이산화탄소]] 변화를 살펴볼래?',
        '빙하 근처 [[북극곰]] 앞에서는 꼭 [[100m 안전 거리]]를 지켜야 해!',
      ],
    },
    {
      id: 'tern',
      name: '북극제비갈매기 티니',
      tagColor: '#5697B8',
      portrait: 'tern',
      photoId: 'tern',
      voicePitch: 640,
      x: 625,
      y: 420,
      baseX: 625,
      baseY: 420,
      radius: 24,
      interactRadius: 96,
      missionAction: { id: 'bearWatch', label: '북극곰 관측 포인트로 안내' },
      lines: [
        '끼룩! 난 북극과 남극을 왕복 7만 km 날아가는 [[북극제비갈매기]]야.',
        '동쪽 푸른 빙하 끝에 커다란 [[북극곰 가족]]이 있더라!',
        '[[100m 안전 거리]] 밖에서 [[망원경 초점]]을 맞춰 촬영해 보자!',
      ],
    },
    {
      id: 'fox',
      name: '북극여우 뽀송이',
      tagColor: '#8CA36A',
      portrait: 'fox',
      photoId: 'fox',
      voicePitch: 540,
      x: 2035,
      y: 410,
      baseX: 2035,
      baseY: 410,
      radius: 24,
      interactRadius: 88,
      patrolIdx: 0,
      patrolTimer: 0,
      patrolPoints: [
        { x: 1965, y: 390 },
        { x: 2135, y: 420 },
        { x: 2070, y: 475 },
        { x: 1935, y: 445 },
      ],
      missionAction: { id: 'permafrost', label: '영구동토층 토양 코어 시추 시작!' },
      lines: [
        '콩콩! 난 겨울엔 하얗고 여름엔 갈색 털로 변하는 [[북극여우]]야!',
        '상단에서 [[겨울 극야·오로라]]를 선택하면 [[하얀 내 모습]]과 실제 겨울 사진도 만날 수 있어!',
        '툰드라 땅 아래엔 수천 년간 얼어 있는 [[영구동토층]]이 있어.',
        '땅이 녹아 나오는 [[메탄가스]] 수치를 드릴로 시추해 측정해 볼래?',
      ],
    },
    {
      id: 'saxifrage',
      name: '자주범의귀 보라미',
      tagColor: '#9C73C9',
      portrait: 'saxifrage',
      photoId: 'saxifrage',
      voicePitch: 610,
      x: 2045,
      y: 265,
      baseX: 2045,
      baseY: 265,
      radius: 22,
      interactRadius: 82,
      plantKey: 'saxifrage',
      missionAction: { id: 'scan_saxifrage', label: '🔍 방형구·확대경 비파괴 스캔 열기' },
      lines: [
        '나는 북극 툰드라에 가장 먼저 피어나는 보라색 꽃 [[자주범의귀]]야.',
        '방석처럼 모여 [[체온 유지]]를 하고, 절대 [[뽑지 않고]] 관찰해 줘!',
      ],
    },
    {
      id: 'willow',
      name: '북극버들 버들이',
      tagColor: '#7EA167',
      portrait: 'willow',
      photoId: 'willow',
      voicePitch: 570,
      x: 2215,
      y: 300,
      baseX: 2215,
      baseY: 300,
      radius: 24,
      interactRadius: 82,
      plantKey: 'willow',
      missionAction: { id: 'scan_willow', label: '🔍 방형구·확대경 비파괴 스캔 열기' },
      lines: [
        '작은 풀 같지만 나는 세계에서 가장 작은 나무인 [[북극버들]]이야!',
        '강풍을 피해 옆으로 자라고, [[솜털]]로 패딩처럼 추위를 견뎌.',
      ],
    },
    {
      id: 'lichen',
      name: '지의류 이끼바위',
      tagColor: '#8B9A63',
      portrait: 'lichen',
      photoId: 'lichen',
      voicePitch: 510,
      x: 1930,
      y: 305,
      baseX: 1930,
      baseY: 305,
      radius: 24,
      interactRadius: 82,
      plantKey: 'lichen',
      missionAction: { id: 'scan_lichen', label: '🔍 방형구·확대경 비파괴 스캔 열기' },
      lines: [
        '바위에 붙은 나는 균류와 조류가 함께 살아가는 [[지의류]]야.',
        '흙 없는 돌 위에서도 자라며, 겨울엔 [[순록의 먹이]]가 되어 줘!',
      ],
    },
    {
      id: 'seal',
      name: '고리무늬물범 동글이',
      tagColor: '#4E8DAA',
      portrait: 'seal',
      photoId: 'seal',
      voicePitch: 480,
      x: 2155,
      y: 775,
      baseX: 2155,
      baseY: 775,
      radius: 38,
      interactRadius: 105,
      missionAction: { id: 'marine', label: '바닷속 채집망 조사 시작!' },
      lines: [
        '까꿍! 얼음 숨구멍으로 얼굴을 내민 [[고리무늬물범]] 동글이야.',
        '우리는 [[바다 얼음(해빙)]]에 숨구멍을 뚫어 숨 쉬고 사냥해.',
        '오른쪽 구멍에서 [[채집망]]을 조종해 생물들을 관찰·방생해 볼래?',
      ],
    },
    {
      id: 'bear',
      name: '북극곰 우람이 (안전 관찰)',
      tagColor: '#699BB8',
      portrait: 'bear',
      photoId: 'bear',
      voicePitch: 250,
      x: 2470,
      y: 485,
      baseX: 2470,
      baseY: 485,
      radius: 38,
      interactRadius: 295,
      dangerRadius: 152,
      missionAction: { id: 'bearWatch', label: '망원경으로 초점 맞춰 촬영하기!' },
      lines: [
        '안전 거리 [[100m 밖]]에서 지켜봐 줘서 고마워, 난 [[북극곰]]이야.',
        '내 털은 사실 [[투명한 관]]이라 빛을 반사해 하얗게 보이고, 속 피부는 [[검은색]]이지!',
        '멀리서 [[망원경 초점]]을 맞춰 우리 가족을 안전하게 촬영해 봐!',
      ],
    },
    {
      id: 'araonSign',
      name: '아라온호 안내판',
      tagColor: '#D66558',
      portrait: 'araon',
      photoId: 'araon',
      voicePitch: 420,
      x: 458,
      y: 446,
      baseX: 458,
      baseY: 446,
      radius: 18,
      interactRadius: 72,
      lines: [
        '🚢 대한민국 최초의 쇄빙연구선 [[아라온호]]예요! (2030년엔 [[차세대 쇄빙연구선]]도 합류해요!)',
        '[[척치해·동시베리아해]] 같은 북극해 해빙을 깨며 바다와 기후를 연구하죠.',
        '이곳 [[뉘올레순(니알슨)]]은 따뜻한 해류 덕분에 여름에 바다가 얼지 않는 연구 항구예요!',
      ],
    },
    // --- Interactive Research Spots on the Map ---
    {
      id: 'drillSpot',
      name: '빙하 코어 시추 지점',
      tagColor: '#5B9BC7',
      portrait: 'iceCore',
      voicePitch: 440,
      x: 2320,
      y: 315,
      baseX: 2320,
      baseY: 315,
      radius: 24,
      interactRadius: 82,
      isSpot: true,
      missionId: 'iceCore',
      lines: [],
    },
    {
      id: 'marineSpot',
      name: '해양 생물 채집 구멍',
      tagColor: '#4E8DAA',
      portrait: 'krill',
      voicePitch: 460,
      x: 2265,
      y: 780,
      baseX: 2265,
      baseY: 780,
      radius: 28,
      interactRadius: 86,
      isSpot: true,
      missionId: 'marine',
      lines: [],
    },
    {
      id: 'soilSpot',
      name: '영구동토층 코어 시추 지점',
      tagColor: '#8CA36A',
      portrait: 'permafrost',
      voicePitch: 430,
      x: 2120,
      y: 345,
      baseX: 2120,
      baseY: 345,
      radius: 22,
      interactRadius: 80,
      isSpot: true,
      missionId: 'permafrost',
      lines: [],
    },
    {
      id: 'dasanDoor',
      name: '다산과학기지 출입문',
      tagColor: '#D95D4E',
      portrait: 'captain',
      voicePitch: 340,
      x: 1344,
      y: 342,
      baseX: 1344,
      baseY: 342,
      radius: 22,
      interactRadius: 70,
      isDoor: true,
      lines: [],
    },
    {
      id: 'radioSign',
      name: '전파 정숙 구역 안내판',
      tagColor: '#45657E',
      portrait: 'radioSign',
      voicePitch: 420,
      x: 955,
      y: 415,
      baseX: 955,
      baseY: 415,
      radius: 20,
      interactRadius: 76,
      indoorItemKey: 'radioSign',
      lines: [
        '📡 “북위 78° 55′ [[라디오 사일런스(Radio Silence)]] · Wi-Fi/BT OFF!” 안내판이에요.',
        '옆의 [[VLBI 전파망원경]]이 먼 우주 [[퀘이사 신호]](아주 먼 은하 중심의 거대 블랙홀 주변에서 나오는 아주 밝은 전파)를 받아 지구의 움직임과 기후변화를 재거든요!',
        '✅ 전파 정숙 수칙을 확인했어요! 이제 오른쪽 [[VLBI 전파망원경]]으로 가 관측 미션을 진행해 보세요!',
      ],
    },
    {
      id: 'patternedGround',
      name: '툰드라 구조토 (다각형 돌무늬)',
      tagColor: '#8B9A63',
      portrait: 'patternedGround',
      photoId: 'patternedGround',
      voicePitch: 440,
      x: 1965,
      y: 505,
      baseX: 1965,
      baseY: 505,
      radius: 28,
      interactRadius: 82,
      phenomenonKey: 'patternedGround',
      lines: [
        '🔷 돌들이 벌집처럼 다각형 무늬를 이룬 이걸 [[구조토]]라고 불러요.',
        '[[빙하]]가 흙·돌을 나른 땅이 얼고 녹기를 반복하며 돌들이 밀려나 생긴 무늬랍니다! 초상화를 눌러 실제 스발바르 구조토 사진도 확인해 봐요!',
      ],
    },
    {
      id: 'polarTentOrange',
      name: '극지 야영 돔 텐트 (주황)',
      tagColor: '#E07D42',
      portrait: 'domeTent',
      photoId: 'polarTent',
      voicePitch: 420,
      x: 1585,
      y: 295,
      baseX: 1585,
      baseY: 295,
      radius: 42,
      interactRadius: 96,
      missionAction: { id: 'photo_polarTent', label: '📸 실제 북극 야영 텐트 사진 보기' },
      lines: [
        '⛺ 이건 눈밭에서도 눈에 잘 띄는 주황빛 [[극지 야영 돔 텐트]]예요!',
        '둥근 반구형 지붕이라 강한 북극 바람도 버티는 [[임시 캠프]]랍니다.',
      ],
    },
    {
      id: 'polarTentYellow',
      name: '극지 야영 돔 텐트 (노랑)',
      tagColor: '#C99E3D',
      portrait: 'domeTent',
      photoId: 'polarTent',
      voicePitch: 430,
      x: 1690,
      y: 365,
      baseX: 1690,
      baseY: 365,
      radius: 38,
      interactRadius: 94,
      missionAction: { id: 'photo_polarTent', label: '📸 실제 북극 야영 텐트 사진 보기' },
      lines: [
        '⛺ 노란 돔 텐트 안엔 두꺼운 침낭·보온 매트·비상 식량이 들어 있어요! 초상화를 눌러 실제 사진도 보세요.',
      ],
    },
    {
      id: 'snowmobileSpot',
      name: '스노우모빌 (극지 설상차)',
      tagColor: '#E07D42',
      portrait: 'snowmobile',
      photoId: 'snowmobile',
      voicePitch: 360,
      x: 1568,
      y: 472,
      baseX: 1568,
      baseY: 472,
      radius: 38,
      interactRadius: 94,
      missionAction: { id: 'photo_snowmobile', label: '📸 실제 스발바르 스노우모빌 사진 보기' },
      lines: [
        '🛷 썰매처럼 보이지만 눈 위를 달리는 극지 설상차 [[스노우모빌]]이에요!',
        '앞쪽 [[스키 날]]과 아래 [[무한궤도 벨트]] 덕분에 눈밭도 미끄러지지 않고 달린답니다!',
      ],
    },
    {
      id: 'vlbiDish',
      name: '브랜달 VLBI 전파망원경',
      tagColor: '#45657E',
      portrait: 'vlbiDish',
      voicePitch: 450,
      x: 1125,
      y: 392,
      baseX: 1125,
      baseY: 392,
      radius: 26,
      interactRadius: 84,
      isSpot: true,
      missionId: 'vlbiObservatory',
      lines: [],
    },
    {
      id: 'radiosondeSpot',
      name: '기상 풍선 라디오존데 발사대',
      tagColor: '#4E8DAA',
      portrait: 'radiosonde',
      voicePitch: 480,
      x: 1395,
      y: 445,
      baseX: 1395,
      baseY: 445,
      radius: 22,
      interactRadius: 80,
      isSpot: true,
      missionId: 'radiosondeLaunch',
      lines: [],
    },
    {
      id: 'triopsPool',
      name: '툰드라 물웅덩이 · 트리옵스',
      tagColor: '#5697B8',
      portrait: 'triops',
      voicePitch: 520,
      x: 1845,
      y: 585,
      baseX: 1845,
      baseY: 585,
      radius: 26,
      interactRadius: 84,
      isSpot: true,
      missionId: 'triopsInspect',
      lines: [],
    },
    {
      id: 'fossilStream',
      name: '적철석 붉은 강 & 고대 화석 지대',
      tagColor: '#B85842',
      portrait: 'fossilStream',
      voicePitch: 420,
      x: 2145,
      y: 575,
      baseX: 2145,
      baseY: 575,
      radius: 28,
      interactRadius: 86,
      isSpot: true,
      missionId: 'fossilInspect',
      lines: [],
    },
    {
      id: 'reindeer',
      name: '스발바르 순록 별이',
      tagColor: '#9C7B56',
      portrait: 'reindeer',
      photoId: 'reindeer',
      voicePitch: 410,
      x: 1875,
      y: 415,
      baseX: 1875,
      baseY: 415,
      radius: 26,
      interactRadius: 86,
      patrolIdx: 0,
      patrolTimer: 0,
      patrolSpeed: 38,
      patrolPoints: [
        { x: 1865, y: 395 },
        { x: 1995, y: 435 },
        { x: 1895, y: 475 },
      ],
      dasanJuniorKey: 'reindeer',
      lines: [
        '음메~ 안녕! 나는 스발바르 툰드라를 누비는 작은 야생 [[스발바르 순록]]이야.',
        '나도 북극여우처럼 여름엔 [[갈색 털]], 겨울엔 [[하얀 털]]로 갈아입어!',
        '눈이 많이 쌓인 겨울엔 발굽으로 눈을 파헤쳐 바위 위 [[지의류]]를 뜯어 먹고 버틴단다!',
      ],
    },
  ];

  // =========================================================
  // 4B. INDOOR DASAN STATION (1F LAB & 2F SUPPORT ROOM)
  // =========================================================
  const INDOOR_WORLD_W = 1160;
  const INDOOR_WORLD_H = 770;

  const INDOOR_SOLIDS = [
    { x: 170, y: 452, w: 96, h: 74 },  // 1F -80C Freezer
    { x: 346, y: 452, w: 120, h: 68 }, // 1F Safety Gear Rack
    { x: 545, y: 494, w: 140, h: 70 }, // 1F Microscope Bench
    { x: 755, y: 494, w: 136, h: 70 }, // 1F Greenhouse Gas Bench
    { x: 635, y: 192, w: 140, h: 66 }, // 2F Satellite Monitor Desk
    { x: 494, y: 198, w: 76, h: 48 },  // 2F Bedroom Bed under window
    { x: 168, y: 198, w: 108, h: 62 }, // 2F Cozy Sofa
  ];

  const INDOOR_OBJECTS = [
    {
      id: 'freezer',
      name: '초저온 냉동고 (-80℃)',
      tagColor: '#4E8DAA',
      portrait: 'freezer',
      photoId: 'freezer',
      voicePitch: 410,
      x: 218,
      y: 534,
      baseX: 218,
      baseY: 534,
      radius: 26,
      interactRadius: 78,
      indoorItemKey: 'freezer',
      missionAction: { id: 'freezerPhoto', label: '📸 실제 초저온 냉동고·시료 사진 보기' },
      lines: [
        '❄️ 영하 80℃까지 내려가는 [[초저온 냉동고]]예요!',
        '채집한 바닷물·빙하 시료를 [[원래 성분]] 그대로 보관해 한국으로 보낸답니다.',
      ],
    },
    {
      id: 'safetyGear',
      name: '극지 안전 장비 거치대',
      tagColor: '#D95D4E',
      portrait: 'safetyGear',
      photoId: 'gearParka',
      voicePitch: 360,
      x: 406,
      y: 528,
      baseX: 406,
      baseY: 528,
      radius: 26,
      interactRadius: 78,
      indoorItemKey: 'safetyGear',
      missionAction: { id: 'gearGallery', label: '🧥 극지 안전 장비 4종 실제 사진 보기' },
      lines: [
        '🧥 붉은 극지 방한 파카, [[아이젠]], 방한 장갑, [[플레어 건(신호탄)]]이 걸려 있어요!',
        '강풍과 미끄러운 빙하, 북극곰으로부터 대원을 지키는 [[필수 안전 장비]]예요!',
      ],
    },
    {
      id: 'microscopeBench',
      name: '실체 현미경 분석대 (미션 A)',
      tagColor: '#5697B8',
      portrait: 'microscope',
      voicePitch: 470,
      x: 615,
      y: 572,
      baseX: 615,
      baseY: 572,
      radius: 28,
      interactRadius: 84,
      isSpot: true,
      missionId: 'microscope',
      lines: [],
    },
    {
      id: 'gasAnalyzerBench',
      name: '빙하 코어 온실가스 분석대 (미션 B)',
      tagColor: '#7EA167',
      portrait: 'gasAnalyzer',
      voicePitch: 450,
      x: 822,
      y: 572,
      baseX: 822,
      baseY: 572,
      radius: 28,
      interactRadius: 84,
      isSpot: true,
      missionId: 'gasGraph',
      lines: [],
    },
    {
      id: 'dualClock',
      name: '서울 · 스발바르 듀얼 벽시계',
      tagColor: '#B8894D',
      portrait: 'dualClock',
      voicePitch: 440,
      x: 382,
      y: 215,
      baseX: 382,
      baseY: 215,
      radius: 24,
      interactRadius: 84,
      indoorItemKey: 'dualClock',
      dynamicClock: true,
      lines: [],
    },
    {
      id: 'bedroomWindow',
      name: '2층 침실 창문 (암막 커튼)',
      tagColor: '#C77A4E',
      portrait: 'midnightSun',
      voicePitch: 450,
      x: 532,
      y: 222,
      baseX: 532,
      baseY: 222,
      radius: 26,
      interactRadius: 88,
      isSpot: true,
      missionId: 'curtainQuiz',
      lines: [],
    },
    {
      id: 'seaIceMonitor',
      name: '북극해 해빙 위성 지도 모니터',
      tagColor: '#4E8DAA',
      portrait: 'seaIceMonitor',
      photoId: 'seaIce1980',
      voicePitch: 430,
      x: 705,
      y: 266,
      baseX: 705,
      baseY: 266,
      radius: 26,
      interactRadius: 86,
      indoorItemKey: 'seaIceMonitor',
      isSpot: true,
      missionId: 'seaIceViewer',
      lines: [],
    },
    {
      id: 'rooftopDome',
      name: '옥상 관측 돔 (전천카메라)',
      tagColor: '#4C3F78',
      portrait: 'auroraDome',
      voicePitch: 480,
      x: 855,
      y: 215,
      baseX: 855,
      baseY: 215,
      radius: 24,
      interactRadius: 82,
      isSpot: true,
      missionId: 'auroraQuiz',
      lines: [],
    },
    {
      id: 'exitDoor',
      name: '기지 출입문 (밖으로 나가기)',
      tagColor: '#D95D4E',
      portrait: 'captain',
      voicePitch: 340,
      x: 560,
      y: 695,
      baseX: 560,
      baseY: 695,
      radius: 24,
      interactRadius: 72,
      isExitDoor: true,
      lines: [],
    },
  ];

  // =========================================================
  // 5. COLLISION & WALKABLE MAP HELPERS
  // =========================================================
  const SOLID_BOXES = [
    { x: 965, y: 205, w: 225, h: 125 },   // Red Container Lab
    { x: 1215, y: 175, w: 260, h: 150 },  // 2-Story Red-White Dasan Station
    { x: 936, y: 399, w: 38, h: 24 },     // Wi-Fi/BT OFF Signpost (swapped to 955, 415)
    { x: 1520, y: 448, w: 98, h: 52 },    // Snowmobile
    { x: 518, y: 424, w: 72, h: 48 },     // Pier crates
    { x: 642, y: 432, w: 32, h: 24 },     // Signpost 1
    { x: 1758, y: 448, w: 32, h: 24 },    // Signpost 2
  ];

  const SOLID_CIRCLES = [
    { x: 1585, y: 292, r: 42 }, // Orange Dome Tent
    { x: 1690, y: 362, r: 38 }, // Yellow Dome Tent
    { x: 1495, y: 380, r: 22 }, // Snowman
    { x: 1125, y: 385, r: 22 }, // Brandal VLBI Dish Base (swapped to 1125, 392)
    { x: 1395, y: 440, r: 16 }, // Radiosonde Launch Pad
    { x: 1890, y: 248, r: 28 }, // Tundra boulder
    { x: 2325, y: 228, r: 32 }, // Tundra boulder
    { x: 2155, y: 775, r: 40 }, // Seal breathing hole rim
    { x: 2265, y: 780, r: 28 }, // Marine sampling hole rim
    { x: 2470, y: 485, r: 42 }, // Polar bear core
  ];

  function isIndoorWalkablePoint(x, y) {
    // 1F Lab floor
    if (x >= 140 && x <= 1020 && y >= 445 && y <= 705) return true;
    // Wooden staircase connecting 1F & 2F
    if (x >= 912 && x <= 1020 && y >= 195 && y <= 460) return true;
    // 2F Support & Living floor
    if (x >= 140 && x <= 1020 && y >= 195 && y <= 355) return true;
    return false;
  }

  function isWalkablePoint(x, y) {
    if (y < 168 || y > 965) return false;
    if (x < 340 || x > 2565) return false;

    if (x < 525) {
      const onPier = x >= 342 && x <= 530 && y >= 438 && y <= 612;
      if (!onPier) return false;
    }

    if (x < 1875 && y > 825) return false;

    if (x >= 1875 && y > 670) {
      const onSeaIce = x >= 1935 && x <= 2420 && y <= 925;
      if (!onSeaIce) return false;
    }

    if (x > 2460 && y < 310) return false;
    if (x > 2550 && y < 690) return false;
    if (x > 2435 && y > 685) return false;

    return true;
  }

  function resolveCollisions(entity, nextX, nextY) {
    const isIndoor = state.mode === 'indoor';
    const walkableFn = isIndoor ? isIndoorWalkablePoint : isWalkablePoint;
    const boxes = isIndoor ? INDOOR_SOLIDS : SOLID_BOXES;
    const circles = isIndoor ? [] : SOLID_CIRCLES;

    let x = nextX;
    let y = nextY;

    if (!walkableFn(x, entity.y)) x = entity.x;
    if (!walkableFn(x, y)) y = entity.y;
    if (!walkableFn(x, y)) {
      x = entity.x;
      y = entity.y;
    }

    const pr = entity.radius;
    for (const b of boxes) {
      const closestX = Math.max(b.x, Math.min(x, b.x + b.w));
      const closestY = Math.max(b.y, Math.min(y, b.y + b.h));
      const dx = x - closestX;
      const dy = y - closestY;
      const distSq = dx * dx + dy * dy;
      if (distSq < pr * pr) {
        const dist = Math.sqrt(distSq) || 0.001;
        const overlap = pr - dist;
        x += (dx / dist) * overlap;
        y += (dy / dist) * overlap;
      }
    }

    for (const c of circles) {
      const minD = pr + c.r;
      const dx = x - c.x;
      const dy = y - c.y;
      const distSq = dx * dx + dy * dy;
      if (distSq < minD * minD) {
        const dist = Math.sqrt(distSq) || 0.001;
        const overlap = minD - dist;
        x += (dx / dist) * overlap;
        y += (dy / dist) * overlap;
      }
    }

    if (!walkableFn(x, y)) return { x: entity.x, y: entity.y };
    return { x, y };
  }

  // =========================================================
  // 6. GAME STATE & DOM ELEMENTS
  // =========================================================
  const canvas = document.getElementById('gameCanvas');
  let world3d = null;
  if (typeof window.ArcticWorld3D === 'function') {
    try {
      world3d = new window.ArcticWorld3D(canvas);
    } catch (err) {
      console.warn('WebGL 3D unavailable, using 2D fallback:', err);
      world3d = null;
    }
  }
  const ctx = world3d ? null : canvas.getContext('2d');

  const ui = {
    hudTop: document.getElementById('hud-top'),
    missionStrip: document.getElementById('missionStrip'),
    controlsBar: document.getElementById('controlsBar'),
    prologueOverlay: document.getElementById('prologueOverlay'),
    prologueCounter: document.getElementById('prologueCounter'),
    prologuePips: Array.from(document.querySelectorAll('#prologuePips .intro-pip')),
    prologueTtsBtn: document.getElementById('prologueTtsBtn'),
    prologueSkipBtn: document.getElementById('prologueSkipBtn'),
    prologueStage: document.getElementById('prologueStage'),
    introOverlay: document.getElementById('introOverlay'),
    introCounter: document.getElementById('introCounter'),
    introPips: Array.from(document.querySelectorAll('#introPips .intro-pip')),
    introSkipBtn: document.getElementById('introSkipBtn'),
    introCallout: document.getElementById('introCallout'),
    introLeftBtn: document.getElementById('introLeftBtn'),
    introRamBtn: document.getElementById('introRamBtn'),
    introRightBtn: document.getElementById('introRightBtn'),
    zoneName: document.getElementById('zoneName'),
    zoneShortcuts: document.getElementById('zoneShortcuts'),
    exitIndoorBtn: document.getElementById('exitIndoorBtn'),
    seasonControls: document.getElementById('seasonControls'),
    arcticClockPill: document.getElementById('arcticClockPill'),
    seasonPills: Array.from(document.querySelectorAll('.season-pill')),
    zonePills: Array.from(document.querySelectorAll('.zone-pill')),
    missionStripList: document.getElementById('missionStripList'),
    indoorMissionStrip: document.getElementById('indoorMissionStrip'),
    indoorMissionCount: document.getElementById('indoorMissionCount'),
    indoorMissionList: document.getElementById('indoorMissionList'),
    zoneBanner: document.getElementById('zoneBanner'),
    zoneBannerSub: document.getElementById('zoneBannerSub'),
    zoneBannerTitle: document.getElementById('zoneBannerTitle'),
    interactPrompt: document.getElementById('interactPrompt'),
    interactLabel: document.getElementById('interactLabel'),
    dialogueOverlay: document.getElementById('dialogueOverlay'),
    dialogueBox: document.getElementById('dialogueBox'),
    speakerTag: document.getElementById('speakerTag'),
    portraitFrame: document.getElementById('portraitFrame'),
    dialogueText: document.getElementById('dialogueText'),
    dialogueSpeakBtn: document.getElementById('dialogueSpeakBtn'),
    dialogueActionBtn: document.getElementById('dialogueActionBtn'),
    pageIndicator: document.getElementById('pageIndicator'),
    nextArrow: document.getElementById('nextArrow'),
    dialogueHint: document.getElementById('dialogueHint'),
    progressCount: document.getElementById('progressCount'),
    journalBtn: document.getElementById('journalBtn'),
    journalModal: document.getElementById('journalModal'),
    closeJournalBtn: document.getElementById('closeJournalBtn'),
    journalContent: document.getElementById('journalContent'),
    encDetailView: document.getElementById('encDetailView'),
    openCertificateBtn: document.getElementById('openCertificateBtn'),
    hudCertificateBtn: document.getElementById('hudCertificateBtn'),
    journalProgressText: document.getElementById('journalProgressText'),
    journalProgressBar: document.getElementById('journalProgressBar'),
    encTabs: Array.from(document.querySelectorAll('.enc-tab')),
    minigameModal: document.getElementById('minigameModal'),
    closeMinigameBtn: document.getElementById('closeMinigameBtn'),
    mgKicker: document.getElementById('mgKicker'),
    mgTitle: document.getElementById('mgTitle'),
    mgSubtitle: document.getElementById('mgSubtitle'),
    mgStage: document.getElementById('mgStage'),
    soundBtn: document.getElementById('soundBtn'),
    ttsBtn: document.getElementById('ttsBtn'),
    camYawLeftBtn: document.getElementById('camYawLeftBtn'),
    camYawRightBtn: document.getElementById('camYawRightBtn'),
    camResetBtn: document.getElementById('camResetBtn'),
    camZoomInBtn: document.getElementById('camZoomInBtn'),
    camZoomOutBtn: document.getElementById('camZoomOutBtn'),
    soundOnIcon: document.getElementById('soundOnIcon'),
    soundOffIcon: document.getElementById('soundOffIcon'),
    helpBtn: document.getElementById('helpBtn'),
    welcomeModal: document.getElementById('welcomeModal'),
    welcomeSvgBox: document.getElementById('welcomeSvgBox'),
    startBtn: document.getElementById('startBtn'),
    completeModal: document.getElementById('completeModal'),
    studentNameInput: document.getElementById('studentNameInput'),
    studentPledgeInput: document.getElementById('studentPledgeInput'),
    pledgePreviewText: document.getElementById('pledgePreviewText'),
    endingPhotoAlbum: document.getElementById('endingPhotoAlbum'),
    printCertificateBtn: document.getElementById('printCertificateBtn'),
    openJournalFromComplete: document.getElementById('openJournalFromComplete'),
    continueExploreBtn: document.getElementById('continueExploreBtn'),
  };

  ui.welcomeSvgBox.innerHTML = PORTRAITS.player;

  const state = {
    started: false,
    mode: 'welcome', // 'welcome' | 'prologue' | 'intro' | 'explore' | 'indoor'
    indoorFloor: 1,
    season: 'normal', // 'normal' | 'midnightSun' | 'polarNight'
    time: 0,
    currentZoneId: 0,
    activeEncTab: 'missions',
    celebratedComplete: false,
    prologueCards: {
      arcticDef: false,
      arcticCircle: false,
      arcticRoute: false,
    },
    phenomena: {
      midnightSun: false,
      polarNight: false,
      aurora: false,
      calving: false,
      diamondDust: false,
      patternedGround: false,
    },
    fieldEvents: {
      calvingTimer: 2.2,
      calvingShake: 0,
      calvingShards: [],
      diamondTimer: 0,
      diamondParticles: [],
    },
    intro: {
      shipX: 0,
      shipTilt: 0,
      ramTimer: 0,
      shakeTimer: 0,
      breaksDone: 0,
      arriving: false,
      arriveTimer: 0,
      scrollY: 0,
      steerDir: 0,
      floes: [],
      barriers: [],
      shards: [],
      splashes: [],
    },
    research: {
      iceCore: { done: false, drilled: false, topChecked: false, bottomChecked: false },
      marine: { done: false, caught: { cod: false, krill: false, plankton: false }, released: false },
      permafrost: { done: false, soilDepth: 0, methaneMeasured: false },
      tundraPlants: {
        done: false,
        plants: { saxifrage: false, willow: false, lichen: false },
      },
      bearWatch: { done: false },
      microscope: { done: false, focused: false, collected: [false, false, false, false] },
      gasGraph: {
        done: false,
        thawed: false,
        vacuumSteps: 0,
        iceMelted: false,
        meltProgress: 0,
        captured: { co2: false, ch4: false, dust: false },
        matched: { preIndustrial: false, present: false },
      },
      indoorItems: {
        radioSign: false,
        freezer: false,
        safetyGear: false,
        dualClock: false,
        seaIceMonitor: false,
      },
      dasanJunior: {
        vlbi: false,
        radiosonde: false,
        triops: false,
        fossilStream: false,
        reindeer: false,
      },
    },
    keys: new Set(),
    clickTarget: null,
    clickRipple: null,
    footprints: [],
    snowflakes: [],
    nearestNpc: null,
    bearAlertCooldown: 0,
    knockback: null,
    playerEmote: null,
    minigameCleanup: null,
    camera: { x: 200, y: 80, viewW: 1280, viewH: 720, scale: 1 },
    dialogue: {
      active: false,
      npc: null,
      pages: [],
      pageIdx: 0,
      charIdx: 0,
      typingTimer: 0,
      readyDelay: 0,
      spokenPageIdx: -1,
      isAlert: false,
      voicePitch: 440,
      action: null,
    },
  };

  const player = {
    x: 615,
    y: 525,
    radius: 17,
    speed: 235,
    dir: 'down',
    facingAngle: 0,
    moving: false,
    walkCycle: 0,
    footTimer: 0,
    blinkTimer: 2.5,
  };

  for (let i = 0; i < 60; i++) {
    state.snowflakes.push({
      x: Math.random() * 1800,
      y: Math.random() * 1000,
      r: 1.5 + Math.random() * 2.4,
      speedY: 18 + Math.random() * 24,
      speedX: -8 + Math.random() * 16,
      phase: Math.random() * Math.PI * 2,
    });
  }

  for (let i = 0; i < 42; i++) {
    state.fieldEvents.diamondParticles.push({
      x: Math.random() * 1800,
      y: Math.random() * 1000,
      size: 3 + Math.random() * 5,
      phase: Math.random() * Math.PI * 2,
      speedY: 7 + Math.random() * 12,
    });
  }

  // =========================================================
  // 7. MISSION PROGRESS & ENCYCLOPEDIA LOGIC
  // =========================================================
  function getCompletedMissionCount() {
    const r = state.research;
    return [
      r.iceCore.done,
      r.marine.done,
      r.permafrost.done,
      r.tundraPlants.done,
      r.bearWatch.done,
      r.microscope.done,
      r.gasGraph.done,
    ].filter(Boolean).length;
  }

  function checkTundraPlantsCompletion() {
    const p = state.research.tundraPlants.plants;
    if (p.saxifrage && p.willow && p.lichen) {
      if (!state.research.tundraPlants.done) {
        state.research.tundraPlants.done = true;
        sound.playChime();
        refreshAllProgressUI();
      }
    }
  }

  function completeMission(missionId) {
    if (!state.research[missionId].done) {
      state.research[missionId].done = true;
      sound.playChime();
      refreshAllProgressUI();
    }
  }

  function getCompletedQuizCount() {
    return (state.phenomena.midnightSun ? 1 : 0) + (state.phenomena.aurora ? 1 : 0);
  }

  function renderRealPhotoHtml(photoItem) {
    const searchUrl = `https://www.google.com/search?tbm=isch&q=${encodeURIComponent(photoItem.searchQuery)}`;
    return `
      <div class="real-photo-wrap">
        <img class="real-photo-img" src="${photoItem.photoUrl}" alt="${photoItem.title} 실제 북극 사진" loading="lazy" referrerpolicy="no-referrer" />
        <div class="photo-fallback-box hidden">
          ${PORTRAITS[photoItem.portrait] || PORTRAITS.araon}
          <div class="photo-fallback-msg">학교 방화벽 또는 오프라인 환경에서는<br/>외부 사진 대신 고증 일러스트가 표시돼요.</div>
          <a class="google-search-btn" href="${searchUrl}" target="_blank" rel="noopener noreferrer">
            🔍 구글 이미지에서 실제 모습 검색하기
          </a>
        </div>
      </div>
    `;
  }

  function attachPhotoFallbacks(rootEl) {
    rootEl.querySelectorAll('img.real-photo-img').forEach((img) => {
      img.addEventListener('error', () => {
        img.style.display = 'none';
        const fallback = img.parentElement.querySelector('.photo-fallback-box');
        if (fallback) fallback.classList.remove('hidden');
      });
    });
  }

  function updatePledgePreview() {
    const name = ui.studentNameInput.value.trim() || '멋진 북극 탐험가';
    const pledge = ui.studentPledgeInput.value.trim() || '플라스틱을 줄이고 에너지를 아껴서 북극 친구들의 얼음을 지킬게요!';
    ui.pledgePreviewText.textContent = `🏅 탐험가 [${name}]의 약속: “${pledge}”`;
  }

  function openEndingModal() {
    ui.endingPhotoAlbum.innerHTML = REAL_ARCTIC_PHOTOS.map((raw) => {
      const p = getPhotoById(raw.id) || raw;
      return `
      <div class="album-card">
        <div class="album-card-head">
          <div class="album-mini-illu">${PORTRAITS[p.portrait]}</div>
          <div>
            <div class="album-card-title">${p.title}</div>
            <div style="font-size:0.71rem;color:#6E828C;font-weight:700;">${p.sub}</div>
          </div>
        </div>
        ${renderRealPhotoHtml(p)}
        <p class="album-card-caption">${p.caption}</p>
      </div>
    `;
    }).join('');
    attachPhotoFallbacks(ui.endingPhotoAlbum);
    updatePledgePreview();
    ui.completeModal.classList.remove('hidden');
  }

  function openEncDetail(photoId) {
    const p = getPhotoById(photoId) || REAL_ARCTIC_PHOTOS[0];
    const searchUrl = `https://www.google.com/search?tbm=isch&q=${encodeURIComponent(p.searchQuery)}`;
    ui.journalContent.classList.add('hidden');
    ui.encDetailView.classList.remove('hidden');
    ui.encDetailView.innerHTML = `
      <div class="enc-detail-top">
        <div>
          <h3 style="font-family:var(--font-display);font-size:1.25rem;color:#49453B;">${p.title}</h3>
          <span style="font-size:0.8rem;color:#6A808B;font-weight:700;">${p.sub}</span>
        </div>
        <button type="button" id="backToEncListBtn" class="secondary-cta">← 도감 목록으로 돌아가기</button>
      </div>
      <div class="compare-split">
        <div class="compare-box">
          <span class="compare-label">🎨 게임 속 귀여운 일러스트</span>
          <div class="compare-illu-stage">${PORTRAITS[p.portrait]}</div>
          <span style="font-size:0.78rem;color:#787266;">파스텔 동화풍 2.5D 캐릭터</span>
        </div>
        <div class="compare-box">
          <span class="compare-label">📸 실제 북극 현장 사진</span>
          ${renderRealPhotoHtml(p)}
          <div style="display:flex;align-items:center;justify-content:space-between;width:100%;gap:8px;flex-wrap:wrap;">
            <span style="font-size:0.72rem;color:#7A868C;">${p.sourceNote}</span>
            <a class="google-search-btn" href="${searchUrl}" target="_blank" rel="noopener noreferrer">🔍 구글 이미지 검색</a>
          </div>
        </div>
      </div>
      <div class="enc-detail-desc">
        <strong>🧑‍🔬 다산기지 연구원의 친절한 설명:</strong><br/>
        ${p.caption}
      </div>
    `;
    attachPhotoFallbacks(ui.encDetailView);
    document.getElementById('backToEncListBtn').addEventListener('click', () => {
      ui.encDetailView.classList.add('hidden');
      ui.journalContent.classList.remove('hidden');
    });
  }

  function refreshAllProgressUI() {
    const missionCount = getCompletedMissionCount();
    const quizCount = getCompletedQuizCount();
    const totalDone = missionCount + quizCount;
    ui.progressCount.textContent = `${missionCount} / 7 미션`;
    ui.journalProgressText.textContent = `${totalDone} / 9 완료 (미션 ${missionCount}/7 · 계절퀴즈 ${quizCount}/2)`;
    ui.journalProgressBar.style.width = `${(totalDone / 9) * 100}%`;

    const isAllComplete = totalDone === 9;
    if (ui.openCertificateBtn) {
      ui.openCertificateBtn.disabled = !isAllComplete;
      ui.openCertificateBtn.classList.toggle('unlocked', isAllComplete);
      ui.openCertificateBtn.textContent = isAllComplete
        ? '🎓 북극 수료증 & 실제 현장 사진 앨범 발급하기! 🎉'
        : `🔒 수료증 · 현장 사진 앨범 발급 (모든 연구 미션 7 + 계절 퀴즈 2 완료 시 해금 · 현재 ${totalDone} / 9)`;
    }
    if (ui.hudCertificateBtn) {
      ui.hudCertificateBtn.disabled = !isAllComplete;
      ui.hudCertificateBtn.classList.toggle('unlocked', isAllComplete);
      ui.hudCertificateBtn.textContent = isAllComplete
        ? '🎓 수료증 발급! 🎉'
        : `🔒 수료증 (${totalDone}/9)`;
    }

    // Update left compact mission strip (7 core missions + 5 outdoor field activities)
    ui.missionStripList.innerHTML = '';
    for (const m of MISSIONS) {
      const isDone = state.research[m.id].done;
      let statusText = isDone ? '완료! ✅' : '미완료';
      if (!isDone && m.id === 'permafrost') {
        const pf = state.research.permafrost;
        if (pf.soilDepth > 0) statusText = `${pf.soilDepth}/3층 시추`;
      } else if (!isDone && m.id === 'tundraPlants') {
        const pCount = Object.values(state.research.tundraPlants.plants).filter(Boolean).length;
        if (pCount > 0) statusText = `${pCount}/3 스캔`;
      } else if (!isDone && m.id === 'marine') {
        const cCount = Object.values(state.research.marine.caught).filter(Boolean).length;
        if (cCount > 0) statusText = `${cCount}/3 채집`;
      } else if (!isDone && m.id === 'microscope') {
        const mCount = state.research.microscope.collected.filter(Boolean).length;
        if (mCount > 0) statusText = `${mCount}/4 판독`;
      } else if (!isDone && m.id === 'gasGraph') {
        if (state.research.gasGraph.thawed) statusText = '해동 중';
      }

      const chip = document.createElement('div');
      chip.className = `mission-chip${isDone ? ' done' : ''}`;
      chip.title = `${m.title} 위치로 이동`;
      chip.innerHTML = `
        <span class="mission-chip-label">${m.title}</span>
        <span class="mission-chip-status">${statusText}</span>
      `;
      chip.addEventListener('click', () => {
        sound.unlock();
        if (!state.started) startGame();
        if (m.isIndoorMission) {
          if (state.mode !== 'indoor') enterDasanIndoor();
          const bench = INDOOR_OBJECTS.find((o) => o.missionId === m.id);
          if (bench) walkToIndoorObject(bench.id);
          return;
        }
        if (state.mode === 'indoor') exitDasanIndoor();
        walkOrJumpToSpot(m.spot);
      });
      ui.missionStripList.appendChild(chip);
    }

    const r = state.research;
    const outdoorExtras = [
      {
        label: '📡 전파 정숙 안내판',
        done: r.indoorItems.radioSign,
        status: r.indoorItems.radioSign ? '완료 ✅' : '미확인',
        spot: { x: 955, y: 415 },
      },
      {
        label: '🛰️ VLBI 전파망원경',
        done: r.dasanJunior.vlbi,
        status: r.dasanJunior.vlbi ? '완료 ✅' : r.indoorItems.radioSign ? '관측' : '안내판 먼저',
        spot: { x: 1125, y: 392 },
      },
      {
        label: '🎈 라디오존데 기상풍선',
        done: r.dasanJunior.radiosonde,
        status: r.dasanJunior.radiosonde ? '완료 ✅' : '미체험',
        spot: { x: 1395, y: 445 },
      },
      {
        label: '🦐 툰드라 트리옵스',
        done: r.dasanJunior.triops,
        status: r.dasanJunior.triops ? '완료 ✅' : '미체험',
        spot: { x: 1845, y: 585 },
      },
      {
        label: '⛰️ 적철석·고대 화석',
        done: r.dasanJunior.fossilStream,
        status: r.dasanJunior.fossilStream ? '완료 ✅' : '미체험',
        spot: { x: 2145, y: 575 },
      },
    ];
    const outdoorDoneCount = outdoorExtras.filter((t) => t.done).length;
    const subDiv = document.createElement('div');
    subDiv.className = 'mission-sub-divider';
    subDiv.textContent = `🌍 야외 현장 탐험 (${outdoorDoneCount} / ${outdoorExtras.length})`;
    ui.missionStripList.appendChild(subDiv);

    for (const ex of outdoorExtras) {
      const chip = document.createElement('div');
      chip.className = `mission-chip${ex.done ? ' done' : ''}`;
      chip.title = `${ex.label} 위치로 이동`;
      chip.innerHTML = `
        <span class="mission-chip-label">${ex.label}</span>
        <span class="mission-chip-status">${ex.status}</span>
      `;
      chip.addEventListener('click', () => {
        sound.unlock();
        if (!state.started) startGame();
        if (state.mode === 'indoor') exitDasanIndoor();
        walkOrJumpToSpot(ex.spot);
      });
      ui.missionStripList.appendChild(chip);
    }

    renderIndoorMissionStrip();
    syncMissionStripOffsets();

    if (totalDone === 9 && !state.celebratedComplete) {
      state.celebratedComplete = true;
      setTimeout(() => {
        if (ui.minigameModal.classList.contains('hidden')) {
          openEndingModal();
        }
      }, 400);
    }
  }

  function syncMissionStripOffsets() {
    if (!ui.hudTop) return;
    const rect = ui.hudTop.getBoundingClientRect();
    const topPx = Math.max(66, Math.round(rect.bottom + 8));
    if (ui.missionStrip) {
      ui.missionStrip.style.top = `${topPx}px`;
      ui.missionStrip.style.maxHeight = `calc(100vh - ${topPx + 54}px)`;
    }
    if (ui.indoorMissionStrip) {
      ui.indoorMissionStrip.style.top = `${topPx}px`;
      ui.indoorMissionStrip.style.maxHeight = `calc(100vh - ${topPx + 54}px)`;
    }
  }

  function walkToIndoorObject(objId) {
    if (state.dialogue.active) closeDialogue();
    if (state.mode !== 'indoor') enterDasanIndoor();
    const obj = INDOOR_OBJECTS.find((o) => o.id === objId);
    if (!obj) return;
    const targetFloor = obj.y < 405 ? 2 : 1;
    const currentFloor = player.y < 405 ? 2 : 1;
    if (targetFloor !== currentFloor) {
      player.x = 966;
      player.y = targetFloor === 2 ? 310 : 500;
      state.indoorFloor = targetFloor;
    }
    const stopY = obj.id === 'bedroomWindow' ? 272 : obj.y + 24;
    state.clickTarget = { x: obj.x, y: stopY, npcId: null };
    state.clickRipple = { x: obj.x, y: obj.y, age: 0 };
  }

  function renderIndoorMissionStrip() {
    if (!ui.indoorMissionList) return;
    const r = state.research;
    const tasks = [
      { objId: 'microscopeBench', label: '🔬 [1F] 현미경 미세플라스틱', done: r.microscope.done, status: r.microscope.done ? '완료 ✅' : '미션 6' },
      { objId: 'gasAnalyzerBench', label: '📊 [1F] 빙하 해동 온실가스', done: r.gasGraph.done, status: r.gasGraph.done ? '완료 ✅' : '미션 7' },
      { objId: 'freezer', label: '❄️ [1F] 초저온 냉동고(-80℃)', done: r.indoorItems.freezer, status: r.indoorItems.freezer ? '완료 ✅' : '실물 사진' },
      { objId: 'safetyGear', label: '🧥 [1F] 극지 안전 장비 4종', done: r.indoorItems.safetyGear, status: r.indoorItems.safetyGear ? '완료 ✅' : '실물 사진' },
      { objId: 'dualClock', label: '🕰️ [2F] 서울·스발바르 시계', done: r.indoorItems.dualClock, status: r.indoorItems.dualClock ? '완료 ✅' : '시차 체험' },
      { objId: 'seaIceMonitor', label: '🛰️ [2F] 북극해 해빙 위성 지도', done: r.indoorItems.seaIceMonitor, status: r.indoorItems.seaIceMonitor ? '완료 ✅' : '비교 뷰어' },
      { objId: 'bedroomWindow', label: '🪟 [2F] 여름 백야 암막 커튼', done: state.phenomena.midnightSun, status: state.phenomena.midnightSun ? '완료 ✅' : '백야 퀴즈' },
      { objId: 'rooftopDome', label: '🔭 [옥상] 오로라 전천카메라', done: state.phenomena.aurora, status: state.phenomena.aurora ? '완료 ✅' : '극야 퀴즈' },
    ];

    const doneCount = tasks.filter((t) => t.done).length;
    ui.indoorMissionCount.textContent = `${doneCount} / ${tasks.length}`;
    ui.indoorMissionList.innerHTML = '';

    for (const t of tasks) {
      const chip = document.createElement('div');
      chip.className = `mission-chip${t.done ? ' done' : ''}`;
      chip.title = `${t.label} 위치로 이동`;
      chip.innerHTML = `
        <span class="mission-chip-label">${t.label}</span>
        <span class="mission-chip-status">${t.status}</span>
      `;
      chip.addEventListener('click', () => {
        sound.unlock();
        walkToIndoorObject(t.objId);
      });
      ui.indoorMissionList.appendChild(chip);
    }
  }

  function walkOrJumpToSpot(spot) {
    if (state.dialogue.active) closeDialogue();
    if (player.x < 1750 && spot.x >= 1800) {
      teleportToZone(2);
    } else if (spot.x >= 850 && spot.x < 1750 && (player.x < 750 || player.x >= 1750)) {
      teleportToZone(1);
    }
    state.clickTarget = { x: spot.x - 45, y: spot.y + 30, npcId: null };
    state.clickRipple = { x: spot.x, y: spot.y, age: 0 };
  }

  function renderEncyclopedia() {
    const tab = state.activeEncTab;
    ui.encTabs.forEach((btn) => btn.classList.toggle('active', btn.dataset.tab === tab));
    ui.encDetailView.classList.add('hidden');
    ui.journalContent.classList.remove('hidden');

    if (tab === 'gallery') {
      ui.journalContent.innerHTML = `
        <div class="enc-grid">
          ${REAL_ARCTIC_PHOTOS.map((raw) => {
            const p = getPhotoById(raw.id) || raw;
            return `
            <div class="journal-entry">
              <div class="journal-entry-head">
                <div class="journal-thumb">${PORTRAITS[p.portrait]}</div>
                <div>
                  <div class="journal-entry-title">${p.title}</div>
                  <div class="journal-entry-zone">${p.sub}</div>
                </div>
              </div>
              ${renderRealPhotoHtml(p)}
              <p class="journal-entry-fact">${p.caption}</p>
              <button type="button" class="compare-photo-btn" data-photoid="${raw.id}">🔍 일러스트 비교 상세 보기</button>
            </div>
          `;
          }).join('')}
        </div>
      `;
      attachPhotoFallbacks(ui.journalContent);
      ui.journalContent.querySelectorAll('.compare-photo-btn').forEach((btn) => {
        btn.addEventListener('click', () => openEncDetail(btn.dataset.photoid));
      });
      return;
    }

    const r = state.research;
    let cards = [];

    if (tab === 'missions') {
      cards = MISSIONS.map((m) => {
        const done = r[m.id].done;
        const iconMap = {
          iceCore: 'iceCore',
          marine: 'seal',
          permafrost: 'permafrost',
          tundraPlants: 'tundraQuadrat',
          bearWatch: 'bear',
          microscope: 'microscope',
          gasGraph: 'gasAnalyzer',
        };
        const photoMap = {
          iceCore: 'iceCore',
          marine: 'seal',
          permafrost: 'fox',
          tundraPlants: 'saxifrage',
          bearWatch: 'bearCub',
          microscope: 'araon',
          gasGraph: 'dasan',
        };
        return {
          unlocked: true,
          thumb: PORTRAITS[iconMap[m.id]],
          title: m.title,
          sub: `의뢰: ${m.giver}`,
          desc: m.hint,
          badge: done ? '연구 완료! ✅' : '진행 전 / 진행 중',
          badgeClass: done ? 'done' : 'todo',
          photoId: photoMap[m.id],
        };
      });
    } else if (tab === 'arcticBasics') {
      const pc = state.prologueCards;
      cards = [
        {
          unlocked: pc.arcticDef,
          thumb: PORTRAITS.arcticDef,
          title: pc.arcticDef ? '① 북극의 정의: 바다(북극해)와 해빙' : '??? (항해 1단계 · 부산 출항)',
          sub: '거점 1 · 대한민국 부산항 출발',
          desc: pc.arcticDef
            ? '남극이 두꺼운 얼음으로 덮인 대륙인 것과 달리, 북극은 유라시아와 북아메리카 대륙으로 둘러싸인 거대한 바다(북극해)와 그 위를 떠다니는 바다 얼음(해빙)으로 이루어져 있어요!'
            : '부산에서 출발하는 아라온호 항해 1단계 퀴즈를 풀면 기록됩니다.',
          badge: pc.arcticDef ? '항해 일지 기록 ✅' : '미기록',
          badgeClass: pc.arcticDef ? 'done' : 'todo',
          photoId: 'araon',
        },
        {
          unlocked: pc.arcticCircle,
          thumb: PORTRAITS.arcticCircle,
          title: pc.arcticCircle ? '② 북극권 (북위 66° 33′)과 백야·극야' : '??? (항해 2단계 · 베링 해협)',
          sub: '거점 2 · 베링 해협 & 북극권 경계선',
          desc: pc.arcticCircle
            ? '북위 66° 33′ 위쪽인 북극권에서는 지구의 기울어진 자전축 때문에 여름에는 밤에도 해가 지지 않는 백야, 겨울에는 낮에도 해가 뜨지 않는 극야가 나타나요!'
            : '베링 해협과 북위 66° 33′ 경계선 항해 2단계 퀴즈를 풀면 기록됩니다.',
          badge: pc.arcticCircle ? '항해 일지 기록 ✅' : '미기록',
          badgeClass: pc.arcticCircle ? 'done' : 'todo',
          photoId: 'midnightSun',
        },
        {
          unlocked: pc.arcticRoute,
          thumb: PORTRAITS.arcticRoute,
          title: pc.arcticRoute ? '③ 북극항로(북동항로)와 기후변화' : '??? (항해 3단계 · 북동항로)',
          sub: '거점 3 · 시베리아 연안 북극항로',
          desc: pc.arcticRoute
            ? '부산에서 유럽까지 기존 수에즈 운하 항로(약 2만 km)보다 거리가 약 30% 이상 짧지만, 지구 온난화로 해빙이 녹아 열리는 항로인 만큼 북극곰·물범의 삶터 보전이 함께 중요해요!'
            : '북극항로 통과 항해 3단계 퀴즈를 풀면 기록됩니다.',
          badge: pc.arcticRoute ? '항해 일지 기록 ✅' : '미기록',
          badgeClass: pc.arcticRoute ? 'done' : 'todo',
          photoId: 'seaIce1980',
        },
      ];
    } else if (tab === 'phenomena') {
      const ph = state.phenomena;
      cards = [
        {
          unlocked: ph.midnightSun,
          thumb: PORTRAITS.midnightSun,
          title: ph.midnightSun ? '여름 백야 (Midnight Sun)' : '??? (2층 침실 창문 미션)',
          sub: '밤 12시에도 지지 않는 태양',
          desc: ph.midnightSun
            ? '지구의 자전축이 약 23.5° 기울어진 채 태양 주위를 공전하기 때문에, 북극의 여름에는 밤 12시(자정)에도 태양이 지지 않고 밝아요!'
            : '상단에서 [☀️ 여름 백야]를 켜고 기지 2층 침실 창문에서 암막 커튼 미션 & 퀴즈를 풀어 보세요!',
          badge: ph.midnightSun ? '퀴즈 완료 ✅' : '미탐구',
          badgeClass: ph.midnightSun ? 'done' : 'todo',
          photoId: 'midnightSun',
        },
        {
          unlocked: ph.polarNight,
          thumb: PORTRAITS.polarNight,
          title: ph.polarNight ? '겨울 극야 (Polar Night)' : '??? (겨울 극야 모드 체험)',
          sub: '낮 12시에도 밤처럼 어두운 겨울',
          desc: ph.polarNight
            ? '겨울철에는 기울어진 자전축 때문에 북극이 태양 반대편을 향해서, 낮 12시에도 해가 뜨지 않아 대원들이 헤드랜턴을 켜고 이동해요!'
            : '상단에서 [🌌 겨울 극야·오로라] 버튼을 눌러 직접 체험해 보세요.',
          badge: ph.polarNight ? '체험 완료 ✅' : '미체험',
          badgeClass: ph.polarNight ? 'done' : 'todo',
          photoId: 'aurora',
        },
        {
          unlocked: ph.aurora,
          thumb: PORTRAITS.auroraDome,
          title: ph.aurora ? '오로라 (Aurora)' : '??? (옥상 관측 돔 미션)',
          sub: '초록빛·보라빛 하늘 커튼 · 뉘올레순 공동 관측',
          desc: ph.aurora
            ? '태양풍 입자가 지구 상공의 산소(초록빛)·질소(보라빛) 대기와 충돌해 빛나는 현상이에요! 뉘올레순 국제 연구 마을의 공동 대기·우주 관측 시설(전천카메라 돔)을 함께 체험해 촬영했답니다.'
            : '겨울 극야 모드에서 기지 옥상 관측 돔(뉘올레순 국제 연구 마을 공동 전천카메라 관측 체험)으로 오로라를 촬영하고 퀴즈를 풀어 보세요!',
          badge: ph.aurora ? '촬영·퀴즈 완료 ✅' : '미탐구',
          badgeClass: ph.aurora ? 'done' : 'todo',
          photoId: 'aurora',
        },
        {
          unlocked: ph.calving,
          thumb: PORTRAITS.calving,
          title: ph.calving ? '빙하 붕괴 (Calving)' : '??? (동쪽 빙하 구역 관측)',
          sub: '얼음 절벽이 갈라져 바다로 떨어지는 현상',
          desc: ph.calving
            ? '바다와 맞닿은 거대한 빙하 절벽 끝이 녹거나 무게를 이기지 못해 우르르 갈라져 떨어지면서 바다 위의 유빙과 빙산이 된답니다!'
            : '3번 구역 동쪽 푸른 빙하 근처를 탐험하며 빙하 붕괴 장면을 직접 목격해 보세요.',
          badge: ph.calving ? '현장 관측 ✅' : '미관측',
          badgeClass: ph.calving ? 'done' : 'todo',
        },
        {
          unlocked: ph.diamondDust,
          thumb: PORTRAITS.diamondDust,
          title: ph.diamondDust ? '다이아몬드 더스트 (Diamond Dust)' : '??? (맑은 날 북극 필드)',
          sub: '영하 수십 도의 맑은 날 반짝이는 얼음 결정',
          desc: ph.diamondDust
            ? '영하 20~30℃ 이하의 매우 춥고 맑은 날, 공기 중의 수증기가 작은 얼음 결정으로 바로 얼어 햇빛에 보석처럼 반짝이는 현상이에요!'
            : '‘맑은 낮(14:00)’ 모드에서 추운 북극 탐험 필드를 거닐며 햇빛에 반짝이는 얼음 결정을 관측해 보세요.',
          badge: ph.diamondDust ? '현장 관측 ✅' : '미관측',
          badgeClass: ph.diamondDust ? 'done' : 'todo',
        },
        {
          unlocked: ph.patternedGround,
          thumb: PORTRAITS.patternedGround,
          title: ph.patternedGround ? '구조토 (Patterned Ground)' : '??? (툰드라 바닥 돌무늬)',
          sub: '얼었다 녹기를 반복해 생긴 다각형 돌무늬',
          desc: ph.patternedGround
            ? '영구동토층 위 툰드라 땅이 겨울엔 얼고 여름엔 녹기를 반복하면서, 빙하가 나른 돌과 자갈이 바깥으로 밀려나 다각형 무늬를 만든 거예요!'
            : '3번 구역 툰드라 바닥의 다각형 돌무늬(구조토) 지점을 조사해 보세요.',
          badge: ph.patternedGround ? '조사 완료 ✅' : '미조사',
          badgeClass: ph.patternedGround ? 'done' : 'todo',
          photoId: 'patternedGround',
        },
      ];
    } else if (tab === 'indoorLab') {
      const ind = r.indoorItems;
      cards = [
        {
          unlocked: ind.freezer,
          thumb: PORTRAITS.freezer,
          title: ind.freezer ? '초저온 냉동고 (-80℃)' : '??? (1층 습식 실험실)',
          sub: '다산기지 1층 실험실',
          desc: ind.freezer
            ? '북극에서 모은 바닷물·생물 시료와 얼음을 영하 80℃로 꽁꽁 얼려 보관해, 한국 연구소까지 상하지 않고 안전하게 옮겨요!'
            : '1층 왼쪽 초저온 냉동고(-80℃)를 조사해 보세요.',
          badge: ind.freezer ? '기록 완료' : '미조사',
          badgeClass: ind.freezer ? 'done' : 'todo',
          photoId: 'freezer',
        },
        {
          unlocked: ind.safetyGear,
          thumb: PORTRAITS.safetyGear,
          title: ind.safetyGear ? '극지 안전 장비 거치대' : '??? (1층 장비실)',
          sub: '붉은 방한복·부츠·아이젠·장갑·플레어 건',
          desc: ind.safetyGear
            ? '칼바람을 막아 주는 붉은 방한 파카, 방한 부츠와 아이젠, 이중 장갑, 비상용 신호탄(플레어 건)이 대원들을 지켜 줘요.'
            : '1층 안전 장비 거치대를 살펴보세요.',
          badge: ind.safetyGear ? '기록 완료' : '미조사',
          badgeClass: ind.safetyGear ? 'done' : 'todo',
          photoId: 'gearParka',
        },
        {
          unlocked: r.microscope.done,
          thumb: PORTRAITS.microscope,
          title: r.microscope.done ? '미세플라스틱 & 플랑크톤 판독' : '??? (미션 6 · 1층 현미경)',
          sub: '다산기지 1층 습식 실험실',
          desc: r.microscope.done
            ? '암시야 현미경으로 북극 크릴과 빨간 미세섬유·파란 조각·노란 마이크로비드를 정확히 판독해 분리했어요!'
            : '1층 현미경 분석대에서 바닷물 슬라이드의 초점을 맞춰 분석해 보세요.',
          badge: r.microscope.done ? '실험 완료' : '미완료',
          badgeClass: r.microscope.done ? 'done' : 'todo',
        },
        {
          unlocked: r.gasGraph.done,
          thumb: PORTRAITS.gasAnalyzer,
          title: r.gasGraph.done ? '빙하 코어 해동 온실가스 비교' : '??? (미션 7 · 1층 분석대)',
          sub: '다산기지 1층 건식 분석대',
          desc: r.gasGraph.done
            ? '진공 챔버에서 빙하 얼음을 녹여 분석하니 산업혁명 이전(약 280ppm)보다 현재(약 420ppm) 온실가스 농도가 크게 오른 걸 확인했어요!'
            : '1층 온실가스 분석대에서 얼음 조각을 녹여 온실가스 비교 실험을 해 보세요.',
          badge: r.gasGraph.done ? '실험 완료' : '미완료',
          badgeClass: r.gasGraph.done ? 'done' : 'todo',
        },
        {
          unlocked: ind.dualClock,
          thumb: PORTRAITS.dualClock,
          title: ind.dualClock ? '서울 · 스발바르 듀얼 벽시계' : '??? (2층 연구 지원실)',
          sub: '한국 vs 스발바르 (겨울 -8h / 여름 -7h)',
          desc: ind.dualClock
            ? '다산과학기지가 있는 스발바르는 겨울 표준시 기준 8시간(여름 서머타임 기간에는 7시간) 느려요! 여름에는 해가 지지 않는 백야, 겨울에는 해가 뜨지 않는 극야가 찾아온답니다.'
            : '계단으로 2층에 올라가 듀얼 벽시계를 확인해 보세요.',
          badge: ind.dualClock ? '기록 완료' : '미조사',
          badgeClass: ind.dualClock ? 'done' : 'todo',
        },
        {
          unlocked: ind.seaIceMonitor,
          thumb: PORTRAITS.seaIceMonitor,
          title: ind.seaIceMonitor ? '북극해 해빙 · 햇빛 반사 & 북극진동' : '??? (2층 위성 모니터)',
          sub: '다산기지 2층 연구 지원실',
          desc: ind.seaIceMonitor
            ? '하얀 해빙이 햇빛을 반사해 지구를 식혀 주지만, 얼음이 절반 가까이 줄면서 어두운 바다가 열을 흡수하고 제트기류가 약해져 우리나라 한파를 부르는 북극진동이 강해졌어요!'
            : '2층 책상의 해빙 면적 위성 지도 모니터를 클릭해 연도별 비교를 해 보세요.',
          badge: ind.seaIceMonitor ? '기록 완료' : '미조사',
          badgeClass: ind.seaIceMonitor ? 'done' : 'todo',
          photoId: 'seaIce1980',
        },
      ];
    } else if (tab === 'outdoorBase') {
      const ind = r.indoorItems;
      cards = [
        {
          unlocked: ind.radioSign,
          thumb: PORTRAITS.radioSign,
          title: ind.radioSign ? '라디오 사일런스 (Wi-Fi/BT OFF)' : '??? (기지 앞뜰 안내판)',
          sub: '실외 · 북위 78° 55′ 뉘올레순 연구 마을',
          desc: ind.radioSign
            ? '뉘올레순(니알슨)에서는 브랜달 VLBI 전파망원경으로 먼 우주 퀘이사(아주 먼 은하 중심의 거대 블랙홀 주변에서 나오는 아주 밝은 전파)를 관측해 지구 움직임과 기후변화를 측정해요! 전파 간섭을 막기 위해 Wi-Fi와 블루투스를 끈답니다.'
            : '다산기지 앞뜰 왼쪽의 전파 정숙 구역 안내판을 먼저 살펴보세요.',
          badge: ind.radioSign ? '확인 완료 ✅' : '미확인',
          badgeClass: ind.radioSign ? 'done' : 'todo',
        },
        {
          unlocked: r.dasanJunior.vlbi,
          thumb: PORTRAITS.vlbiDish,
          title: r.dasanJunior.vlbi ? '브랜달 VLBI 전파망원경' : '??? (기지 앞뜰 전파망원경)',
          sub: '실외 · 21C 다산주니어 체험',
          desc: r.dasanJunior.vlbi
            ? 'Wi-Fi와 블루투스를 끈 상태에서 퀘이사 전파(멀리 떨어진 은하 중심 블랙홀 주변에서 오는 밝은 우주 전파)를 관측해 지구의 움직임과 장기 기후변화를 정밀하게 측정했어요!'
            : '먼저 전파 정숙 구역 안내판을 확인한 뒤, 실외 브랜달 VLBI 전파망원경에서 라디오 사일런스 관측을 체험해 보세요.',
          badge: r.dasanJunior.vlbi ? '관측 완료 ✅' : '미체험',
          badgeClass: r.dasanJunior.vlbi ? 'done' : 'todo',
          photoId: 'vlbiDish',
        },
        {
          unlocked: r.dasanJunior.radiosonde,
          thumb: PORTRAITS.radiosonde,
          title: r.dasanJunior.radiosonde ? '기상 관측 풍선 라디오존데' : '??? (기지 앞뜰 발사대)',
          sub: '실외 · 21C 다산주니어 상층 기상 관측',
          desc: r.dasanJunior.radiosonde
            ? '하얀 기상 풍선에 센서를 매달아 16km 성층권까지 띄워 고도별 기온(-56℃)과 기압 변화를 실시간 측정했어요!'
            : '기지 앞뜰 라디오존데 발사대에서 기상 풍선을 띄워 보세요.',
          badge: r.dasanJunior.radiosonde ? '관측 완료 ✅' : '미체험',
          badgeClass: r.dasanJunior.radiosonde ? 'done' : 'todo',
          photoId: 'radiosonde',
        },
        {
          unlocked: true,
          thumb: PORTRAITS.snowmobile,
          title: '스노우모빌 (극지 설상차)',
          sub: '실외 · 다산기지 베이스캠프 이동 장비',
          desc: '앞쪽의 스키 날로 방향을 잡고 뒤쪽 무한궤도로 눈밭을 달리는 극지 이동 수단이에요! 뒤에 탐사 짐 썰매도 연결할 수 있답니다.',
          badge: '야외 장비',
          badgeClass: 'done',
          photoId: 'snowmobile',
        },
        {
          unlocked: true,
          thumb: PORTRAITS.domeTent,
          title: '극지 야영 돔 텐트',
          sub: '실외 · 다산기지 베이스캠프 야외 캠프',
          desc: '둥근 반구형 지붕이라 북극의 매서운 강풍을 버티며 대원들이 야외 탐사 시 안전하게 쉬는 임시 캠프예요.',
          badge: '야외 시설',
          badgeClass: 'done',
          photoId: 'polarTent',
        },
        {
          unlocked: true,
          thumb: PORTRAITS.captain,
          title: '쇄빙연구선 아라온호',
          sub: '실외 · 1번 구역 뉘올레순 선착장',
          desc: '선박 무게로 두꺼운 해빙을 눌러 부수며 북극해 해빙 구역을 누비는 대한민국 유일의 쇄빙연구선이에요.',
          badge: '연구 선박',
          badgeClass: 'done',
          photoId: 'araon',
        },
      ];
    } else if (tab === 'iceSoil') {
      cards = [
        {
          unlocked: r.iceCore.done,
          thumb: PORTRAITS.iceCore,
          title: r.iceCore.done ? '빙하 코어 (과거 vs 현재 공기 방울)' : '??? (빙하 시추 필요)',
          sub: '다산기지 대장님 연구 · 동쪽 빙하',
          desc: r.iceCore.done
            ? '빙하 코어 하단(1만 년 전, 약 260ppm)과 상단(현재, 약 420ppm) 공기 방울을 비교해 지구 온난화의 증거를 직접 확인했어요!'
            : '동쪽 빙하 시추 지점에서 드릴로 얼음 기둥을 뽑아 상·하단 공기 방울을 비교해 보세요!',
          badge: r.iceCore.done ? '관찰 완료' : '미발견',
          badgeClass: r.iceCore.done ? 'done' : 'todo',
          photoId: 'iceCore',
        },
        {
          unlocked: r.permafrost.done,
          thumb: PORTRAITS.permafrost,
          title: r.permafrost.done ? '영구동토층 토양 코어 & 메탄 측정' : '??? (토양 코어 시추 필요)',
          sub: '북극여우 뽀송이 연구 · 툰드라 지반',
          desc: r.permafrost.done
            ? '이끼 표토층·진흙 활동층·얼음 영구동토층을 뚫고 가스 탐침봉으로 메탄(CH₄) 수치를 쟀어요! 영구동토층이 녹지 않도록 지켜야 해요.'
            : '툰드라 구역 시추 지점에서 3단계 오거 드릴로 토양 코어를 뽑고 메탄을 측정해 보세요!',
          badge: r.permafrost.done ? '시추·측정 완료' : '미발견',
          badgeClass: r.permafrost.done ? 'done' : 'todo',
          photoId: 'fox',
        },
        {
          unlocked: r.dasanJunior.fossilStream,
          thumb: PORTRAITS.fossilStream,
          title: r.dasanJunior.fossilStream ? '적철석 붉은 강 & 고대 화석' : '??? (툰드라 지질 포인트)',
          sub: '실외 · 21C 다산주니어 지질 트레킹',
          desc: r.dasanJunior.fossilStream
            ? '적철석 성분으로 붉게 흐르는 물과 옛날 스발바르가 따뜻했던 시절을 증명하는 고대 나뭇잎 화석을 함께 확인했어요!'
            : '3번 구역 툰드라 동쪽 붉은 강물과 화석 바위를 조사해 보세요.',
          badge: r.dasanJunior.fossilStream ? '조사 완료 ✅' : '미조사',
          badgeClass: r.dasanJunior.fossilStream ? 'done' : 'todo',
          photoId: 'fossilLeaf',
        },
      ];
    } else if (tab === 'marine') {
      const c = r.marine.caught;
      cards = [
        {
          unlocked: true,
          thumb: PORTRAITS.seal,
          title: '고리무늬물범 동글이',
          sub: '바다 얼음(해빙) 숨구멍',
          desc: '얼음에 숨구멍을 뚫고 숨을 쉬며 얼음 위에서 아기를 키워요. 해빙이 튼튼해야 안전하게 살 수 있답니다!',
          badge: '해빙 서식지',
          badgeClass: 'done',
        },
        {
          unlocked: c.cod,
          thumb: PORTRAITS.cod,
          title: c.cod ? '북극대구' : '??? (채집 조사 필요)',
          sub: '극지 바다 물고기',
          desc: c.cod
            ? '차가운 북극 바다 얼음 아래에 사는 작은 물고기예요. 물범과 북극제비갈매기가 가장 좋아하는 소중한 먹이랍니다!'
            : '물범 옆 채집 구멍에서 채집망으로 관찰한 뒤 다시 놓아주세요.',
          badge: c.cod ? '관찰·방류 완료' : '미발견',
          badgeClass: c.cod ? 'done' : 'todo',
        },
        {
          unlocked: c.krill,
          thumb: PORTRAITS.krill,
          title: c.krill ? '북극 크릴' : '??? (채집 조사 필요)',
          sub: '차가운 북극 바다의 작은 갑각류',
          desc: c.krill
            ? '남극 크릴처럼 북극 바다에도 차가운 물에 사는 작은 갑각류(북극 크릴·요각류)가 풍부해 북극대구와 바닷새의 소중한 먹이가 된답니다!'
            : '물범 옆 채집 구멍에서 채집망으로 관찰한 뒤 다시 놓아주세요.',
          badge: c.krill ? '관찰·방류 완료' : '미발견',
          badgeClass: c.krill ? 'done' : 'todo',
        },
        {
          unlocked: c.plankton,
          thumb: PORTRAITS.plankton,
          title: c.plankton ? '동물성 플랑크톤' : '??? (채집 조사 필요)',
          sub: '바다 먹이사슬의 기초',
          desc: c.plankton
            ? '눈에 아주 작게 보이지만 북극 바다 생물들에게 에너지를 전달하는 꼭 필요한 일꾼이에요! 관찰 후 다시 바다로 돌려보냈어요.'
            : '물범 옆 채집 구멍에서 채집망으로 관찰한 뒤 다시 놓아주세요.',
          badge: c.plankton ? '관찰·방류 완료' : '미발견',
          badgeClass: c.plankton ? 'done' : 'todo',
        },
      ];
    } else if (tab === 'tundraBear') {
      const p = r.tundraPlants.plants;
      cards = [
        {
          unlocked: p.saxifrage,
          thumb: PORTRAITS.saxifrage,
          title: p.saxifrage ? '자주범의귀 보라미' : '??? (툰드라 식물 스캔)',
          sub: '북극 툰드라 꽃',
          desc: p.saxifrage
            ? '강한 바람을 피하려고 키가 아주 작고 방석처럼 뭉쳐 자라요. 보라색 꽃잎이 햇빛의 열을 모아 짧은 여름에 얼른 씨앗을 맺어요!'
            : '툰드라에 핀 보라색 꽃에게 다가가 스캔해 보세요.',
          badge: p.saxifrage ? '스캔 완료' : '미발견',
          badgeClass: p.saxifrage ? 'done' : 'todo',
          photoId: 'saxifrage',
        },
        {
          unlocked: p.willow,
          thumb: PORTRAITS.willow,
          title: p.willow ? '북극버들 버들이' : '??? (툰드라 식물 스캔)',
          sub: '세상에서 가장 작은 나무',
          desc: p.willow
            ? '추위 때문에 위로 자라지 않고 땅바닥을 기듯이 낮게 자라요. 잎과 꽃의 뽀송뽀송한 솜털이 따뜻한 외투 역할을 한답니다!'
            : '툰드라 땅에 낮게 자란 북극버들에게 다가가 스캔해 보세요.',
          badge: p.willow ? '스캔 완료' : '미발견',
          badgeClass: p.willow ? 'done' : 'todo',
          photoId: 'willow',
        },
        {
          unlocked: p.lichen,
          thumb: PORTRAITS.lichen,
          title: p.lichen ? '지의류' : '??? (툰드라 식물 스캔)',
          sub: '바위 위의 극지 개척자',
          desc: p.lichen
            ? '균류와 조류가 서로 도와가며 흙이 없는 차가운 바위 위에서도 살아남아요. 겨울철 순록의 소중한 비상식량이랍니다!'
            : '툰드라 왼쪽 바위 위 연두색 지의류를 스캔해 보세요.',
          badge: p.lichen ? '스캔 완료' : '미발견',
          badgeClass: p.lichen ? 'done' : 'todo',
          photoId: 'lichen',
        },
        {
          unlocked: r.bearWatch.done,
          thumb: PORTRAITS.bear,
          title: r.bearWatch.done ? '북극곰 우람이 (원거리 촬영)' : '??? (망원경 촬영 필요)',
          sub: '100m 안전 거리 관측',
          desc: r.bearWatch.done
            ? '투명하고 속이 빈 털(빛을 반사해 하얗게 보임)과 검은 피부, 미끄럼 방지 발바닥 털을 가진 북극곰을 100m 밖에서 촬영했어요! 해빙 보전이 정말 중요해요.'
            : '100m 안전 거리 밖에서 망원경 초점을 맞춰 북극곰을 촬영해 보세요!',
          badge: r.bearWatch.done ? '촬영 기록 완료' : '미발견',
          badgeClass: r.bearWatch.done ? 'done' : 'todo',
          photoId: 'bearCub',
        },
        {
          unlocked: true,
          thumb: PORTRAITS.fox,
          title: '북극여우 뽀송이',
          sub: '겨울엔 새하얀 털 · 여름엔 갈색 털',
          desc: '추운 겨울엔 눈처럼 새하얀 털로 위장하고, 여름 백야 계절이 오면 툰드라 땅 색깔에 맞춰 갈색 털로 갈아입어요!',
          badge: '툰드라 친구',
          badgeClass: 'done',
          photoId: 'fox',
        },
        {
          unlocked: true,
          thumb: PORTRAITS.tern,
          title: '북극제비갈매기 티니',
          sub: '뉘올레순(니알슨) 연구 항구',
          desc: '여름은 북극에서, 겨울은 지구 반대편 남극에서 보내며 1년에 약 7만 km를 이동하는 대단한 여행가예요!',
          badge: '선착장 친구',
          badgeClass: 'done',
          photoId: 'tern',
        },
        {
          unlocked: r.dasanJunior.reindeer,
          thumb: PORTRAITS.reindeer,
          title: r.dasanJunior.reindeer ? '스발바르 순록 별이' : '??? (툰드라 야생 순록)',
          sub: '겨울엔 하얀 털 · 여름엔 갈색 털',
          desc: r.dasanJunior.reindeer
            ? '겨울엔 눈을 파헤쳐 바위 위 지의류를 먹고 살아요! 계절에 따라 하얀 털과 갈색 털로 옷을 갈아입는답니다.'
            : '툰드라 서쪽을 거니는 스발바르 순록에게 말을 걸어 보세요!',
          badge: r.dasanJunior.reindeer ? '만남 완료 ✅' : '미발견',
          badgeClass: r.dasanJunior.reindeer ? 'done' : 'todo',
          photoId: 'reindeer',
        },
        {
          unlocked: r.dasanJunior.triops,
          thumb: PORTRAITS.triops,
          title: r.dasanJunior.triops ? '트리옵스 (살아있는 화석)' : '??? (툰드라 물웅덩이)',
          sub: '툰드라 민물 물웅덩이 · 지질 트레킹',
          desc: r.dasanJunior.triops
            ? '투구게를 닮은 등딱지를 가진 민물 생물로, 화석 기록이 2억 년 전 트라이아스기까지 올라가는 ‘살아있는 화석’이에요!'
            : '3번 구역 툰드라 왼쪽 민물 물웅덩이에서 작은 생물 트리옵스를 관찰해 보세요.',
          badge: r.dasanJunior.triops ? '관찰 완료 ✅' : '미발견',
          badgeClass: r.dasanJunior.triops ? 'done' : 'todo',
          photoId: 'triops',
        },
      ];
    }

    // Attach matching real photo IDs for remaining unlocked cards
    const autoPhotoByTitle = [
      ['다산', 'dasan'],
      ['빙하 코어', 'iceCore'],
      ['고리무늬물범', 'seal'],
      ['자주범의귀', 'saxifrage'],
      ['북극곰', 'bear'],
      ['전파 정숙', 'dasan'],
    ];
    for (const c of cards) {
      if (c.unlocked && !c.photoId) {
        const hit = autoPhotoByTitle.find(([kw]) => c.title.includes(kw));
        if (hit) c.photoId = hit[1];
      }
    }

    ui.journalContent.innerHTML = `
      <div class="enc-grid">
        ${cards
          .map(
            (c) => `
          <div class="journal-entry${c.unlocked ? '' : ' locked'}">
            <div class="journal-entry-head">
              <div class="journal-thumb">${c.unlocked ? c.thumb : '<span style="font-size:1.3rem;">❓</span>'}</div>
              <div>
                <div class="journal-entry-title">${c.title}</div>
                <div class="journal-entry-zone">${c.sub}</div>
              </div>
            </div>
            <p class="journal-entry-fact">${c.desc}</p>
            <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;flex-wrap:wrap;margin-top:auto;">
              <span class="enc-status-badge ${c.badgeClass}">${c.badge}</span>
              ${c.unlocked && c.photoId ? `<button type="button" class="compare-photo-btn" data-photoid="${c.photoId}">📸 실제 사진 비교</button>` : ''}
            </div>
          </div>
        `
          )
          .join('')}
      </div>
    `;

    ui.journalContent.querySelectorAll('.compare-photo-btn').forEach((btn) => {
      btn.addEventListener('click', () => openEncDetail(btn.dataset.photoid));
    });
  }

  // =========================================================
  // 8. DIALOGUE SYSTEM
  // =========================================================
  function startDialoguePage(pageIdx) {
    const d = state.dialogue;
    d.pageIdx = pageIdx;
    d.charIdx = 0;
    d.typingTimer = 0;
    d.readyDelay = 0;
    d.spokenPageIdx = pageIdx;
    ui.dialogueText.textContent = '';
    ui.pageIndicator.textContent = `${pageIdx + 1} / ${d.pages.length}`;
    ui.nextArrow.classList.add('hidden-arrow');
    ui.dialogueActionBtn.classList.add('hidden');
    ui.portraitFrame.classList.remove('photo-ready');
    ui.portraitFrame.title = '';
    ui.dialogueHint.textContent = '클릭 또는 Space로 빠르게 보기';
    if (!d.isAlert) {
      tts.speak(d.pages[pageIdx]);
    }
  }

  function openDialogue(npc, customOptions = null) {
    state.clickTarget = null;
    const d = state.dialogue;
    d.active = true;
    d.npc = customOptions ? null : npc;
    d.photoId = customOptions ? customOptions.photoId || null : npc.photoId || null;
    d.pages = customOptions ? customOptions.pages : npc.lines;
    d.isAlert = customOptions ? !!customOptions.isAlert : false;
    d.voicePitch = customOptions ? customOptions.voicePitch : npc.voicePitch;
    d.action = customOptions ? customOptions.action : npc.missionAction || null;

    const name = customOptions ? customOptions.name : npc.name;
    const tagColor = customOptions ? customOptions.tagColor : npc.tagColor;
    const portraitKey = customOptions ? customOptions.portrait : npc.portrait;

    ui.speakerTag.textContent = name;
    ui.speakerTag.style.background = tagColor;
    ui.portraitFrame.innerHTML = PORTRAITS[portraitKey] || PORTRAITS.captain;
    ui.dialogueBox.classList.toggle('alert-mode', d.isAlert);
    startDialoguePage(0);
    ui.dialogueOverlay.classList.remove('hidden');
    ui.interactPrompt.classList.add('hidden');
  }

  function advanceDialogue() {
    const d = state.dialogue;
    if (!d.active) return;

    const rawText = d.pages[d.pageIdx] || '';
    const plainText = stripMarkup(rawText);
    if (d.charIdx < plainText.length) {
      d.charIdx = plainText.length;
      onDialoguePageFinished(0.38);
      return;
    }

    if (d.readyDelay > 0) return;

    if (d.pageIdx < d.pages.length - 1) {
      startDialoguePage(d.pageIdx + 1);
    } else {
      closeDialogue();
    }
  }

  function onDialoguePageFinished(guardSeconds = 0.65) {
    const d = state.dialogue;
    const rawText = d.pages[d.pageIdx] || '';
    ui.dialogueText.innerHTML = formatRichText(rawText);
    d.readyDelay = guardSeconds;
    ui.nextArrow.classList.remove('hidden-arrow');
    const isLast = d.pageIdx === d.pages.length - 1;
    ui.dialogueHint.textContent = isLast ? '클릭 또는 Space로 닫기' : '클릭 또는 Space로 다음';

    if (isLast && d.action) {
      ui.dialogueActionBtn.textContent = d.action.label;
      ui.dialogueActionBtn.classList.remove('hidden');
    }

    // Sparkle portrait & show badge on final page if this NPC/object has a real photo!
    if (isLast && (d.photoId || (d.npc && (d.npc.id === 'safetyGear' || d.npc.id === 'freezer')))) {
      ui.portraitFrame.classList.add('photo-ready');
      ui.portraitFrame.title = '클릭해서 실제 북극 현장 사진 보기!';
      if (!ui.portraitFrame.querySelector('.portrait-photo-badge')) {
        const badge = document.createElement('span');
        badge.className = 'portrait-photo-badge';
        badge.textContent = '📸 실제 모습 보기';
        ui.portraitFrame.appendChild(badge);
      }
    }
  }

  function closeDialogue() {
    const d = state.dialogue;
    const talkedNpc = d.npc;
    d.active = false;
    d.npc = null;
    d.photoId = null;
    d.action = null;
    d.readyDelay = 0;
    d.spokenPageIdx = -1;
    tts.stop();
    ui.portraitFrame.classList.remove('photo-ready');
    ui.dialogueOverlay.classList.add('hidden');

    // Recording outdoor Radio Sign & indoor Dasan Station equipment into Encyclopedia!
    if (talkedNpc && talkedNpc.indoorItemKey) {
      if (!state.research.indoorItems[talkedNpc.indoorItemKey]) {
        state.research.indoorItems[talkedNpc.indoorItemKey] = true;
        sound.playChime();
        state.playerEmote = { text: '📘 도감 기록!', timer: 1.5 };
        refreshAllProgressUI();
      }
    }

    // Recording natural phenomena points (e.g. Tundra patterned ground)
    if (talkedNpc && talkedNpc.phenomenonKey) {
      if (!state.phenomena[talkedNpc.phenomenonKey]) {
        state.phenomena[talkedNpc.phenomenonKey] = true;
        sound.playChime();
        state.playerEmote = { text: '🌌 자연현상 기록!', timer: 1.5 };
      }
    }

    // Recording 21C Dasan Junior field experiences (e.g. Svalbard Reindeer)
    if (talkedNpc && talkedNpc.dasanJuniorKey) {
      if (!state.research.dasanJunior[talkedNpc.dasanJuniorKey]) {
        state.research.dasanJunior[talkedNpc.dasanJuniorKey] = true;
        sound.playChime();
        state.playerEmote = { text: '📘 현장 기록!', timer: 1.5 };
      }
    }
  }

  function updateDialogue(dt) {
    const d = state.dialogue;
    if (!d.active) return;
    if (d.readyDelay > 0) {
      d.readyDelay = Math.max(0, d.readyDelay - dt);
    }
    const plainText = stripMarkup(d.pages[d.pageIdx] || '');
    if (d.charIdx < plainText.length) {
      d.typingTimer += dt;
      const charInterval = 0.025;
      while (d.typingTimer >= charInterval && d.charIdx < plainText.length) {
        d.typingTimer -= charInterval;
        const ch = plainText[d.charIdx];
        d.charIdx++;
        if (d.charIdx % 2 === 1 && ch !== ' ' && ch !== '\n') {
          sound.playVoiceBlip(d.voicePitch);
        }
      }
      if (d.charIdx >= plainText.length) {
        onDialoguePageFinished(0.65);
      } else {
        ui.dialogueText.textContent = plainText.slice(0, d.charIdx);
      }
    }
  }

  // =========================================================
  // 9. FOUR INTERACTIVE RESEARCH MINI-GAMES
  // =========================================================
  function closeMinigame() {
    if (state.minigameCleanup) {
      state.minigameCleanup();
      state.minigameCleanup = null;
    }
    tts.stop();
    ui.minigameModal.classList.add('hidden');
    ui.mgStage.innerHTML = '';
    refreshAllProgressUI();
  }

  function openMissionMinigame(missionId) {
    if (state.dialogue.active) closeDialogue();
    if (state.minigameCleanup) {
      state.minigameCleanup();
      state.minigameCleanup = null;
    }

    ui.minigameModal.classList.remove('hidden');

    if (missionId === 'iceCore') startIceCoreGame();
    else if (missionId === 'marine') startMarineHoleGame();
    else if (missionId === 'permafrost') startPermafrostAugerGame();
    else if (missionId === 'tundraPlants') startTundraQuadratGame('saxifrage');
    else if (missionId.startsWith('scan_')) startTundraQuadratGame(missionId.slice(5));
    else if (missionId === 'bearWatch') startBearBinocularGame();
    else if (missionId === 'microscope') startMicroscopeGame();
    else if (missionId === 'gasGraph') startGasGraphGame();
    else if (missionId === 'curtainQuiz') startCurtainAndQuizGame();
    else if (missionId === 'auroraQuiz') startAuroraDomeGame();
    else if (missionId === 'freezerPhoto') startFreezerPhotoPopup();
    else if (missionId === 'gearGallery') startSafetyGearGalleryPopup();
    else if (missionId === 'seaIceViewer') startSeaIceMonitorPopup();
    else if (missionId === 'vlbiObservatory') startVlbiObservatoryModal();
    else if (missionId === 'radiosondeLaunch') startRadiosondeModal();
    else if (missionId === 'triopsInspect') startTriopsInspectModal();
    else if (missionId === 'fossilInspect') startFossilStreamModal();
    else if (missionId.startsWith('photo_')) openStandalonePhotoPopup(missionId.slice(6));
  }

  // --- MISSION 1: 빙하 코어 시추 + 상단(현재) vs 하단(1만 년 전) CO₂ 비교 ---
  function startIceCoreGame() {
    ui.mgKicker.textContent = 'MISSION 01 · GLACIER CORE DRILLING';
    ui.mgTitle.textContent = '빙하 코어 시추 & 공기 방울 CO₂ 비교';
    ui.mgSubtitle.textContent =
      '초록색 목표 구간에 바늘이 들어왔을 때 ‘드릴 작동!’을 눌러 빙하 층리를 뚫고 투명한 얼음 기둥을 뽑아 보자!';

    const iceState = state.research.iceCore;
    let hits = iceState.drilled ? 3 : 0;
    let needlePos = 10;
    let needleDir = 1;
    let rafId = null;

    function renderDrillPhase() {
      const depthMeters = hits * 100;
      ui.mgStage.innerHTML = `
        <div class="mg-panel">
          <div class="drill-visual">
            <div class="drill-core-bar">
              <div class="drill-depth-fill" style="height: ${(hits / 3) * 100}%"></div>
            </div>
          </div>
          <p style="margin-top:10px;font-weight:700;color:#4E4B42;">스발바르 빙하 시추 깊이: <span id="drillDepthText">${depthMeters}m</span> / 300m (성공 ${hits}/3)</p>
          <div class="timing-track">
            <div class="timing-zone"></div>
            <div class="timing-needle" id="drillNeedle" style="left:${needlePos}%"></div>
          </div>
          <button type="button" id="drillTriggerBtn" class="primary-cta">드릴 작동! ⛏️</button>
        </div>
        <div class="mg-feedback" id="drillMsg">초록 구간(가운데)에 빨간 바늘이 왔을 때 클릭하거나 Space를 눌러 봐!</div>
      `;

      const needleEl = document.getElementById('drillNeedle');
      const msgEl = document.getElementById('drillMsg');
      const triggerBtn = document.getElementById('drillTriggerBtn');

      let last = performance.now();
      function tick(now) {
        const dt = (now - last) / 1000;
        last = now;
        needlePos += needleDir * 105 * dt;
        if (needlePos >= 96) {
          needlePos = 96;
          needleDir = -1;
        } else if (needlePos <= 4) {
          needlePos = 4;
          needleDir = 1;
        }
        needleEl.style.left = `${needlePos}%`;
        rafId = requestAnimationFrame(tick);
      }
      rafId = requestAnimationFrame(tick);

      function handleAttempt() {
        if (needlePos >= 34 && needlePos <= 66) {
          hits++;
          sound.playChime();
          if (hits >= 3) {
            cancelAnimationFrame(rafId);
            iceState.drilled = true;
            renderMagnifierPhase();
          } else {
            document.getElementById('drillDepthText').textContent = `${hits * 100}m`;
            document.querySelector('.drill-depth-fill').style.height = `${(hits / 3) * 100}%`;
            msgEl.textContent = `멋져요! ${hits * 100}m 빙하 층리를 뚫었어요! (${hits}/3)`;
          }
        } else {
          sound.playAlert();
          msgEl.textContent = '아깝다! 조금 빗나갔어요. 바늘이 가운데 초록 칸에 올 때 다시 눌러 봐요!';
        }
      }

      triggerBtn.addEventListener('click', handleAttempt);
      const onKey = (e) => {
        if (e.key === ' ') {
          e.preventDefault();
          handleAttempt();
        }
      };
      window.addEventListener('keydown', onKey);
      state.minigameCleanup = () => {
        cancelAnimationFrame(rafId);
        window.removeEventListener('keydown', onKey);
      };
    }

    function renderMagnifierPhase() {
      if (state.minigameCleanup) {
        state.minigameCleanup();
        state.minigameCleanup = null;
      }
      ui.mgSubtitle.textContent =
        '300m 빙하 코어를 뽑았어요! 돋보기로 상단(오늘날)과 하단(과거 빙하기·홀로세 초기) 공기 방울을 각각 눌러 CO₂ 농도 차이를 비교해 보자!';

      function drawInspect() {
        const bothChecked = iceState.topChecked && iceState.bottomChecked;
        ui.mgStage.innerHTML = `
          <div class="mg-panel">
            <div class="core-inspect-box" style="background:linear-gradient(90deg, #98D2EB 0%, #D9F2FC 55%, #F4FBFF 100%);">
              <span class="core-era-label" style="left:14px;">⬅️ 하단: 과거 약 1만 년 전</span>
              <span class="core-era-label" style="right:14px;">상단: 오늘날 ➡️</span>
              <button type="button" class="bubble-btn ${iceState.bottomChecked ? 'checked' : ''}"
                id="bottomBubbleBtn" style="left:24%;top:54%;" title="하단 공기 방울 (과거 빙하기·홀로세 초기, 약 1만 년 전)">
                ${iceState.bottomChecked ? '✅ 260ppm' : '🔍 과거'}
              </button>
              <button type="button" class="bubble-btn ${iceState.topChecked ? 'checked' : ''}"
                id="topBubbleBtn" style="left:76%;top:50%;" title="상단 공기 방울 (오늘날)">
                ${iceState.topChecked ? '✅ 420ppm' : '🔍 오늘날'}
              </button>
            </div>
            <div class="gas-compare-grid">
              <div class="gas-bar-card">
                <div style="font-weight:800;font-size:0.84rem;">❄️ 하단 (과거 빙하기·홀로세 초기, 약 1만 년 전)</div>
                <div style="font-size:1.1rem;font-weight:800;color:#3B7C9E;margin-top:4px;">
                  ${iceState.bottomChecked ? '약 260 ppm' : '🔍 돋보기 관찰 대기'}
                </div>
              </div>
              <div class="gas-bar-card">
                <div style="font-weight:800;font-size:0.84rem;">🌡️ 상단 (오늘날)</div>
                <div style="font-size:1.1rem;font-weight:800;color:#D94B43;margin-top:4px;">
                  ${iceState.topChecked ? '약 420 ppm' : '🔍 돋보기 관찰 대기'}
                </div>
              </div>
            </div>
          </div>
          <div class="mg-feedback" id="bubbleInfoBox">
            ${bothChecked ? '📊 비교 결과: 과거 빙하기·홀로세 초기(약 1만 년 전, 약 260ppm)보다 오늘날(약 420ppm) 이산화탄소가 약 160ppm이나 높아졌어요! 다산기지 실험실에서는 산업혁명 이전(약 280ppm)과도 이어서 비교해 볼 거예요.' : '과거(약 1만 년 전)와 오늘날 공기 방울을 돋보기로 각각 클릭해 비교해 보자!'}
          </div>
          <div style="text-align:center;">
            <button type="button" id="saveIceCoreBtn" class="primary-cta" ${bothChecked ? '' : 'disabled'}>
              ${bothChecked ? '비교 결과 도감에 저장하기! 📘' : '상단·하단 공기 방울을 모두 비교하세요'}
            </button>
          </div>
        `;

        document.getElementById('bottomBubbleBtn').addEventListener('click', () => {
          iceState.bottomChecked = true;
          sound.playVoiceBlip(470);
          drawInspect();
        });
        document.getElementById('topBubbleBtn').addEventListener('click', () => {
          iceState.topChecked = true;
          sound.playVoiceBlip(610);
          drawInspect();
        });

        document.getElementById('saveIceCoreBtn').addEventListener('click', () => {
          completeMission('iceCore');
          closeMinigame();
          openDialogue(null, {
            name: '다산기지 대장님 (무전)',
            tagColor: '#D95D4E',
            portrait: 'captain',
            photoId: 'iceCore',
            voicePitch: 310,
            pages: [
              '대단해! 스발바르 300m 빙하 코어에서 과거 빙하기·홀로세 초기(약 1만 년 전, 약 260ppm)와 오늘날(약 420ppm)의 이산화탄소 차이를 정확히 비교해 도감에 저장했어!',
            ],
          });
        });
      }

      drawInspect();
    }

    if (iceState.drilled) renderMagnifierPhase();
    else renderDrillPhase();
  }

  // --- MISSION 2: 물개 숨구멍 3단 수심 바닷속 채집망 조종 (드래그 / 방향키) ---
  function startMarineHoleGame() {
    ui.mgKicker.textContent = 'MISSION 02 · ARCTIC SEA ICE UNDERWATER NET';
    ui.mgTitle.textContent = '물개 숨구멍 바닷속 채집망 조사';
    ui.mgSubtitle.textContent =
      '드래그 또는 방향키(▲▼◀▶)로 채집망을 움직여 쓰레기(플라스틱·어구)를 피하고 3종 생물을 모두 모은 뒤 방생하자!';

    const mState = state.research.marine;
    ui.mgStage.innerHTML = `
      <div class="mg-panel">
        <div class="marine-hud-bar">
          <span id="marineStatusBadge">💧 채집망 조종: 드래그 또는 방향키</span>
          <span id="marineScoreText">수조 관찰: 0 / 3종</span>
        </div>
        <div class="marine-canvas-wrap">
          <canvas id="marineNetCanvas" width="520" height="310"></canvas>
        </div>
        <div class="marine-tank-chips" id="marineTankChips">
          <span class="tank-chip ${mState.caught.plankton ? 'caught' : ''}">🟢 표층: 동물성 플랑크톤</span>
          <span class="tank-chip ${mState.caught.krill ? 'caught' : ''}">🦐 중층: 북극 크릴</span>
          <span class="tank-chip ${mState.caught.cod ? 'caught' : ''}">🐟 심층: 북극대구</span>
        </div>
        <div style="margin-top:12px;">
          <button type="button" id="releaseMarineAllBtn" class="primary-cta" disabled>
            3종 모두 채집한 뒤 바다로 방생하기 💧
          </button>
        </div>
      </div>
    `;

    const mCanvas = document.getElementById('marineNetCanvas');
    const mCtx = mCanvas.getContext('2d');
    const statusBadge = document.getElementById('marineStatusBadge');
    const scoreText = document.getElementById('marineScoreText');
    const releaseBtn = document.getElementById('releaseMarineAllBtn');
    const chipsWrap = document.getElementById('marineTankChips');

    const net = { x: 260, y: 74, tx: 260, ty: 74, tangleTimer: 0 };
    const mKeys = new Set();
    let dragging = false;

    const creatures = [
      { key: 'plankton', label: '동물성 플랑크톤', zoneY: 82, x: 110, y: 82, vx: 62, color: '#BCE8DF', caught: mState.caught.plankton },
      { key: 'krill', label: '북극 크릴', zoneY: 162, x: 390, y: 162, vx: -78, color: '#F29B8E', caught: mState.caught.krill },
      { key: 'cod', label: '북극대구', zoneY: 252, x: 180, y: 252, vx: 94, color: '#B7D4E3', caught: mState.caught.cod },
    ];

    const trashItems = [
      { x: 220, y: 120, vx: 58, kind: 'plastic', label: '미세플라스틱' },
      { x: 340, y: 205, vx: -66, kind: 'ghostNet', label: '유령 어구' },
    ];

    function refreshTankUi() {
      const doneCount = creatures.filter((c) => c.caught).length;
      scoreText.textContent = `수조 관찰: ${doneCount} / 3종`;
      chipsWrap.innerHTML = creatures
        .map(
          (c) => `<span class="tank-chip ${c.caught ? 'caught' : ''}">${c.caught ? '✅ ' : '⬜ '}${c.label}</span>`
        )
        .join('');
      if (doneCount === 3) {
        releaseBtn.disabled = false;
        releaseBtn.textContent = '관찰 완료! 3종 모두 바다로 살살 방생하기 💧';
      }
    }

    function onPointerPos(e) {
      const r = mCanvas.getBoundingClientRect();
      net.tx = Math.max(26, Math.min(494, ((e.clientX - r.left) / r.width) * 520));
      net.ty = Math.max(54, Math.min(286, ((e.clientY - r.top) / r.height) * 310));
    }

    mCanvas.addEventListener('pointerdown', (e) => {
      dragging = true;
      onPointerPos(e);
      mCanvas.setPointerCapture(e.pointerId);
    });
    mCanvas.addEventListener('pointermove', (e) => {
      if (dragging) onPointerPos(e);
    });
    mCanvas.addEventListener('pointerup', () => {
      dragging = false;
    });

    const onKeyDown = (e) => {
      const k = e.key.toLowerCase();
      if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', 'w', 'a', 's', 'd'].includes(k)) {
        e.preventDefault();
        mKeys.add(k);
      }
    };
    const onKeyUp = (e) => mKeys.delete(e.key.toLowerCase());
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);

    let lastT = performance.now();
    let rafId = null;

    function loop(now) {
      const dt = Math.min(0.05, (now - lastT) / 1000);
      lastT = now;

      if (net.tangleTimer > 0) {
        net.tangleTimer = Math.max(0, net.tangleTimer - dt);
        if (net.tangleTimer === 0) {
          statusBadge.textContent = '💧 쓰레기를 피해 다시 조종하세요!';
          statusBadge.style.color = '#3E3A32';
        }
      } else {
        let kx = 0;
        let ky = 0;
        if (mKeys.has('arrowleft') || mKeys.has('a')) kx -= 1;
        if (mKeys.has('arrowright') || mKeys.has('d')) kx += 1;
        if (mKeys.has('arrowup') || mKeys.has('w')) ky -= 1;
        if (mKeys.has('arrowdown') || mKeys.has('s')) ky += 1;
        if (kx !== 0 || ky !== 0) {
          net.tx = Math.max(26, Math.min(494, net.x + kx * 230 * dt));
          net.ty = Math.max(54, Math.min(286, net.y + ky * 230 * dt));
        }
        net.x += (net.tx - net.x) * Math.min(1, dt * 11);
        net.y += (net.ty - net.y) * Math.min(1, dt * 11);
      }

      for (const c of creatures) {
        if (c.caught) continue;
        c.x += c.vx * dt;
        if (c.x < 34 || c.x > 486) c.vx *= -1;
        c.y = c.zoneY + Math.sin(now * 0.004 + c.x * 0.03) * 8;
        if (net.tangleTimer <= 0 && Math.hypot(c.x - net.x, c.y - net.y) < 28) {
          c.caught = true;
          mState.caught[c.key] = true;
          sound.playChime();
          statusBadge.textContent = `✨ '${c.label}' 관찰 수조에 채집 성공!`;
          statusBadge.style.color = '#1E7044';
          refreshTankUi();
        }
      }

      for (const tr of trashItems) {
        tr.x += tr.vx * dt;
        if (tr.x < 30 || tr.x > 490) tr.vx *= -1;
        if (net.tangleTimer <= 0 && Math.hypot(tr.x - net.x, tr.y - net.y) < 24) {
          net.tangleTimer = 1.2;
          sound.playAlert();
          statusBadge.textContent = `🕸️ 앗! '${tr.label}'에 채집망이 엉켜 잠시 멈췄어요!`;
          statusBadge.style.color = '#C94D3E';
        }
      }

      // Draw 3 depth bands
      const d1 = mCtx.createLinearGradient(0, 36, 0, 118);
      d1.addColorStop(0, '#57C4B8');
      d1.addColorStop(1, '#399DAE');
      mCtx.fillStyle = d1;
      mCtx.fillRect(0, 36, 520, 82);

      const d2 = mCtx.createLinearGradient(0, 118, 0, 210);
      d2.addColorStop(0, '#2B7F9E');
      d2.addColorStop(1, '#1D5B82');
      mCtx.fillStyle = d2;
      mCtx.fillRect(0, 118, 520, 92);

      const d3 = mCtx.createLinearGradient(0, 210, 0, 310);
      d3.addColorStop(0, '#16456B');
      d3.addColorStop(1, '#0B233D');
      mCtx.fillStyle = d3;
      mCtx.fillRect(0, 210, 520, 100);

      // Sunbeams streaming through seal breathing hole
      mCtx.save();
      const beam = mCtx.createLinearGradient(260, 22, 260, 270);
      beam.addColorStop(0, 'rgba(255, 250, 210, 0.42)');
      beam.addColorStop(1, 'rgba(255, 250, 210, 0)');
      mCtx.fillStyle = beam;
      mCtx.beginPath();
      mCtx.moveTo(222, 22);
      mCtx.lineTo(298, 22);
      mCtx.lineTo(390, 290);
      mCtx.lineTo(130, 290);
      mCtx.closePath();
      mCtx.fill();
      mCtx.restore();

      // Thick Sea Ice Underside & Breathing Hole at top
      mCtx.fillStyle = '#DDF2FA';
      mCtx.fillRect(0, 0, 214, 38);
      mCtx.fillRect(306, 0, 214, 38);
      mCtx.fillStyle = '#9BCADF';
      mCtx.fillRect(0, 32, 214, 10);
      mCtx.fillRect(306, 32, 214, 10);
      mCtx.fillStyle = 'rgba(255,255,255,0.75)';
      mCtx.font = 'bold 11px "Noto Sans KR", sans-serif';
      mCtx.fillText('표층 (햇빛 가득)', 10, 56);
      mCtx.fillText('중층 (청록 바다)', 10, 134);
      mCtx.fillText('심층 (어두운 심해)', 10, 226);

      // Draw Marine Creatures
      for (const c of creatures) {
        if (c.caught) continue;
        mCtx.save();
        mCtx.translate(c.x, c.y);
        if (c.vx < 0) mCtx.scale(-1, 1);
        if (c.key === 'cod') {
          mCtx.fillStyle = '#E5F2F8';
          mCtx.strokeStyle = '#4B555E';
          mCtx.lineWidth = 1.8;
          mCtx.beginPath();
          mCtx.ellipse(0, 0, 18, 8, 0, 0, Math.PI * 2);
          mCtx.fill();
          mCtx.stroke();
          mCtx.beginPath();
          mCtx.moveTo(-16, 0);
          mCtx.lineTo(-26, -7);
          mCtx.lineTo(-26, 7);
          mCtx.closePath();
          mCtx.fill();
          mCtx.fillStyle = '#2A2F36';
          mCtx.beginPath();
          mCtx.arc(9, -2, 2, 0, Math.PI * 2);
          mCtx.fill();
        } else if (c.key === 'krill') {
          mCtx.fillStyle = '#F59E8E';
          mCtx.strokeStyle = '#6A382E';
          mCtx.lineWidth = 1.5;
          mCtx.beginPath();
          mCtx.ellipse(0, 0, 13, 5, -0.2, 0, Math.PI * 2);
          mCtx.fill();
          mCtx.stroke();
          mCtx.beginPath();
          mCtx.moveTo(11, -1);
          mCtx.lineTo(20, -6);
          mCtx.stroke();
        } else {
          mCtx.fillStyle = '#C9F7EB';
          mCtx.strokeStyle = '#387A6D';
          mCtx.lineWidth = 1.5;
          mCtx.beginPath();
          mCtx.arc(0, 0, 8, 0, Math.PI * 2);
          mCtx.fill();
          mCtx.stroke();
          mCtx.fillStyle = '#E6685C';
          mCtx.beginPath();
          mCtx.arc(2, -2, 2, 0, Math.PI * 2);
          mCtx.fill();
        }
        mCtx.restore();
      }

      // Draw Marine Trash (Detailed PET Plastic Bottle + Bag & Ghost Fishing Gear)
      const wobble = Math.sin(Date.now() * 0.004) * 0.08;
      for (const tr of trashItems) {
        mCtx.save();
        mCtx.translate(tr.x, tr.y);
        mCtx.rotate(tr.kind === 'ghostNet' ? wobble : -wobble);

        if (tr.kind === 'ghostNet') {
          // Tangled ghost fishing net mesh + bright orange buoy float + trailing rope & hook
          mCtx.save();
          // Trailing tangled nylon ropes
          mCtx.strokeStyle = '#6AD196';
          mCtx.lineWidth = 1.6;
          mCtx.beginPath();
          mCtx.moveTo(-16, -2);
          mCtx.bezierCurveTo(-24, 10, -14, 20, -20, 24);
          mCtx.moveTo(14, 6);
          mCtx.bezierCurveTo(22, 16, 10, 22, 16, 26);
          mCtx.stroke();

          // Net pouch polygon (semi-transparent tangled green-teal net)
          mCtx.fillStyle = 'rgba(72, 185, 130, 0.28)';
          mCtx.strokeStyle = '#7CE8AE';
          mCtx.lineWidth = 1.7;
          mCtx.beginPath();
          mCtx.moveTo(-14, -10);
          mCtx.quadraticCurveTo(2, -13, 15, -6);
          mCtx.quadraticCurveTo(18, 8, 9, 15);
          mCtx.quadraticCurveTo(-5, 18, -16, 9);
          mCtx.closePath();
          mCtx.fill();
          mCtx.stroke();

          // Criss-cross diamond mesh lines
          mCtx.strokeStyle = 'rgba(202, 255, 224, 0.85)';
          mCtx.lineWidth = 1.1;
          mCtx.beginPath();
          for (let d = -12; d <= 12; d += 6) {
            mCtx.moveTo(d - 6, -9);
            mCtx.lineTo(d + 7, 13);
            mCtx.moveTo(d + 7, -9);
            mCtx.lineTo(d - 6, 13);
          }
          mCtx.stroke();

          // Orange cylindrical fishing float buoy at top-left
          mCtx.fillStyle = '#FF7E3D';
          mCtx.strokeStyle = '#9C3B14';
          mCtx.lineWidth = 1.4;
          mCtx.beginPath();
          mCtx.ellipse(-10, -11, 7.5, 4.5, -0.3, 0, Math.PI * 2);
          mCtx.fill();
          mCtx.stroke();
          mCtx.fillStyle = 'rgba(255,255,255,0.55)';
          mCtx.beginPath();
          mCtx.ellipse(-11.5, -12.3, 3, 1.3, -0.3, 0, Math.PI * 2);
          mCtx.fill();

          // Small curved fishhook hanging on bottom-right
          mCtx.strokeStyle = '#E6EDF2';
          mCtx.lineWidth = 1.6;
          mCtx.beginPath();
          mCtx.moveTo(11, 10);
          mCtx.lineTo(13, 19);
          mCtx.arc(9.5, 19, 3.5, 0, Math.PI, false);
          mCtx.stroke();
          mCtx.restore();

          // Clear mini badge label
          mCtx.rotate(-(tr.kind === 'ghostNet' ? wobble : -wobble));
          mCtx.fillStyle = 'rgba(130, 32, 28, 0.88)';
          mCtx.fillRect(-35, 20, 70, 14);
          mCtx.strokeStyle = '#FFB4A8';
          mCtx.lineWidth = 1;
          mCtx.strokeRect(-35, 20, 70, 14);
          mCtx.fillStyle = '#FFF5F2';
          mCtx.font = 'bold 9.5px "Noto Sans KR", sans-serif';
          mCtx.textAlign = 'center';
          mCtx.fillText('유령 어구(폐그물)', 0, 30);
          mCtx.textAlign = 'left';
        } else {
          // Crumpled translucent PET bottle + red cap + floating plastic bag film
          mCtx.save();
          mCtx.rotate(-0.45);
          // Translucent PET bottle body
          mCtx.fillStyle = 'rgba(205, 240, 255, 0.72)';
          mCtx.strokeStyle = '#4B8FB8';
          mCtx.lineWidth = 1.5;
          mCtx.beginPath();
          mCtx.roundRect(-14, -7, 23, 14, 4);
          mCtx.fill();
          mCtx.stroke();

          // Bottle wrapper band (blue/yellow plastic label)
          mCtx.fillStyle = '#3B9AD9';
          mCtx.fillRect(-6, -6.5, 9, 13);
          mCtx.fillStyle = '#F7D24B';
          mCtx.fillRect(-2, -6.5, 3, 13);

          // Bottle neck & bright red screw cap
          mCtx.fillStyle = 'rgba(220, 245, 255, 0.85)';
          mCtx.strokeStyle = '#4B8FB8';
          mCtx.lineWidth = 1.2;
          mCtx.fillRect(9, -4, 4.5, 8);
          mCtx.strokeRect(9, -4, 4.5, 8);
          mCtx.fillStyle = '#E85349';
          mCtx.fillRect(13, -4.5, 4.5, 9);
          mCtx.strokeStyle = '#8F261F';
          mCtx.strokeRect(13, -4.5, 4.5, 9);

          // Bottle highlight ribs
          mCtx.strokeStyle = 'rgba(255,255,255,0.85)';
          mCtx.lineWidth = 1;
          mCtx.beginPath();
          mCtx.moveTo(-11, -3.5);
          mCtx.lineTo(7, -3.5);
          mCtx.stroke();
          mCtx.restore();

          // Floating torn plastic bag / microplastic flecks nearby
          mCtx.fillStyle = 'rgba(255, 248, 224, 0.75)';
          mCtx.strokeStyle = '#D99E4C';
          mCtx.lineWidth = 1.1;
          mCtx.beginPath();
          mCtx.moveTo(-20, 4);
          mCtx.quadraticCurveTo(-14, 12, -23, 15);
          mCtx.lineTo(-27, 9);
          mCtx.closePath();
          mCtx.fill();
          mCtx.stroke();

          // Clear mini badge label
          mCtx.rotate(wobble);
          mCtx.fillStyle = 'rgba(128, 78, 18, 0.88)';
          mCtx.fillRect(-35, 19, 70, 14);
          mCtx.strokeStyle = '#FFE08A';
          mCtx.lineWidth = 1;
          mCtx.strokeRect(-35, 19, 70, 14);
          mCtx.fillStyle = '#FFFBEA';
          mCtx.font = 'bold 9.5px "Noto Sans KR", sans-serif';
          mCtx.textAlign = 'center';
          mCtx.fillText('페트병·플라스틱', 0, 29);
          mCtx.textAlign = 'left';
        }
        mCtx.restore();
      }

      // Draw Conical Plankton Net + Rope from top hole
      mCtx.strokeStyle = 'rgba(255, 250, 232, 0.78)';
      mCtx.lineWidth = 2;
      mCtx.beginPath();
      mCtx.moveTo(260, 12);
      mCtx.lineTo(net.x, net.y - 16);
      mCtx.stroke();

      mCtx.save();
      mCtx.translate(net.x, net.y);
      if (net.tangleTimer > 0) {
        mCtx.rotate(Math.sin(now * 0.04) * 0.16);
      }
      mCtx.fillStyle = net.tangleTimer > 0 ? 'rgba(227, 107, 94, 0.45)' : 'rgba(255, 253, 244, 0.72)';
      mCtx.strokeStyle = net.tangleTimer > 0 ? '#D94B43' : '#F4D47C';
      mCtx.lineWidth = 2.6;
      mCtx.beginPath();
      mCtx.moveTo(-18, -14);
      mCtx.lineTo(18, -14);
      mCtx.lineTo(5, 20);
      mCtx.lineTo(-5, 20);
      mCtx.closePath();
      mCtx.fill();
      mCtx.stroke();
      mCtx.beginPath();
      mCtx.ellipse(0, -14, 18, 5, 0, 0, Math.PI * 2);
      mCtx.stroke();
      mCtx.restore();

      rafId = requestAnimationFrame(loop);
    }

    rafId = requestAnimationFrame(loop);
    refreshTankUi();

    releaseBtn.addEventListener('click', () => {
      mState.released = true;
      completeMission('marine');
      closeMinigame();
      openDialogue(null, {
        name: '해양 생물 채집 구멍 (조사 완료!)',
        tagColor: '#4E8DAA',
        portrait: 'krill',
        photoId: 'marineSampling',
        voicePitch: 480,
        pages: [
          '쓰레기(페트병·유령 어구)를 피해 표층·중층·심층에서 플랑크톤·크릴·북극대구를 직접 관찰하고 다시 바다로 건강하게 돌려보냈어!',
          '초상화를 누르면 실제 연구원이 [[원뿔형 채집망(플랑크톤 네트)]]으로 해양 생물을 채집해 조사하는 현장 사진도 볼 수 있어요!',
        ],
      });
    });

    state.minigameCleanup = () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
    };
  }

  // --- MISSION 3 (미션 A): 영구동토층 토양 코어 시추 (오거 드릴 3단계 + 메탄가스 탐침봉) ---
  function startPermafrostAugerGame() {
    ui.mgKicker.textContent = 'MISSION 03 · PERMAFROST SOIL CORE';
    ui.mgTitle.textContent = '영구동토층 토양 코어 시추 & 메탄(CH₄) 측정';
    ui.mgSubtitle.textContent =
      '원통 드릴(오거)로 1층(수평 정렬) → 2층(마찰열 조절 연타) → 3층(돌덩이 회피)을 뚫고 메탄가스를 측정하자!';

    const pf = state.research.permafrost;
    let stage = pf.done ? 4 : Math.max(1, pf.soilDepth + 1); // 1,2,3 drill stages, 4 methane probe
    let heat = 18;
    let drillHits = 0;
    let bubblePos = 15;
    let bubbleDir = 1;
    let hammerPos = 15;
    let hammerDir = 1;
    let rafId = null;

    function renderStage() {
      if (rafId) cancelAnimationFrame(rafId);
      const shaftPct = stage >= 4 ? 90 : (stage - 1) * 28 + 16;

      let ctrlHtml = '';
      if (stage === 1) {
        ctrlHtml = `
          <div>
            <h4 style="margin-bottom:4px;">1단계: 🌿 이끼 표토층 — 수직 수평계 맞추기</h4>
            <p style="font-size:0.84rem;color:#5D594E;">드릴이 한쪽으로 기울지 않도록 물방울이 초록 중앙에 올 때 버튼을 누르세요!</p>
            <div class="level-track">
              <div class="level-target-zone"></div>
              <div class="level-bubble" id="augerBubble" style="left:${bubblePos}%"></div>
            </div>
            <button type="button" id="stage1Btn" class="primary-cta">수평 고정 & 1층 시추! 🔩</button>
          </div>
        `;
      } else if (stage === 2) {
        ctrlHtml = `
          <div>
            <h4 style="margin-bottom:4px;">2단계: 🪨 진흙 활동층 — 마찰열 조절 연타</h4>
            <p style="font-size:0.84rem;color:#5D594E;">빠르게 연타해 뚫되(5회), 마찰열이 90℃ 이상 오르면 잠시 식혀 주세요!</p>
            <div style="margin:8px 0;font-size:0.86rem;font-weight:700;">시추 진척: <span id="stage2Count">${drillHits}/5</span> · 드릴 열기: <span id="heatText">${Math.round(heat)}℃</span></div>
            <div class="level-track" style="height:18px;margin-bottom:10px;">
              <div id="heatFill" style="height:100%;width:${heat}%;background:${heat > 75 ? '#D94B43' : '#E89B49'};transition:width 80ms;"></div>
            </div>
            <button type="button" id="stage2Btn" class="primary-cta">회전 드릴 연타! ⚙️ (${drillHits}/5)</button>
          </div>
        `;
      } else if (stage === 3) {
        ctrlHtml = `
          <div>
            <h4 style="margin-bottom:4px;">3단계: 🧊 영구동토층 — 돌덩이 회피 임팩트 해머링</h4>
            <p style="font-size:0.84rem;color:#5D594E;">얼음 속 돌덩이(🪨 양옆)를 피해 가운데 순수 얼음 구간에서 해머링을 2번 성공하세요!</p>
            <div class="timing-track" style="margin:12px 0;">
              <span style="position:absolute;left:16%;top:5px;font-size:1.1rem;">🪨</span>
              <span style="position:absolute;right:16%;top:5px;font-size:1.1rem;">🪨</span>
              <div class="timing-zone" style="width:28%;left:36%;"></div>
              <div class="timing-needle" id="hammerNeedle" style="left:${hammerPos}%"></div>
            </div>
            <button type="button" id="stage3Btn" class="primary-cta">임팩트 해머링! 🔨 (${drillHits}/2)</button>
          </div>
        `;
      } else {
        ctrlHtml = `
          <div>
            <h4 style="margin-bottom:6px;">🎉 토양 코어 채취 완료! 메탄(CH₄) 탐침 측정</h4>
            <p style="font-size:0.85rem;color:#4B5648;line-height:1.5;">
              3개 지층이 그대로 담긴 토양 코어를 뽑아냈어요! 아래 가스 탐침봉 버튼을 눌러 땅속에 갇혀 있던 메탄가스 수치를 측정해 보세요.
            </p>
            ${
              pf.methaneMeasured
                ? `<div class="mg-feedback" style="margin-top:10px;">🧪 <strong>탐침봉 측정 결과:</strong> 영구동토층 메탄(CH₄) 농도 <strong>1,920 ppb</strong>!<br/>이 얼음이 녹으면 메탄가스가 하늘로 빠져나와 지구 온난화를 더 빠르게 만들 수 있답니다.</div>
                   <button type="button" id="finishPermafrostBtn" class="primary-cta" style="margin-top:10px;">북극 탐험 도감에 기록 완료! 📘</button>`
                : `<button type="button" id="probeMethaneBtn" class="primary-cta" style="margin-top:10px;">가스 탐침봉 대고 CH₄ 측정! 🧪</button>`
            }
          </div>
        `;
      }

      ui.mgStage.innerHTML = `
        <div class="mg-panel">
          <div class="permafrost-stage">
            <div class="soil-column-card">
              <div class="soil-layer-badge">1층 · 이끼 표토층 ${pf.soilDepth >= 1 ? '✅' : ''}</div>
              <div class="soil-layer-badge">2층 · 진흙 활동층 ${pf.soilDepth >= 2 ? '✅' : ''}</div>
              <div class="soil-layer-badge">3층 · 얼음 영구동토층 ${pf.soilDepth >= 3 ? '✅' : ''}</div>
              <div class="auger-shaft" style="height:${shaftPct}%;"></div>
            </div>
            <div style="display:flex;flex-direction:column;justify-content:center;text-align:left;">
              ${ctrlHtml}
            </div>
          </div>
          <div class="mg-feedback" id="pfMsg">단계별로 신중하게 시추해 보세요!</div>
        </div>
      `;

      const pfMsg = document.getElementById('pfMsg');

      if (stage === 1) {
        const bubbleEl = document.getElementById('augerBubble');
        let last = performance.now();
        function tick1(now) {
          const dt = (now - last) / 1000;
          last = now;
          bubblePos += bubbleDir * 92 * dt;
          if (bubblePos >= 92) { bubblePos = 92; bubbleDir = -1; }
          if (bubblePos <= 8) { bubblePos = 8; bubbleDir = 1; }
          bubbleEl.style.left = `${bubblePos}%`;
          rafId = requestAnimationFrame(tick1);
        }
        rafId = requestAnimationFrame(tick1);

        document.getElementById('stage1Btn').addEventListener('click', () => {
          if (bubblePos >= 40 && bubblePos <= 60) {
            sound.playChime();
            pf.soilDepth = Math.max(pf.soilDepth, 1);
            stage = 2;
            drillHits = 0;
            heat = 20;
            renderStage();
          } else {
            sound.playAlert();
            pfMsg.textContent = '조금 기울었어요! 물방울이 초록 중앙 구간 안에 들어왔을 때 눌러 봐요.';
          }
        });
      } else if (stage === 2) {
        const coolTimer = () => {
          if (stage !== 2) return;
          heat = Math.max(12, heat - 1.1);
          const hf = document.getElementById('heatFill');
          const ht = document.getElementById('heatText');
          if (hf && ht) {
            hf.style.width = `${heat}%`;
            hf.style.background = heat > 75 ? '#D94B43' : '#E89B49';
            ht.textContent = `${Math.round(heat)}℃`;
          }
          rafId = requestAnimationFrame(coolTimer);
        };
        rafId = requestAnimationFrame(coolTimer);

        document.getElementById('stage2Btn').addEventListener('click', () => {
          if (heat >= 90) {
            sound.playAlert();
            pfMsg.textContent = '🔥 드릴이 너무 뜨거워졌어요! 잠깐 멈춰서 70℃ 이하로 식혀 주세요!';
            return;
          }
          heat = Math.min(100, heat + 24);
          drillHits++;
          sound.playVoiceBlip(350 + drillHits * 55);
          document.getElementById('stage2Count').textContent = `${drillHits}/5`;
          document.getElementById('stage2Btn').textContent = `회전 드릴 연타! ⚙️ (${drillHits}/5)`;
          if (drillHits >= 5) {
            pf.soilDepth = Math.max(pf.soilDepth, 2);
            stage = 3;
            drillHits = 0;
            sound.playChime();
            renderStage();
          }
        });
      } else if (stage === 3) {
        const needleEl = document.getElementById('hammerNeedle');
        let last = performance.now();
        function tick3(now) {
          const dt = (now - last) / 1000;
          last = now;
          hammerPos += hammerDir * 110 * dt;
          if (hammerPos >= 94) { hammerPos = 94; hammerDir = -1; }
          if (hammerPos <= 6) { hammerPos = 6; hammerDir = 1; }
          needleEl.style.left = `${hammerPos}%`;
          rafId = requestAnimationFrame(tick3);
        }
        rafId = requestAnimationFrame(tick3);

        document.getElementById('stage3Btn').addEventListener('click', () => {
          if (hammerPos >= 36 && hammerPos <= 64) {
            drillHits++;
            sound.playChime();
            if (drillHits >= 2) {
              pf.soilDepth = 3;
              stage = 4;
              renderStage();
            } else {
              document.getElementById('stage3Btn').textContent = `임팩트 해머링! 🔨 (${drillHits}/2)`;
              pfMsg.textContent = '명중! 한 번 더 돌덩이를 피해 영구동토층을 깨뜨려 보자!';
            }
          } else {
            sound.playAlert();
            pfMsg.textContent = '🪨 앗, 얼음 속 돌덩이에 부딪혔어요! 가운데 초록 구역에 맞춰 다시 때려 보세요.';
          }
        });
      } else {
        const probeBtn = document.getElementById('probeMethaneBtn');
        if (probeBtn) {
          probeBtn.addEventListener('click', () => {
            pf.methaneMeasured = true;
            completeMission('permafrost');
            sound.playChime();
            renderStage();
          });
        }
        const finBtn = document.getElementById('finishPermafrostBtn');
        if (finBtn) {
          finBtn.addEventListener('click', () => {
            closeMinigame();
            openDialogue(null, {
              name: '북극여우 뽀송이',
              tagColor: '#8CA36A',
              portrait: 'fox',
              photoId: 'fox',
              voicePitch: 540,
              pages: [
                '콩콩! 영구동토층 3단계 시추랑 메탄(CH₄) 수치 측정까지 대성공이야! 땅속 온실가스가 새어 나오지 않도록 지구를 지켜 주자!',
              ],
            });
          });
        }
      }
      refreshAllProgressUI();
    }

    state.minigameCleanup = () => {
      if (rafId) cancelAnimationFrame(rafId);
    };
    renderStage();
  }

  // --- MISSION 4 (현장 개별 비파괴 스캔 & 도감 3종 저장): 툰드라 식물 비파괴 스캔 ---
  function startTundraQuadratGame(targetKey = 'saxifrage') {
    const pState = state.research.tundraPlants.plants;
    const plantMeta = {
      saxifrage: {
        key: 'saxifrage',
        name: '자주범의귀',
        sub: '보라색 꽃잎으로 햇빛 열을 모으는 북극 툰드라 꽃',
        svg: PORTRAITS.saxifrage,
        fact: '강한 찬바람을 피해 키가 아주 낮고 방석처럼 뭉쳐 자라며, 진한 보라색 꽃잎이 햇빛 열을 모아 짧은 여름에도 얼른 씨앗을 맺어요.',
        x: 50,
        y: 48,
      },
      willow: {
        key: 'willow',
        name: '북극버들',
        sub: '땅을 기며 자라는 세상에서 가장 작은 나무',
        svg: PORTRAITS.willow,
        fact: '위로 자라면 강풍에 얼어버리기 때문에 땅바닥을 기듯이 낮게 자라고, 잎과 꽃에 난 솜털로 따뜻한 패딩처럼 열을 지킨답니다.',
        x: 50,
        y: 50,
      },
      lichen: {
        key: 'lichen',
        name: '지의류',
        sub: '균류와 조류가 함께 돌 위에서 살아가는 개척자',
        svg: PORTRAITS.lichen,
        fact: '흙이 거의 없는 바위 위에서도 햇빛과 수분만으로 천천히 자라며, 겨울철 배고픈 북극 순록의 소중한 먹이가 되어 줘요.',
        x: 50,
        y: 50,
      },
    };
    const info = plantMeta[targetKey] || plantMeta.saxifrage;
    const realPhoto = getPhotoById(info.key);
    let loupeInspected = Boolean(pState[info.key]);

    ui.mgKicker.textContent = 'MISSION 04 · NON-DESTRUCTIVE TUNDRA FLORA SCAN';
    ui.mgTitle.textContent = `툰드라 현장 스캔: ${info.name}`;
    ui.mgSubtitle.textContent =
      '북극 식물은 자라는 속도가 아주 느려서 절대 뽑지 않아요! 방형구·확대경(루페)을 식물 위에 대고 클릭한 뒤 도감에 저장하자!';

    function renderSingleScan() {
      const doneCount = Object.values(pState).filter(Boolean).length;
      const savedThis = Boolean(pState[info.key]);
      ui.mgStage.innerHTML = `
        <div class="mg-panel">
          <div style="font-size:0.86rem;font-weight:800;color:#4B663B;margin-bottom:6px;">
            🌿 툰드라 도감 식물 저장 현황: ${doneCount} / 3종 (현장에서 1종씩 스캔!)
          </div>
          <div class="quadrat-field" id="quadratField" style="height:210px;">
            <button type="button" class="quadrat-plant ${loupeInspected ? 'scanned' : ''}"
              id="scanTargetPlantBtn" style="left:${info.x}%;top:${info.y}%;width:78px;height:78px;" title="${info.name} 비파괴 스캔">
              ${info.svg}
            </button>
            <div class="quadrat-loupe" id="quadratLoupe" style="left:22%;top:34%;"></div>
          </div>

          ${
            loupeInspected && realPhoto
              ? `
              <div class="compare-split" style="margin-top:8px;text-align:left;">
                <div class="compare-box" style="padding:8px;">
                  <span class="compare-label">🔍 확대경 관찰 기록</span>
                  <p style="font-size:0.8rem;line-height:1.5;color:#4E4B42;"><strong>${info.name}</strong> (${info.sub})<br/>${info.fact}</p>
                </div>
                <div class="compare-box" style="padding:8px;">
                  <span class="compare-label">📸 실제 북극 사진</span>
                  ${renderRealPhotoHtml(realPhoto)}
                </div>
              </div>`
              : `<div class="mg-feedback" style="margin-top:8px;">🔍 방형구·확대경(루페)을 가운데 <strong>${info.name}</strong> 위로 옮겨서 클릭해 관찰해 보세요! (뽑지 마세요!)</div>`
          }

          <div class="plant-scan-grid" style="margin-top:10px;">
            ${Object.values(plantMeta)
              .map(
                (t) => `
              <div class="plant-scan-card ${pState[t.key] ? 'scanned' : ''}">
                ${t.svg}
                <strong>${t.name}</strong>
                <span>${pState[t.key] ? '도감 저장 ✅' : t.key === info.key ? '관찰 중 🔍' : '툰드라에서 찾기'}</span>
              </div>`
              )
              .join('')}
          </div>
        </div>
        <div style="text-align:center;margin-top:10px;">
          <button type="button" id="saveSinglePlantBtn" class="primary-cta" ${loupeInspected ? '' : 'disabled'}>
            ${
              savedThis
                ? doneCount === 3
                  ? '3종 모두 도감 저장 완료! 닫기 ✅'
                  : '이미 도감에 저장됨 · 남은 식물 찾으러 가기 🧭'
                : `📘 '${info.name}' 북극 탐험 도감에 저장하기!`
            }
          </button>
        </div>
      `;

      attachPhotoFallbacks(ui.mgStage);
      const field = document.getElementById('quadratField');
      const loupe = document.getElementById('quadratLoupe');
      field.addEventListener('pointermove', (e) => {
        const r = field.getBoundingClientRect();
        const lx = Math.max(40, Math.min(r.width - 40, e.clientX - r.left));
        const ly = Math.max(40, Math.min(r.height - 40, e.clientY - r.top));
        loupe.style.left = `${lx}px`;
        loupe.style.top = `${ly}px`;
      });

      document.getElementById('scanTargetPlantBtn').addEventListener('click', () => {
        loupeInspected = true;
        sound.playChime();
        renderSingleScan();
      });

      document.getElementById('saveSinglePlantBtn').addEventListener('click', () => {
        if (!pState[info.key]) {
          pState[info.key] = true;
          sound.playChime();
          checkTundraPlantsCompletion();
          refreshAllProgressUI();
        }
        const total = Object.values(pState).filter(Boolean).length;
        closeMinigame();
        state.playerEmote = { text: total === 3 ? '🎉 식물 3종 완료!' : `📘 저장 (${total}/3)`, timer: 2.0 };
        if (total === 3) {
          openDialogue(null, {
            name: '자주범의귀 & 북극 친구들',
            tagColor: '#9C73C9',
            portrait: 'saxifrage',
            photoId: 'tundraHabitat',
            voicePitch: 610,
            pages: [
              '와아! 툰드라를 직접 돌아다니며 자주범의귀·북극버들·지의류 3종을 한 포기도 뽑지 않고 모두 도감에 저장했어! 미션 4 완료야! 초상화를 눌러 실제 스발바르 툰드라 군락 사진도 확인해 봐!',
            ],
          });
        }
      });
    }

    renderSingleScan();
  }

  // --- MISSION 5: 북극곰 망원경 원거리 관측 (100m 안전 거리 + 움직이는 어미·아기 곰 추적 촬영) ---
  function startBearBinocularGame() {
    ui.mgKicker.textContent = 'MISSION 05 · SAFE POLAR BEAR WATCH';
    ui.mgTitle.textContent = '어미·아기 북극곰 망원경 원거리 관측';
    ui.mgSubtitle.textContent =
      '안전 거리(100m 이상)를 지키며, 천천히 움직이는 어미·아기 북극곰을 마우스로 따라가 초점 슬라이더를 맞춰 촬영하자!';

    let aimX = 0;
    let aimY = 0;
    let bearBaseX = -45;
    let bearBaseY = 16;
    let focusVal = 20;
    const targetFocus = 78;
    let rafId = null;

    const bearFamilySvg = `
      <svg viewBox="0 0 120 90" width="118" height="88">
        <rect width="120" height="90" rx="18" fill="#CBE7F4" opacity="0.4"/>
        <!-- Mother Bear -->
        <circle cx="34" cy="30" r="7" fill="#FFFDF8" stroke="#57554B" stroke-width="2"/>
        <circle cx="56" cy="30" r="7" fill="#FFFDF8" stroke="#57554B" stroke-width="2"/>
        <ellipse cx="45" cy="54" rx="22" ry="18" fill="#FFFDF8" stroke="#57554B" stroke-width="2.4"/>
        <circle cx="45" cy="40" r="16" fill="#FFFDF8" stroke="#57554B" stroke-width="2.4"/>
        <ellipse cx="45" cy="43" rx="6" ry="4.5" fill="#EDE4D5"/>
        <ellipse cx="45" cy="41.5" rx="3" ry="2.2" fill="#3B3832"/>
        <circle cx="39" cy="37" r="2.2" fill="#3B3832"/>
        <circle cx="51" cy="37" r="2.2" fill="#3B3832"/>
        <!-- Baby Cub -->
        <circle cx="80" cy="46" r="4.5" fill="#FFFDF8" stroke="#57554B" stroke-width="1.8"/>
        <circle cx="94" cy="46" r="4.5" fill="#FFFDF8" stroke="#57554B" stroke-width="1.8"/>
        <ellipse cx="87" cy="64" rx="13" ry="11" fill="#FFFDF8" stroke="#57554B" stroke-width="2"/>
        <circle cx="87" cy="54" r="10" fill="#FFFDF8" stroke="#57554B" stroke-width="2"/>
        <circle cx="87" cy="56" r="2" fill="#3B3832"/>
        <circle cx="83" cy="52" r="1.5" fill="#3B3832"/>
        <circle cx="91" cy="52" r="1.5" fill="#3B3832"/>
      </svg>
    `;

    ui.mgStage.innerHTML = `
      <div class="mg-panel">
        <div style="display:flex;justify-content:center;gap:10px;margin-bottom:8px;flex-wrap:wrap;">
          <span id="bearDistBadge" style="padding:4px 12px;border-radius:9999px;background:#DCF5E1;border:1.5px solid #5BB07A;color:#1F5B39;font-size:0.82rem;font-weight:800;">
            ✅ 안전 거리: 124m (100m 이상 안전)
          </span>
        </div>
        <div class="bino-viewport" id="binoViewport">
          <div class="bino-bear-layer" id="binoBearLayer">
            ${bearFamilySvg}
          </div>
          <div class="bino-crosshair">
            <div class="bino-ring" id="binoRing"></div>
          </div>
          <div class="bino-flash" id="binoFlash"></div>
        </div>
        <div class="focus-slider-wrap">
          <span>🔭 초점 조절:</span>
          <input type="range" id="focusRange" min="0" max="100" value="${focusVal}" />
          <span id="focusPctText">흐림</span>
        </div>
        <p id="binoStatus" style="margin-top:8px;font-size:0.86rem;font-weight:700;color:#6E5F47;">
          망원경 안에서 마우스를 움직여 이동하는 어미·아기 북극곰을 가운데 원에 맞추고 초점을 조절하세요!
        </p>
        <div style="margin-top:10px;">
          <button type="button" id="snapBearBtn" class="primary-cta" disabled>찰칵! 어미·아기 북극곰 안전 촬영 📸</button>
        </div>
      </div>
    `;

    const viewport = document.getElementById('binoViewport');
    const bearLayer = document.getElementById('binoBearLayer');
    const ringEl = document.getElementById('binoRing');
    const focusRange = document.getElementById('focusRange');
    const focusPctText = document.getElementById('focusPctText');
    const statusEl = document.getElementById('binoStatus');
    const snapBtn = document.getElementById('snapBearBtn');
    const flashEl = document.getElementById('binoFlash');
    const distBadge = document.getElementById('bearDistBadge');

    function updateOptics() {
      const offsetX = bearBaseX - aimX;
      const offsetY = bearBaseY - aimY;
      const distCenter = Math.hypot(offsetX, offsetY);
      const focusDiff = Math.abs(focusVal - targetFocus);
      const blurPx = Math.max(0, (focusDiff / 10) * 2.2);

      bearLayer.style.transform = `translate(${offsetX.toFixed(1)}px, ${offsetY.toFixed(1)}px)`;
      bearLayer.style.filter = `blur(${blurPx.toFixed(1)}px)`;

      // Dynamic safety distance display (>=100m safe, <100m simulated hazard if zooming dangerously close edge)
      const simMeters = Math.round(128 - (focusVal > 92 ? 36 : 0) - Math.abs(aimX) * 0.08);
      if (simMeters >= 100) {
        distBadge.textContent = `✅ 안전 거리: ${simMeters}m (100m 이상 안전)`;
        distBadge.style.background = '#DCF5E1';
        distBadge.style.borderColor = '#5BB07A';
        distBadge.style.color = '#1F5B39';
      } else {
        distBadge.textContent = `⚠️ 거리 주의: ${simMeters}m (위험! 초점 확대 과도)`;
        distBadge.style.background = '#FDE5E2';
        distBadge.style.borderColor = '#D94B43';
        distBadge.style.color = '#9B2F29';
      }

      const centered = distCenter < 28;
      const focused = focusDiff < 11;
      const ready = centered && focused && simMeters >= 100;

      ringEl.classList.toggle('locked', ready);
      focusPctText.textContent = focused ? '선명해요! ✅' : '조절 중...';
      snapBtn.disabled = !ready;

      if (ready) {
        statusEl.textContent = '포착 성공! 어미·아기 곰이 가운데 있고 초점도 선명해요! 촬영 버튼을 눌러요!';
        statusEl.style.color = '#3E7A4A';
      } else if (!centered) {
        statusEl.textContent = '마우스를 움직여 천천히 이동하는 어미·아기 북극곰을 원 가운데로 따라가세요!';
        statusEl.style.color = '#6E5F47';
      } else {
        statusEl.textContent = '어미·아기 곰을 잘 따라갔어요! 아래 초점 슬라이더로 선명하게 맞추세요!';
        statusEl.style.color = '#4B7B94';
      }
    }

    function tickBear(now) {
      const t = now * 0.0012;
      bearBaseX = Math.sin(t) * 68;
      bearBaseY = Math.cos(t * 0.75) * 24;
      updateOptics();
      rafId = requestAnimationFrame(tickBear);
    }
    rafId = requestAnimationFrame(tickBear);

    viewport.addEventListener('pointermove', (e) => {
      const r = viewport.getBoundingClientRect();
      const nx = ((e.clientX - r.left) / r.width - 0.5) * 165;
      const ny = ((e.clientY - r.top) / r.height - 0.5) * 90;
      aimX = -nx;
      aimY = -ny;
      updateOptics();
    });

    focusRange.addEventListener('input', () => {
      focusVal = Number(focusRange.value);
      updateOptics();
    });

    snapBtn.addEventListener('click', () => {
      cancelAnimationFrame(rafId);
      sound.playShutter();
      flashEl.classList.add('active');
      completeMission('bearWatch');
      setTimeout(() => {
        flashEl.classList.remove('active');
        closeMinigame();
        openDialogue(null, {
          name: '북극제비갈매기 티니 (관측 성공!)',
          tagColor: '#5697B8',
          portrait: 'tern',
          photoId: 'bearCub',
          voicePitch: 640,
          pages: [
            '찰칵! 100m 이상 안전 거리를 지키면서 움직이는 어미·아기 북극곰 가족을 선명하게 찍었네! 초상화를 눌러 실제 아기 곰 사진도 꼭 확인해 봐!',
          ],
        });
      }, 360);
    });

    state.minigameCleanup = () => cancelAnimationFrame(rafId);
  }

  // --- MISSION 6 (실내 1F): 암시야 실체 현미경 세밀화 판독 ---
  function startMicroscopeGame() {
    ui.mgKicker.textContent = 'INDOOR MISSION 06 · 1F STEREO MICROSCOPE';
    ui.mgTitle.textContent = '실체 현미경 미세플라스틱 & 플랑크톤 분석';
    ui.mgSubtitle.textContent =
      '암시야 원형 렌즈 슬라이드를 드래그해 마이크로미터 눈금 아래 초점을 맞추고, 크릴과 미세플라스틱 3종을 클릭해 판독하자!';

    const mState = state.research.microscope;
    let slideX = -12;
    let slideY = 10;
    let focusVal = mState.focused ? 72 : 24;
    const targetFocus = 72;
    let dragging = false;
    let lx = 0;
    let ly = 0;

    // High-resolution anatomical/structural SVGs
    const items = [
      {
        idx: 0,
        label: '북극 크릴 (동물성 플랑크톤)',
        x: 82,
        y: 88,
        note: '🦐 [판독 완료] 북극 크릴: 투명한 갑각 속 주황 내장, 검은 겹눈, 긴 더듬이와 마디진 꼬리·가슴다리가 선명하게 관찰돼요!',
        svg: `
          <svg viewBox="0 0 64 64" width="56" height="56">
            <path d="M18 35 Q28 20 44 26 Q54 31 50 38 Q39 32 24 41 Z" fill="rgba(244, 173, 152, 0.72)" stroke="#FFD1BA" stroke-width="1.6"/>
            <ellipse cx="32" cy="29" rx="7" ry="3.2" fill="#E86A42" opacity="0.85"/>
            <line x1="39" y1="26" x2="36" y2="35" stroke="#FFF2E8" stroke-width="1"/>
            <line x1="44" y1="28" x2="41" y2="36" stroke="#FFF2E8" stroke-width="1"/>
            <circle cx="22" cy="32" r="2.6" fill="#10151C"/>
            <path d="M19 33 Q8 24 4 28 M19 35 Q7 36 4 42" fill="none" stroke="#FFC4AE" stroke-width="1.3" stroke-linecap="round"/>
            <path d="M28 38 L26 48 M33 38 L31 47 M38 37 L37 46" stroke="#FFB79C" stroke-width="1.2" stroke-linecap="round"/>
            <path d="M50 37 L59 34 L56 42 Z" fill="#F29B8E"/>
          </svg>`,
      },
      {
        idx: 1,
        label: '빨간 미세섬유 실타래',
        x: 196,
        y: 82,
        note: '🧵 [판독 완료] 빨간 합성 미세섬유: 폴리에스터·아크릴 등 합성섬유 의류 세탁 시 빠져나온 꼬인 실타래가 확인되었어요!',
        svg: `
          <svg viewBox="0 0 64 64" width="52" height="52">
            <path d="M10 44 C18 14, 28 48, 34 22 C40 6, 48 44, 54 16" fill="none" stroke="#FF5852" stroke-width="2.6" stroke-linecap="round"/>
            <path d="M14 26 C26 16, 22 46, 38 36 C48 28, 42 12, 52 34" fill="none" stroke="#FF8D85" stroke-width="1.8" stroke-linecap="round"/>
            <path d="M20 48 Q32 30 46 46" fill="none" stroke="#E0342F" stroke-width="1.5" stroke-linecap="round"/>
          </svg>`,
      },
      {
        idx: 2,
        label: '파란 거친 플라스틱 파편',
        x: 102,
        y: 196,
        note: '🔷 [판독 완료] 파란 플라스틱 파편: 햇빛과 파도에 부서진 어구·비닐에서 떨어져 나온 날카롭고 반투명한 파편이에요!',
        svg: `
          <svg viewBox="0 0 64 64" width="50" height="50">
            <polygon points="14,22 34,11 49,24 44,44 22,50 11,36" fill="rgba(85, 178, 240, 0.72)" stroke="#A7E0FF" stroke-width="1.8" stroke-linejoin="miter"/>
            <polyline points="20,24 33,29 44,24 M33,29 28,45" fill="none" stroke="#DFF5FF" stroke-width="1.2"/>
          </svg>`,
      },
      {
        idx: 3,
        label: '노란 매끈한 마이크로비드',
        x: 204,
        y: 186,
        note: '🟡 [판독 완료] 노란 구형 마이크로비드: 치약·세정제 등 미세 구슬 플라스틱으로 매끈하게 빛나며 먹이로 오인되기 쉬워요!',
        svg: `
          <svg viewBox="0 0 64 64" width="46" height="46">
            <defs>
              <radialGradient id="beadGrad" cx="35%" cy="32%" r="65%">
                <stop offset="0%" stop-color="#FFFBE0"/>
                <stop offset="45%" stop-color="#FFD84D"/>
                <stop offset="100%" stop-color="#B87E14"/>
              </radialGradient>
            </defs>
            <circle cx="32" cy="32" r="14" fill="url(#beadGrad)" stroke="#FFF0A8" stroke-width="1.5"/>
            <ellipse cx="26" cy="25" rx="4" ry="2.2" transform="rotate(-25 26 25)" fill="#FFFFFF" opacity="0.85"/>
          </svg>`,
      },
    ];

    ui.mgStage.innerHTML = `
      <div class="mg-panel">
        <div class="microscope-darkfield" id="microLens">
          <div class="microscope-slide" id="microSlide" style="width:280px;height:280px;">
            ${items
              .map(
                (it) => `
              <button type="button" class="microscope-specimen-btn ${mState.collected[it.idx] ? 'found' : ''}"
                data-midx="${it.idx}" style="left:${it.x}px;top:${it.y}px;" title="${it.label}">
                ${it.svg}
              </button>`
              )
              .join('')}
          </div>
          <div class="microscope-reticle"></div>
          <span style="position:absolute;bottom:10px;left:50%;transform:translateX(-50%);font-size:0.65rem;color:#9CE4FA;pointer-events:none;font-weight:700;">1 눈금 = 100 μm</span>
        </div>
        <div class="focus-slider-wrap">
          <span>🔬 미동 나사 초점:</span>
          <input type="range" id="microFocusRange" min="0" max="100" value="${focusVal}" />
          <span id="microFocusText">조절 중</span>
        </div>
        <div class="micro-tray" id="microTray">
          ${items
            .map(
              (it) => `
            <div class="micro-tray-slot ${mState.collected[it.idx] ? 'filled' : ''}" data-slot="${it.idx}">
              ${mState.collected[it.idx] ? '✅ ' : '⬜ '}${it.label.split(' ')[0]} ${it.label.split(' ')[1] || ''}
            </div>`
            )
            .join('')}
        </div>
      </div>
      <div class="mg-feedback" id="microFeedback">
        암시야 슬라이드를 드래그하고 초점 슬라이더를 맞춰 고해상도 표본을 선명하게 만든 뒤 하나씩 클릭해 판독하세요!
      </div>
      <div style="text-align:center;">
        <button type="button" id="saveMicroBtn" class="primary-cta" ${mState.collected.every(Boolean) ? '' : 'disabled'}>
          ${mState.collected.every(Boolean) ? '현미경 판독 결과 도감 저장! 📘' : '크릴과 미세플라스틱 3종을 모두 판독하세요'}
        </button>
      </div>
    `;

    const lens = document.getElementById('microLens');
    const slide = document.getElementById('microSlide');
    const focusRange = document.getElementById('microFocusRange');
    const focusText = document.getElementById('microFocusText');
    const feedback = document.getElementById('microFeedback');
    const saveBtn = document.getElementById('saveMicroBtn');

    function updateMicroView() {
      const diff = Math.abs(focusVal - targetFocus);
      const blurPx = Math.max(0, (diff / 10) * 2.4);
      slide.style.transform = `translate(${slideX}px, ${slideY}px)`;
      slide.style.filter = `blur(${blurPx.toFixed(1)}px)`;
      const clear = diff < 12;
      mState.focused = clear || mState.focused;
      focusText.textContent = clear ? '고배율 초점 완료! ✅' : '흐릿해요';
    }

    lens.addEventListener('pointerdown', (e) => {
      if (e.target.closest('.microscope-specimen-btn')) return;
      dragging = true;
      lx = e.clientX;
      ly = e.clientY;
      lens.setPointerCapture(e.pointerId);
    });
    lens.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      slideX = Math.max(-55, Math.min(55, slideX + (e.clientX - lx)));
      slideY = Math.max(-55, Math.min(55, slideY + (e.clientY - ly)));
      lx = e.clientX;
      ly = e.clientY;
      updateMicroView();
    });
    lens.addEventListener('pointerup', () => {
      dragging = false;
    });

    focusRange.addEventListener('input', () => {
      focusVal = Number(focusRange.value);
      updateMicroView();
    });

    ui.mgStage.querySelectorAll('.microscope-specimen-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (Math.abs(focusVal - targetFocus) >= 12) {
          sound.playAlert();
          feedback.textContent = '아직 초점이 흐릿해요! 미동 나사 슬라이더를 맞춰 선명해진 뒤 표본을 눌러 판독해 보자!';
          return;
        }
        const idx = Number(btn.dataset.midx);
        mState.collected[idx] = true;
        btn.classList.add('found');
        const slot = ui.mgStage.querySelector(`[data-slot="${idx}"]`);
        if (slot) {
          slot.classList.add('filled');
          slot.textContent = `✅ ${items[idx].label}`;
        }
        sound.playVoiceBlip(580);
        feedback.innerHTML = items[idx].note;

        if (mState.collected.every(Boolean)) {
          saveBtn.disabled = false;
          saveBtn.textContent = '현미경 판독 결과 도감 저장! 📘';
          sound.playChime();
        }
        refreshAllProgressUI();
      });
    });

    saveBtn.addEventListener('click', () => {
      completeMission('microscope');
      closeMinigame();
      openDialogue(null, {
        name: '다산기지 해양 연구원 (판독 완료)',
        tagColor: '#5697B8',
        portrait: 'microscope',
        voicePitch: 470,
        pages: [
          '고배율 암시야 현미경으로 북극 크릴과 빨간 미세섬유·파란 파편·노란 마이크로비드를 완벽히 구분했구나! 도감에 기록되었어!',
        ],
      });
    });

    updateMicroView();
  }

  // --- MISSION 7 (실내 1F): 진공 챔버 해동·성분 분석 & 산업혁명 이전 vs 현재 막대그래프 비교 ---
  function startGasGraphGame() {
    ui.mgKicker.textContent = 'INDOOR MISSION 07 · 1F VACUUM THAW CHAMBER';
    ui.mgTitle.textContent = '진공 챔버 얼음 해동 & 성분 분석 실험';
    ui.mgSubtitle.textContent =
      '진공 챔버로 바깥 공기를 막고 얼음을 녹여 여러 성분을 분석한 뒤, 2단계 막대그래프를 완성하자!';

    const gState = state.research.gasGraph;
    if (typeof gState.vacuumSteps !== 'number') gState.vacuumSteps = gState.thawed ? 3 : 0;
    if (typeof gState.iceMelted !== 'boolean') gState.iceMelted = !!gState.thawed;
    if (typeof gState.meltProgress !== 'number') gState.meltProgress = gState.thawed ? 1 : 0;
    if (!gState.captured) {
      gState.captured = gState.thawed
        ? { co2: true, ch4: true, dust: true }
        : { co2: false, ch4: false, dust: false };
    }

    const choices = [190, 280, 420];
    let wrongMsg = '';
    let rafId = null;

    // Animated particles inside the vacuum chamber
    const roomAir = Array.from({ length: 18 }, (_, i) => ({
      x: 155 + (i % 6) * 38 + Math.random() * 14,
      y: 55 + Math.floor(i / 6) * 28 + Math.random() * 14,
      vx: (Math.random() - 0.5) * 42,
      vy: (Math.random() - 0.5) * 32,
    }));

    const orbSpecs = [
      { key: 'co2', label: 'CO₂', full: '💨 이산화탄소(CO₂)', color: '#4E8DAA', x: 215, y: 74, phase: 0 },
      { key: 'ch4', label: 'CH₄', full: '🔥 메탄가스(CH₄)', color: '#E07D42', x: 278, y: 58, phase: 2.1 },
      { key: 'dust', label: '화산재', full: '🌋 화산재·꽃가루', color: '#8C6D52', x: 338, y: 78, phase: 4.2 },
    ];

    function stopRaf() {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    }

    function captureComponent(key) {
      if (!gState.iceMelted || gState.meltProgress < 0.85 || gState.captured[key]) return;
      gState.captured[key] = true;
      sound.playVoiceBlip(key === 'co2' ? 520 : key === 'ch4' ? 600 : 680);
      if (gState.captured.co2 && gState.captured.ch4 && gState.captured.dust) {
        gState.thawed = true;
        sound.playChime();
        refreshAllProgressUI();
      }
      renderChamber();
    }

    function drawChamberCanvas(cCtx, w, h, t) {
      cCtx.clearRect(0, 0, w, h);

      // Background workbench
      const bgGrad = cCtx.createLinearGradient(0, 0, 0, h);
      bgGrad.addColorStop(0, '#EDF6FC');
      bgGrad.addColorStop(1, '#DCECF6');
      cCtx.fillStyle = bgGrad;
      cCtx.fillRect(0, 0, w, h);

      cCtx.fillStyle = '#CBB99B';
      cCtx.fillRect(0, 152, w, 34);
      cCtx.strokeStyle = '#9A8767';
      cCtx.lineWidth = 2;
      cCtx.beginPath();
      cCtx.moveTo(0, 152);
      cCtx.lineTo(w, 152);
      cCtx.stroke();

      // Left: Vacuum Pump + Pipe + Pressure Gauge
      cCtx.strokeStyle = '#6A7E8C';
      cCtx.lineWidth = 6;
      cCtx.beginPath();
      cCtx.moveTo(86, 128);
      cCtx.lineTo(154, 128);
      cCtx.stroke();

      // Pump body
      cCtx.fillStyle = '#5D7B8E';
      cCtx.strokeStyle = '#3B5160';
      cCtx.lineWidth = 2;
      cCtx.beginPath();
      cCtx.roundRect(18, 98, 72, 54, 10);
      cCtx.fill();
      cCtx.stroke();
      cCtx.fillStyle = '#FFF9E8';
      cCtx.font = 'bold 10px sans-serif';
      cCtx.textAlign = 'center';
      cCtx.fillText('진공 펌프', 54, 142);

      // Gauge dial
      const atmList = [1.0, 0.5, 0.15, 0.0];
      const atm = atmList[Math.min(3, gState.vacuumSteps)];
      cCtx.fillStyle = '#FFFDF7';
      cCtx.strokeStyle = '#3B5160';
      cCtx.lineWidth = 2;
      cCtx.beginPath();
      cCtx.arc(54, 62, 26, 0, Math.PI * 2);
      cCtx.fill();
      cCtx.stroke();

      const angle = Math.PI * (0.85 + (1 - atm) * 1.3);
      cCtx.strokeStyle = atm === 0 ? '#3E8E41' : '#D95D4E';
      cCtx.lineWidth = 2.6;
      cCtx.beginPath();
      cCtx.moveTo(54, 62);
      cCtx.lineTo(54 + Math.cos(angle) * 18, 62 + Math.sin(angle) * 18);
      cCtx.stroke();

      cCtx.fillStyle = atm === 0 ? '#2A6D2E' : '#8A3B2E';
      cCtx.font = 'bold 9.5px sans-serif';
      cCtx.fillText(`${atm.toFixed(2)} atm`, 54, 114);
      cCtx.fillStyle = atm === 0 ? '#2A6D2E' : '#4A5D68';
      cCtx.fillText(atm === 0 ? '진공 완료!' : '공기 있음', 54, 30);

      // Right pipe to Gas Analyzer
      cCtx.strokeStyle = '#6A7E8C';
      cCtx.lineWidth = 6;
      cCtx.beginPath();
      cCtx.moveTo(372, 64);
      cCtx.lineTo(426, 64);
      cCtx.lineTo(426, 98);
      cCtx.stroke();

      // Right: Gas Analyzer Box
      cCtx.fillStyle = '#425A6D';
      cCtx.strokeStyle = '#2A3D4D';
      cCtx.lineWidth = 2;
      cCtx.beginPath();
      cCtx.roundRect(410, 44, 114, 108, 12);
      cCtx.fill();
      cCtx.stroke();

      cCtx.fillStyle = '#E8F6FF';
      cCtx.font = 'bold 10.5px sans-serif';
      cCtx.fillText('질량 성분 분석기', 467, 62);

      const ledItems = [
        { k: 'co2', txt: 'CO₂ 측정', y: 84, col: '#69C5E8' },
        { k: 'ch4', txt: 'CH₄ 측정', y: 108, col: '#FF9E57' },
        { k: 'dust', txt: '화산재·먼지', y: 132, col: '#D6B78D' },
      ];
      ledItems.forEach((led) => {
        const on = gState.captured[led.k];
        cCtx.fillStyle = on ? '#223A2E' : '#263644';
        cCtx.beginPath();
        cCtx.roundRect(420, led.y - 12, 94, 19, 6);
        cCtx.fill();
        cCtx.fillStyle = on ? led.col : '#566977';
        cCtx.beginPath();
        cCtx.arc(432, led.y - 2.5, 4.5, 0, Math.PI * 2);
        cCtx.fill();
        cCtx.fillStyle = on ? '#FFFFFF' : '#8FA2B0';
        cCtx.font = 'bold 9.5px sans-serif';
        cCtx.textAlign = 'left';
        cCtx.fillText(led.txt + (on ? ' ✓' : ''), 442, led.y + 1);
      });
      cCtx.textAlign = 'center';

      // Center: Bell Jar Base & Glass Chamber
      cCtx.fillStyle = '#7E909C';
      cCtx.strokeStyle = '#4B5B66';
      cCtx.lineWidth = 2;
      cCtx.beginPath();
      cCtx.roundRect(140, 140, 250, 16, 6);
      cCtx.fill();
      cCtx.stroke();

      // Heater glow if melting
      if (gState.iceMelted) {
        const glowAlpha = 0.28 + Math.sin(t * 6) * 0.1;
        cCtx.fillStyle = `rgba(245, 138, 66, ${glowAlpha.toFixed(2)})`;
        cCtx.beginPath();
        cCtx.roundRect(166, 136, 198, 6, 3);
        cCtx.fill();
      }

      // Chamber interior fill (darker/cleaner vacuum vs hazy room air)
      cCtx.save();
      cCtx.beginPath();
      cCtx.moveTo(154, 140);
      cCtx.lineTo(154, 62);
      cCtx.quadraticCurveTo(154, 20, 265, 20);
      cCtx.quadraticCurveTo(376, 20, 376, 62);
      cCtx.lineTo(376, 140);
      cCtx.closePath();
      cCtx.fillStyle = gState.vacuumSteps >= 3 ? 'rgba(218, 243, 255, 0.55)' : 'rgba(195, 214, 224, 0.65)';
      cCtx.fill();
      cCtx.strokeStyle = '#6A94AC';
      cCtx.lineWidth = 2.6;
      cCtx.stroke();
      cCtx.clip();

      // Room air particles remaining before full vacuum
      const remainCount = Math.max(0, Math.round((1 - gState.vacuumSteps / 3) * roomAir.length));
      for (let i = 0; i < remainCount; i++) {
        const p = roomAir[i];
        cCtx.fillStyle = 'rgba(110, 135, 150, 0.65)';
        cCtx.beginPath();
        cCtx.arc(p.x, p.y, 3.2, 0, Math.PI * 2);
        cCtx.fill();
      }

      // Two ice samples inside jar (shrink as meltProgress rises)
      const melt = gState.meltProgress;
      const iceScale = Math.max(0.18, 1 - melt * 0.82);

      // Puddles when melted
      if (melt > 0.05) {
        cCtx.fillStyle = 'rgba(130, 205, 238, 0.75)';
        cCtx.beginPath();
        cCtx.ellipse(212, 136, 14 + melt * 24, 4 + melt * 3, 0, 0, Math.PI * 2);
        cCtx.ellipse(318, 136, 14 + melt * 24, 4 + melt * 3, 0, 0, Math.PI * 2);
        cCtx.fill();
      }

      // Ice Block 1: 1750s
      const iw = 44 * iceScale;
      const ih = 34 * iceScale;
      cCtx.fillStyle = '#DFF7EF';
      cCtx.strokeStyle = '#6FA69A';
      cCtx.lineWidth = 1.8;
      cCtx.beginPath();
      cCtx.roundRect(212 - iw / 2, 136 - ih, iw, ih, 5);
      cCtx.fill();
      cCtx.stroke();

      // Ice Block 2: 2020s
      cCtx.fillStyle = '#D5EEFF';
      cCtx.strokeStyle = '#649AC2';
      cCtx.beginPath();
      cCtx.roundRect(318 - iw / 2, 136 - ih, iw, ih, 5);
      cCtx.fill();
      cCtx.stroke();

      // Extracted Floating Component Orbs (clickable once melted!)
      if (gState.iceMelted && melt >= 0.45) {
        const appear = Math.min(1, (melt - 0.45) / 0.4);
        orbSpecs.forEach((orb) => {
          if (gState.captured[orb.key]) return;
          const oy = orb.y + Math.sin(t * 3 + orb.phase) * 5;
          cCtx.save();
          cCtx.globalAlpha = appear;
          // Glow ring
          cCtx.fillStyle = 'rgba(255, 240, 140, 0.65)';
          cCtx.beginPath();
          cCtx.arc(orb.x, oy, 20 + Math.sin(t * 5 + orb.phase) * 2, 0, Math.PI * 2);
          cCtx.fill();
          // Core orb
          cCtx.fillStyle = orb.color;
          cCtx.strokeStyle = '#FFFFFF';
          cCtx.lineWidth = 2;
          cCtx.beginPath();
          cCtx.arc(orb.x, oy, 15, 0, Math.PI * 2);
          cCtx.fill();
          cCtx.stroke();
          cCtx.fillStyle = '#FFFFFF';
          cCtx.font = 'bold 9.5px sans-serif';
          cCtx.fillText(orb.label, orb.x, oy + 3.5);
          cCtx.restore();
        });
      }

      // Glass shine highlight
      cCtx.strokeStyle = 'rgba(255,255,255,0.75)';
      cCtx.lineWidth = 3;
      cCtx.beginPath();
      cCtx.moveTo(168, 128);
      cCtx.lineTo(168, 62);
      cCtx.quadraticCurveTo(168, 34, 218, 30);
      cCtx.stroke();
      cCtx.restore();

      // Labels below ice blocks on chamber baseplate
      cCtx.fillStyle = '#2B4C3B';
      cCtx.font = 'bold 9px sans-serif';
      cCtx.fillText('🌿 1750년경', 212, 151);
      cCtx.fillStyle = '#284A69';
      cCtx.fillText('🏭 2020년대', 318, 151);

      // Status banner at top inside canvas
      cCtx.fillStyle = '#2B495E';
      cCtx.font = 'bold 10px sans-serif';
      const topLabel =
        gState.vacuumSteps < 3
          ? '바깥 공기 섞임 방지: 진공 펌프로 통 안을 비워 주세요!'
          : !gState.iceMelted
            ? '완전 진공(0.00 atm)! 이제 히터로 얼음을 녹이세요!'
            : !gState.thawed
              ? '떠오른 3가지 성분 방울(CO₂ · CH₄ · 화산재)을 클릭하세요!'
              : '성분 분석 완료! 아래 리포트로 2단계 그래프를 완성하세요!';
      cCtx.fillText(topLabel, 265, 14);
    }

    function renderChamber() {
      stopRaf();
      const capturedCount =
        (gState.captured.co2 ? 1 : 0) +
        (gState.captured.ch4 ? 1 : 0) +
        (gState.captured.dust ? 1 : 0);
      const bothMatched = gState.matched.preIndustrial && gState.matched.present;
      const defaultMsg = bothMatched
        ? '🎉 막대그래프 비교 완성! 1만 년 전(약 260ppm)·산업혁명 이전(약 280ppm)보다 오늘날(약 420ppm)은 1.5배나 높아졌어요!'
        : wrongMsg ||
          (gState.thawed
            ? '🔬 위 진공 챔버 분석 리포트를 보고, 2단계의 각 시대에 알맞은 CO₂ 농도(ppm) 버튼을 골라 보세요!'
            : '먼저 1단계 진공 챔버 실험(진공 만들기 → 얼음 해동 → 성분 3종 포집)을 진행해 단서를 얻어 보세요!');

      let controlsHtml = '';
      if (gState.vacuumSteps < 3) {
        controlsHtml = `
          <p style="font-size:0.82rem;color:#335368;margin:4px 0 8px;">
            지금 통 안엔 <strong>오늘날 공기</strong>가 섞여 있어요! 진공 펌프로 <strong>0.00 atm(진공)</strong>을 만들어 바깥 공기를 차단하세요.
          </p>
          <button type="button" id="pumpVacuumBtn" class="primary-cta">
            💨 진공 펌프 작동! (${gState.vacuumSteps} / 3)
          </button>
        `;
      } else if (!gState.iceMelted) {
        controlsHtml = `
          <p style="font-size:0.82rem;color:#275934;margin:4px 0 8px;">
            <strong>0.00 atm 완전 진공 달성!</strong> 이제 얼음을 서서히 녹여 얼음 속에 갇힌 옛날 공기와 먼지를 꺼내 보세요.
          </p>
          <button type="button" id="thawIceBtn" class="primary-cta">
            🔥 진공 상태에서 얼음 해동 시작!
          </button>
        `;
      } else if (!gState.thawed) {
        controlsHtml = `
          <p style="font-size:0.82rem;color:#335368;margin:4px 0 6px;">
            얼음이 녹으며 성분들이 뿜어져 나왔어요! 위 그림 속 <strong>성분 방울 3개</strong>(또는 아래 버튼)를 눌러 분석기에 담으세요. (${capturedCount} / 3)
          </p>
          <div class="capture-chip-row">
            ${orbSpecs
              .map(
                (o) =>
                  `<button type="button" class="capture-chip ${gState.captured[o.key] ? 'done' : ''}" data-cap="${o.key}" ${gState.captured[o.key] ? 'disabled' : ''}>
                    ${o.full} ${gState.captured[o.key] ? '✅' : '포집'}
                  </button>`
              )
              .join('')}
          </div>
        `;
      } else {
        controlsHtml = `
          <div class="chamber-report-card">
            <div style="font-family:var(--font-display);font-size:0.95rem;color:#2A571A;">
              🔬 진공 챔버 성분 분석 리포트 (2단계 실험 단서 획득!)
            </div>
            <div class="chamber-report-grid">
              <div class="chamber-report-item">
                <strong>💨 이산화탄소(CO₂)</strong><br/>
                🌿 1750년경: <strong>약 280 ppm</strong><br/>
                🏭 오늘날: <strong>약 420 ppm</strong>
              </div>
              <div class="chamber-report-item">
                <strong>🔥 메탄가스(CH₄)</strong><br/>
                과거보다 <strong>2.5배 이상 급증</strong><br/>
                (가축·습지·화석연료)
              </div>
              <div class="chamber-report-item">
                <strong>🌋 화산재·꽃가루</strong><br/>
                과거 화산 폭발 연대와<br/>
                당시 식물·기온까지 확인!
              </div>
            </div>
          </div>
        `;
      }

      ui.mgStage.innerHTML = `
        <div class="mg-panel">
          <div class="vacuum-chamber-box">
            <div style="font-family:var(--font-display);font-size:0.98rem;color:#274B66;margin-bottom:6px;">
              ⚗️ 1단계: 진공 챔버 얼음 해동 & 다성분 분석 (${gState.thawed ? '분석 완료 ✅' : '진행 중'})
            </div>
            <div class="chamber-step-pills">
              <span class="chamber-step-pill ${gState.vacuumSteps >= 3 ? 'done' : 'active'}">1-1 진공 만들기 (${gState.vacuumSteps}/3)</span>
              <span class="chamber-step-pill ${gState.iceMelted ? 'done' : gState.vacuumSteps >= 3 ? 'active' : ''}">1-2 얼음 해동</span>
              <span class="chamber-step-pill ${gState.thawed ? 'done' : gState.iceMelted ? 'active' : ''}">1-3 성분 3종 분석 (${capturedCount}/3)</span>
            </div>
            <div class="chamber-canvas-wrap">
              <canvas id="chamberCanvas" width="540" height="186"></canvas>
            </div>
            ${controlsHtml}
          </div>

          <div style="font-family:var(--font-display);font-size:0.98rem;color:#4E4B42;margin-bottom:4px;">
            📊 2단계: 진공 챔버 분석 결과로 CO₂ 막대그래프 연결하기
          </div>
          <div class="gas-compare-grid">
            <div class="gas-bar-card">
              <div style="font-weight:800;font-size:0.86rem;">🌿 산업혁명 이전 (1750년경)</div>
              <div class="gas-bar-meter">
                <div class="gas-bar-fill" style="height:${gState.matched.preIndustrial ? '58%' : '12%'};background:#67A37E;"></div>
              </div>
              ${
                gState.matched.preIndustrial
                  ? `<button type="button" class="secondary-cta" disabled>약 280 ppm 연결됨 ✅</button>`
                  : `<div class="gas-choice-row" data-period="pre">
                      ${choices
                        .map(
                          (val) =>
                            `<button type="button" class="gas-choice-btn" data-period="pre" data-val="${val}" ${!gState.thawed ? 'disabled' : ''}>약 ${val} ppm</button>`
                        )
                        .join('')}
                    </div>`
              }
            </div>
            <div class="gas-bar-card">
              <div style="font-weight:800;font-size:0.86rem;">🏭 오늘날 (2020년대 현재)</div>
              <div class="gas-bar-meter">
                <div class="gas-bar-fill" style="height:${gState.matched.present ? '92%' : '12%'};background:#D95D4E;"></div>
              </div>
              ${
                gState.matched.present
                  ? `<button type="button" class="secondary-cta" disabled>약 420 ppm 연결됨 ✅</button>`
                  : `<div class="gas-choice-row" data-period="pres">
                      ${choices
                        .map(
                          (val) =>
                            `<button type="button" class="gas-choice-btn" data-period="pres" data-val="${val}" ${!gState.thawed ? 'disabled' : ''}>약 ${val} ppm</button>`
                        )
                        .join('')}
                    </div>`
              }
            </div>
          </div>
        </div>
        <div class="mg-feedback" id="gasFeedback">${defaultMsg}</div>
        <div style="text-align:center;">
          <button type="button" id="saveGasBtn" class="primary-cta" ${bothMatched ? '' : 'disabled'}>
            ${bothMatched ? '해동 실험 결과 도감에 기록! 📊' : '1단계·2단계 실험을 모두 완료하세요'}
          </button>
        </div>
      `;

      const chCanvas = document.getElementById('chamberCanvas');
      const chCtx = chCanvas.getContext('2d');
      let lastT = performance.now();

      function tickChamber(now) {
        const dt = Math.min(0.05, (now - lastT) / 1000);
        lastT = now;
        const t = now / 1000;

        // Animate modern air molecules gently inside chamber
        for (const p of roomAir) {
          p.x += p.vx * dt;
          p.y += p.vy * dt;
          if (p.x < 164 || p.x > 366) p.vx *= -1;
          if (p.y < 36 || p.y > 128) p.vy *= -1;
        }

        // Smoothly animate melting ice once melted
        if (gState.iceMelted && gState.meltProgress < 1) {
          gState.meltProgress = Math.min(1, gState.meltProgress + dt * 0.85);
        }

        drawChamberCanvas(chCtx, chCanvas.width, chCanvas.height, t);
        rafId = requestAnimationFrame(tickChamber);
      }
      rafId = requestAnimationFrame(tickChamber);
      state.minigameCleanup = stopRaf;

      chCanvas.addEventListener('click', (e) => {
        if (!gState.iceMelted || gState.meltProgress < 0.45) return;
        const rect = chCanvas.getBoundingClientRect();
        const cx = ((e.clientX - rect.left) / rect.width) * chCanvas.width;
        const cy = ((e.clientY - rect.top) / rect.height) * chCanvas.height;
        const tNow = performance.now() / 1000;
        for (const orb of orbSpecs) {
          if (gState.captured[orb.key]) continue;
          const oy = orb.y + Math.sin(tNow * 3 + orb.phase) * 5;
          if (Math.hypot(cx - orb.x, cy - oy) <= 28) {
            captureComponent(orb.key);
            break;
          }
        }
      });

      const pumpBtn = document.getElementById('pumpVacuumBtn');
      if (pumpBtn) {
        pumpBtn.addEventListener('click', () => {
          gState.vacuumSteps = Math.min(3, gState.vacuumSteps + 1);
          sound.playVoiceBlip(360 + gState.vacuumSteps * 85);
          renderChamber();
        });
      }

      const thawBtn = document.getElementById('thawIceBtn');
      if (thawBtn) {
        thawBtn.addEventListener('click', () => {
          gState.iceMelted = true;
          gState.meltProgress = 0.05;
          sound.playChime();
          renderChamber();
        });
      }

      ui.mgStage.querySelectorAll('.capture-chip').forEach((chip) => {
        chip.addEventListener('click', () => {
          captureComponent(chip.dataset.cap);
        });
      });

      ui.mgStage.querySelectorAll('.gas-choice-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          const period = btn.dataset.period;
          const val = Number(btn.dataset.val);
          const expected = period === 'pre' ? 280 : 420;
          if (val === expected) {
            if (period === 'pre') gState.matched.preIndustrial = true;
            else gState.matched.present = true;
            wrongMsg = '';
            sound.playVoiceBlip(period === 'pre' ? 460 : 610);
            renderChamber();
          } else {
            btn.classList.add('wrong');
            sound.playAlert();
            const fb = document.getElementById('gasFeedback');
            wrongMsg =
              period === 'pre'
                ? '💡 힌트: 위 진공 챔버 성분 분석 리포트에서 1750년경 CO₂ 수치를 확인해 보세요!'
                : '💡 힌트: 위 진공 챔버 성분 분석 리포트에서 오늘날 CO₂ 수치를 확인해 보세요!';
            if (fb) fb.textContent = wrongMsg;
          }
        });
      });

      document.getElementById('saveGasBtn').addEventListener('click', () => {
        stopRaf();
        completeMission('gasGraph');
        closeMinigame();
        openDialogue(null, {
          name: '다산기지 기후 연구원 (실험 완료)',
          tagColor: '#7EA167',
          portrait: 'gasAnalyzer',
          photoId: 'iceCore',
          voicePitch: 450,
          pages: [
            '[[진공 챔버]]로 바깥 공기를 막고 CO₂·CH₄·화산재까지 완벽히 분석했어!',
            '1750년경 [[280ppm]]에서 오늘날 [[420ppm]]으로 급증한 만큼 [[에너지]]를 아껴 쓰자!',
          ],
        });
      });
    }

    renderChamber();
  }

  // --- SEASON MISSION 1 (2F 침실 창문): 백야 암막 커튼 치기 + 3지선다 퀴즈 ---
  function startCurtainAndQuizGame() {
    ui.mgKicker.textContent = 'MIDNIGHT SUN MISSION · 2F BEDROOM';
    ui.mgTitle.textContent = '여름 백야 · 암막 커튼 치기 & 퀴즈';

    if (state.season !== 'midnightSun') {
      ui.mgSubtitle.textContent =
        '지금은 밤 12시 백야 모드가 아니에요! ‘☀️ 여름 백야’ 모드로 전환해서 자정에도 환한 태양을 확인해 볼까요?';
      ui.mgStage.innerHTML = `
        <div class="mg-panel">
          <div style="margin:8px 0 14px;">${PORTRAITS.midnightSun}</div>
          <p style="font-size:0.92rem;margin-bottom:14px;line-height:1.55;">
            여름 북극에서는 밤 12시가 되어도 붉은 노을빛 대낮처럼 환해서<br/>
            잠잘 때 창문에 꼭 <strong>암막 커튼</strong>을 쳐야 한답니다!
          </p>
          <button type="button" id="switchMidnightBtn" class="primary-cta">☀️ 여름 백야 켜고 미션 시작!</button>
        </div>
      `;
      document.getElementById('switchMidnightBtn').addEventListener('click', () => {
        setArcticSeason('midnightSun');
        startCurtainAndQuizGame();
      });
      return;
    }

    ui.mgSubtitle.textContent =
      '시계는 밤 12:00 (자정)이지만 창밖이 환해요! 암막 커튼을 완전히 닫은 뒤 퀴즈를 풀어 보자!';

    let closePct = state.phenomena.midnightSun ? 100 : 0;

    function renderCurtainPhase() {
      const doneCurtain = closePct >= 100;
      ui.mgStage.innerHTML = `
        <div class="mg-panel">
          <div class="curtain-window">
            <div class="curtain-sun"></div>
            <div class="curtain-panel left" style="width:${closePct * 0.5}%"></div>
            <div class="curtain-panel right" style="width:${closePct * 0.5}%"></div>
          </div>
          <p style="font-size:0.86rem;font-weight:700;margin-bottom:10px;">
            암막 커튼 닫힘 정도: ${closePct}% (${doneCurtain ? '아늑하게 어두워졌어요! 🌙' : '햇빛이 들어오고 있어요 ☀️'})
          </p>
          ${
            doneCurtain
              ? `<button type="button" id="goMidnightQuizBtn" class="primary-cta">백야 원리 퀴즈 풀기! 📝</button>`
              : `<button type="button" id="pullCurtainBtn" class="primary-cta">암막 커튼 당겨 닫기 (${closePct}% → ${Math.min(100, closePct + 35)}%)</button>`
          }
        </div>
      `;

      const pullBtn = document.getElementById('pullCurtainBtn');
      if (pullBtn) {
        pullBtn.addEventListener('click', () => {
          closePct = Math.min(100, closePct + 35);
          sound.playVoiceBlip(420 + closePct * 2);
          renderCurtainPhase();
        });
      }
      const quizBtn = document.getElementById('goMidnightQuizBtn');
      if (quizBtn) {
        quizBtn.addEventListener('click', renderMidnightQuiz);
      }
    }

    function renderMidnightQuiz() {
      const options = [
        { text: '① 지구의 자전축이 기울어진 채 공전하기 때문이에요!', correct: true },
        { text: '② 달이 태양 빛을 반사해서 밤에도 비추기 때문이에요!', correct: false, clueKey: 'tilt' },
        { text: '③ 북극 바다의 얼음이 햇빛을 저장해 두었다가 내뿜기 때문이에요!', correct: false, clueKey: 'tilt' },
      ];
      const clueRaw =
        '💡 핵심 단서: 지구는 <<tilt|[[자전축이 23.5° 기울어진 채 공전]]>>하기 때문에 여름 북극은 밤 12시에도 계속 햇빛을 받아요!';
      ui.mgStage.innerHTML = `
        <div class="quiz-box">
          <div class="quiz-clue-note" id="midnightClueBox">${formatRichText(clueRaw)}</div>
          <div class="quiz-question">Q. 밤 12시인데도 해가 지지 않는 ‘백야 현상’은 왜 일어날까요?</div>
          <div class="quiz-options">
            ${options
              .map(
                (o, idx) =>
                  `<button type="button" class="quiz-option-btn" data-qidx="${idx}">${o.text}</button>`
              )
              .join('')}
          </div>
        </div>
        <div class="mg-feedback" id="midnightQuizMsg">정답을 골라 보세요!</div>
      `;

      const cleanupQuiz = attachGuardedQuiz({
        buttons: Array.from(ui.mgStage.querySelectorAll('.quiz-option-btn')),
        options,
        msgEl: document.getElementById('midnightQuizMsg'),
        clueContainer: document.getElementById('midnightClueBox'),
        defaultWrongMsg: '지구가 기울어진 채 돌고 있다는 단서를 읽어 보세요!',
        onCorrect: () => {
          state.phenomena.midnightSun = true;
          sound.playChime();
          refreshAllProgressUI();
          const msgEl = document.getElementById('midnightQuizMsg');
          if (msgEl) {
            msgEl.innerHTML =
              '🎉 <strong>정답이에요!</strong> 지구가 23.5° 기울어진 채 공전하기 때문에 여름 북극은 밤에도 밝답니다! 도감에 등록되었어요!';
          }
          setTimeout(() => {
            if (!ui.minigameModal.classList.contains('hidden')) {
              const finBtn = document.createElement('button');
              finBtn.type = 'button';
              finBtn.className = 'primary-cta';
              finBtn.style.marginTop = '10px';
              finBtn.textContent = '도감 확인하고 닫기 📘';
              finBtn.addEventListener('click', closeMinigame);
              ui.mgStage.appendChild(finBtn);
            }
          }, 150);
        },
      });
      state.minigameCleanup = cleanupQuiz;
    }

    if (state.phenomena.midnightSun) renderMidnightQuiz();
    else renderCurtainPhase();
  }

  // --- SEASON MISSION 2 (옥상 관측 돔): 오로라 촬영 + 3지선다 퀴즈 ---
  function startAuroraDomeGame() {
    ui.mgKicker.textContent = 'POLAR NIGHT MISSION · ROOFTOP ALL-SKY DOME';
    ui.mgTitle.textContent = '겨울 극야 · 옥상 전천카메라 오로라 촬영';

    if (state.season !== 'polarNight') {
      ui.mgSubtitle.textContent =
        '지금은 환한 날이라 오로라가 보이지 않아요! ‘🌌 겨울 극야·오로라’ 모드를 켜서 밤하늘 오로라를 관측해 볼까요?';
      ui.mgStage.innerHTML = `
        <div class="mg-panel">
          <div style="margin:8px 0 14px;">${PORTRAITS.auroraDome}</div>
          <p style="font-size:0.92rem;margin-bottom:14px;line-height:1.55;">
            겨울 극야 기간에는 낮 12시가 되어도 밤처럼 어둡기 때문에<br/>
            뉘올레순 국제 연구 마을의 <strong>공동 대기·우주 관측 시설(전천카메라 관측 돔)</strong> 체험으로 신비로운 오로라를 찍을 수 있어요!
          </p>
          <button type="button" id="switchPolarBtn" class="primary-cta">🌌 겨울 극야·오로라 켜고 촬영하기!</button>
        </div>
      `;
      document.getElementById('switchPolarBtn').addEventListener('click', () => {
        setArcticSeason('polarNight');
        startAuroraDomeGame();
      });
      return;
    }

    ui.mgSubtitle.textContent =
      '뉘올레순 국제 연구 마을 공동 관측 시설(전천카메라 돔)이 밤하늘을 비추고 있어요! 초록·보라 오로라가 밝게 빛날 때 촬영하자!';

    let rafId = null;

    function renderCameraPhase() {
      ui.mgStage.innerHTML = `
        <div class="mg-panel">
          <div class="allsky-dome">
            <div class="allsky-aurora-wave" id="allskyAuroraWave"></div>
            <div style="position:absolute;inset:0;border:2px dashed rgba(255,255,255,0.28);border-radius:50%;margin:26px;pointer-events:none;"></div>
          </div>
          <p id="auroraGlowText" style="font-size:0.86rem;font-weight:700;margin-bottom:10px;">오로라 밝기: 0%</p>
          <button type="button" id="snapAuroraBtn" class="primary-cta">📸 오로라 절정 순간 촬영!</button>
        </div>
        <div class="mg-feedback" id="auroraCamMsg">오로라 밝기가 60% 이상으로 반짝일 때 셔터를 눌러 보세요!</div>
      `;

      const waveEl = document.getElementById('allskyAuroraWave');
      const glowText = document.getElementById('auroraGlowText');
      const snapBtn = document.getElementById('snapAuroraBtn');
      const msgEl = document.getElementById('auroraCamMsg');

      let currentGlow = 0;
      function tick(now) {
        const t = now * 0.002;
        const raw = (Math.sin(t * 1.4) + 1) * 0.5;
        currentGlow = Math.round(25 + raw * 75);
        const shiftX = Math.sin(t * 0.9) * 18;
        const shiftY = Math.cos(t * 1.1) * 12;
        waveEl.style.transform = `translate(${shiftX}px, ${shiftY}px) scale(${0.8 + raw * 0.35})`;
        waveEl.style.opacity = (0.3 + raw * 0.7).toFixed(2);
        glowText.textContent = `오로라 밝기: ${currentGlow}% ${currentGlow >= 60 ? '✨ 지금 촬영!' : ''}`;
        rafId = requestAnimationFrame(tick);
      }
      rafId = requestAnimationFrame(tick);

      snapBtn.addEventListener('click', () => {
        if (currentGlow >= 60) {
          cancelAnimationFrame(rafId);
          sound.playShutter();
          renderAuroraQuiz();
        } else {
          sound.playAlert();
          msgEl.textContent = '조금 흐릴 때 찍혔어요! 오로라가 60% 이상 밝게 빛날 때 다시 눌러 보자!';
        }
      });

      state.minigameCleanup = () => cancelAnimationFrame(rafId);
    }

    function renderAuroraQuiz() {
      if (state.minigameCleanup) {
        state.minigameCleanup();
        state.minigameCleanup = null;
      }
      const options = [
        { text: '① 바닷물이 하늘로 증발하면서 무지개처럼 꺾여서 생겨요!', correct: false, clueKey: 'solar' },
        { text: '② 빙하가 서로 부딪힐 때 생기는 얼음 번개 때문이에요!', correct: false, clueKey: 'solar' },
        { text: '③ 태양풍 입자와 지구 상공의 산소·질소 대기!', correct: true },
      ];
      const clueRaw =
        '💡 핵심 단서: 우주에서 날아온 <<solar|[[태양풍 입자]]가 지구 상공의 [[산소·질소 대기]]와 충돌>>하면 초록·보라빛 빛이 난답니다!';
      ui.mgStage.innerHTML = `
        <div class="quiz-box">
          <div class="quiz-clue-note" id="auroraClueBox">${formatRichText(clueRaw)}</div>
          <div class="quiz-question">📸 오로라 촬영 성공! Q. 오로라의 초록빛과 보라빛은 무엇이 충돌해서 생길까요?</div>
          <div class="quiz-options">
            ${options
              .map(
                (o, idx) =>
                  `<button type="button" class="quiz-option-btn" data-aidx="${idx}">${o.text}</button>`
              )
              .join('')}
          </div>
        </div>
        <div class="mg-feedback" id="auroraQuizMsg">정답을 골라 보세요!</div>
      `;

      const cleanupQuiz = attachGuardedQuiz({
        buttons: Array.from(ui.mgStage.querySelectorAll('.quiz-option-btn')),
        options,
        msgEl: document.getElementById('auroraQuizMsg'),
        clueContainer: document.getElementById('auroraClueBox'),
        defaultWrongMsg: '우주에서 날아온 태양풍 입자와 대기 공기를 확인해 보세요!',
        onCorrect: () => {
          state.phenomena.aurora = true;
          sound.playChime();
          refreshAllProgressUI();
          const auroraPhoto = getPhotoById('aurora');
          const msgEl = document.getElementById('auroraQuizMsg');
          if (msgEl) {
            msgEl.innerHTML =
              '🎉 <strong>정답이에요!</strong> 태양풍 입자가 지구 상공의 산소(초록)와 질소(보라) 공기와 부딪혀 빛을 낸답니다!';
          }
          setTimeout(() => {
            if (!ui.minigameModal.classList.contains('hidden')) {
              const photoBox = document.createElement('div');
              photoBox.className = 'mg-panel';
              photoBox.style.marginTop = '10px';
              photoBox.innerHTML = `
                <div style="font-family:var(--font-display);font-size:1rem;color:#49453B;margin-bottom:8px;">
                  📸 실제 스발바르 밤하늘 오로라 현장 사진
                </div>
                ${renderRealPhotoHtml(auroraPhoto)}
                <p style="font-size:0.8rem;color:#5D646B;margin-top:6px;">${auroraPhoto.caption}</p>
              `;
              attachPhotoFallbacks(photoBox);
              ui.mgStage.appendChild(photoBox);

              const finBtn = document.createElement('button');
              finBtn.type = 'button';
              finBtn.className = 'primary-cta';
              finBtn.style.marginTop = '10px';
              finBtn.textContent = '도감 확인하고 닫기 📘';
              finBtn.addEventListener('click', closeMinigame);
              ui.mgStage.appendChild(finBtn);
            }
          }, 150);
        },
      });
      state.minigameCleanup = cleanupQuiz;
    }

    if (state.phenomena.aurora) renderAuroraQuiz();
    else renderCameraPhase();
  }

  // --- Standalone Photo Modal (Dialogue Portrait Click) ---
  function openStandalonePhotoPopup(photoId) {
    const p = getPhotoById(photoId) || REAL_ARCTIC_PHOTOS[0];
    const searchUrl = `https://www.google.com/search?tbm=isch&q=${encodeURIComponent(p.searchQuery)}`;
    ui.minigameModal.classList.remove('hidden');
    ui.mgKicker.textContent = 'ARCTIC FIELD PHOTO ARCHIVE';
    ui.mgTitle.textContent = p.title;
    ui.mgSubtitle.textContent = p.sub;
    ui.mgStage.innerHTML = `
      <div class="compare-split">
        <div class="compare-box">
          <span class="compare-label">🎨 게임 속 귀여운 캐릭터</span>
          <div class="compare-illu-stage">${PORTRAITS[p.portrait] || PORTRAITS.captain}</div>
        </div>
        <div class="compare-box">
          <span class="compare-label">📸 실제 북극 현장 사진</span>
          ${renderRealPhotoHtml(p)}
          <div style="display:flex;align-items:center;justify-content:space-between;width:100%;gap:8px;flex-wrap:wrap;">
            <span style="font-size:0.72rem;color:#7A868C;">${p.sourceNote}</span>
            <a class="google-search-btn" href="${searchUrl}" target="_blank" rel="noopener noreferrer">🔍 구글 이미지 검색</a>
          </div>
        </div>
      </div>
      <div class="mg-feedback" style="margin-top:10px;">
        <strong>🧑‍🔬 연구원 설명:</strong> ${p.caption}
      </div>
      <div style="text-align:center;">
        <button type="button" id="closePhotoArchiveBtn" class="primary-cta">확인 완료 · 탐험 이어하기! 🧭</button>
      </div>
    `;
    attachPhotoFallbacks(ui.mgStage);
    document.getElementById('closePhotoArchiveBtn').addEventListener('click', closeMinigame);
  }

  // --- 1F Ultra-Low Freezer (-80°C) Real Photo Modal ---
  function startFreezerPhotoPopup() {
    state.research.indoorItems.freezer = true;
    const f1 = getPhotoById('freezer');
    const f2 = getPhotoById('freezerSamples');
    ui.mgKicker.textContent = '1F WET LAB · -80℃ ULTRA-LOW FREEZER';
    ui.mgTitle.textContent = '초저온 냉동고(-80℃) 및 냉동 시료 실물 사진';
    ui.mgSubtitle.textContent =
      '북극에서 채집한 바닷물·생물·빙하 시료를 영하 80℃ 이하로 안전하게 보관하는 실제 연구실 장비예요!';

    const cards = [f1, f2].filter(Boolean);
    ui.mgStage.innerHTML = `
      <div class="gear-gallery-grid">
        ${cards
          .map(
            (p) => `
          <div class="gear-gallery-card">
            <div style="font-family:var(--font-display);font-size:0.96rem;color:#3D4B56;margin-bottom:6px;">${p.title}</div>
            ${renderRealPhotoHtml(p)}
            <p style="font-size:0.78rem;color:#57554B;line-height:1.45;margin-top:6px;">${p.caption}</p>
          </div>
        `
          )
          .join('')}
      </div>
      <div style="text-align:center;margin-top:14px;">
        <button type="button" id="closeFreezerGalleryBtn" class="primary-cta">도감 기록 완료 & 닫기! 📘</button>
      </div>
    `;
    attachPhotoFallbacks(ui.mgStage);
    document.getElementById('closeFreezerGalleryBtn').addEventListener('click', closeMinigame);
    refreshAllProgressUI();
  }

  // --- 1F Polar Safety Gear Rack Real Photo Gallery ---
  function startSafetyGearGalleryPopup() {
    state.research.indoorItems.safetyGear = true;
    ui.mgKicker.textContent = '1F GEAR RACK · POLAR EXPEDITION SAFETY EQUIPMENT';
    ui.mgTitle.textContent = '대한민국 극지연구소 대원 안전 피복·장비 실제 사진';
    ui.mgSubtitle.textContent =
      '붉은 극지 방한 파카, 특수 방한 부츠·아이젠, 이중 방한 장갑, 비상용 신호탄(플레어 건)의 실제 모습을 살펴보자!';

    const gearIds = ['gearParka', 'gearBoots', 'gearCrampons', 'gearGloves', 'gearFlare'];
    const gearCards = gearIds.map((id) => getPhotoById(id)).filter(Boolean);

    ui.mgStage.innerHTML = `
      <div class="gear-gallery-grid">
        ${gearCards
          .map(
            (p) => `
          <div class="gear-gallery-card">
            <div style="display:flex;align-items:center;gap:8px;margin-bottom:6px;">
              <div style="width:36px;height:36px;flex-shrink:0;">${PORTRAITS[p.portrait] || ''}</div>
              <div>
                <div style="font-family:var(--font-display);font-size:0.95rem;color:#49453B;">${p.title}</div>
                <div style="font-size:0.72rem;color:#7A6F5D;">${p.sub}</div>
              </div>
            </div>
            ${renderRealPhotoHtml(p)}
            <p style="font-size:0.78rem;color:#57554B;line-height:1.42;margin-top:6px;">${p.caption}</p>
          </div>
        `
          )
          .join('')}
      </div>
      <div style="text-align:center;margin-top:14px;">
        <button type="button" id="closeGearGalleryBtn" class="primary-cta">안전 장비 기록 완료 & 닫기! 📘</button>
      </div>
    `;
    attachPhotoFallbacks(ui.mgStage);
    document.getElementById('closeGearGalleryBtn').addEventListener('click', closeMinigame);
    refreshAllProgressUI();
  }

  // --- 21C 다산주니어 체험 1: 브랜달 VLBI 전파망원경 & 라디오 사일런스 ---
  function startVlbiObservatoryModal() {
    ui.mgKicker.textContent = '21C DASAN JUNIOR · BRANDAL VLBI OBSERVATORY';
    ui.mgTitle.textContent = '브랜달 VLBI 전파망원경 & 라디오 사일런스';
    ui.mgSubtitle.textContent =
      '주변 Wi-Fi·블루투스 전파를 모두 끄고, 접시 각도를 맞춰 먼 우주 퀘이사 신호(멀리 떨어진 은하 중심 블랙홀 주변에서 방출되는 강력한 우주 전파)를 잡아 보자!';

    let wifiOff = state.research.dasanJunior.vlbi;
    let btOff = state.research.dasanJunior.vlbi;
    let dishAngle = state.research.dasanJunior.vlbi ? 52 : 22;
    let locked = state.research.dasanJunior.vlbi;
    let rafId = null;

    const targetAngle = 52;

    function stopRaf() {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    }

    function drawVlbiCanvas(cCtx, w, h, t) {
      cCtx.clearRect(0, 0, w, h);
      // Night/arctic deep space sky
      const sky = cCtx.createLinearGradient(0, 0, 0, h);
      sky.addColorStop(0, '#10243A');
      sky.addColorStop(1, '#264968');
      cCtx.fillStyle = sky;
      cCtx.fillRect(0, 0, w, h);

      // Stars & Distant Quasar (top-left)
      const qx = 95;
      const qy = 26;
      cCtx.fillStyle = '#FFF7B8';
      for (const [sx, sy] of [[42, 34], [190, 22], [290, 38], [430, 20], [470, 50]]) {
        cCtx.beginPath();
        cCtx.arc(sx, sy, 1.5, 0, Math.PI * 2);
        cCtx.fill();
      }
      // Quasar glow
      cCtx.fillStyle = `rgba(140, 230, 255, ${(0.25 + Math.sin(t * 4) * 0.1).toFixed(2)})`;
      cCtx.beginPath();
      cCtx.arc(qx, qy, 18, 0, Math.PI * 2);
      cCtx.fill();
      cCtx.fillStyle = '#E8FCFF';
      cCtx.beginPath();
      cCtx.arc(qx, qy, 5, 0, Math.PI * 2);
      cCtx.fill();
      cCtx.font = 'bold 10px sans-serif';
      cCtx.textAlign = 'center';
      cCtx.fillText('✨ 퀘이사 (수십억 광년 밖)', qx + 76, qy + 4);

      // Parallel radio waves traveling to TWO distant dishes on Earth (VLBI!)
      const dish1 = { x: 155, y: 122 };
      const dish2 = { x: 405, y: 122 };
      const aligned = Math.abs(dishAngle - targetAngle) <= 6;
      const cleanSignal = wifiOff && btOff;

      // Ground snow arc
      cCtx.fillStyle = '#DCEBF4';
      cCtx.fillRect(0, 126, w, 49);

      // Wavefronts to Ny-Alesund & Partner Dish
      for (let i = 0; i < 4; i++) {
        const prog = ((t * 0.55 + i * 0.25) % 1);
        cCtx.strokeStyle = aligned && cleanSignal ? 'rgba(130, 255, 190, 0.72)' : 'rgba(140, 210, 245, 0.45)';
        cCtx.lineWidth = 2;
        cCtx.setLineDash([5, 4]);
        cCtx.beginPath();
        cCtx.moveTo(qx + (dish1.x - qx) * prog, qy + (dish1.y - qy - 16) * prog);
        cCtx.lineTo(qx + (dish2.x - qx) * prog, qy + (dish2.y - qy - 16) * prog);
        cCtx.stroke();
        cCtx.setLineDash([]);
      }

      // Interference noise waves if Wi-Fi or BT is still ON
      if (!wifiOff || !btOff) {
        cCtx.strokeStyle = 'rgba(255, 105, 95, 0.85)';
        cCtx.lineWidth = 2;
        for (let k = 0; k < 3; k++) {
          const r = 16 + ((t * 36 + k * 14) % 42);
          cCtx.beginPath();
          cCtx.arc(dish1.x - 56, 118, r, Math.PI, Math.PI * 1.9);
          cCtx.stroke();
        }
        cCtx.fillStyle = '#FF9C91';
        cCtx.font = 'bold 9.5px sans-serif';
        cCtx.fillText('⚠️ 무선 전파 잡음 간섭!', dish1.x - 58, 72);
      }

      // Draw Dish 1 (Ny-Alesund adjustable!)
      function drawDishUnit(dx, dy, angleDeg, label) {
        cCtx.fillStyle = '#6D7D8A';
        cCtx.fillRect(dx - 8, dy - 18, 16, 22);
        cCtx.save();
        cCtx.translate(dx, dy - 18);
        cCtx.rotate(((-90 + angleDeg) * Math.PI) / 180);
        cCtx.fillStyle = '#F7FAFC';
        cCtx.strokeStyle = '#3B566B';
        cCtx.lineWidth = 2;
        cCtx.beginPath();
        cCtx.ellipse(0, 0, 22, 9, 0, 0, Math.PI * 2);
        cCtx.fill();
        cCtx.stroke();
        cCtx.strokeStyle = '#D95D4E';
        cCtx.beginPath();
        cCtx.moveTo(0, 0);
        cCtx.lineTo(0, -16);
        cCtx.stroke();
        cCtx.restore();
        cCtx.fillStyle = '#294254';
        cCtx.font = 'bold 9.5px sans-serif';
        cCtx.fillText(label, dx, dy + 17);
      }
      drawDishUnit(dish1.x, dish1.y, dishAngle, `🇳🇴 브랜달 (${dishAngle}°)`);
      drawDishUnit(dish2.x, dish2.y, targetAngle, '🌍 파트너 관측소 (52°)');

      // Bottom time-difference readout bar
      cCtx.fillStyle = '#18324A';
      cCtx.fillRect(14, 144, w - 28, 24);
      cCtx.fillStyle = cleanSignal && aligned ? '#8FF2B5' : '#FFD480';
      cCtx.font = 'bold 10.5px sans-serif';
      const statusTxt = !cleanSignal
        ? '전파 잡음 발생 중 → 아래 Wi-Fi / 블루투스 기기를 모두 끄세요!'
        : !aligned
          ? `목표 각도 ${targetAngle}° 근처로 접시를 맞추세요 (현재 ${dishAngle}°)`
          : '✅ 도착 시간차(Δt = 0.0124초) 측정 준비! 퀘이사 수신 버튼을 누르세요!';
      cCtx.fillText(statusTxt, w * 0.5, 160);
    }

    function renderVlbi() {
      stopRaf();
      const cleanSignal = wifiOff && btOff;
      const aligned = Math.abs(dishAngle - targetAngle) <= 6;
      const vlbiPhoto = getPhotoById('vlbiDish');

      ui.mgStage.innerHTML = `
        <div class="mg-panel" style="text-align:center;">
          <div class="chamber-canvas-wrap" style="margin-bottom:8px;">
            <canvas id="vlbiCanvas" width="520" height="175"></canvas>
          </div>
          <div style="display:flex;justify-content:center;gap:8px;flex-wrap:wrap;margin-bottom:8px;">
            <button type="button" id="vlbiWifiBtn" class="${wifiOff ? 'secondary-cta' : 'primary-cta'}" ${wifiOff ? 'disabled' : ''}>
              ${wifiOff ? '📵 스마트폰 Wi-Fi OFF ✅' : '📱 스마트폰 Wi-Fi 끄기'}
            </button>
            <button type="button" id="vlbiBtBtn" class="${btOff ? 'secondary-cta' : 'primary-cta'}" ${btOff ? 'disabled' : ''}>
              ${btOff ? '📵 블루투스 이어폰 OFF ✅' : '🎧 블루투스 기기 끄기'}
            </button>
          </div>
          <div style="background:#EDF5FA;border:1.6px solid #9EC0D4;border-radius:12px;padding:8px 12px;margin-bottom:8px;">
            <label for="vlbiAngleRange" style="display:block;font-weight:700;font-size:0.84rem;color:#274B66;margin-bottom:4px;">
              🛰️ 전파망원경 접시 각도 조절: <strong id="vlbiAngleText">${dishAngle}°</strong> (목표: 퀘이사 방향 ~52°)
            </label>
            <input type="range" id="vlbiAngleRange" min="15" max="80" value="${dishAngle}" style="width:100%;" ${locked ? 'disabled' : ''} />
          </div>
          ${
            locked && vlbiPhoto
              ? `<div class="chamber-report-card" style="text-align:center;">
                  <div style="font-family:var(--font-display);font-size:0.95rem;color:#2A571A;margin-bottom:6px;">
                    📸 실제 뉘올레순(니알슨) 브랜달 20m VLBI 전파망원경
                  </div>
                  ${renderRealPhotoHtml(vlbiPhoto)}
                  <p style="font-size:0.78rem;color:#4E5A48;margin-top:6px;">${vlbiPhoto.caption}</p>
                </div>`
              : `<button type="button" id="vlbiLockBtn" class="primary-cta" ${!cleanSignal || !aligned ? 'disabled' : ''}>
                  🛰️ 시간차(Δt) 분석 · 퀘이사 전파 수신 완료!
                </button>`
          }
        </div>
        <div class="mg-feedback" id="vlbiMsg">
          ${
            locked
              ? '🎉 두 망원경이 같은 퀘이사 전파를 받는 미세한 시간차(Δt)로 지구의 움직임과 기후 데이터를 측정했어요!'
              : !cleanSignal
                ? '1단계: 먼저 Wi-Fi와 블루투스 전파를 모두 꺼서 라디오 사일런스를 실천해 보세요!'
                : !aligned
                  ? '2단계: 각도 슬라이더를 52° 근처로 맞춰 브랜달 접시가 퀘이사를 향하게 해 보세요!'
                  : '✨ 완벽해요! 이제 퀘이사 전파 수신 버튼을 눌러 관측을 완료하세요!'
          }
        </div>
        <div style="text-align:center;">
          <button type="button" id="closeVlbiBtn" class="${locked ? 'primary-cta' : 'secondary-cta'}">
            ${locked ? '확인 완료 · 연구원 설명 듣기! 💬' : '닫고 탐험 이어하기'}
          </button>
        </div>
      `;

      const canvasEl = document.getElementById('vlbiCanvas');
      const cCtx = canvasEl.getContext('2d');
      if (vlbiPhoto && locked) attachPhotoFallbacks(ui.mgStage);

      function tick(now) {
        drawVlbiCanvas(cCtx, canvasEl.width, canvasEl.height, now / 1000);
        rafId = requestAnimationFrame(tick);
      }
      rafId = requestAnimationFrame(tick);
      state.minigameCleanup = stopRaf;

      document.getElementById('vlbiWifiBtn').addEventListener('click', () => {
        wifiOff = true;
        sound.playVoiceBlip(500);
        renderVlbi();
      });
      document.getElementById('vlbiBtBtn').addEventListener('click', () => {
        btOff = true;
        sound.playVoiceBlip(540);
        renderVlbi();
      });

      const angleSlider = document.getElementById('vlbiAngleRange');
      if (angleSlider) {
        angleSlider.addEventListener('input', () => {
          dishAngle = Number(angleSlider.value);
          const txt = document.getElementById('vlbiAngleText');
          if (txt) txt.textContent = `${dishAngle}°`;
          const lockBtn = document.getElementById('vlbiLockBtn');
          if (lockBtn) lockBtn.disabled = !(wifiOff && btOff && Math.abs(dishAngle - targetAngle) <= 6);
        });
      }

      const lockBtn = document.getElementById('vlbiLockBtn');
      if (lockBtn) {
        lockBtn.addEventListener('click', () => {
          locked = true;
          state.research.dasanJunior.vlbi = true;
          state.research.indoorItems.radioSign = true;
          sound.playChime();
          refreshAllProgressUI();
          renderVlbi();
        });
      }

      document.getElementById('closeVlbiBtn').addEventListener('click', () => {
        const wasLocked = locked;
        closeMinigame();
        if (wasLocked) {
          openDialogue(null, {
            name: '전파천문대 연구원 수잔 박사님',
            tagColor: '#45657E',
            portrait: 'vlbiDish',
            photoId: 'vlbiDishDetail',
            voicePitch: 460,
            pages: [
              '[[라디오 사일런스]]를 지켜 줘서 고마워! 퀘이사 전파를 아주 깨끗하게 받았단다.',
              '초상화를 눌러 가까이에서 찍은 실제 [[VLBI 안테나]] 근접 사진도 확인해 봐!',
            ],
          });
        }
      });
    }

    renderVlbi();
  }

  // --- 21C 다산주니어 체험 2: 기상 관측 풍선 라디오존데 띄우기 ---
  function startRadiosondeModal() {
    ui.mgKicker.textContent = '21C DASAN JUNIOR · RADIOSONDE WEATHER BALLOON';
    ui.mgTitle.textContent = '기상 관측 풍선 ‘라디오존데’ 날리기';
    ui.mgSubtitle.textContent =
      '풍선에 헬륨 가스를 채워 성층권까지 띄우면서 고도별 기압·기온 변화와 풍선 크기 변화를 확인해 보자!';

    let step = state.research.dasanJunior.radiosonde ? 3 : 0; // 0: empty, 1: filled(0km), 2: 6km, 3: 16km popped+parachute
    let animAlt = step === 0 ? 0 : step === 1 ? 0 : step === 2 ? 6 : 16;
    let rafId = null;

    const stages = [
      { alt: 0, temp: -4, hpa: 1012, radius: 10, note: '1단계: 먼저 하얀 라텍스 풍선에 공기보다 가벼운 헬륨 가스를 채워 주세요!' },
      { alt: 0, temp: -4, hpa: 1012, radius: 14, note: '헬륨 주입 완료! 이제 풍선을 놓아 구름이 있는 대류권(6 km)으로 띄워 보자!' },
      { alt: 6, temp: -31, hpa: 470, radius: 21, note: '우와! 공기가 희박해지고 기압이 낮아지니(470 hPa) 풍선이 부풀어 커지고 기온이 -31℃로 떨어졌어요!' },
      { alt: 16, temp: -56, hpa: 95, radius: 28, note: '🎉 성층권 16 km 달성! 기압(95 hPa)이 낮아져 풍선이 터진 뒤 낙하산으로 내려와요! 상층 바람·기온 자료는 제트기류와 북극진동 연구에도 쓰인답니다!' },
    ];

    function stopRaf() {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    }

    function drawBalloonCanvas(cCtx, w, h, t) {
      cCtx.clearRect(0, 0, w, h);
      // Left Atmosphere Column (0..315)
      const colW = 315;
      const grad = cCtx.createLinearGradient(0, 0, 0, h);
      grad.addColorStop(0, '#1B3B6B'); // Stratosphere 16km
      grad.addColorStop(0.45, '#5998C9'); // Troposphere
      grad.addColorStop(1, '#BCE2F2'); // Ground
      cCtx.fillStyle = grad;
      cCtx.fillRect(0, 0, colW, h);

      // Ground snow strip
      cCtx.fillStyle = '#F5FAFD';
      cCtx.fillRect(0, h - 22, colW, 22);
      cCtx.fillStyle = '#4B5B66';
      cCtx.font = 'bold 9.5px sans-serif';
      cCtx.textAlign = 'left';
      cCtx.fillText('성층권 (~16km)', 8, 16);
      cCtx.fillText('대류권 구름 (~6km)', 8, 92);
      cCtx.fillStyle = '#2E4656';
      cCtx.fillText('다산기지 마당 (0km)', 8, h - 7);

      // Soft clouds around 6km
      cCtx.fillStyle = 'rgba(255,255,255,0.72)';
      cCtx.beginPath();
      cCtx.ellipse(110, 96, 36, 10, 0, 0, Math.PI * 2);
      cCtx.ellipse(235, 86, 42, 11, 0, 0, Math.PI * 2);
      cCtx.fill();

      // Target y from animAlt (0 -> h-36, 16 -> 38)
      const by = h - 38 - (animAlt / 16) * (h - 78) + Math.sin(t * 2.2) * 2.5;
      const bx = 178 + Math.sin(t * 1.4) * 6;
      const br = 10 + (animAlt / 16) * 16 + (step >= 1 ? 4 : 0);

      if (step < 3) {
        // String + orange radiosonde sensor box
        cCtx.strokeStyle = '#FFFDF5';
        cCtx.lineWidth = 1.6;
        cCtx.beginPath();
        cCtx.moveTo(bx, by + br);
        cCtx.lineTo(bx, by + br + 16);
        cCtx.stroke();
        cCtx.fillStyle = '#F29559';
        cCtx.strokeStyle = '#4A3828';
        cCtx.lineWidth = 1.6;
        cCtx.fillRect(bx - 6, by + br + 14, 12, 9);
        cCtx.strokeRect(bx - 6, by + br + 14, 12, 9);

        // Helium balloon (expands as pressure drops!)
        cCtx.fillStyle = step === 0 ? '#D9E5EC' : '#FFFDF9';
        cCtx.strokeStyle = '#4E6B80';
        cCtx.lineWidth = 2;
        cCtx.beginPath();
        cCtx.arc(bx, by, br, 0, Math.PI * 2);
        cCtx.fill();
        cCtx.stroke();
      } else {
        // Popped balloon + orange parachute descending gently
        cCtx.fillStyle = '#FF9F59';
        cCtx.strokeStyle = '#573E26';
        cCtx.lineWidth = 1.8;
        cCtx.beginPath();
        cCtx.arc(bx, by, 14, Math.PI, 0);
        cCtx.closePath();
        cCtx.fill();
        cCtx.stroke();
        cCtx.beginPath();
        cCtx.moveTo(bx - 12, by);
        cCtx.lineTo(bx, by + 18);
        cCtx.moveTo(bx + 12, by);
        cCtx.lineTo(bx, by + 18);
        cCtx.stroke();
        cCtx.fillStyle = '#F29559';
        cCtx.fillRect(bx - 5, by + 18, 10, 8);
        cCtx.fillStyle = '#FFF5B8';
        cCtx.font = 'bold 9.5px sans-serif';
        cCtx.textAlign = 'center';
        cCtx.fillText('💨 풍선 팽창·터짐 → 낙하산 하강!', bx, by - 18);
      }

      // Right Side: Live Altitude vs Temperature Chart (colW..w)
      cCtx.fillStyle = '#F7FBFE';
      cCtx.fillRect(colW, 0, w - colW, h);
      cCtx.strokeStyle = '#9BBAD0';
      cCtx.beginPath();
      cCtx.moveTo(colW, 0);
      cCtx.lineTo(colW, h);
      cCtx.stroke();

      cCtx.fillStyle = '#274B66';
      cCtx.font = 'bold 10.5px sans-serif';
      cCtx.textAlign = 'center';
      cCtx.fillText('📈 고도별 기온·기압 그래프', colW + (w - colW) / 2, 18);

      // Axes
      const gx0 = colW + 24;
      const gx1 = w - 16;
      const gy0 = h - 24;
      const gy1 = 32;
      cCtx.strokeStyle = '#6A8396';
      cCtx.lineWidth = 1.6;
      cCtx.beginPath();
      cCtx.moveTo(gx0, gy1);
      cCtx.lineTo(gx0, gy0);
      cCtx.lineTo(gx1, gy0);
      cCtx.stroke();

      cCtx.fillStyle = '#536A7B';
      cCtx.font = '9px sans-serif';
      cCtx.fillText('-60℃        -30℃          0℃', (gx0 + gx1) / 2, h - 8);

      // Plot measured points based on step
      const pts = [
        { alt: 0, temp: -4 },
        { alt: 6, temp: -31 },
        { alt: 16, temp: -56 },
      ];
      const maxPlotIdx = step <= 1 ? 0 : step === 2 ? 1 : 2;
      cCtx.strokeStyle = '#D95D4E';
      cCtx.lineWidth = 2.4;
      cCtx.beginPath();
      for (let i = 0; i <= maxPlotIdx; i++) {
        const px = gx0 + ((pts[i].temp + 60) / 65) * (gx1 - gx0);
        const py = gy0 - (pts[i].alt / 16) * (gy0 - gy1);
        if (i === 0) cCtx.moveTo(px, py);
        else cCtx.lineTo(px, py);
      }
      cCtx.stroke();

      for (let i = 0; i <= maxPlotIdx; i++) {
        const px = gx0 + ((pts[i].temp + 60) / 65) * (gx1 - gx0);
        const py = gy0 - (pts[i].alt / 16) * (gy0 - gy1);
        cCtx.fillStyle = '#D95D4E';
        cCtx.beginPath();
        cCtx.arc(px, py, 4.5, 0, Math.PI * 2);
        cCtx.fill();
        cCtx.fillStyle = '#274B66';
        cCtx.font = 'bold 9px sans-serif';
        cCtx.fillText(`${pts[i].temp}℃`, px - 4, py - 7);
      }
    }

    function renderBalloon() {
      stopRaf();
      const cur = stages[step];
      const rsPhoto = getPhotoById('radiosonde');
      const btnLabels = [
        '🎈 1. 풍선에 헬륨 가스 채우기',
        '🚀 2. 대류권(6 km)으로 띄우기!',
        '✨ 3. 성층권(16 km)까지 상승!',
        '라디오존데 상층 관측 완료 ✅',
      ];

      ui.mgStage.innerHTML = `
        <div class="mg-panel" style="text-align:center;">
          <div class="chamber-canvas-wrap" style="margin-bottom:8px;">
            <canvas id="balloonCanvas" width="520" height="195"></canvas>
          </div>
          <div style="display:flex;justify-content:center;gap:12px;flex-wrap:wrap;background:#EDF6FC;border:1.6px solid #96C0D6;border-radius:12px;padding:8px 12px;margin-bottom:8px;font-size:0.84rem;color:#234B69;">
            <span>📍 고도: <strong>${cur.alt} km</strong></span>
            <span>🌡️ 기온: <strong>${cur.temp}℃</strong></span>
            <span>🌬️ 기압: <strong>${cur.hpa} hPa</strong></span>
          </div>
          ${
            step >= 3 && rsPhoto
              ? `<div class="chamber-report-card" style="text-align:center;">
                  <div style="font-family:var(--font-display);font-size:0.95rem;color:#2A571A;margin-bottom:6px;">
                    📸 실제 하늘로 날아오르는 기상 관측 풍선 · 라디오존데
                  </div>
                  ${renderRealPhotoHtml(rsPhoto)}
                  <p style="font-size:0.78rem;color:#4E5A48;margin-top:6px;">${rsPhoto.caption}</p>
                </div>`
              : `<button type="button" id="launchBalloonBtn" class="primary-cta">${btnLabels[step]}</button>`
          }
        </div>
        <div class="mg-feedback">${cur.note}</div>
        <div style="text-align:center;">
          <button type="button" id="closeBalloonBtn" class="${step >= 3 ? 'primary-cta' : 'secondary-cta'}">
            ${step >= 3 ? '확인 완료 · 연구원 설명 듣기! 💬' : '닫고 탐험 이어하기'}
          </button>
        </div>
      `;

      const canvasEl = document.getElementById('balloonCanvas');
      const cCtx = canvasEl.getContext('2d');
      if (step >= 3 && rsPhoto) attachPhotoFallbacks(ui.mgStage);

      let lastT = performance.now();
      function tick(now) {
        const dt = Math.min(0.05, (now - lastT) / 1000);
        lastT = now;
        const targetAlt = stages[step].alt;
        animAlt += (targetAlt - animAlt) * Math.min(1, dt * 4);
        drawBalloonCanvas(cCtx, canvasEl.width, canvasEl.height, now / 1000);
        rafId = requestAnimationFrame(tick);
      }
      rafId = requestAnimationFrame(tick);
      state.minigameCleanup = stopRaf;

      const launchBtn = document.getElementById('launchBalloonBtn');
      if (launchBtn) {
        launchBtn.addEventListener('click', () => {
          step = Math.min(3, step + 1);
          sound.playVoiceBlip(420 + step * 90);
          if (step >= 3) {
            state.research.dasanJunior.radiosonde = true;
            sound.playChime();
            refreshAllProgressUI();
          }
          renderBalloon();
        });
      }

      document.getElementById('closeBalloonBtn').addEventListener('click', () => {
        const doneNow = step >= 3;
        closeMinigame();
        if (doneNow) {
          openDialogue(null, {
            name: '다산기지 기상 관측 연구원',
            tagColor: '#4E8DAA',
            portrait: 'radiosonde',
            photoId: 'radiosondeDetail',
            voicePitch: 480,
            pages: [
              '높이 올라갈수록 [[기압]]이 낮아져 풍선이 커지다가 터지고, 센서가 낙하산으로 내려오지!',
              '초상화를 누르면 북극 기지에서 직접 [[라디오존데]]를 준비·발사하는 현장 사진도 볼 수 있어요!',
            ],
          });
        }
      });
    }

    renderBalloon();
  }

  // --- 21C 다산주니어 체험 3: 살아있는 화석 트리옵스(Triops) 채집 & 해부 구조 관찰 ---
  function startTriopsInspectModal() {
    ui.mgKicker.textContent = '21C DASAN JUNIOR · LIVING FOSSIL TRIOPS';
    ui.mgTitle.textContent = '툰드라 물웅덩이의 살아있는 화석 · 트리옵스';
    ui.mgSubtitle.textContent =
      '물웅덩이 속 헤엄치는 트리옵스를 눌러 확대한 뒤, 2억 년 동안 변하지 않은 3가지 비밀 부위를 살펴보자!';

    let caughtInDish = state.research.dasanJunior.triops;
    const parts = {
      shield: state.research.dasanJunior.triops,
      eyes: state.research.dasanJunior.triops,
      legs: state.research.dasanJunior.triops,
    };
    let activeNote = '';
    let rafId = null;

    const hotspots = [
      { key: 'shield', label: '🛡️ 투구형 등딱지', x: 258, y: 88, note: '단단한 투구 모양 등딱지가 물속 포식자와 차가운 모래 바람으로부터 몸을 지켜 줘요!' },
      { key: 'eyes', label: '👀 3개의 눈', x: 258, y: 50, note: '두 개의 겹눈 사이에 빛을 감지하는 세 번째 홑눈(이름: Tri-ops = 눈 3개!)이 숨어 있어요!' },
      { key: 'legs', label: '🦶 아가미 겸용 다리', x: 222, y: 120, note: '수십 쌍의 다리를 흔들며 헤엄치는 동시에 물속 산소로 숨도 쉬는 만능 다리예요!' },
    ];

    function stopRaf() {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    }

    function checkUnlockPart(key) {
      parts[key] = true;
      const spec = hotspots.find((h) => h.key === key);
      if (spec) activeNote = spec.note;
      sound.playVoiceBlip(540);
      if (parts.shield && parts.eyes && parts.legs) {
        state.research.dasanJunior.triops = true;
        sound.playChime();
        refreshAllProgressUI();
      }
      renderTriops();
    }

    function drawTriopsCanvas(cCtx, w, h, t) {
      cCtx.clearRect(0, 0, w, h);
      if (!caughtInDish) {
        // Pond top-down view
        const bg = cCtx.createRadialGradient(w * 0.5, h * 0.5, 20, w * 0.5, h * 0.5, 250);
        bg.addColorStop(0, '#AEE2F0');
        bg.addColorStop(1, '#68A9C2');
        cCtx.fillStyle = bg;
        cCtx.fillRect(0, 0, w, h);

        // Pond pebbles & tundra moss border
        for (const [px, py, pr] of [[75, 45, 16], [420, 140, 19], [140, 145, 13], [410, 46, 14]]) {
          cCtx.fillStyle = '#8F8C80';
          cCtx.beginPath();
          cCtx.ellipse(px, py, pr, pr * 0.65, 0.2, 0, Math.PI * 2);
          cCtx.fill();
        }

        // Swimming Triops target
        const tx = 260 + Math.cos(t * 1.4) * 115;
        const ty = 92 + Math.sin(t * 2.1) * 38;
        const heading = Math.atan2(Math.cos(t * 2.1) * 38 * 2.1, -Math.sin(t * 1.4) * 115 * 1.4);

        cCtx.save();
        cCtx.translate(tx, ty);
        cCtx.rotate(heading + Math.PI / 2);
        // Pulse target ring
        cCtx.strokeStyle = 'rgba(255, 240, 130, 0.85)';
        cCtx.lineWidth = 2.4;
        cCtx.beginPath();
        cCtx.arc(0, 0, 26 + Math.sin(t * 5) * 3, 0, Math.PI * 2);
        cCtx.stroke();
        // Shield + tail
        cCtx.fillStyle = '#75874F';
        cCtx.strokeStyle = '#3D3B32';
        cCtx.lineWidth = 2;
        cCtx.beginPath();
        cCtx.ellipse(0, -4, 12, 16, 0, 0, Math.PI * 2);
        cCtx.fill();
        cCtx.stroke();
        cCtx.beginPath();
        cCtx.moveTo(-2, 10);
        cCtx.lineTo(-5, 26);
        cCtx.moveTo(2, 10);
        cCtx.lineTo(5, 26);
        cCtx.stroke();
        cCtx.restore();

        cCtx.fillStyle = '#1E4658';
        cCtx.font = 'bold 11px sans-serif';
        cCtx.textAlign = 'center';
        cCtx.fillText('🔍 헤엄치는 트리옵스를 클릭해 확대 접시로 관찰해 보세요!', w * 0.5, 22);
      } else {
        // Magnified glass dish view!
        cCtx.fillStyle = '#E8F6FA';
        cCtx.fillRect(0, 0, w, h);
        cCtx.fillStyle = '#CBEBF5';
        cCtx.strokeStyle = '#7FB6C9';
        cCtx.lineWidth = 3;
        cCtx.beginPath();
        cCtx.arc(260, 92, 82, 0, Math.PI * 2);
        cCtx.fill();
        cCtx.stroke();

        // Detailed Triops anatomy
        // Gill legs protruding
        cCtx.strokeStyle = '#9D7B52';
        cCtx.lineWidth = 2.4;
        for (let i = -1; i <= 2; i++) {
          const swing = Math.sin(t * 6 + i) * 3;
          cCtx.beginPath();
          cCtx.moveTo(234, 96 + i * 8);
          cCtx.lineTo(212 + swing, 108 + i * 8);
          cCtx.moveTo(286, 96 + i * 8);
          cCtx.lineTo(308 - swing, 108 + i * 8);
          cCtx.stroke();
        }
        // Tail & fork cerci
        cCtx.fillStyle = '#7B8A56';
        cCtx.strokeStyle = '#49453B';
        cCtx.lineWidth = 2;
        cCtx.beginPath();
        cCtx.roundRect(248, 102, 24, 34, 6);
        cCtx.fill();
        cCtx.stroke();
        cCtx.beginPath();
        cCtx.moveTo(254, 136);
        cCtx.lineTo(240, 162);
        cCtx.moveTo(266, 136);
        cCtx.lineTo(280, 162);
        cCtx.stroke();

        // Helmet dorsal shield
        cCtx.fillStyle = '#89995E';
        cCtx.beginPath();
        cCtx.ellipse(260, 76, 36, 38, 0, Math.PI * 0.88, Math.PI * 2.12);
        cCtx.quadraticCurveTo(260, 108, 226, 94);
        cCtx.closePath();
        cCtx.fill();
        cCtx.stroke();

        // 3 Eyes (two compound + center naupliar eye)
        cCtx.fillStyle = '#25221B';
        cCtx.beginPath();
        cCtx.arc(251, 50, 3.6, 0, Math.PI * 2);
        cCtx.arc(269, 50, 3.6, 0, Math.PI * 2);
        cCtx.arc(260, 55, 2.2, 0, Math.PI * 2);
        cCtx.fill();

        // Hotspots
        hotspots.forEach((h) => {
          const checked = parts[h.key];
          cCtx.fillStyle = checked ? '#6B9949' : '#FFB938';
          cCtx.strokeStyle = '#FFFFFF';
          cCtx.lineWidth = 2;
          cCtx.beginPath();
          cCtx.arc(h.x, h.y, checked ? 8 : 9 + Math.sin(t * 5) * 1.5, 0, Math.PI * 2);
          cCtx.fill();
          cCtx.stroke();
          cCtx.fillStyle = '#FFFFFF';
          cCtx.font = 'bold 9.5px sans-serif';
          cCtx.textAlign = 'center';
          cCtx.fillText(checked ? '✓' : '?', h.x, h.y + 3.5);
        });
      }
    }

    function renderTriops() {
      stopRaf();
      const allDone = parts.shield && parts.eyes && parts.legs;
      const triPhoto = getPhotoById('triops');

      ui.mgStage.innerHTML = `
        <div class="mg-panel" style="text-align:center;">
          <div class="chamber-canvas-wrap" style="margin-bottom:8px;">
            <canvas id="triopsCanvas" width="520" height="185"></canvas>
          </div>
          ${
            !caughtInDish
              ? `<button type="button" id="catchTriopsFallbackBtn" class="primary-cta">🔍 뜰채로 트리옵스 확대 관찰하기!</button>`
              : `<div class="capture-chip-row" style="margin-bottom:8px;">
                  ${hotspots
                    .map(
                      (h) =>
                        `<button type="button" class="capture-chip ${parts[h.key] ? 'done' : ''}" data-tpart="${h.key}">
                          ${h.label} ${parts[h.key] ? '✅' : ''}
                        </button>`
                    )
                    .join('')}
                </div>`
          }
          ${
            allDone && triPhoto
              ? `<div class="chamber-report-card" style="text-align:center;">
                  <div style="font-family:var(--font-display);font-size:0.95rem;color:#2A571A;margin-bottom:6px;">
                    📸 실제 살아있는 화석 · 트리옵스(Triops) 확대 사진
                  </div>
                  ${renderRealPhotoHtml(triPhoto)}
                  <p style="font-size:0.78rem;color:#4E5A48;margin-top:6px;">${triPhoto.caption}</p>
                </div>`
              : ''
          }
        </div>
        <div class="mg-feedback">
          ${
            allDone
              ? '🎉 2억 년 전 트라이아스기부터 이어진 트리옵스 생존 비밀 3가지를 모두 관찰·기록했어요!'
              : activeNote ||
                (caughtInDish
                  ? '확대 그림 속 물음표(?) 또는 위 부위 버튼 3개를 눌러 특징을 모두 확인해 보세요!'
                  : '차가운 툰드라 물웅덩이 속을 헤엄치는 트리옵스를 클릭하세요!')
          }
        </div>
        <div style="text-align:center;">
          <button type="button" id="closeTriopsBtn" class="${allDone ? 'primary-cta' : 'secondary-cta'}">
            ${allDone ? '확인 완료 · 설명 듣기! 💬' : '닫고 탐험 이어하기'}
          </button>
        </div>
      `;

      const canvasEl = document.getElementById('triopsCanvas');
      const cCtx = canvasEl.getContext('2d');
      if (allDone && triPhoto) attachPhotoFallbacks(ui.mgStage);

      function tick(now) {
        drawTriopsCanvas(cCtx, canvasEl.width, canvasEl.height, now / 1000);
        rafId = requestAnimationFrame(tick);
      }
      rafId = requestAnimationFrame(tick);
      state.minigameCleanup = stopRaf;

      canvasEl.addEventListener('click', (e) => {
        const rect = canvasEl.getBoundingClientRect();
        const cx = ((e.clientX - rect.left) / rect.width) * canvasEl.width;
        const cy = ((e.clientY - rect.top) / rect.height) * canvasEl.height;
        if (!caughtInDish) {
          caughtInDish = true;
          sound.playVoiceBlip(520);
          renderTriops();
          return;
        }
        for (const h of hotspots) {
          if (Math.hypot(cx - h.x, cy - h.y) <= 22) {
            checkUnlockPart(h.key);
            break;
          }
        }
      });

      const catchBtn = document.getElementById('catchTriopsFallbackBtn');
      if (catchBtn) {
        catchBtn.addEventListener('click', () => {
          caughtInDish = true;
          sound.playVoiceBlip(520);
          renderTriops();
        });
      }

      ui.mgStage.querySelectorAll('[data-tpart]').forEach((btn) => {
        btn.addEventListener('click', () => checkUnlockPart(btn.dataset.tpart));
      });

      document.getElementById('closeTriopsBtn').addEventListener('click', () => {
        const wasDone = allDone;
        closeMinigame();
        if (wasDone) {
          openDialogue(null, {
            name: '툰드라 물웅덩이 · 트리옵스 관찰 완료',
            tagColor: '#5697B8',
            portrait: 'triops',
            photoId: 'triopsFull',
            voicePitch: 520,
            pages: [
              '[[투구 등딱지]], [[3개의 눈]], [[아가미 다리]] 덕분에 2억 년 동안 살아남았구나!',
              '초상화를 누르면 등딱지와 배·아가미 다리까지 보이는 [[트리옵스 전체 모습]] 사진도 볼 수 있어요!',
            ],
          });
        }
      });
    }

    renderTriops();
  }

  // --- 21C 다산주니어 체험 4: 적철석 붉은 강물 실험 & 고대 화석 발굴 ---
  function startFossilStreamModal() {
    ui.mgKicker.textContent = '21C DASAN JUNIOR · GEOLOGY & FOSSIL LAB';
    ui.mgTitle.textContent = '적철석 붉은 강물 실험 & 스발바르 고대 화석 발굴';
    ui.mgSubtitle.textContent =
      '왼쪽에선 빙하 물에 적철석 광물을 넣고, 오른쪽에선 모래를 털어 고대 화석을 발굴해 보자!';

    let ironAdded = state.research.dasanJunior.fossilStream;
    let ironMix = state.research.dasanJunior.fossilStream ? 1 : 0;
    let brushSteps = state.research.dasanJunior.fossilStream ? 3 : 0;
    let rafId = null;

    function stopRaf() {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    }

    function drawGeologyCanvas(cCtx, w, h, t) {
      cCtx.clearRect(0, 0, w, h);
      cCtx.fillStyle = '#F7F3EA';
      cCtx.fillRect(0, 0, w, h);
      cCtx.strokeStyle = '#CBB99B';
      cCtx.lineWidth = 2;
      cCtx.beginPath();
      cCtx.moveTo(w * 0.48, 12);
      cCtx.lineTo(w * 0.48, h - 12);
      cCtx.stroke();

      // LEFT: Hematite Beaker Experiment (0..248)
      cCtx.fillStyle = '#2E4757';
      cCtx.font = 'bold 10.5px sans-serif';
      cCtx.textAlign = 'center';
      cCtx.fillText('💧 실험 A: 왜 강물이 붉은색일까?', 124, 20);

      // Beaker outline
      cCtx.fillStyle = '#FFFFFF';
      cCtx.strokeStyle = '#6D8EA0';
      cCtx.lineWidth = 2.4;
      cCtx.beginPath();
      cCtx.roundRect(74, 52, 100, 96, 8);
      cCtx.fill();
      cCtx.stroke();

      // Water color transitions from clear arctic blue -> rusty hematite red!
      const rCol = Math.round(165 + ironMix * 52);
      const gCol = Math.round(220 - ironMix * 128);
      const bCol = Math.round(240 - ironMix * 170);
      cCtx.fillStyle = `rgba(${rCol}, ${gCol}, ${bCol}, 0.85)`;
      cCtx.fillRect(77, 80, 94, 65);

      if (ironAdded) {
        // Sunk rusty Hematite ore chunk
        cCtx.fillStyle = '#7A3528';
        cCtx.strokeStyle = '#4A2018';
        cCtx.lineWidth = 1.8;
        cCtx.beginPath();
        cCtx.ellipse(124, 134, 18, 9, 0.1, 0, Math.PI * 2);
        cCtx.fill();
        cCtx.stroke();
        // Rising oxide swirls
        for (let k = 0; k < 5; k++) {
          const oy = 124 - ((t * 18 + k * 9) % 38);
          cCtx.fillStyle = 'rgba(180, 70, 42, 0.55)';
          cCtx.beginPath();
          cCtx.arc(106 + k * 9, oy, 3, 0, Math.PI * 2);
          cCtx.fill();
        }
        cCtx.fillStyle = '#7A3022';
        cCtx.font = 'bold 9.5px sans-serif';
        cCtx.fillText('산화철(적철석) 반응! 붉게 변함', 124, 166);
      } else {
        cCtx.fillStyle = '#36657A';
        cCtx.font = 'bold 9.5px sans-serif';
        cCtx.fillText('맑은 빙하 녹은 물 상태', 124, 166);
      }

      // RIGHT: Brush Svalbard Shale Slab (260..520)
      cCtx.fillStyle = '#4E4638';
      cCtx.font = 'bold 10.5px sans-serif';
      cCtx.fillText('🪨 실험 B: 암석 모래 털어 화석 찾기!', 388, 20);

      // Rock slab
      cCtx.fillStyle = '#9D998F';
      cCtx.strokeStyle = '#57554B';
      cCtx.lineWidth = 2.4;
      cCtx.beginPath();
      cCtx.roundRect(285, 42, 206, 108, 16);
      cCtx.fill();
      cCtx.stroke();

      // Detailed leaf fossil + ammonite shell underneath dust!
      cCtx.strokeStyle = '#5D4029';
      cCtx.fillStyle = '#B87C56';
      cCtx.lineWidth = 2;
      // Leaf outline
      cCtx.beginPath();
      cCtx.ellipse(355, 95, 38, 22, -0.2, 0, Math.PI * 2);
      cCtx.fill();
      cCtx.stroke();
      cCtx.beginPath();
      cCtx.moveTo(320, 102);
      cCtx.lineTo(390, 88);
      for (let v = -2; v <= 2; v++) {
        cCtx.moveTo(355 + v * 11, 95 - v * 2);
        cCtx.lineTo(348 + v * 11, 80 - v * 2);
        cCtx.moveTo(355 + v * 11, 95 - v * 2);
        cCtx.lineTo(362 + v * 11, 109 - v * 2);
      }
      cCtx.stroke();

      // Shell spiral fossil beside leaf
      cCtx.fillStyle = '#C9B28B';
      cCtx.beginPath();
      cCtx.arc(442, 100, 20, 0, Math.PI * 2);
      cCtx.fill();
      cCtx.stroke();
      cCtx.beginPath();
      cCtx.arc(442, 100, 11, 0, Math.PI * 1.7);
      cCtx.stroke();

      // Sand patches covering rock (3 - brushSteps remaining)
      const sandPositions = [
        [335, 86, 44, 34],
        [435, 96, 42, 34],
        [385, 104, 46, 32],
      ];
      for (let i = brushSteps; i < sandPositions.length; i++) {
        const [sx, sy, sw, sh] = sandPositions[i];
        cCtx.fillStyle = '#D5BF97';
        cCtx.strokeStyle = '#9E8863';
        cCtx.lineWidth = 1.6;
        cCtx.beginPath();
        cCtx.ellipse(sx, sy, sw, sh, 0.1, 0, Math.PI * 2);
        cCtx.fill();
        cCtx.stroke();
      }

      cCtx.fillStyle = brushSteps >= 3 ? '#2B511A' : '#785B37';
      cCtx.font = 'bold 9.5px sans-serif';
      cCtx.fillText(
        brushSteps >= 3 ? '✅ 활엽수 잎 + 바다 조개 화석 발견!' : `바위를 클릭해 모래 털기 (${brushSteps} / 3)`,
        388,
        166
      );
    }

    function renderFossilLab() {
      stopRaf();
      const allDone = ironAdded && brushSteps >= 3;
      const fossilPhoto = getPhotoById('fossilLeaf');

      ui.mgStage.innerHTML = `
        <div class="mg-panel" style="text-align:center;">
          <div class="chamber-canvas-wrap" style="margin-bottom:8px;">
            <canvas id="fossilCanvas" width="520" height="185"></canvas>
          </div>
          <div style="display:flex;justify-content:center;gap:10px;flex-wrap:wrap;margin-bottom:8px;">
            <button type="button" id="dropIronBtn" class="${ironAdded ? 'secondary-cta' : 'primary-cta'}" ${ironAdded ? 'disabled' : ''}>
              ${ironAdded ? '💧 적철석 반응 확인 ✅' : '🪨 빙하 물에 적철석 넣기'}
            </button>
            <button type="button" id="brushRockBtn" class="${brushSteps >= 3 ? 'secondary-cta' : 'primary-cta'}" ${brushSteps >= 3 ? 'disabled' : ''}>
              ${brushSteps >= 3 ? '🪨 고대 화석 2종 발굴 ✅' : `🧹 붓으로 모래 털기 (${brushSteps} / 3)`}
            </button>
          </div>
          ${
            allDone && fossilPhoto
              ? `<div class="chamber-report-card" style="text-align:center;">
                  <div style="font-family:var(--font-display);font-size:0.95rem;color:#2A571A;margin-bottom:6px;">
                    📸 실제 스발바르에서 발견된 고대 활엽수 나뭇잎 화석
                  </div>
                  ${renderRealPhotoHtml(fossilPhoto)}
                  <p style="font-size:0.78rem;color:#4E5A48;margin-top:6px;">${fossilPhoto.caption}</p>
                </div>`
              : ''
          }
        </div>
        <div class="mg-feedback">
          ${
            allDone
              ? '🎉 적철석(산화철) 때문에 강물이 붉게 보이고, 과거 스발바르는 따뜻한 숲과 바다였음을 화석으로 확인했어요!'
              : '왼쪽 적철석 실험과 오른쪽 바위 모래 털기(3회)를 모두 완료해 보세요!'
          }
        </div>
        <div style="text-align:center;">
          <button type="button" id="closeFossilBtn" class="${allDone ? 'primary-cta' : 'secondary-cta'}">
            ${allDone ? '확인 완료 · 설명 듣기! 💬' : '닫고 탐험 이어하기'}
          </button>
        </div>
      `;

      const canvasEl = document.getElementById('fossilCanvas');
      const cCtx = canvasEl.getContext('2d');
      if (allDone && fossilPhoto) attachPhotoFallbacks(ui.mgStage);

      let lastT = performance.now();
      function tick(now) {
        const dt = Math.min(0.05, (now - lastT) / 1000);
        lastT = now;
        if (ironAdded && ironMix < 1) {
          ironMix = Math.min(1, ironMix + dt * 0.9);
        }
        drawGeologyCanvas(cCtx, canvasEl.width, canvasEl.height, now / 1000);
        rafId = requestAnimationFrame(tick);
      }
      rafId = requestAnimationFrame(tick);
      state.minigameCleanup = stopRaf;

      const triggerDrop = () => {
        if (ironAdded) return;
        ironAdded = true;
        sound.playVoiceBlip(450);
        if (ironAdded && brushSteps >= 3) {
          state.research.dasanJunior.fossilStream = true;
          sound.playChime();
          refreshAllProgressUI();
        }
        renderFossilLab();
      };

      const triggerBrush = () => {
        if (brushSteps >= 3) return;
        brushSteps++;
        sound.playVoiceBlip(520 + brushSteps * 55);
        if (ironAdded && brushSteps >= 3) {
          state.research.dasanJunior.fossilStream = true;
          sound.playChime();
          refreshAllProgressUI();
        }
        renderFossilLab();
      };

      canvasEl.addEventListener('click', (e) => {
        const rect = canvasEl.getBoundingClientRect();
        const cx = ((e.clientX - rect.left) / rect.width) * canvasEl.width;
        if (cx < canvasEl.width * 0.48) triggerDrop();
        else triggerBrush();
      });

      document.getElementById('dropIronBtn').addEventListener('click', triggerDrop);
      document.getElementById('brushRockBtn').addEventListener('click', triggerBrush);

      document.getElementById('closeFossilBtn').addEventListener('click', () => {
        const wasDone = allDone;
        closeMinigame();
        if (wasDone) {
          openDialogue(null, {
            name: '스발바르 지질 탐험대',
            tagColor: '#B85842',
            portrait: 'fossilStream',
            photoId: 'hematiteStream',
            voicePitch: 430,
            pages: [
              '강물이 붉은 건 오염이 아니라 [[적철석(산화철)]] 때문이고, 바위엔 [[고대 나뭇잎 화석]]이 숨어 있었구나!',
              '초상화를 눌러 실제 스발바르의 [[붉은 산화철 강물]] 위성 사진도 확인해 봐!',
            ],
          });
        }
      });
    }

    renderFossilLab();
  }

  // --- 2F Arctic Sea Ice Satellite Map Interactive Slider Viewer ---
  function startSeaIceMonitorPopup() {
    state.research.indoorItems.seaIceMonitor = true;
    sound.playChime();
    ui.mgKicker.textContent = '2F SUPPORT ROOM · ARCTIC SEA ICE SATELLITE MONITOR';
    ui.mgTitle.textContent = '북극해 해빙 면적 변화 위성 지도 뷰어';
    ui.mgSubtitle.textContent =
      '연도 비교 슬라이더를 1980년대 ↔ 2020년대로 움직이며 여름철 북극 바다 얼음이 얼마나 줄었는지 확인해 보자!';

    const s1980 = getPhotoById('seaIce1980');
    const s2020 = getPhotoById('seaIce2020');

    ui.mgStage.innerHTML = `
      <div class="sat-viewer-wrap">
        <div style="text-align:center;">
          <svg viewBox="0 0 220 220" width="215" height="215" style="background:#0A2239;border-radius:50%;border:3px solid #6BB2D6;">
            <!-- Surrounding Arctic Landmasses (Greenland / Siberia / N.America simplified silhouettes) -->
            <path d="M18 45 Q45 20 82 32 L68 58 Q35 64 18 45 Z" fill="#6F8C71"/>
            <path d="M150 22 Q195 45 205 92 L175 88 Q168 55 150 22 Z" fill="#6F8C71"/>
            <path d="M175 150 Q198 185 150 206 L134 176 Z" fill="#6F8C71"/>
            <path d="M22 145 Q45 190 92 204 L85 174 Q48 164 22 145 Z" fill="#6F8C71"/>
            <!-- 1980s Baseline Dashed Reference Ring -->
            <circle cx="110" cy="110" r="68" fill="none" stroke="rgba(165, 224, 250, 0.55)" stroke-width="2" stroke-dasharray="5 4"/>
            <!-- Dynamic Sea Ice Cap -->
            <circle id="seaIceDynamicCircle" cx="110" cy="110" r="68" fill="#EDF8FC" stroke="#9ED8F0" stroke-width="2.5"/>
            <circle cx="110" cy="110" r="3" fill="#D94B43"/>
            <text x="110" y="102" text-anchor="middle" fill="#2A4C66" font-size="9" font-weight="bold">북극점 (90°N)</text>
          </svg>
        </div>
        <div>
          <div style="font-family:var(--font-display);font-size:1.15rem;color:#FFFDF7;" id="satYearLabel">1980년대 (1980년)</div>
          <div style="font-size:0.95rem;color:#8CE3FF;font-weight:800;margin:4px 0 8px;" id="satAreaLabel">
            9월 최소 해빙 면적: 약 780만 km² (건강함 ✅)
          </div>
          <p style="font-size:0.82rem;color:#CBE2F0;line-height:1.5;margin-bottom:10px;">
            점선은 1980년대 여름철 바다 얼음 범위예요. 슬라이더를 오른쪽으로 당겨 2020년대와 비교해 보세요!
          </p>
          <input type="range" id="seaIceYearSlider" min="1980" max="2024" step="1" value="1980" style="width:100%;cursor:pointer;" />
          <div style="display:flex;justify-content:space-between;font-size:0.75rem;color:#9FC5DA;margin-top:4px;">
            <span>1980년대</span>
            <span>2000년대</span>
            <span>2020년대</span>
          </div>
        </div>
      </div>

      <div class="gear-gallery-grid">
        <div class="gear-gallery-card">
          <div style="font-family:var(--font-display);font-size:0.9rem;color:#355D7A;margin-bottom:5px;">🛰️ NASA/NSIDC 해빙 감소 비교 사진</div>
          ${renderRealPhotoHtml(s1980)}
          <p style="font-size:0.76rem;color:#57554B;margin-top:5px;">${s1980.caption}</p>
        </div>
        <div class="gear-gallery-card">
          <div style="font-family:var(--font-display);font-size:0.9rem;color:#355D7A;margin-bottom:5px;">🛰️ 최근 2020년대 북극 해빙 위성 관측</div>
          ${renderRealPhotoHtml(s2020)}
          <p style="font-size:0.76rem;color:#57554B;margin-top:5px;">${s2020.caption}</p>
        </div>
      </div>

      <div class="chamber-report-grid" style="grid-template-columns:repeat(2,1fr);margin-top:10px;margin-bottom:4px;">
        <div class="chamber-report-item" style="background:#EDF6FA;border-color:#96C0D6;color:#21465E;">
          <strong>☀️ 햇빛 반사 (알베도 효과)</strong><br/>
          하얀 해빙은 햇빛을 반사해 지구를 식히지만, 해빙이 녹아 어두운 바다가 드러나면 열을 흡수해 온난화가 빨라져요!
        </div>
        <div class="chamber-report-item" style="background:#F3EEF9;border-color:#B7A1DC;color:#3F2E61;">
          <strong>🌀 북극진동 (Arctic Oscillation)</strong><br/>
          북극이 따뜻해져 제트기류가 약해지면 북극 찬 공기가 중위도로 내려와 우리나라 겨울에도 한파·이상기후가 찾아와요!
        </div>
      </div>

      <div style="text-align:center;margin-top:12px;">
        <button type="button" id="closeSeaIceBtn" class="primary-cta">해빙 관측 기록 완료 & 닫기! 📘</button>
      </div>
    `;

    attachPhotoFallbacks(ui.mgStage);
    const slider = document.getElementById('seaIceYearSlider');
    const circle = document.getElementById('seaIceDynamicCircle');
    const yearLbl = document.getElementById('satYearLabel');
    const areaLbl = document.getElementById('satAreaLabel');

    slider.addEventListener('input', () => {
      const yr = Number(slider.value);
      const t = (yr - 1980) / 44; // 0..1
      const r = 68 - t * 24; // shrinks noticeably from r=68 to r=44
      const areaM = (7.8 - t * 3.6).toFixed(1);
      circle.setAttribute('r', r.toFixed(1));
      circle.setAttribute('fill', t > 0.6 ? '#DCF0FA' : '#EDF8FC');
      yearLbl.textContent = `${yr}년 9월 북극 해빙 위성 지도`;
      areaLbl.textContent =
        t > 0.55
          ? `9월 최소 해빙 면적: 약 ${areaM}00만 km² (약 절반 가까이 감소! ⚠️)`
          : `9월 최소 해빙 면적: 약 ${areaM}00만 km²`;
    });

    document.getElementById('closeSeaIceBtn').addEventListener('click', closeMinigame);
    refreshAllProgressUI();
  }

  // =========================================================
  // 10. INPUT HANDLING & INTERACTION ROUTING
  // =========================================================
  function screenToWorld(clientX, clientY) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: state.camera.x + (clientX - rect.left) / state.camera.scale,
      y: state.camera.y + (clientY - rect.top) / state.camera.scale,
    };
  }

  function isAnyModalOpen() {
    return (
      !ui.journalModal.classList.contains('hidden') ||
      !ui.minigameModal.classList.contains('hidden') ||
      !ui.welcomeModal.classList.contains('hidden') ||
      !ui.completeModal.classList.contains('hidden')
    );
  }

  window.addEventListener('keydown', (e) => {
    if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA')) {
      return;
    }
    sound.unlock();
    const k = e.key.toLowerCase();

    if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', ' '].includes(k)) {
      e.preventDefault();
    }

    if (state.mode === 'welcome' || state.mode === 'prologue') {
      if (state.mode === 'welcome' && (k === 'enter' || k === ' ')) startGame();
      return;
    }

    if (state.mode === 'intro') {
      if (k === ' ' || k === 'enter') {
        triggerIcebreakRam();
        return;
      }
      state.keys.add(k);
      return;
    }

    if (!ui.minigameModal.classList.contains('hidden')) {
      if (k === 'escape') closeMinigame();
      return;
    }

    if (!ui.journalModal.classList.contains('hidden')) {
      if (k === 'escape') ui.journalModal.classList.add('hidden');
      return;
    }

    if (k === ' ' || k === 'enter') {
      if (state.dialogue.active) {
        advanceDialogue();
      } else if (state.nearestNpc) {
        interactWithNpc(state.nearestNpc);
      }
      return;
    }

    if (k === 'r' && world3d && !state.dialogue.active) {
      world3d.resetCamera();
      return;
    }

    state.keys.add(k);
    if (['w', 'a', 's', 'd', 'arrowup', 'arrowdown', 'arrowleft', 'arrowright'].includes(k)) {
      state.clickTarget = null;
    }
  });

  window.addEventListener('keyup', (e) => {
    state.keys.delete(e.key.toLowerCase());
  });

  let rightDragLastX = null;
  let rightDragLastY = null;

  canvas.addEventListener('contextmenu', (e) => {
    if (world3d) e.preventDefault();
  });

  canvas.addEventListener('pointermove', (e) => {
    if (!world3d) return;
    if (rightDragLastX !== null) {
      world3d.adjustYaw((e.clientX - rightDragLastX) * 0.007);
      if (rightDragLastY !== null && world3d.adjustPitch) {
        world3d.adjustPitch((e.clientY - rightDragLastY) * 0.0045);
      }
      rightDragLastX = e.clientX;
      rightDragLastY = e.clientY;
      return;
    }
    if (!state.started || isAnyModalOpen() || state.dialogue.active) return;
    world3d.updateHoverAtScreen(e.clientX, e.clientY, state.mode);
  });

  canvas.addEventListener('pointerup', () => {
    rightDragLastX = null;
    rightDragLastY = null;
  });

  canvas.addEventListener('pointercancel', () => {
    rightDragLastX = null;
    rightDragLastY = null;
  });

  canvas.addEventListener(
    'wheel',
    (e) => {
      if (!world3d || !state.started || isAnyModalOpen()) return;
      e.preventDefault();
      world3d.adjustZoom(e.deltaY > 0 ? 0.07 : -0.07);
    },
    { passive: false }
  );

  canvas.addEventListener('pointerdown', (e) => {
    sound.unlock();
    if ((e.button === 2 || e.button === 1 || (e.button === 0 && e.shiftKey)) && world3d) {
      rightDragLastX = e.clientX;
      rightDragLastY = e.clientY;
      return;
    }
    if (state.mode === 'intro') {
      triggerIcebreakRam();
      return;
    }
    if (!state.started || isAnyModalOpen()) return;

    if (state.dialogue.active) {
      advanceDialogue();
      return;
    }

    const entities = state.mode === 'indoor' ? INDOOR_OBJECTS : NPCS;
    let clickedNpc = null;
    let pt = null;

    if (world3d) {
      const picked = world3d.pickAtScreen(e.clientX, e.clientY, state.mode);
      if (picked?.npcId) {
        clickedNpc = entities.find((n) => n.id === picked.npcId) || null;
      } else if (picked) {
        pt = { x: picked.x, y: picked.y };
      }
    }

    if (!clickedNpc && !pt) {
      pt = screenToWorld(e.clientX, e.clientY);
      let bestDist = Infinity;
      for (const npc of entities) {
        const hitR = npc.id === 'bear' ? 56 : Math.max(42, npc.radius + 18);
        const d = Math.hypot(pt.x - npc.x, pt.y - (npc.y - 10));
        if (d <= hitR && d < bestDist) {
          bestDist = d;
          clickedNpc = npc;
        }
      }
    }

    if (clickedNpc) {
      const distToPlayer = Math.hypot(player.x - clickedNpc.x, player.y - clickedNpc.y);
      if (distToPlayer <= clickedNpc.interactRadius) {
        interactWithNpc(clickedNpc);
      } else {
        const stopDist = clickedNpc.id === 'bear' ? 198 : Math.max(40, clickedNpc.interactRadius * 0.58);
        const angle = Math.atan2(player.y - clickedNpc.y, player.x - clickedNpc.x);
        state.clickTarget = {
          x: clickedNpc.x + Math.cos(angle) * stopDist,
          y: clickedNpc.y + Math.sin(angle) * stopDist,
          npcId: clickedNpc.id,
        };
        state.clickRipple = { x: clickedNpc.x, y: clickedNpc.y, age: 0 };
      }
      return;
    }

    if (pt) {
      state.clickTarget = { x: pt.x, y: pt.y, npcId: null };
      state.clickRipple = { x: pt.x, y: pt.y, age: 0 };
    }
  });

  function formatKstAndSvalbard() {
    const now = new Date();
    const utcMs = now.getTime() + now.getTimezoneOffset() * 60000;
    const utcDate = new Date(utcMs);
    const month = utcDate.getUTCMonth() + 1;
    // Svalbard (Norway): Winter Standard Time (Nov-Mar, UTC+1 -> KST -8h), Summer DST (Apr-Oct, UTC+2 -> KST -7h)
    const isDst = month >= 4 && month <= 10;
    const diffHours = isDst ? 7 : 8;
    const svalOffset = isDst ? 2 : 1;
    const kst = new Date(utcMs + 9 * 3600000);
    const sval = new Date(utcMs + svalOffset * 3600000);
    const fmt = (d) =>
      `${String(d.getHours()).padStart(2, '0')}시 ${String(d.getMinutes()).padStart(2, '0')}분`;
    return {
      kstDate: kst,
      svalDate: sval,
      kstStr: fmt(kst),
      svalStr: fmt(sval),
      diffHours,
      isDst,
    };
  }

  function enterDasanIndoor() {
    if (state.dialogue.active) closeDialogue();
    sound.playDoor();
    state.mode = 'indoor';
    state.indoorFloor = 1;
    state.clickTarget = null;
    state.knockback = null;
    state.footprints = [];
    player.x = 560;
    player.y = 635;
    player.dir = 'up';
    updateCamera(true);
    ui.zoneShortcuts.classList.add('hidden');
    ui.exitIndoorBtn.classList.remove('hidden');
    ui.indoorMissionStrip.classList.remove('hidden');
    renderIndoorMissionStrip();
    syncMissionStripOffsets();
    showZoneBanner({
      id: 1,
      sub: 'DASAN STATION · 1F LAB',
      title: '🏠 다산기지 1층 실험실',
    });
  }

  function exitDasanIndoor() {
    if (state.dialogue.active) closeDialogue();
    sound.playDoor();
    state.mode = 'explore';
    state.clickTarget = null;
    state.knockback = null;
    state.footprints = [];
    player.x = 1344;
    player.y = 378;
    player.dir = 'down';
    state.currentZoneId = 1;
    updateCamera(true);
    ui.zoneShortcuts.classList.remove('hidden');
    ui.exitIndoorBtn.classList.add('hidden');
    ui.indoorMissionStrip.classList.add('hidden');
    showZoneBanner(ZONES[1]);
  }

  function interactWithNpc(npc) {
    const dx = npc.x - player.x;
    const dy = npc.y - player.y;
    if (Math.abs(dx) > Math.abs(dy)) {
      player.dir = dx >= 0 ? 'right' : 'left';
    } else {
      player.dir = dy >= 0 ? 'down' : 'up';
    }

    if (npc.isDoor) {
      enterDasanIndoor();
      return;
    }
    if (npc.isExitDoor) {
      exitDasanIndoor();
      return;
    }
    if (npc.id === 'vlbiDish' && !state.research.indoorItems.radioSign) {
      openDialogue(null, {
        name: '브랜달 VLBI 전파망원경',
        tagColor: '#45657E',
        portrait: 'radioSign',
        voicePitch: 450,
        pages: [
          '📡 잠깐! 전파망원경 관측을 시작하기 전에 먼저 왼쪽의 [[전파 정숙 구역 안내판(라디오 사일런스)]]을 확인해야 해요!',
          '휴대전화·Wi-Fi·블루투스 전파가 섞이면 먼 우주 [[퀘이사 신호]](아주 먼 은하 중심의 거대 블랙홀 주변에서 나오는 밝은 전파)가 방해받기 때문이에요. 안내판을 먼저 읽고 다시 와 주세요!',
        ],
      });
      return;
    }
    if (npc.isSpot && npc.missionId) {
      openMissionMinigame(npc.missionId);
      return;
    }
    if (npc.plantKey && !state.research.tundraPlants.plants[npc.plantKey]) {
      openMissionMinigame(`scan_${npc.plantKey}`);
      return;
    }
    if (npc.dynamicClock) {
      const tInfo = formatKstAndSvalbard();
      npc.lines = [
        `🕰️ 스발바르는 겨울엔 [[8시간]], 여름 서머타임엔 [[7시간]] 한국보다 느려요.`,
        `지금은 서울 [[${tInfo.kstStr}]], 스발바르 [[${tInfo.svalStr}]] (${tInfo.diffHours}시간 차이)예요!`,
        '북극은 여름엔 해가 안 지는 [[백야]], 겨울엔 깜깜한 [[극야]]도 나타난답니다!',
      ];
    }
    openDialogue(npc);
  }

  // UI & Intro Voyage Controls
  function setExploreHudVisible(visible) {
    ui.hudTop.classList.toggle('hidden', !visible);
    ui.missionStrip.classList.toggle('hidden', !visible);
    ui.controlsBar.classList.toggle('hidden', !visible);
    ui.indoorMissionStrip.classList.toggle('hidden', !(visible && state.mode === 'indoor'));
    if (visible) syncMissionStripOffsets();
  }

  function startIntroVoyage() {
    state.mode = 'intro';
    state.started = false;
    state.keys.clear();
    ui.welcomeModal.classList.add('hidden');
    ui.prologueOverlay.classList.add('hidden');
    setExploreHudVisible(false);
    ui.introOverlay.classList.remove('hidden');

    const intro = state.intro;
    intro.shipX = 0;
    intro.shipTilt = 0;
    intro.ramTimer = 0;
    intro.shakeTimer = 0;
    intro.warnTimer = 0;
    intro.warnHtml = null;
    intro.breaksDone = 0;
    intro.arriving = false;
    intro.arriveTimer = 0;
    intro.scrollY = 0;
    intro.steerDir = 0;
    intro.shards = [];
    intro.splashes = [];
    intro.breakAnim = null;

    // Randomized thin-ice target lanes (left / center / right) each run
    const lanes = [
      { key: 'left', xOff: -155, label: '왼쪽' },
      { key: 'center', xOff: 0, label: '가운데' },
      { key: 'right', xOff: 155, label: '오른쪽' },
    ];
    for (let i = lanes.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [lanes[i], lanes[j]] = [lanes[j], lanes[i]];
    }

    // Generous spacing (~5.5-6s of navigation per leg) so students actively steer around multi-year floes
    intro.barriers = [
      { y: -520, broken: false, splitGap: 0, crackProg: 0, targetXOff: lanes[0].xOff, targetW: 122, laneLabel: lanes[0].label },
      { y: -1380, broken: false, splitGap: 0, crackProg: 0, targetXOff: lanes[1].xOff, targetW: 122, laneLabel: lanes[1].label },
      { y: -2240, broken: false, splitGap: 0, crackProg: 0, targetXOff: lanes[2].xOff, targetW: 122, laneLabel: lanes[2].label },
    ];

    // Slalom multi-year pack ice obstacles strictly kept >= 185px clear of every thin-ice ridge entrance
    intro.floes = [];
    const xPatterns = [
      [-150, 145, -20, 155],
      [155, -145, 25, -155],
      [-140, 20, 150, -145],
    ];
    for (let leg = 0; leg < 3; leg++) {
      const startY = leg === 0 ? 150 : intro.barriers[leg - 1].y - 190;
      const endY = intro.barriers[leg].y + 195;
      const step = (endY - startY) / 3;
      for (let k = 0; k < 4; k++) {
        intro.floes.push({
          xOff: xPatterns[leg][k],
          y: startY + step * k,
          rx: 46 + ((leg + k) % 2) * 5,
          ry: 22 + ((leg + k) % 2) * 2,
          hit: false,
          isMultiYear: true,
        });
      }
    }

    updateIntroHudUI(false);
    sound.playShipHorn();
  }

  // 3-Stage Icebreaking Stage Durations (seconds) so students can comfortably read each step
  const ICEBREAK_T1 = 1.6;
  const ICEBREAK_T2 = 3.2;
  const ICEBREAK_T3 = 4.8;

  function updateIntroHudUI(isReadyToRam, customHtml = null) {
    const intro = state.intro;
    const done = intro.breaksDone;
    ui.introCounter.textContent = `쇄빙 추진 ${done} / 3`;
    ui.introPips.forEach((pip, idx) => pip.classList.toggle('broken', idx < done));

    if (customHtml) {
      ui.introCallout.innerHTML = customHtml;
      ui.introCallout.classList.add('ready');
      return;
    }

    if (intro.arriving) {
      ui.introCallout.textContent = '⚓ 3회 쇄빙 성공! 북극해 해빙 연구 항해를 마친 아라온호 여정을 체험한 뒤, 스발바르 뉘올레순 다산과학기지에 도착했어요!';
      ui.introCallout.classList.add('ready');
    } else if (intro.breakAnim) {
      const t = intro.breakAnim.timer;
      if (t < ICEBREAK_T1) {
        ui.introCallout.innerHTML = '🚢 <strong>1단계:</strong> 뱃머리가 얇은 해빙 위로 천천히 올라타는 중...';
      } else if (t < ICEBREAK_T2) {
        ui.introCallout.innerHTML = '⚖️ <strong>2단계:</strong> 배의 무게로 지그시 눌러 얼음에 금이 가는 중!';
      } else {
        ui.introCallout.innerHTML = '❄️ <strong>3단계:</strong> 쩍! 얼음이 양옆으로 갈라지며 항로가 열려요!';
      }
      ui.introCallout.classList.add('ready');
    } else if (intro.warnTimer > 0) {
      ui.introCallout.innerHTML =
        intro.warnHtml ||
        '⚠️ <strong>두꺼운 다년생 유빙 충돌!</strong> 좌/우 방향키(◀▶)로 피해 얇은 해빙 포인트를 찾으세요!';
      ui.introCallout.classList.add('ready');
    } else if (isReadyToRam) {
      ui.introCallout.innerHTML = '💥 얇은 해빙 포인트 정렬 완료! <strong>Space</strong> 또는 <strong>클릭</strong>으로 3단계 쇄빙 추진!';
      ui.introCallout.classList.add('ready');
    } else {
      const next = intro.barriers.find((b) => !b.broken);
      const laneHint = next ? ` (${next.laneLabel} 얇은 해빙 구간을 노리세요!)` : '';
      ui.introCallout.innerHTML =
        `좌/우(◀▶)로 두꺼운 다년생 유빙을 피하고, 얇은 해빙 앞에서 <strong>Space / 클릭</strong>!${laneHint}`;
      ui.introCallout.classList.remove('ready');
    }
  }

  function triggerIcebreakRam() {
    if (state.mode !== 'intro' || state.intro.arriving) return;
    const intro = state.intro;
    if (intro.breakAnim) return;

    const h = canvas.clientHeight;
    const w = canvas.clientWidth;
    const shipScreenX = w * 0.5 + intro.shipX;
    const shipScreenY = h * 0.7;

    const target = intro.barriers.find(
      (b) => !b.broken && b.y >= shipScreenY - 235 && b.y <= shipScreenY + 30
    );

    if (!target) {
      intro.ramTimer = 0.28;
      for (let i = 0; i < 6; i++) {
        intro.splashes.push({
          x: shipScreenX + (Math.random() - 0.5) * 32,
          y: shipScreenY - 70,
          vx: (Math.random() - 0.5) * 110,
          vy: -30 - Math.random() * 70,
          r: 4 + Math.random() * 4,
          life: 0.4,
        });
      }
      sound.playVoiceBlip(230);
      return;
    }

    const targetScreenX = w * 0.5 + target.targetXOff;
    if (Math.abs(shipScreenX - targetScreenX) > target.targetW * 0.56) {
      intro.warnTimer = 2.8;
      intro.warnHtml = `⚠️ 여기는 두꺼운 다년생 얼음벽이에요! <strong>${target.laneLabel}</strong>의 얇은 해빙 포인트로 이동하세요!`;
      intro.shakeTimer = 0.22;
      sound.playAlert();
      updateIntroHudUI(false, intro.warnHtml);
      return;
    }

    intro.shipX += (target.targetXOff - intro.shipX) * 0.25;
    intro.breakAnim = {
      barrier: target,
      timer: 0,
      crackedTriggered: false,
      splitTriggered: false,
    };
    sound.playStep();
    updateIntroHudUI(true);
  }

  function startRoutePrologue() {
    state.mode = 'prologue';
    state.started = false;
    state.keys.clear();
    ui.welcomeModal.classList.add('hidden');
    ui.introOverlay.classList.add('hidden');
    setExploreHudVisible(false);
    ui.prologueOverlay.classList.remove('hidden');

    const stops = [
      {
        cardKey: 'arcticDef',
        stepNum: 1,
        shipPos: { x: 562, y: 262 },
        kicker: '거점 1 · 대한민국 부산항 출항',
        title: '북극의 지리적 특징',
        factLines: [
          '남극은 두꺼운 얼음으로 덮인 [[얼음 대륙]]이에요.',
          '반면 북극은 <<sea|대륙으로 둘러싸인 거대한 바다([[북극해]])와 [[바다 얼음(해빙)]]>>이에요.',
        ],
        question: 'Q. 남극과 비교한 ‘북극’의 특징으로 알맞은 것은?',
        options: [
          { text: '① 대륙으로 둘러싸인 거대한 바다(북극해)와 바다 얼음으로 이루어져 있다.', correct: true },
          { text: '② 펭귄이 많이 사는 거대한 얼음 대륙이다.', correct: false, clueKey: 'sea' },
          { text: '③ 일 년 내내 해가 뜨지 않아 식물이 전혀 자라지 못한다.', correct: false, clueKey: 'sea' },
        ],
        correctNote: '정답! 북극은 북극해와 해빙으로 이루어져 있어 북극곰·물범이 살아요. 이제 베링 해협으로 출항해요!',
        nextLabel: '베링 해협 · 북극권으로 출항! 🚢',
      },
      {
        cardKey: 'arcticCircle',
        stepNum: 2,
        shipPos: { x: 618, y: 120 },
        kicker: '거점 2 · 베링 해협 통과 & 북위 66° 33′ 북극권 진입',
        title: '북극의 범위와 기후',
        factLines: [
          '베링 해협을 지나 북위 66° 33′의 [[북극권]] 경계선을 넘었어요!',
          '기울어진 자전축 때문에 <<polar|여름에는 해가 안 지는 [[백야]], 겨울에는 깜깜한 [[극야]]>>가 나타나요.',
        ],
        question: 'Q. 지도에서 북극의 기준이 되는 ‘북극권(북위 66° 33′)’ 안쪽에서 나타나는 현상은?',
        options: [
          { text: '① 일 년 내내 낮과 밤의 길이가 항상 12시간으로 같다.', correct: false, clueKey: 'polar' },
          { text: '② 적도처럼 일 년 내내 비가 많이 내리는 열대 기후가 나타난다.', correct: false, clueKey: 'polar' },
          { text: '③ 여름에는 백야, 겨울에는 극야 현상이 나타난다.', correct: true },
        ],
        correctNote: '정답! 기울어진 자전축 덕분에 북극권에선 여름 백야·겨울 극야가 생겨요. 이제 북극항로로 출발!',
        nextLabel: '시베리아 연안 북극항로로 항해! 🧭',
      },
      {
        cardKey: 'arcticRoute',
        stepNum: 3,
        shipPos: { x: 255, y: 66 },
        kicker: '거점 3 · 북극항로(북동항로) 통과',
        title: '북극항로의 명암과 기후변화',
        factLines: [
          '[[북극항로]]는 기존 수에즈 항로보다 거리가 약 [[30% 이상]] 짧아요.',
          '<<warm|[[지구 온난화]]로 해빙이 녹아 항로가 열리지만, 북극 동물 삶터가 사라지는 [[기후 위기]]>> 신호예요.',
        ],
        question: 'Q. 최근 부산에서 출발하는 ‘북극항로’가 열리고 있는 가장 큰 이유와 우리가 기억해야 할 점은?',
        options: [
          { text: '① 북극의 얼음이 갑자기 두꺼워져서 배가 다니기 좋아졌기 때문이다.', correct: false, clueKey: 'warm' },
          { text: '② 지구 온난화로 북극 바다 얼음(해빙)이 녹고 있기 때문이며, 북극 생태계 보전이 함께 중요하다.', correct: true },
          { text: '③ 바닷물이 모두 민물로 바뀌어 얼음이 얼지 않기 때문이다.', correct: false, clueKey: 'warm' },
        ],
        correctNote: '정답! 3가지 기초 상식을 도감에 기록했어요. 이제 북극해 해빙을 깨며 다산과학기지로 출발해요!',
        nextLabel: '북극해 해빙 쇄빙 항해 시작! 🧊🚢',
      },
    ];

    let stopIdx = 0;
    let quizSolved = false;
    let shipX = stops[0].shipPos.x;
    let shipY = stops[0].shipPos.y;
    let animRaf = null;
    let cleanupPrologueQuiz = null;

    function renderPrologueStage() {
      if (cleanupPrologueQuiz) {
        cleanupPrologueQuiz();
        cleanupPrologueQuiz = null;
      }
      const s = stops[stopIdx];
      ui.prologueCounter.textContent = `거점 ${s.stepNum} / 3`;
      ui.prologuePips.forEach((pip, idx) => {
        pip.classList.toggle('broken', idx < stopIdx || (idx === stopIdx && quizSolved));
      });

      const targetX = s.shipPos.x;
      const targetY = s.shipPos.y;
      const factHtml = `<ul class="voyage-fact-list">${s.factLines
        .map((line) => `<li>${formatRichText(line)}</li>`)
        .join('')}</ul>`;

      const mapPaneHtml = `
        <div class="route-map-card">
          <svg viewBox="0 0 680 350" width="100%" style="display:block;border-radius:18px;background:linear-gradient(180deg,#BCE4F0 0%,#9BD0E2 100%);border:2px solid #8BB7C9;">
            <!-- Pastel Eurasia, Europe, Africa-tip, Korean Peninsula & Alaska -->
            <path d="M85 110 Q145 86 245 78 Q365 68 485 78 Q575 88 618 118 Q585 148 565 186 Q530 222 548 258 L528 265 Q505 245 480 260 Q430 282 370 278 Q325 292 278 272 Q235 282 185 270 Q130 264 95 235 Q70 185 85 110 Z" fill="#D5DFBF" stroke="#7A8A68" stroke-width="2.2"/>
            <path d="M98 118 Q112 92 142 92 Q156 108 134 134 Z" fill="#C4D4AB" stroke="#7A8A68" stroke-width="2"/>
            <path d="M542 225 Q558 228 566 254 Q556 266 546 258 Q536 242 542 225 Z" fill="#F2AA88" stroke="#8C5842" stroke-width="2"/>
            <path d="M640 82 L680 76 L680 154 Q650 144 636 122 Q634 98 640 82 Z" fill="#E0DEC0" stroke="#87846C" stroke-width="2"/>
            <ellipse cx="145" cy="64" rx="56" ry="22" fill="#F4FAFD" stroke="#90C2D6" stroke-width="2"/>
            <ellipse cx="330" cy="42" rx="135" ry="22" fill="#ECF7FC" stroke="#9CC9DB" stroke-width="1.8" opacity="0.9"/>
            <circle cx="122" cy="74" r="7" fill="#D94B43" stroke="#FFF" stroke-width="2"/>
            <text x="122" y="55" text-anchor="middle" fill="#2A4B63" font-size="10.5" font-weight="bold">③ 스발바르 뉘올레순 · 해빙</text>
            <path d="M10 112 Q340 82 670 114" fill="none" stroke="#6E5AA8" stroke-width="2.2" stroke-dasharray="6 5"/>
            <rect x="266" y="83" width="166" height="19" rx="9" fill="rgba(255,253,245,0.9)" stroke="#7F6CB8" stroke-width="1.3"/>
            <text x="349" y="96" text-anchor="middle" fill="#524088" font-size="9.5" font-weight="bold">북위 66° 33′ 북극권 경계선</text>
            <path d="M558 264 Q495 322 365 328 Q230 330 145 268 Q82 224 92 150" fill="none" stroke="#7E8C95" stroke-width="3" stroke-dasharray="7 5"/>
            <rect x="238" y="316" width="212" height="20" rx="10" fill="rgba(255,253,245,0.92)" stroke="#8A98A1" stroke-width="1.3"/>
            <text x="344" y="329" text-anchor="middle" fill="#56636B" font-size="9.5" font-weight="bold">남방항로 (수에즈 운하 경유 · 약 20,000 km)</text>
            <path id="arcticRouteLine" d="M562 262 Q616 205 618 120 Q560 66 390 64 Q225 62 122 74" fill="none" stroke="#D94B43" stroke-width="4.4" stroke-linecap="round"/>
            <path d="M562 262 Q616 205 618 120 Q560 66 390 64 Q225 62 122 74" fill="none" stroke="#F7CE65" stroke-width="1.8" stroke-linecap="round"/>
            <circle cx="562" cy="262" r="7" fill="#F29559" stroke="#FFF" stroke-width="2"/>
            <text x="518" y="284" text-anchor="middle" fill="#7D331E" font-size="10.5" font-weight="bold">① 대한민국 부산항</text>
            <circle cx="618" cy="120" r="7" fill="#7F6CB8" stroke="#FFF" stroke-width="2"/>
            <text x="585" y="138" text-anchor="middle" fill="#463675" font-size="10" font-weight="bold">② 베링 해협</text>
            <rect x="280" y="54" width="194" height="20" rx="10" fill="#FFF7E2" stroke="#D94B43" stroke-width="1.5"/>
            <text x="377" y="67" text-anchor="middle" fill="#B5372E" font-size="9.8" font-weight="bold">북극항로 (약 13,000 km · 30% 단축!)</text>
            <g id="prologueShipMarker" transform="translate(${shipX}, ${shipY})">
              <circle cx="0" cy="0" r="14" fill="rgba(255, 252, 236, 0.92)" stroke="#D94B43" stroke-width="2.5"/>
              <text x="0" y="4.5" text-anchor="middle" font-size="14">🚢</text>
            </g>
          </svg>
          <div class="route-map-legend">
            <span class="legend-pill"><span style="color:#D94B43;">━━━</span> 북극항로 (북동항로 · 단축)</span>
            <span class="legend-pill"><span style="color:#7E8C95;">- - -</span> 기존 남방항로 (수에즈 경유)</span>
            <span class="legend-pill"><span style="color:#6E5AA8;">- - -</span> 북위 66° 33′ 북극권</span>
          </div>
        </div>
      `;

      ui.prologueStage.innerHTML = `
        ${mapPaneHtml}

        <div class="voyage-log-card">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
            <span class="voyage-stop-kicker">${s.kicker}</span>
            <button type="button" id="prologueSpeakCardBtn" class="dialogue-speak-btn" title="항해 일지 듣기">🔊 일지 듣기</button>
          </div>
          <h3>${s.title}</h3>
          <div class="voyage-fact-box" id="prologueFactBox">${factHtml}</div>
          <div class="quiz-box" style="margin-bottom:4px;">
            <div class="quiz-question" style="font-size:0.94rem;">${s.question}</div>
            <div class="quiz-options">
              ${s.options
                .map(
                  (o, idx) =>
                    `<button type="button" class="quiz-option-btn ${quizSolved && o.correct ? 'correct' : ''}" data-pidx="${idx}" ${quizSolved ? 'disabled' : ''}>${o.text}</button>`
                )
                .join('')}
            </div>
          </div>
          <div class="mg-feedback" id="prologueQuizMsg" style="margin-bottom:4px;">
            ${quizSolved ? `🎉 ${s.correctNote}` : '안내를 읽고 정답을 골라 다음 항로로 출항해 보세요!'}
          </div>
          <button type="button" id="prologueNextBtn" class="primary-cta" ${quizSolved ? '' : 'disabled'}>
            ${s.nextLabel}
          </button>
        </div>
      `;

      const factSpeechText = s.factLines.join(' ');
      if (!quizSolved) {
        tts.speak(`${s.title}. ${factSpeechText}`);
      }
      const speakCardBtn = document.getElementById('prologueSpeakCardBtn');
      if (speakCardBtn) {
        speakCardBtn.addEventListener('click', () => {
          sound.unlock();
          tts.speak(`${s.title}. ${factSpeechText}`, true);
        });
      }

      // Smoothly animate mini ship icon to current stop waypoint
      if (animRaf) cancelAnimationFrame(animRaf);
      const marker = document.getElementById('prologueShipMarker');
      const startX = shipX;
      const startY = shipY;
      const startT = performance.now();
      function slideShip(now) {
        const prog = Math.min(1, (now - startT) / 750);
        const ease = 1 - Math.pow(1 - prog, 3);
        shipX = startX + (targetX - startX) * ease;
        shipY = startY + (targetY - startY) * ease;
        if (marker) marker.setAttribute('transform', `translate(${shipX.toFixed(1)}, ${shipY.toFixed(1)})`);
        if (prog < 1) animRaf = requestAnimationFrame(slideShip);
      }
      animRaf = requestAnimationFrame(slideShip);

      if (!quizSolved) {
        cleanupPrologueQuiz = attachGuardedQuiz({
          buttons: Array.from(ui.prologueStage.querySelectorAll('.quiz-option-btn')),
          options: s.options,
          msgEl: document.getElementById('prologueQuizMsg'),
          clueContainer: document.getElementById('prologueFactBox'),
          defaultWrongMsg: '항해 일지의 노란 단서를 확인해 보세요!',
          onCorrect: () => {
            quizSolved = true;
            state.prologueCards[s.cardKey] = true;
            sound.playChime();
            renderPrologueStage();
          },
        });
      }

      document.getElementById('prologueNextBtn').addEventListener('click', () => {
        if (!quizSolved) return;
        if (cleanupPrologueQuiz) {
          cleanupPrologueQuiz();
          cleanupPrologueQuiz = null;
        }
        tts.stop();
        sound.playShipHorn();
        if (stopIdx < stops.length - 1) {
          stopIdx++;
          quizSolved = false;
          renderPrologueStage();
        } else {
          if (animRaf) cancelAnimationFrame(animRaf);
          ui.prologueOverlay.classList.add('hidden');
          startIntroVoyage();
        }
      });
    }

    renderPrologueStage();
    sound.playShipHorn();
  }

  function openArrivalGuidePopup(isInitialArrival = false) {
    if (state.minigameCleanup) {
      state.minigameCleanup();
      state.minigameCleanup = null;
    }
    ui.minigameModal.classList.remove('hidden');
    ui.mgKicker.textContent = 'ARRIVAL BRIEFING · NY-ÅLESUND DASAN STATION';
    ui.mgTitle.textContent = '🇰🇷 북극 다산과학기지 구역에 도착하였습니다!';
    ui.mgSubtitle.textContent =
      '지도에 떠 있는 원형 표시를 확인한 뒤 가까이 다가가 미션을 수행해 보세요.';

    ui.mgStage.innerHTML = `
      <div class="mg-panel" style="text-align:left;">
        <div style="display:flex;align-items:center;gap:14px;background:#FFF9EB;border:2px solid #C9B182;border-radius:16px;padding:12px 14px;margin-bottom:10px;">
          <svg viewBox="0 0 60 60" width="54" height="54" style="flex-shrink:0;">
            <rect width="60" height="60" rx="14" fill="#EAF4FA"/>
            <circle cx="30" cy="30" r="14" fill="#EDD99A" stroke="#8C7A5B" stroke-width="2.6"/>
          </svg>
          <div>
            <div style="font-family:var(--font-display);font-size:1.02rem;color:#49453B;margin-bottom:4px;">
              🟡 노란색 원형 표시 = 연구 미션 · 현장 체험
            </div>
            <p style="font-size:0.86rem;line-height:1.55;color:#57554B;margin:0;">
              미션을 진행해야 하는 지점·장치 위에는 <strong>노란색 원형 표시</strong>가 떠 있습니다.<br/>
              가까이 다가가 <strong>클릭</strong>하거나 <strong>Space 키</strong>로 미션을 완료하면 <strong>원형 표시가 사라집니다!</strong>
            </p>
          </div>
        </div>
        <div class="chamber-report-grid" style="grid-template-columns:repeat(2,1fr);margin-top:0;">
          <div class="chamber-report-item" style="background:#EDF6FA;border-color:#9EC4D4;color:#2A4B63;">
            <strong>🔵 하늘색 원형 표시</strong><br/>
            기지 앞 안내판·실내 실험 장비 조사 포인트예요.
          </div>
          <div class="chamber-report-item" style="background:#F3EEF9;border-color:#B7A1DC;color:#47346B;">
            <strong>🟣 보라색 원형 표시</strong><br/>
            툰드라 구조토 등 북극 자연현상 조사 포인트예요.
          </div>
        </div>
        <div class="mg-feedback" style="margin-top:10px;text-align:center;">
          💡 <strong>탐험 팁:</strong> 왼쪽 위 <strong>오늘의 북극 연구 미션</strong>과 <strong>다산과학기지 건물 안(1층·2층·옥상)</strong>도 꼭 확인해 보세요!
        </div>
        <div class="mg-feedback" style="margin-top:8px;text-align:center;background:#EEF7EA;border-color:#88B574;color:#2A571A;">
          🎓 <strong>종료 안내:</strong> 모든 미션을 마쳐 <strong>북극 탐험 도감</strong>을 완성하고 <strong>수료증을 발급</strong>하면 탐험이 완료(종료)됩니다!
        </div>
      </div>
      <div style="text-align:center;">
        <button type="button" id="closeArrivalGuideBtn" class="primary-cta">${
          isInitialArrival ? '원형 표시 확인 완료 · 탐험 시작! 🧭' : '안내 확인 완료 · 탐험 이어하기! 🧭'
        }</button>
      </div>
    `;

    tts.speak('북극 다산과학기지 구역에 도착하였습니다! 노란색 원형 표시가 떠 있는 곳에서 미션을 수행해 보세요. 북극 탐험 도감을 완성하여 수료증을 발급하면 게임이 종료됩니다.');
    document.getElementById('closeArrivalGuideBtn').addEventListener('click', () => {
      closeMinigame();
      if (isInitialArrival) showZoneBanner(ZONES[0]);
    });
  }

  function finishIntroVoyage() {
    state.mode = 'explore';
    state.started = true;
    state.keys.clear();
    ui.prologueOverlay.classList.add('hidden');
    ui.introOverlay.classList.add('hidden');
    ui.welcomeModal.classList.add('hidden');
    setExploreHudVisible(true);

    player.x = ZONES[0].spawn.x;
    player.y = ZONES[0].spawn.y;
    player.dir = 'down';
    state.currentZoneId = 0;
    sound.playChime();
    openArrivalGuidePopup(true);
  }

  function startGame() {
    sound.unlock();
    if (state.started) {
      ui.welcomeModal.classList.add('hidden');
      return;
    }
    startRoutePrologue();
  }

  setExploreHudVisible(false);

  function setArcticSeason(newSeason) {
    state.season = newSeason;
    ui.seasonPills.forEach((pill) => {
      pill.classList.toggle('active', pill.dataset.season === newSeason);
    });
    if (newSeason === 'midnightSun') {
      showZoneBanner({ id: state.currentZoneId, sub: 'MIDNIGHT SUN · 24:00', title: '☀️ 여름 백야 모드 · 자정에도 해가 지지 않아요!' });
    } else if (newSeason === 'polarNight') {
      if (!state.phenomena.polarNight) {
        state.phenomena.polarNight = true;
      }
      showZoneBanner({ id: state.currentZoneId, sub: 'POLAR NIGHT & AURORA · 12:00', title: '🌌 겨울 극야 모드 · 헤드랜턴과 오로라가 켜졌어요!' });
    } else {
      showZoneBanner({ id: state.currentZoneId, sub: 'ARCTIC CLEAR DAY · 14:00', title: '🌞 맑은 북극 낮(14:00)으로 돌아왔어요!' });
    }
    sound.playChime();
  }

  ui.seasonPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      sound.unlock();
      if (!state.started) startGame();
      const target = pill.dataset.season || 'normal';
      setArcticSeason(target);
    });
  });

  ui.startBtn.addEventListener('click', startGame);
  ui.helpBtn.addEventListener('click', () => {
    sound.unlock();
    openArrivalGuidePopup(false);
  });
  ui.camYawLeftBtn?.addEventListener('click', () => world3d?.adjustYaw(-Math.PI / 4));
  ui.camYawRightBtn?.addEventListener('click', () => world3d?.adjustYaw(Math.PI / 4));
  ui.camResetBtn?.addEventListener('click', () => world3d?.resetCamera());
  ui.camZoomInBtn?.addEventListener('click', () => world3d?.adjustZoom(-0.12));
  ui.camZoomOutBtn?.addEventListener('click', () => world3d?.adjustZoom(0.12));
  window.addEventListener('resize', () => {
    world3d?.handleResize();
    syncMissionStripOffsets();
  });
  ui.exitIndoorBtn.addEventListener('click', () => {
    sound.unlock();
    if (state.mode === 'indoor') exitDasanIndoor();
  });
  ui.prologueSkipBtn.addEventListener('click', () => {
    sound.unlock();
    tts.stop();
    ui.prologueOverlay.classList.add('hidden');
    startIntroVoyage();
  });
  ui.prologueTtsBtn.addEventListener('click', () => {
    sound.unlock();
    const on = tts.toggle();
    if (on && state.mode === 'prologue') {
      const cardText = ui.prologueStage.querySelector('.voyage-fact-box')?.innerText || '';
      if (cardText) tts.speak(cardText, true);
    }
  });
  ui.introSkipBtn.addEventListener('click', () => {
    sound.unlock();
    finishIntroVoyage();
  });
  ui.introRamBtn.addEventListener('click', () => {
    sound.unlock();
    triggerIcebreakRam();
  });

  const bindSteerBtn = (btn, dir) => {
    btn.addEventListener('pointerdown', (e) => {
      e.stopPropagation();
      sound.unlock();
      state.intro.steerDir = dir;
    });
    const stop = () => {
      if (state.intro.steerDir === dir) state.intro.steerDir = 0;
    };
    btn.addEventListener('pointerup', stop);
    btn.addEventListener('pointerleave', stop);
    btn.addEventListener('pointercancel', stop);
  };
  bindSteerBtn(ui.introLeftBtn, -1);
  bindSteerBtn(ui.introRightBtn, 1);

  ui.dialogueBox.addEventListener('click', (e) => {
    if (e.target === ui.dialogueActionBtn || e.target === ui.dialogueSpeakBtn) return;
    sound.unlock();
    advanceDialogue();
  });

  ui.dialogueSpeakBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    sound.unlock();
    const d = state.dialogue;
    if (d.active && d.pages[d.pageIdx]) {
      tts.speak(d.pages[d.pageIdx], true);
    }
  });

  ui.portraitFrame.addEventListener('click', (e) => {
    if (!ui.portraitFrame.classList.contains('photo-ready')) return;
    e.stopPropagation();
    sound.unlock();
    const d = state.dialogue;
    const npcId = d.npc ? d.npc.id : null;
    const pid = d.photoId;
    if (npcId === 'safetyGear') {
      openMissionMinigame('gearGallery');
      return;
    }
    if (npcId === 'freezer') {
      openMissionMinigame('freezerPhoto');
      return;
    }
    if (pid) {
      closeDialogue();
      openStandalonePhotoPopup(pid);
    }
  });

  ui.dialogueActionBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    sound.unlock();
    const act = state.dialogue.action;
    if (!act) return;
    if (act.id === 'iceCore' && player.x < 2100) {
      closeDialogue();
      walkOrJumpToSpot(MISSIONS[0].spot);
      return;
    }
    if (act.id === 'bearWatch' && Math.hypot(player.x - 2470, player.y - 485) > 320) {
      closeDialogue();
      const bearMission = MISSIONS.find((m) => m.id === 'bearWatch');
      if (bearMission) walkOrJumpToSpot(bearMission.spot);
      return;
    }
    openMissionMinigame(act.id);
  });

  ui.interactPrompt.addEventListener('click', () => {
    sound.unlock();
    if (state.nearestNpc && !state.dialogue.active) {
      interactWithNpc(state.nearestNpc);
    }
  });

  ui.zonePills.forEach((pill) => {
    pill.addEventListener('click', () => {
      sound.unlock();
      if (!state.started) startGame();
      teleportToZone(Number(pill.dataset.zone));
    });
  });

  ui.journalBtn.addEventListener('click', () => {
    sound.unlock();
    renderEncyclopedia();
    ui.journalModal.classList.remove('hidden');
  });

  ui.closeJournalBtn.addEventListener('click', () => ui.journalModal.classList.add('hidden'));
  ui.journalModal.addEventListener('click', (e) => {
    if (e.target === ui.journalModal) ui.journalModal.classList.add('hidden');
  });

  ui.encTabs.forEach((tabBtn) => {
    tabBtn.addEventListener('click', () => {
      state.activeEncTab = tabBtn.dataset.tab;
      renderEncyclopedia();
    });
  });

  ui.closeMinigameBtn.addEventListener('click', closeMinigame);
  ui.minigameModal.addEventListener('click', (e) => {
    if (e.target === ui.minigameModal) closeMinigame();
  });

  ui.soundBtn.addEventListener('click', () => {
    sound.unlock();
    const on = sound.toggle();
    ui.soundOnIcon.classList.toggle('hidden', !on);
    ui.soundOffIcon.classList.toggle('hidden', on);
  });

  ui.ttsBtn.addEventListener('click', () => {
    sound.unlock();
    const on = tts.toggle();
    if (on && state.dialogue.active && state.dialogue.pages[state.dialogue.pageIdx]) {
      tts.speak(state.dialogue.pages[state.dialogue.pageIdx], true);
    }
  });
  tts.syncButtons();

  const tryOpenCertificateModal = () => {
    if (getCompletedMissionCount() + getCompletedQuizCount() < 9) return;
    sound.unlock();
    ui.journalModal.classList.add('hidden');
    openEndingModal();
  };
  ui.openCertificateBtn?.addEventListener('click', tryOpenCertificateModal);
  ui.hudCertificateBtn?.addEventListener('click', tryOpenCertificateModal);

  ui.studentNameInput.addEventListener('input', updatePledgePreview);
  ui.studentPledgeInput.addEventListener('input', updatePledgePreview);
  ui.printCertificateBtn.addEventListener('click', () => {
    updatePledgePreview();
    window.print();
  });

  ui.openJournalFromComplete.addEventListener('click', () => {
    ui.completeModal.classList.add('hidden');
    state.activeEncTab = 'gallery';
    renderEncyclopedia();
    ui.journalModal.classList.remove('hidden');
  });

  ui.continueExploreBtn.addEventListener('click', () => {
    ui.completeModal.classList.add('hidden');
  });

  let zoneBannerTimeout = null;
  function showZoneBanner(zone) {
    ui.zoneName.textContent = zone.title;
    ui.zonePills.forEach((pill, i) => pill.classList.toggle('active', i === zone.id));
    ui.zoneBannerSub.textContent = zone.sub;
    ui.zoneBannerTitle.textContent = zone.title;
    ui.zoneBanner.classList.remove('hidden');
    ui.zoneBanner.style.animation = 'none';
    void ui.zoneBanner.offsetWidth;
    ui.zoneBanner.style.animation = '';
    clearTimeout(zoneBannerTimeout);
    zoneBannerTimeout = setTimeout(() => ui.zoneBanner.classList.add('hidden'), 2600);
  }

  function teleportToZone(zoneId) {
    const zone = ZONES[zoneId];
    if (!zone) return;
    if (state.dialogue.active) closeDialogue();
    player.x = zone.spawn.x;
    player.y = zone.spawn.y;
    player.dir = 'down';
    state.clickTarget = null;
    state.knockback = null;
    state.currentZoneId = zone.id;
    showZoneBanner(zone);
  }

  // =========================================================
  // 11. UPDATE LOOP & POLAR BEAR 100m SAFETY
  // =========================================================
  function triggerPolarBearSafety(bear) {
    state.bearAlertCooldown = 1.6;
    state.clickTarget = null;
    sound.playAlert();

    let dx = player.x - bear.x;
    let dy = player.y - bear.y;
    const len = Math.hypot(dx, dy) || 1;
    dx /= len;
    dy /= len;

    state.knockback = { vx: dx * 310, vy: dy * 310, timer: 0.34 };
    state.playerEmote = { text: '!', timer: 1.5 };
    player.dir = Math.abs(dx) > Math.abs(dy) ? (dx < 0 ? 'right' : 'left') : (dy < 0 ? 'down' : 'up');

    openDialogue(null, {
      name: '북극곰 안전 경보',
      tagColor: '#C94D3E',
      portrait: 'alert',
      voicePitch: 360,
      isAlert: true,
      pages: [
        '⚠️ 북극곰 안전 거리(100m)를 유지하세요! 야생 북극곰에게 너무 가까이 다가가면 곰이 놀라거나 탐험가에게 위험해질 수 있어요.',
        '안전선(점선) 바깥에서 북극곰을 클릭하거나 Space를 누르면, 망원경으로 안전하게 관찰하고 촬영할 수 있답니다!',
      ],
    });
  }

  function updateIntro(dt) {
    const intro = state.intro;
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    const shipScreenY = h * 0.7;

    if (intro.ramTimer > 0) intro.ramTimer = Math.max(0, intro.ramTimer - dt);
    if (intro.shakeTimer > 0) intro.shakeTimer = Math.max(0, intro.shakeTimer - dt);
    if (intro.warnTimer > 0) intro.warnTimer = Math.max(0, intro.warnTimer - dt);

    // 3-Stage Icebreaking Sequence (Bow rides up -> Hull weight presses & cracks -> Ice splits left & right)
    if (intro.breakAnim) {
      const anim = intro.breakAnim;
      anim.timer += dt;
      if (anim.timer < ICEBREAK_T1) {
        updateIntroHudUI(true);
      } else if (anim.timer < ICEBREAK_T2) {
        if (!anim.crackedTriggered) {
          anim.crackedTriggered = true;
          intro.shakeTimer = 0.35;
          sound.playIceCrack();
          updateIntroHudUI(true);
        }
        anim.barrier.crackProg = Math.min(1, (anim.timer - ICEBREAK_T1) / (ICEBREAK_T2 - ICEBREAK_T1));
      } else if (anim.timer < ICEBREAK_T3) {
        if (!anim.splitTriggered) {
          anim.splitTriggered = true;
          intro.shakeTimer = 0.35;
          sound.playIceCrack();
          const shipScreenX = w * 0.5 + intro.shipX;
          const impactY = Math.min(anim.barrier.y + 18, shipScreenY - 68);
          const colors = ['#FFFFFF', '#DDF3FC', '#AEE0F4', '#7EC8E3'];
          for (let i = 0; i < 34; i++) {
            const ang = -Math.PI + Math.random() * Math.PI;
            const spd = 90 + Math.random() * 250;
            intro.shards.push({
              x: shipScreenX + (Math.random() - 0.5) * 140,
              y: impactY + (Math.random() - 0.5) * 14,
              vx: Math.cos(ang) * spd + (Math.random() - 0.5) * 80,
              vy: Math.sin(ang) * spd - 35,
              rot: Math.random() * Math.PI * 2,
              vrot: (Math.random() - 0.5) * 11,
              size: 8 + Math.random() * 13,
              color: colors[i % colors.length],
              life: 0.9 + Math.random() * 0.45,
            });
          }
          updateIntroHudUI(true);
        }
        const p3 = (anim.timer - ICEBREAK_T2) / (ICEBREAK_T3 - ICEBREAK_T2);
        anim.barrier.splitGap = Math.min(105, p3 * 105);
        anim.barrier.y += 45 * dt;
      } else {
        anim.barrier.broken = true;
        intro.breaksDone++;
        intro.breakAnim = null;
        if (intro.breaksDone >= 3) {
          intro.arriving = true;
          intro.arriveTimer = 0;
          sound.playShipHorn();
        }
        updateIntroHudUI(false);
      }
    } else {
      // Steering Left / Right
      let steer = intro.steerDir;
      if (state.keys.has('a') || state.keys.has('arrowleft')) steer -= 1;
      if (state.keys.has('d') || state.keys.has('arrowright')) steer += 1;
      steer = Math.max(-1, Math.min(1, steer));

      const maxOffset = Math.min(240, w * 0.34);
      intro.shipX = Math.max(-maxOffset, Math.min(maxOffset, intro.shipX + steer * 255 * dt));
      intro.shipTilt += (steer * 0.14 - intro.shipTilt) * 0.14;
    }

    // Check closest unbroken thick ice barrier
    const nextBarrier = intro.barriers.find((b) => !b.broken);
    const blockedAtIce = !intro.breakAnim && nextBarrier && nextBarrier.y >= shipScreenY - 102;
    const shipScreenX = w * 0.5 + intro.shipX;
    const alignedWithWeak =
      nextBarrier && Math.abs(shipScreenX - (w * 0.5 + nextBarrier.targetXOff)) <= nextBarrier.targetW * 0.56;
    const readyToRam =
      !intro.breakAnim && nextBarrier && nextBarrier.y >= shipScreenY - 225 && alignedWithWeak && !intro.arriving;

    if (!intro.breakAnim && intro.warnTimer <= 0) {
      if (readyToRam && !intro.wasReady) {
        intro.wasReady = true;
        updateIntroHudUI(true);
      } else if (!readyToRam && intro.wasReady) {
        intro.wasReady = false;
        updateIntroHudUI(false);
      }
    }

    const scrollSpeed = intro.breakAnim ? 0 : blockedAtIce ? 0 : intro.ramTimer > 0 ? 220 : 155;
    intro.scrollY += scrollSpeed * dt;

    for (const b of intro.barriers) {
      if (!b.broken && (!intro.breakAnim || intro.breakAnim.barrier !== b)) {
        b.y += scrollSpeed * dt;
      }
    }

    // Multi-year thick pack ice obstacles (scroll at exact 1.0x speed so they never drift into barrier corridors)
    const maxOffsetHit = Math.min(240, w * 0.34);
    for (const f of intro.floes) {
      f.y += scrollSpeed * dt;
      if (!f.hit && scrollSpeed > 0 && !intro.breakAnim && f.y > -60 && f.y < h + 60) {
        const fx = w * 0.5 + f.xOff;
        if (Math.abs(fx - shipScreenX) < f.rx + 26 && Math.abs(f.y - (shipScreenY - 8)) < f.ry + 44) {
          f.hit = true;
          const pushDir = shipScreenX >= fx ? 1 : -1;
          intro.shipX = Math.max(-maxOffsetHit, Math.min(maxOffsetHit, intro.shipX + pushDir * 44));
          intro.scrollY = Math.max(0, intro.scrollY - 30);
          intro.shakeTimer = 0.25;
          intro.warnTimer = 2.6;
          intro.warnHtml = null;
          sound.playAlert();
          updateIntroHudUI(false);
          for (let i = 0; i < 8; i++) {
            intro.splashes.push({
              x: fx + (Math.random() - 0.5) * 28,
              y: f.y,
              vx: (Math.random() - 0.5) * 110,
              vy: (Math.random() - 0.5) * 70,
              r: 3 + Math.random() * 4,
              life: 0.45,
            });
          }
        }
      }
    }

    // Trailing wake bubbles
    if (scrollSpeed > 0 && Math.random() < 0.65) {
      intro.splashes.push({
        x: shipScreenX + (Math.random() - 0.5) * 22,
        y: shipScreenY + 70,
        vx: (Math.random() - 0.5) * 30,
        vy: 55 + Math.random() * 40,
        r: 3 + Math.random() * 5,
        life: 0.55,
      });
    }

    // Update ice shards & splash particles
    for (let i = intro.shards.length - 1; i >= 0; i--) {
      const s = intro.shards[i];
      s.x += s.vx * dt;
      s.y += s.vy * dt;
      s.vy += 260 * dt;
      s.rot += s.vrot * dt;
      s.life -= dt;
      if (s.life <= 0) intro.shards.splice(i, 1);
    }

    for (let i = intro.splashes.length - 1; i >= 0; i--) {
      const sp = intro.splashes[i];
      sp.x += sp.vx * dt;
      sp.y += sp.vy * dt;
      sp.life -= dt;
      if (sp.life <= 0) intro.splashes.splice(i, 1);
    }

    // Arrival sequence at Ny-Ålesund pier
    if (intro.arriving) {
      intro.arriveTimer += dt;
      if (intro.arriveTimer >= 3.2) {
        finishIntroVoyage();
      }
    }
  }

  function update(dt) {
    state.time += dt;

    for (const s of state.snowflakes) {
      s.y += s.speedY * dt;
      s.x += (s.speedX + Math.sin(state.time * 1.1 + s.phase) * 10) * dt;
      if (s.y > state.camera.viewH + 20) s.y = -15;
      if (s.x < -20) s.x = state.camera.viewW + 15;
      if (s.x > state.camera.viewW + 20) s.x = -15;
    }

    if (state.mode === 'intro') {
      updateCamera();
      updateIntro(dt);
      return;
    }

    updateDialogue(dt);

    if (state.bearAlertCooldown > 0) state.bearAlertCooldown -= dt;
    if (state.playerEmote) {
      state.playerEmote.timer -= dt;
      if (state.playerEmote.timer <= 0) state.playerEmote = null;
    }

    for (let i = state.footprints.length - 1; i >= 0; i--) {
      state.footprints[i].age += dt;
      if (state.footprints[i].age > 2.6) state.footprints.splice(i, 1);
    }

    if (state.clickRipple) {
      state.clickRipple.age += dt;
      if (state.clickRipple.age > 0.65) state.clickRipple = null;
    }

    if (state.mode !== 'indoor') {
      updateNpcs(dt);
    }

    if (state.knockback) {
      const kb = state.knockback;
      const resolved = resolveCollisions(player, player.x + kb.vx * dt, player.y + kb.vy * dt);
      player.x = resolved.x;
      player.y = resolved.y;
      kb.timer -= dt;
      if (kb.timer <= 0) state.knockback = null;
    }

    player.moving = false;
    if (state.started && !state.dialogue.active && !state.knockback && !isAnyModalOpen()) {
      if (world3d) {
        if (state.keys.has('q')) world3d.adjustYaw(-dt * 1.3);
        if (state.keys.has('e')) world3d.adjustYaw(dt * 1.3);
      }

      let mx = 0;
      let my = 0;
      if (state.keys.has('w') || state.keys.has('arrowup')) my -= 1;
      if (state.keys.has('s') || state.keys.has('arrowdown')) my += 1;
      if (state.keys.has('a') || state.keys.has('arrowleft')) mx -= 1;
      if (state.keys.has('d') || state.keys.has('arrowright')) mx += 1;

      if (mx !== 0 || my !== 0) {
        const len = Math.hypot(mx, my);
        mx /= len;
        my /= len;
        if (world3d && world3d.camYaw !== 0) {
          const c = Math.cos(world3d.camYaw);
          const s = Math.sin(world3d.camYaw);
          const rx = mx * c + my * s;
          const ry = -mx * s + my * c;
          mx = rx;
          my = ry;
        }
      } else if (state.clickTarget) {
        const dx = state.clickTarget.x - player.x;
        const dy = state.clickTarget.y - player.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 10) {
          const pendingNpcId = state.clickTarget.npcId;
          state.clickTarget = null;
          if (pendingNpcId) {
            const list = state.mode === 'indoor' ? INDOOR_OBJECTS : NPCS;
            const targetNpc = list.find((n) => n.id === pendingNpcId);
            if (targetNpc) interactWithNpc(targetNpc);
          }
        } else {
          mx = dx / dist;
          my = dy / dist;
        }
      }

      if (mx !== 0 || my !== 0) {
        player.moving = true;
        player.facingAngle = Math.atan2(mx, my);
        if (Math.abs(mx) > Math.abs(my)) {
          player.dir = mx > 0 ? 'right' : 'left';
        } else {
          player.dir = my > 0 ? 'down' : 'up';
        }

        const resolved = resolveCollisions(player, player.x + mx * player.speed * dt, player.y + my * player.speed * dt);
        if (state.clickTarget && Math.hypot(resolved.x - player.x, resolved.y - player.y) < 0.2) {
          state.clickTarget = null;
        }

        player.x = resolved.x;
        player.y = resolved.y;
        player.walkCycle += dt * 11;
        sound.playStep();

        if (state.mode !== 'indoor') {
          player.footTimer += dt;
          if (player.footTimer >= 0.22) {
            player.footTimer = 0;
            state.footprints.push({ x: player.x + (Math.random() - 0.5) * 6, y: player.y + 2, age: 0 });
          }
        }
      }
    }

    player.blinkTimer -= dt;
    if (player.blinkTimer < -0.14) player.blinkTimer = 2.4 + Math.random() * 2.2;

    if (state.mode !== 'indoor') {
      const bear = NPCS.find((n) => n.id === 'bear');
      if (bear && state.started && !state.dialogue.active && !isAnyModalOpen() && state.bearAlertCooldown <= 0) {
        const distBear = Math.hypot(player.x - bear.x, player.y - bear.y);
        if (distBear < bear.dangerRadius) {
          triggerPolarBearSafety(bear);
        }
      }

      // Field Phenomenon 1: Diamond Dust crystals appear ONLY in freezing clear weather ('normal'), not Midnight Sun
      if (state.season === 'normal') {
        for (const dp of state.fieldEvents.diamondParticles) {
          dp.y += dp.speedY * dt;
          if (dp.y > state.camera.viewH + 15) dp.y = -10;
        }
        if (state.mode === 'explore' && player.x >= 1800 && !state.phenomena.diamondDust) {
          state.fieldEvents.diamondTimer += dt;
          if (state.fieldEvents.diamondTimer >= 2.2) {
            state.phenomena.diamondDust = true;
            state.playerEmote = { text: '✦ 다이아몬드 더스트!', timer: 2.0 };
          }
        }
      }

      // Field Phenomenon 2: Glacier Calving (빙하 붕괴) in Zone 3 Glacier
      const fe = state.fieldEvents;
      if (fe.calvingShake > 0) fe.calvingShake = Math.max(0, fe.calvingShake - dt);
      for (let i = fe.calvingShards.length - 1; i >= 0; i--) {
        const cs = fe.calvingShards[i];
        cs.x += cs.vx * dt;
        cs.y += cs.vy * dt;
        cs.vy += 170 * dt;
        cs.life -= dt;
        if (cs.life <= 0) fe.calvingShards.splice(i, 1);
      }

      if (state.mode === 'explore' && player.x >= 2200 && !state.dialogue.active && !isAnyModalOpen()) {
        fe.calvingTimer -= dt;
        if (fe.calvingTimer <= 0) {
          fe.calvingTimer = 13.5;
          fe.calvingShake = 0.55;
          sound.playIceCrack();
          for (let i = 0; i < 24; i++) {
            fe.calvingShards.push({
              x: 2530 + (Math.random() - 0.5) * 80,
              y: 610 + (Math.random() - 0.5) * 45,
              vx: -25 + (Math.random() - 0.5) * 140,
              vy: -60 - Math.random() * 110,
              size: 6 + Math.random() * 10,
              life: 0.9 + Math.random() * 0.5,
            });
          }
          if (!state.phenomena.calving) {
            state.phenomena.calving = true;
          }
          showZoneBanner({
            id: 2,
            sub: 'GLACIER CALVING!',
            title: '🧊 우르릉! 빙하 붕괴로 유빙이 떨어졌어요!',
          });
        }
      }
    }

    const activeEntities = state.mode === 'indoor' ? INDOOR_OBJECTS : NPCS;
    let bestNpc = null;
    let bestD = Infinity;
    for (const npc of activeEntities) {
      const d = Math.hypot(player.x - npc.x, player.y - npc.y);
      if (d <= npc.interactRadius && d < bestD) {
        bestD = d;
        bestNpc = npc;
      }
    }
    state.nearestNpc = bestNpc;

    if (bestNpc && state.started && !state.dialogue.active && !isAnyModalOpen()) {
      if (bestNpc.id === 'bear') ui.interactLabel.textContent = '북극곰 안전 관찰 & 망원경 촬영';
      else if (bestNpc.isDoor) ui.interactLabel.textContent = '다산과학기지 내부로 들어가기';
      else if (bestNpc.isExitDoor) ui.interactLabel.textContent = '기지 밖으로 나가기';
      else if (bestNpc.indoorItemKey) ui.interactLabel.textContent = `${bestNpc.name.split(' (')[0]} 살펴보기`;
      else if (bestNpc.id === 'vlbiDish' && !state.research.indoorItems.radioSign) ui.interactLabel.textContent = '전파 정숙 구역 안내판 먼저 확인 필요';
      else if (bestNpc.isSpot) ui.interactLabel.textContent = `${bestNpc.name.split(' (')[0]} 연구하기`;
      else if (bestNpc.plantKey) ui.interactLabel.textContent = `${bestNpc.name.split(' ')[0]} 스캔하기`;
      else ui.interactLabel.textContent = `${bestNpc.name.split(' ')[0]}와 대화하기`;
      ui.interactPrompt.classList.remove('hidden');
    } else {
      ui.interactPrompt.classList.add('hidden');
    }

    if (state.mode === 'indoor') {
      const newFloor = player.y < 405 ? 2 : 1;
      if (newFloor !== state.indoorFloor) {
        state.indoorFloor = newFloor;
        showZoneBanner({
          id: 1,
          sub: newFloor === 2 ? 'DASAN STATION · 2F SUPPORT' : 'DASAN STATION · 1F LAB',
          title: newFloor === 2 ? '🏠 다산기지 2층 연구 지원실' : '🏠 다산기지 1층 실험실',
        });
      }
    } else {
      const newZone = ZONES.find((z) => player.x >= z.minX && player.x < z.maxX) || ZONES[2];
      if (newZone.id !== state.currentZoneId && state.started) {
        state.currentZoneId = newZone.id;
        showZoneBanner(newZone);
      }
    }

    updateCamera();
  }

  function updateNpcs(dt) {
    const tern = NPCS.find((n) => n.id === 'tern');
    if (tern) {
      const talking = state.dialogue.active && state.dialogue.npc === tern;
      if (!talking) {
        const t = state.time * 0.72;
        tern.x = tern.baseX + Math.cos(t) * 120;
        tern.y = tern.baseY + Math.sin(t * 2) * 52;
      }
    }

    for (const patrollerId of ['fox', 'reindeer']) {
      const npc = NPCS.find((n) => n.id === patrollerId);
      if (!npc || !npc.patrolPoints) continue;
      npc.isMoving = false;
      const dPlayer = Math.hypot(player.x - npc.x, player.y - npc.y);
      const talking = state.dialogue.active && state.dialogue.npc === npc;
      if (dPlayer > 115 && !talking) {
        const target = npc.patrolPoints[npc.patrolIdx];
        const dx = target.x - npc.x;
        const dy = target.y - npc.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 6) {
          npc.patrolTimer += dt;
          if (npc.patrolTimer > 1.2) {
            npc.patrolTimer = 0;
            npc.patrolIdx = (npc.patrolIdx + 1) % npc.patrolPoints.length;
          }
        } else {
          const spd = npc.patrolSpeed || 52;
          npc.x += (dx / dist) * spd * dt;
          npc.y += (dy / dist) * spd * dt;
          npc.facing = dx >= 0 ? 1 : -1;
          npc.isMoving = true;
          npc.walkCycle = (npc.walkCycle || 0) + dt * (npc.id === 'reindeer' ? 7.5 : 9.5);
        }
      } else {
        npc.facing = player.x >= npc.x ? 1 : -1;
      }
    }
  }

  function updateCamera(snap = false) {
    if (world3d) {
      state.camera.viewW = canvas.clientWidth || window.innerWidth;
      state.camera.viewH = canvas.clientHeight || window.innerHeight;
      if (snap) world3d.handleResize();
      return;
    }
    const dpr = window.devicePixelRatio || 1;
    const cssW = canvas.clientWidth;
    const cssH = canvas.clientHeight;
    if (canvas.width !== Math.round(cssW * dpr) || canvas.height !== Math.round(cssH * dpr)) {
      canvas.width = Math.round(cssW * dpr);
      canvas.height = Math.round(cssH * dpr);
    }

    const targetScale = Math.max(0.82, Math.min(1.22, cssH / 760));
    state.camera.scale = targetScale;
    state.camera.viewW = cssW / targetScale;
    state.camera.viewH = cssH / targetScale;

    let targetCamX = player.x - state.camera.viewW * 0.5;
    let targetCamY = player.y - state.camera.viewH * 0.52;

    const wLimit = state.mode === 'indoor' ? INDOOR_WORLD_W : WORLD_W;
    const hLimit = state.mode === 'indoor' ? INDOOR_WORLD_H : WORLD_H;

    if (state.camera.viewW >= wLimit) {
      targetCamX = (wLimit - state.camera.viewW) * 0.5;
    } else {
      targetCamX = Math.max(0, Math.min(wLimit - state.camera.viewW, targetCamX));
    }

    if (state.camera.viewH >= hLimit) {
      targetCamY = (hLimit - state.camera.viewH) * 0.5;
    } else {
      targetCamY = Math.max(0, Math.min(hLimit - state.camera.viewH, targetCamY));
    }

    if (snap) {
      state.camera.x = targetCamX;
      state.camera.y = targetCamY;
    } else {
      state.camera.x += (targetCamX - state.camera.x) * 0.14;
      state.camera.y += (targetCamY - state.camera.y) * 0.14;
    }
  }

  // =========================================================
  // 12. 2.5D ILLUSTRATED RENDERING
  // =========================================================
  function drawRoundedRect(x, y, w, h, r) {
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, r);
  }

  function render() {
    if (world3d || !ctx) return;
    const dpr = window.devicePixelRatio || 1;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, canvas.clientWidth, canvas.clientHeight);

    if (state.mode === 'intro') {
      renderIntro();
      drawSnowOverlay();
      return;
    }

    ctx.save();
    if (state.fieldEvents.calvingShake > 0) {
      const mag = (state.fieldEvents.calvingShake / 0.55) * 6;
      ctx.translate((Math.random() - 0.5) * mag * 2, (Math.random() - 0.5) * mag * 2);
    }
    ctx.scale(state.camera.scale, state.camera.scale);
    ctx.translate(-state.camera.x, -state.camera.y);

    if (state.mode === 'indoor') {
      renderIndoor();
    } else {
      drawWorldTerrain();
      drawGroundDetails();
      drawYSortedEntities();
      drawZoneSignLabels();
    }

    ctx.restore();
    drawSeasonAtmosphereOverlay();
    if (state.mode !== 'indoor') {
      drawSnowOverlay();
    }
  }

  function renderIntro() {
    const intro = state.intro;
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;

    ctx.save();
    if (intro.shakeTimer > 0) {
      const mag = (intro.shakeTimer / 0.3) * 7;
      ctx.translate((Math.random() - 0.5) * mag * 2, (Math.random() - 0.5) * mag * 2);
    }

    // 1. Arctic Sea Gradient
    const seaGrad = ctx.createLinearGradient(0, 0, 0, h);
    seaGrad.addColorStop(0, '#BCE4F0');
    seaGrad.addColorStop(0.5, '#99CEE0');
    seaGrad.addColorStop(1, '#7DB8CF');
    ctx.fillStyle = seaGrad;
    ctx.fillRect(0, 0, w, h);

    // Scrolling sunlit wave lines
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.44)';
    ctx.lineWidth = 2.6;
    ctx.lineCap = 'round';
    const spacingY = 66;
    const offsetY = intro.scrollY % spacingY;
    for (let wy = -spacingY + offsetY; wy < h + spacingY; wy += spacingY) {
      for (let wx = 30; wx < w; wx += 155) {
        const shift = Math.sin(state.time * 1.4 + wx * 0.02 + wy * 0.01) * 12;
        ctx.beginPath();
        ctx.moveTo(wx + shift, wy);
        ctx.quadraticCurveTo(wx + 24 + shift, wy - 6, wx + 48 + shift, wy);
        ctx.stroke();
      }
    }

    // 2. Thick Multi-Year Pack Ice Obstacles (Avoid!)
    for (const f of intro.floes) {
      const fx = w * 0.5 + f.xOff;
      const fy = f.y;
      ctx.fillStyle = '#5F93AE';
      ctx.beginPath();
      ctx.ellipse(fx, fy + 11, f.rx + 2, f.ry + 2, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = f.hit ? '#F7D6D2' : '#DCEFF7';
      ctx.strokeStyle = f.hit ? '#D94B43' : '#5F93AE';
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.ellipse(fx, fy, f.rx, f.ry, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#4B6B80';
      ctx.font = 'bold 10px "Noto Sans KR", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('다년생 유빙 ⚠️', fx, fy + 4);
    }

    // 3. Sea Ice Ridges with Randomized Thin-Ice Breakable Channel
    for (const b of intro.barriers) {
      if (b.broken) continue;
      const by = b.y;
      const holeCx = w * 0.5 + b.targetXOff;
      const halfW = b.targetW * 0.5;
      const splitGap = b.splitGap || 0;

      // Left thick ice wall & right thick ice wall
      const drawThickWall = (x0, x1) => {
        if (x1 <= x0) return;
        ctx.fillStyle = '#73A6BF';
        ctx.fillRect(x0, by + 12, x1 - x0, 28);
        ctx.fillStyle = '#E4F1F8';
        ctx.strokeStyle = '#6C9FB8';
        ctx.lineWidth = 2.4;
        ctx.fillRect(x0, by - 18, x1 - x0, 34);
        ctx.strokeRect(x0, by - 18, x1 - x0, 34);
      };
      drawThickWall(-10, holeCx - halfW);
      drawThickWall(holeCx + halfW, w + 10);

      // Center/Randomized Thin Sea Ice Panel (splits during Phase 3!)
      const drawThinHalf = (xLeft, width) => {
        if (width <= 2) return;
        ctx.fillStyle = 'rgba(184, 232, 248, 0.88)';
        ctx.strokeStyle = '#4E94B8';
        ctx.lineWidth = 2.2;
        ctx.fillRect(xLeft, by - 12, width, 24);
        ctx.strokeRect(xLeft, by - 12, width, 24);
      };
      drawThinHalf(holeCx - halfW - splitGap, halfW);
      drawThinHalf(holeCx + splitGap, halfW);

      // Pulsing guide or live fracture cracks
      if (b.crackProg > 0) {
        ctx.save();
        ctx.strokeStyle = '#D94B43';
        ctx.lineWidth = 2.8;
        ctx.beginPath();
        const span = b.crackProg * 42;
        ctx.moveTo(holeCx, by);
        ctx.lineTo(holeCx - span * 0.6, by - span * 0.45);
        ctx.moveTo(holeCx, by);
        ctx.lineTo(holeCx + span * 0.65, by - span * 0.38);
        ctx.moveTo(holeCx, by);
        ctx.lineTo(holeCx - span * 0.4, by + span * 0.4);
        ctx.moveTo(holeCx, by);
        ctx.lineTo(holeCx + span * 0.5, by + span * 0.38);
        ctx.stroke();
        ctx.restore();
      } else {
        const pulse = 0.6 + Math.sin(state.time * 7) * 0.3;
        ctx.save();
        ctx.globalAlpha = pulse;
        ctx.strokeStyle = '#E26356';
        ctx.lineWidth = 2.6;
        ctx.setLineDash([6, 4]);
        ctx.strokeRect(holeCx - halfW + 4, by - 10, b.targetW - 8, 20);
        ctx.setLineDash([]);
        ctx.fillStyle = '#C94D3E';
        ctx.font = 'bold 11px "Jua", "Noto Sans KR", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('▼ 얇은 해빙 (쇄빙 가능)', holeCx, by - 22);
        ctx.restore();
      }
    }

    // 4. Ny-Ålesund Arrival Pier gliding in from top after 3rd break
    if (intro.arriving) {
      const prog = Math.min(1, intro.arriveTimer / 2.6);
      const landY = -180 + prog * 280;
      ctx.fillStyle = '#B8D4E3';
      ctx.fillRect(0, landY - 120, w, 145);
      ctx.fillStyle = '#F7FAFC';
      ctx.strokeStyle = '#9BC2D1';
      ctx.lineWidth = 3;
      ctx.fillRect(0, landY - 140, w, 150);
      ctx.strokeRect(-4, landY - 140, w + 8, 150);

      // Wooden pier jutting out toward Araon
      ctx.fillStyle = '#DFC7A7';
      ctx.strokeStyle = '#8F7A62';
      drawRoundedRect(w * 0.5 - 85, landY + 5, 170, 56, 12);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = INK;
      ctx.font = 'bold 16px "Jua", "Noto Sans KR", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('🇰🇷 뉘올레순(니알슨) 연구 항구', w * 0.5, landY - 22);
    }

    // 5. Water Splashes
    for (const sp of intro.splashes) {
      ctx.fillStyle = `rgba(255, 255, 255, ${Math.min(1, sp.life * 2)})`;
      ctx.beginPath();
      ctx.arc(sp.x, sp.y, sp.r, 0, Math.PI * 2);
      ctx.fill();
    }

    // 6. Top-Down 2.5D Red-Hull Araon Icebreaker Ship with 3-Stage Ride-Up / Press Motion
    const shipScreenX = w * 0.5 + intro.shipX;
    let rideProgress = 0;
    let pressDip = 0;
    if (intro.breakAnim) {
      const t = intro.breakAnim.timer;
      if (t < ICEBREAK_T1) {
        rideProgress = t / ICEBREAK_T1;
      } else if (t < ICEBREAK_T2) {
        const p2 = (t - ICEBREAK_T1) / (ICEBREAK_T2 - ICEBREAK_T1);
        rideProgress = 1 - p2 * 0.35;
        pressDip = Math.sin(p2 * Math.PI) * 5;
      } else {
        const p3 = (t - ICEBREAK_T2) / (ICEBREAK_T3 - ICEBREAK_T2);
        rideProgress = 0.65 * Math.max(0, 1 - p3);
      }
    }
    const ramSurge = intro.ramTimer > 0 ? Math.sin((intro.ramTimer / 0.28) * Math.PI) * 16 : 0;
    const shipScreenY = h * 0.7 - rideProgress * 22 + pressDip - ramSurge;
    drawTopDownAraon(shipScreenX, shipScreenY, intro.shipTilt, rideProgress);

    // 7. Flying 2.5D Ice Shards
    for (const sh of intro.shards) {
      ctx.save();
      ctx.globalAlpha = Math.min(1, sh.life * 1.6);
      ctx.translate(sh.x, sh.y);
      ctx.rotate(sh.rot);
      ctx.fillStyle = sh.color;
      ctx.strokeStyle = '#6FA8C2';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(0, -sh.size);
      ctx.lineTo(sh.size * 0.85, sh.size * 0.5);
      ctx.lineTo(-sh.size * 0.75, sh.size * 0.75);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }

    ctx.restore();
  }

  function drawTopDownAraon(x, y, tilt, rideHeight = 0) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(tilt);
    const liftScale = 1 + rideHeight * 0.085;
    ctx.scale(liftScale, liftScale);

    // Foamy V-wake behind stern
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.55)';
    ctx.lineWidth = 6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-18, 65);
    ctx.lineTo(-42, 130);
    ctx.moveTo(18, 65);
    ctx.lineTo(42, 130);
    ctx.stroke();

    // Ship drop shadow on ocean (widens when bow rides up onto ice)
    ctx.fillStyle = `rgba(32, 68, 92, ${0.24 + rideHeight * 0.14})`;
    ctx.beginPath();
    ctx.moveTo(0, -84);
    ctx.quadraticCurveTo(40, -30, 36 + rideHeight * 4, 72);
    ctx.lineTo(-(36 + rideHeight * 4), 72);
    ctx.quadraticCurveTo(-40, -30, 0, -84);
    ctx.fill();

    // Red Icebreaker Hull (pointing UP)
    ctx.fillStyle = '#D94B43';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(0, -88);
    ctx.quadraticCurveTo(37, -34, 33, 68);
    ctx.quadraticCurveTo(31, 78, 0, 78);
    ctx.quadraticCurveTo(-31, 78, -33, 68);
    ctx.quadraticCurveTo(-37, -34, 0, -88);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Bow icebreaking steel plate & KOPRI foredeck
    ctx.fillStyle = '#F7FAFC';
    ctx.beginPath();
    ctx.moveTo(0, -70);
    ctx.quadraticCurveTo(26, -24, 24, 58);
    ctx.lineTo(-24, 58);
    ctx.quadraticCurveTo(-26, -24, 0, -70);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Foredeck Cargo Hatch & Blue KOPRI Stripe
    ctx.fillStyle = '#D3DFE8';
    drawRoundedRect(-12, -40, 24, 15, 4);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#4E94C4';
    ctx.fillRect(-22, -20, 44, 6);

    // Stern Helipad Deck ('H')
    ctx.fillStyle = '#5E6E7A';
    ctx.beginPath();
    ctx.arc(0, 45, 16, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#F7DF88';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.arc(0, 45, 12, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = '#FFF';
    ctx.font = 'bold 11px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('H', 0, 49);

    // 2.5D White Bridge Superstructure & Twin Smokestacks
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.2;
    ctx.fillStyle = '#FFFFFF';
    drawRoundedRect(-21, -13, 42, 34, 7);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#7DC3DF';
    drawRoundedRect(-16, -9, 32, 10, 4);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#E3574F';
    drawRoundedRect(-12, 12, 7, 8, 2);
    ctx.fill();
    drawRoundedRect(5, 12, 7, 8, 2);
    ctx.fill();

    // Radar Dome
    ctx.fillStyle = '#EFF4F7';
    ctx.beginPath();
    ctx.arc(0, 5, 5.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Bow Deck Crane (Orange-Red)
    ctx.strokeStyle = '#D94B43';
    ctx.lineWidth = 4.2;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-6, -24);
    ctx.lineTo(10, -52);
    ctx.stroke();
    ctx.fillStyle = '#E89B49';
    ctx.beginPath();
    ctx.arc(-6, -24, 4, 0, Math.PI * 2);
    ctx.fill();

    // Label
    ctx.fillStyle = '#FFF9EB';
    drawRoundedRect(-36, 82, 72, 20, 10);
    ctx.fill();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.6;
    ctx.stroke();
    ctx.fillStyle = INK;
    ctx.font = 'bold 11px "Noto Sans KR", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('아라온호', 0, 96);

    ctx.restore();
  }

  function drawWorldTerrain() {
    const t = state.time;

    const oceanGrad = ctx.createLinearGradient(0, 140, 0, WORLD_H);
    oceanGrad.addColorStop(0, '#B9DFEA');
    oceanGrad.addColorStop(0.5, '#A3D2E3');
    oceanGrad.addColorStop(1, '#8CBFD3');
    ctx.fillStyle = oceanGrad;
    ctx.fillRect(0, 0, WORLD_W, WORLD_H);

    ctx.strokeStyle = 'rgba(255, 255, 255, 0.42)';
    ctx.lineWidth = 2.5;
    ctx.lineCap = 'round';
    for (let wy = 210; wy < WORLD_H; wy += 62) {
      for (let wx = 40; wx < WORLD_W; wx += 170) {
        const shift = Math.sin(t * 1.1 + wy * 0.03 + wx * 0.02) * 14;
        ctx.beginPath();
        ctx.moveTo(wx + shift, wy);
        ctx.quadraticCurveTo(wx + 24 + shift, wy - 5, wx + 48 + shift, wy);
        ctx.stroke();
      }
    }

    const miniFloes = [
      { x: 140, y: 690, rx: 56, ry: 26 },
      { x: 295, y: 800, rx: 68, ry: 30 },
      { x: 120, y: 890, rx: 45, ry: 20 },
      { x: 1755, y: 920, rx: 64, ry: 28 },
      { x: 2545, y: 850, rx: 72, ry: 32 },
      { x: 2620, y: 940, rx: 48, ry: 22 },
    ];
    for (const f of miniFloes) {
      const bob = Math.sin(t * 0.9 + f.x * 0.01) * 3;
      ctx.fillStyle = '#8FBFCF';
      ctx.beginPath();
      ctx.ellipse(f.x, f.y + 8 + bob, f.rx, f.ry, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#F3F8FC';
      ctx.beginPath();
      ctx.ellipse(f.x, f.y + bob, f.rx, f.ry, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#9BC2D1';
      ctx.lineWidth = 2;
      ctx.stroke();
    }

    // Main Snow Continent
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(525, 160);
    ctx.lineTo(2575, 160);
    ctx.lineTo(2575, 680);
    ctx.quadraticCurveTo(2460, 695, 2420, 680);
    ctx.lineTo(1890, 680);
    ctx.quadraticCurveTo(1830, 825, 1620, 835);
    ctx.lineTo(660, 835);
    ctx.quadraticCurveTo(525, 830, 525, 700);
    ctx.closePath();

    ctx.save();
    ctx.translate(0, 16);
    ctx.fillStyle = '#B9D6E4';
    ctx.fill();
    ctx.restore();

    const snowGrad = ctx.createLinearGradient(0, 150, 0, 860);
    snowGrad.addColorStop(0, '#FAFBFD');
    snowGrad.addColorStop(0.7, '#F1F6FA');
    snowGrad.addColorStop(1, '#E5EFF7');
    ctx.fillStyle = snowGrad;
    ctx.fill();
    ctx.strokeStyle = '#ACC8D8';
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.restore();

    // Sea Ice Platform
    ctx.save();
    drawRoundedRect(1930, 650, 495, 285, 34);
    ctx.save();
    ctx.translate(0, 14);
    ctx.fillStyle = '#8FBDD1';
    ctx.fill();
    ctx.restore();
    ctx.fillStyle = '#EAF5FB';
    ctx.fill();
    ctx.strokeStyle = '#9BC5D9';
    ctx.lineWidth = 3;
    ctx.stroke();

    ctx.strokeStyle = 'rgba(137, 188, 212, 0.55)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(1975, 745);
    ctx.lineTo(2035, 765);
    ctx.lineTo(2062, 805);
    ctx.moveTo(2320, 725);
    ctx.lineTo(2270, 755);
    ctx.lineTo(2290, 815);
    ctx.stroke();
    ctx.restore();

    // Ice Pier
    ctx.save();
    drawRoundedRect(338, 434, 210, 182, 16);
    ctx.save();
    ctx.translate(0, 14);
    ctx.fillStyle = '#8C7A65';
    ctx.fill();
    ctx.restore();
    ctx.fillStyle = '#DFC7A7';
    ctx.fill();
    ctx.strokeStyle = '#9A846B';
    ctx.lineWidth = 2.5;
    ctx.stroke();
    ctx.strokeStyle = 'rgba(140, 118, 92, 0.35)';
    ctx.lineWidth = 1.8;
    for (let px = 356; px < 538; px += 18) {
      ctx.beginPath();
      ctx.moveTo(px, 438);
      ctx.lineTo(px, 612);
      ctx.stroke();
    }
    ctx.restore();

    // Tundra Moss Patches
    const tundraPatches = [
      { x: 2055, y: 345, rx: 215, ry: 145, color: '#CBD4AE' },
      { x: 2005, y: 275, rx: 135, ry: 75, color: '#B4C18A' },
      { x: 2210, y: 315, rx: 115, ry: 72, color: '#BAC693' },
      { x: 2060, y: 440, rx: 150, ry: 70, color: '#D6DEC0' },
    ];
    for (const p of tundraPatches) {
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.ellipse(p.x, p.y, p.rx, p.ry, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    // Polar Sky reacting to Season (Normal / Midnight Sun / Polar Night & Aurora)
    const skyGrad = ctx.createLinearGradient(0, 0, 0, 165);
    if (state.season === 'midnightSun') {
      skyGrad.addColorStop(0, '#F3A982');
      skyGrad.addColorStop(0.55, '#F9CB9C');
      skyGrad.addColorStop(1, '#FCE7C8');
    } else if (state.season === 'polarNight') {
      skyGrad.addColorStop(0, '#10203B');
      skyGrad.addColorStop(0.65, '#1D3354');
      skyGrad.addColorStop(1, '#2D486E');
    } else {
      skyGrad.addColorStop(0, '#CAE2EC');
      skyGrad.addColorStop(1, '#EAF4F7');
    }
    ctx.fillStyle = skyGrad;
    ctx.fillRect(0, 0, WORLD_W, 165);

    if (state.season === 'midnightSun') {
      // Glowing low Midnight Sun even at 12:00 AM!
      for (const sx of [680, 1420, 2240]) {
        ctx.fillStyle = 'rgba(255, 214, 130, 0.35)';
        ctx.beginPath();
        ctx.arc(sx, 86, 42, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#FFE499';
        ctx.beginPath();
        ctx.arc(sx, 86, 22, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    if (state.season === 'polarNight') {
      // Twinkling stars
      ctx.fillStyle = '#FFFDF5';
      for (let sx = 45; sx < WORLD_W; sx += 95) {
        const sy = 18 + ((sx * 17) % 72);
        const tw = 0.45 + Math.sin(t * 2.5 + sx) * 0.45;
        ctx.globalAlpha = Math.max(0.15, tw);
        ctx.beginPath();
        ctx.arc(sx, sy, 1.8, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      // Waving Green & Purple Aurora Curtains!
      ctx.save();
      for (let i = 0; i < 3; i++) {
        ctx.globalAlpha = 0.48 - i * 0.08;
        const grad = ctx.createLinearGradient(0, 12, 0, 145);
        grad.addColorStop(0, i % 2 === 0 ? '#6CF5B8' : '#B689FF');
        grad.addColorStop(0.6, i % 2 === 0 ? 'rgba(108, 245, 184, 0.35)' : 'rgba(182, 137, 255, 0.3)');
        grad.addColorStop(1, 'rgba(20, 35, 65, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.moveTo(0, 140);
        for (let x = 0; x <= WORLD_W; x += 70) {
          const waveY = 38 + Math.sin(x * 0.008 + t * (1.1 + i * 0.3) + i * 1.7) * 24;
          ctx.lineTo(x, waveY);
        }
        ctx.lineTo(WORLD_W, 155);
        ctx.lineTo(0, 155);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();
    } else {
      ctx.save();
      ctx.globalAlpha = 0.25;
      for (let i = 0; i < 2; i++) {
        const grad = ctx.createLinearGradient(0, 20, 0, 120);
        grad.addColorStop(0, i === 0 ? '#A9E6CE' : '#D3C2F2');
        grad.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.moveTo(0, 95);
        for (let x = 0; x <= WORLD_W; x += 120) {
          const y = 55 + Math.sin(x * 0.004 + t * 0.45 + i * 2) * 22;
          ctx.lineTo(x, y);
        }
        ctx.lineTo(WORLD_W, 145);
        ctx.lineTo(0, 145);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();
    }

    ctx.fillStyle = '#D7E7F0';
    for (let mx = 420; mx < WORLD_W; mx += 260) {
      ctx.beginPath();
      ctx.moveTo(mx, 165);
      ctx.lineTo(mx + 125, 76);
      ctx.lineTo(mx + 260, 165);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#F7FBFE';
      ctx.beginPath();
      ctx.moveTo(mx + 125, 76);
      ctx.lineTo(mx + 88, 108);
      ctx.lineTo(mx + 125, 100);
      ctx.lineTo(mx + 162, 108);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#D7E7F0';
    }
  }

  function drawGroundDetails() {
    ctx.save();
    ctx.strokeStyle = '#E1ECF4';
    ctx.lineWidth = 64;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(525, 530);
    ctx.lineTo(1225, 530);
    ctx.lineTo(1890, 530);
    ctx.lineTo(2220, 530);
    ctx.stroke();

    ctx.fillStyle = '#D8BE9A';
    ctx.strokeStyle = '#A88E6E';
    ctx.lineWidth = 1.5;
    for (let bx = 545; bx <= 900; bx += 26) {
      drawRoundedRect(bx, 504, 18, 52, 4);
      ctx.fill();
      ctx.stroke();
    }

    for (const fp of state.footprints) {
      const alpha = Math.max(0, 1 - fp.age / 2.6) * 0.4;
      ctx.fillStyle = `rgba(145, 176, 198, ${alpha})`;
      ctx.beginPath();
      ctx.ellipse(fp.x, fp.y, 4.5, 3, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    if (state.clickRipple) {
      const prog = state.clickRipple.age / 0.65;
      const r = 8 + prog * 22;
      ctx.strokeStyle = `rgba(227, 108, 92, ${1 - prog})`;
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.ellipse(state.clickRipple.x, state.clickRipple.y, r, r * 0.6, 0, 0, Math.PI * 2);
      ctx.stroke();
    }

    // Glacier Calving (빙하 붕괴) falling ice blocks & splashes
    for (const cs of state.fieldEvents.calvingShards) {
      ctx.save();
      ctx.globalAlpha = Math.min(1, cs.life * 1.5);
      ctx.fillStyle = '#D5F1FA';
      ctx.strokeStyle = '#6FA7C2';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(cs.x, cs.y - cs.size);
      ctx.lineTo(cs.x + cs.size * 0.8, cs.y + cs.size * 0.5);
      ctx.lineTo(cs.x - cs.size * 0.7, cs.y + cs.size * 0.7);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }

    const bear = NPCS.find((n) => n.id === 'bear');
    if (bear) {
      const dist = Math.hypot(player.x - bear.x, player.y - bear.y);
      if (dist < 420) {
        const alpha = Math.min(0.85, (420 - dist) / 140);
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.setLineDash([10, 8]);
        ctx.strokeStyle = dist < 180 ? '#D9534F' : '#E39A4B';
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.arc(bear.x, bear.y, bear.dangerRadius, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = dist < 180 ? 'rgba(217, 83, 79, 0.12)' : 'rgba(237, 217, 154, 0.12)';
        ctx.fill();
        ctx.font = 'bold 13px "Noto Sans KR", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillStyle = '#8F4C3E';
        ctx.fillText('🐻‍❄️ 북극곰 안전 거리 (100m)', bear.x, bear.y + bear.dangerRadius + 20);
        ctx.restore();
      }
    }
    ctx.restore();
  }

  function drawYSortedEntities() {
    const drawList = [];

    drawList.push({ footY: 418, draw: drawAraonShip });
    drawList.push({ footY: 472, draw: drawPierProps });
    drawList.push({ footY: 456, draw: () => drawWoodenSign(658, 444, '다산기지 →') });
    drawList.push({ footY: 472, draw: () => drawWoodenSign(1774, 460, '탐험 필드 →') });

    drawList.push({ footY: 332, draw: drawRedContainerLab });
    drawList.push({ footY: 325, draw: drawDasanTwoStoryBuilding });
    drawList.push({ footY: 330, draw: () => drawDomeTent(1585, 295, '#F29559', '#FBE0C3') });
    drawList.push({ footY: 398, draw: () => drawDomeTent(1690, 365, '#E9C66B', '#FDF3D2') });
    drawList.push({ footY: 402, draw: () => drawSnowman(1495, 380) });
    drawList.push({ footY: 500, draw: () => drawSnowmobile(1522, 448) });
    drawList.push({ footY: 270, draw: () => drawSolarPanel(1070, 375) });

    drawList.push({ footY: 276, draw: () => drawTundraRock(1890, 248, 32) });
    drawList.push({ footY: 260, draw: () => drawTundraRock(2325, 228, 36) });
    drawList.push({ footY: 330, draw: () => drawGlacierBlock(2530, 250, 170, 120) });
    drawList.push({ footY: 520, draw: () => drawGlacierBlock(2630, 440, 155, 190) });
    drawList.push({ footY: 710, draw: () => drawGlacierBlock(2570, 640, 165, 130) });

    for (const npc of NPCS) {
      drawList.push({ footY: npc.y, draw: () => drawNpc(npc) });
    }
    drawList.push({ footY: player.y, draw: drawPlayer });

    drawList.sort((a, b) => a.footY - b.footY);
    for (const item of drawList) item.draw();
  }

  // =========================================================
  // 13. OBJECT & CHARACTER ARTWORK
  // =========================================================
  function drawAraonShip() {
    const bob = Math.sin(state.time * 1.15) * 2.5;
    ctx.save();
    ctx.translate(0, bob);

    ctx.fillStyle = 'rgba(72, 122, 145, 0.25)';
    ctx.beginPath();
    ctx.moveTo(85, 395);
    ctx.lineTo(445, 395);
    ctx.quadraticCurveTo(495, 370, 470, 330);
    ctx.lineTo(105, 330);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#D94B43';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(95, 330);
    ctx.lineTo(435, 330);
    ctx.quadraticCurveTo(490, 328, 475, 295);
    ctx.lineTo(445, 275);
    ctx.lineTo(105, 275);
    ctx.quadraticCurveTo(85, 305, 95, 330);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#3F4B57';
    ctx.beginPath();
    ctx.moveTo(95, 330);
    ctx.lineTo(435, 330);
    ctx.lineTo(445, 342);
    ctx.lineTo(100, 342);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#F7FAFC';
    drawRoundedRect(108, 255, 330, 36, 8);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#4E94C4';
    ctx.fillRect(114, 278, 315, 6);

    ctx.fillStyle = '#6A7A85';
    ctx.beginPath();
    ctx.ellipse(152, 266, 26, 11, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#F7DF88';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(152, 266, 20, 8, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = '#FFF';
    ctx.font = 'bold 11px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('H', 152, 270);

    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.4;
    ctx.fillStyle = '#FFFFFF';
    drawRoundedRect(235, 196, 125, 68, 8);
    ctx.fill();
    ctx.stroke();
    drawRoundedRect(262, 168, 72, 34, 7);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#7DC3DF';
    drawRoundedRect(272, 176, 52, 12, 4);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#EFF4F7';
    ctx.beginPath();
    ctx.arc(298, 152, 9, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.strokeStyle = '#D94B43';
    ctx.lineWidth = 5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(385, 268);
    ctx.lineTo(405, 226);
    ctx.lineTo(432, 236);
    ctx.stroke();

    ctx.fillStyle = '#FFF9EB';
    drawRoundedRect(245, 294, 118, 22, 6);
    ctx.fill();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.6;
    ctx.stroke();
    ctx.fillStyle = INK;
    ctx.font = 'bold 12px "Noto Sans KR", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('아라온호 ARAON', 304, 309);

    drawTaegeukgiFlag(210, 185, 28, 18);

    ctx.fillStyle = '#EDD99A';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(358, 332);
    ctx.lineTo(392, 332);
    ctx.lineTo(404, 444);
    ctx.lineTo(370, 444);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  function drawTaegeukgiFlag(x, y, w, h) {
    const wave = Math.sin(state.time * 4) * 2.2;
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(x, y + 48);
    ctx.lineTo(x, y);
    ctx.stroke();

    ctx.fillStyle = '#FFFFFF';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(x, y + 2);
    ctx.quadraticCurveTo(x + w * 0.5, y - wave, x + w, y + 2 + wave * 0.45);
    ctx.lineTo(x + w, y + h + wave * 0.45);
    ctx.quadraticCurveTo(x + w * 0.5, y + h - wave, x, y + h);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    const cx = x + w * 0.5;
    const cy = y + h * 0.5 + wave * 0.08;
    const r = Math.min(w, h) * 0.27;

    // Rotated Taegeuk swirl (top-left red yang, bottom-right blue eum)
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(-0.56);
    ctx.fillStyle = '#CD2E3A';
    ctx.beginPath();
    ctx.arc(0, 0, r, Math.PI, 0);
    ctx.fill();
    ctx.fillStyle = '#0047A0';
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, Math.PI);
    ctx.fill();
    ctx.fillStyle = '#CD2E3A';
    ctx.beginPath();
    ctx.arc(-r * 0.5, 0, r * 0.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#0047A0';
    ctx.beginPath();
    ctx.arc(r * 0.5, 0, r * 0.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Helper for the 4 trigrams (건·곤·감·리)
    const drawTrigram = (tx, ty, angle, pattern) => {
      ctx.save();
      ctx.translate(tx, ty);
      ctx.rotate(angle);
      ctx.fillStyle = '#1E232B';
      for (let i = -1; i <= 1; i++) {
        const barY = i * 2.1 - 0.65;
        if (pattern[i + 1] === 1) {
          ctx.fillRect(-3.6, barY, 7.2, 1.3);
        } else {
          ctx.fillRect(-3.6, barY, 3.1, 1.3);
          ctx.fillRect(0.5, barY, 3.1, 1.3);
        }
      }
      ctx.restore();
    };

    const dx = w * 0.31;
    const dy = h * 0.28;
    drawTrigram(cx - dx, cy - dy, -0.58, [1, 1, 1]); // 건 (Geon)
    drawTrigram(cx + dx, cy + dy, -0.58, [0, 0, 0]); // 곤 (Gon)
    drawTrigram(cx + dx, cy - dy, 0.58, [0, 1, 0]);  // 감 (Gam)
    drawTrigram(cx - dx, cy + dy, 0.58, [1, 0, 1]);  // 리 (Ri)
  }

  function drawPierProps() {
    for (const [bx, by] of [[352, 452], [352, 594], [520, 594]]) {
      ctx.fillStyle = 'rgba(0,0,0,0.12)';
      ctx.beginPath();
      ctx.ellipse(bx, by + 5, 8, 4, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#6A7178';
      ctx.strokeStyle = INK;
      ctx.lineWidth = 1.8;
      drawRoundedRect(bx - 5, by - 12, 10, 16, 4);
      ctx.fill();
      ctx.stroke();
    }
    ctx.fillStyle = '#E6A85C';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2;
    drawRoundedRect(520, 424, 34, 28, 5);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#D66B53';
    drawRoundedRect(554, 434, 32, 24, 5);
    ctx.fill();
    ctx.stroke();
  }

  function drawWoodenSign(x, y, label) {
    ctx.fillStyle = 'rgba(0,0,0,0.12)';
    ctx.beginPath();
    ctx.ellipse(x, y + 8, 18, 6, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#9C7C5B';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2;
    ctx.fillRect(x - 4, y - 18, 8, 26);
    ctx.strokeRect(x - 4, y - 18, 8, 26);
    ctx.fillStyle = '#F5DFB5';
    drawRoundedRect(x - 42, y - 42, 84, 26, 7);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = INK;
    ctx.font = 'bold 11.5px "Noto Sans KR", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(label, x, y - 25);
  }

  function drawRedContainerLab() {
    const x = 965, y = 205, w = 225, h = 125;
    ctx.fillStyle = 'rgba(130, 158, 180, 0.28)';
    drawRoundedRect(x + 8, y + 12, w, h, 14);
    ctx.fill();
    ctx.fillStyle = '#DE5C52';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.5;
    drawRoundedRect(x, y + 40, w, h - 40, 10);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#F6FAFD';
    drawRoundedRect(x - 4, y, w + 8, 52, 12);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#FCE69B';
    drawRoundedRect(x + 26, y + 66, 44, 30, 6);
    ctx.fill();
    ctx.stroke();
    drawRoundedRect(x + 150, y + 66, 44, 30, 6);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#F2EBE0';
    drawRoundedRect(x + 92, y + 62, 38, 63, 6);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#FFF9EB';
    drawRoundedRect(x + 58, y + 16, 108, 22, 8);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = INK;
    ctx.font = 'bold 11.5px "Noto Sans KR", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('KOPRI 연구동', x + 112, y + 31);
  }

  function drawDasanTwoStoryBuilding() {
    const x = 1215, y = 148, w = 260, h = 178;
    // Soft snow shadow
    ctx.fillStyle = 'rgba(130, 158, 180, 0.28)';
    drawRoundedRect(x + 8, y + 36, w, h - 22, 14);
    ctx.fill();

    // 1st Floor + 2nd Floor Red & White Wooden Building Body
    ctx.fillStyle = '#D94B43';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.6;
    drawRoundedRect(x, y + 44, w, h - 44, 10);
    ctx.fill();
    ctx.stroke();

    // Vertical wooden clapboard lines
    ctx.strokeStyle = 'rgba(145, 35, 30, 0.22)';
    ctx.lineWidth = 1.6;
    for (let lx = x + 16; lx < x + w - 10; lx += 16) {
      ctx.beginPath();
      ctx.moveTo(lx, y + 52);
      ctx.lineTo(lx, y + h - 8);
      ctx.stroke();
    }

    // Crisp White Corner Trims & Floor Divider Beam
    ctx.fillStyle = '#FFFFFF';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.8;
    ctx.fillRect(x, y + 48, 10, h - 50);
    ctx.strokeRect(x, y + 48, 10, h - 50);
    ctx.fillRect(x + w - 10, y + 48, 10, h - 50);
    ctx.strokeRect(x + w - 10, y + 48, 10, h - 50);
    ctx.fillRect(x + 2, y + 108, w - 4, 8);
    ctx.strokeRect(x + 2, y + 108, w - 4, 8);

    // Pitched Snowy Roof
    ctx.fillStyle = '#F6FAFD';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(x - 10, y + 52);
    ctx.lineTo(x + w * 0.5, y);
    ctx.lineTo(x + w + 10, y + 52);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Red gable accent under roof
    ctx.fillStyle = '#C74039';
    ctx.beginPath();
    ctx.moveTo(x + 12, y + 48);
    ctx.lineTo(x + w * 0.5, y + 10);
    ctx.lineTo(x + w - 12, y + 48);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Waving Korean Flag on Roof
    drawTaegeukgiFlag(x + w - 34, y - 34, 28, 18);

    // Rooftop All-Sky Camera Observatory Dome!
    ctx.fillStyle = '#F7FBFE';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(x + 62, y + 20, 17, Math.PI, 0);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#7DC3DF';
    ctx.beginPath();
    ctx.arc(x + 62, y + 11, 5, 0, Math.PI * 2);
    ctx.fill();

    // 2F Glowing Windows (3 cozy white-framed windows)
    for (const wx of [x + 30, x + 108, x + 186]) {
      ctx.fillStyle = '#FFFFFF';
      ctx.strokeStyle = INK;
      ctx.lineWidth = 2;
      drawRoundedRect(wx - 4, y + 62, 48, 34, 6);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#FCE69B';
      drawRoundedRect(wx, y + 66, 40, 26, 4);
      ctx.fill();
    }

    // 1F Glowing Lab Windows
    for (const wx of [x + 28, x + 188]) {
      ctx.fillStyle = '#FFFFFF';
      ctx.strokeStyle = INK;
      ctx.lineWidth = 2;
      drawRoundedRect(wx - 4, y + 126, 48, 34, 6);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#FCE69B';
      drawRoundedRect(wx, y + 130, 40, 26, 4);
      ctx.fill();
    }

    // Center Wooden Entrance Door + White Frame
    ctx.fillStyle = '#FFFFFF';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2;
    drawRoundedRect(x + 102, y + 120, 54, 58, 7);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#9C734F';
    drawRoundedRect(x + 108, y + 126, 42, 52, 5);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#FCE69B';
    drawRoundedRect(x + 115, y + 133, 28, 18, 3);
    ctx.fill();
    ctx.fillStyle = '#EDD99A';
    ctx.beginPath();
    ctx.arc(x + 142, y + 158, 3, 0, Math.PI * 2);
    ctx.fill();

    // Sign Plaque "🇰🇷 다산과학기지 (2층 목조건물)"
    ctx.fillStyle = '#FFF9EB';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2;
    drawRoundedRect(x + 62, y + 28, 136, 24, 10);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = INK;
    ctx.font = 'bold 12px "Noto Sans KR", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('🇰🇷 다산과학기지', x + 130, y + 44);
  }

  function drawDomeTent(x, y, color, stripeColor) {
    ctx.fillStyle = 'rgba(130, 158, 180, 0.25)';
    ctx.beginPath();
    ctx.ellipse(x + 4, y + 26, 44, 18, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = color;
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.arc(x, y + 18, 38, Math.PI, 0);
    ctx.quadraticCurveTo(x + 38, y + 32, x, y + 32);
    ctx.quadraticCurveTo(x - 38, y + 32, x - 38, y + 18);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = stripeColor;
    ctx.beginPath();
    ctx.moveTo(x - 14, y + 30);
    ctx.quadraticCurveTo(x, y - 4, x + 14, y + 30);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#5D5244';
    ctx.font = 'bold 10.5px "Noto Sans KR", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('⛺ 극지 돔 텐트', x, y + 46);
  }

  function drawSnowman(x, y) {
    ctx.fillStyle = 'rgba(130, 158, 180, 0.24)';
    ctx.beginPath();
    ctx.ellipse(x, y + 18, 20, 8, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#FFFFFF';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(x, y + 4, 15, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#E34F4B';
    drawRoundedRect(x - 11, y - 11, 22, 6, 3);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.arc(x, y - 18, 11, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = INK;
    ctx.beginPath();
    ctx.arc(x - 4, y - 20, 1.5, 0, Math.PI * 2);
    ctx.arc(x + 4, y - 20, 1.5, 0, Math.PI * 2);
    ctx.fill();
  }

  function drawSnowmobile(x, y) {
    ctx.fillStyle = 'rgba(130, 158, 180, 0.25)';
    drawRoundedRect(x + 4, y + 32, 92, 24, 10);
    ctx.fill();
    ctx.fillStyle = '#4E5259';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2;
    drawRoundedRect(x + 6, y + 28, 72, 16, 7);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#F0884E';
    drawRoundedRect(x + 12, y + 4, 72, 28, 10);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#BDE3F2';
    drawRoundedRect(x + 56, y - 4, 18, 16, 5);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#4A545C';
    ctx.font = 'bold 10.5px "Noto Sans KR", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('🛷 스노우모빌 (설상차)', x + 46, y + 58);
  }

  function drawSolarPanel(x, y) {
    ctx.fillStyle = '#4B7AA1';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x + 8, y);
    ctx.lineTo(x + 62, y);
    ctx.lineTo(x + 54, y + 26);
    ctx.lineTo(x, y + 26);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }

  function drawTundraRock(x, y, r) {
    ctx.fillStyle = 'rgba(120, 136, 110, 0.22)';
    ctx.beginPath();
    ctx.ellipse(x + 3, y + r * 0.45, r * 1.05, r * 0.48, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#A8A59E';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.ellipse(x, y, r, r * 0.72, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }

  function drawGlacierBlock(x, y, w, h) {
    ctx.save();
    ctx.fillStyle = 'rgba(105, 165, 195, 0.28)';
    ctx.beginPath();
    ctx.ellipse(x, y + h * 0.45, w * 0.55, h * 0.25, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#6FA7C2';
    ctx.lineWidth = 2.4;
    ctx.fillStyle = '#97D5EA';
    ctx.beginPath();
    ctx.moveTo(x - w * 0.48, y + h * 0.35);
    ctx.lineTo(x - w * 0.32, y - h * 0.45);
    ctx.lineTo(x + w * 0.15, y - h * 0.55);
    ctx.lineTo(x + w * 0.48, y + h * 0.25);
    ctx.lineTo(x + w * 0.1, y + h * 0.48);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#C9ECF8';
    ctx.beginPath();
    ctx.moveTo(x - w * 0.32, y - h * 0.45);
    ctx.lineTo(x + w * 0.15, y - h * 0.55);
    ctx.lineTo(x + w * 0.05, y + h * 0.1);
    ctx.lineTo(x - w * 0.28, y + h * 0.05);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#F7FBFE';
    ctx.beginPath();
    ctx.ellipse(x - w * 0.08, y - h * 0.42, w * 0.24, h * 0.12, -0.1, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawPlayer() {
    const bounce = player.moving ? Math.abs(Math.sin(player.walkCycle)) * 4.5 : Math.sin(state.time * 2.5) * 1;
    const legSwing = player.moving ? Math.sin(player.walkCycle) * 4 : 0;

    ctx.save();
    ctx.translate(player.x, player.y);
    ctx.fillStyle = 'rgba(85, 110, 128, 0.26)';
    ctx.beginPath();
    ctx.ellipse(0, 8, 17, 7, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.translate(0, -bounce);
    ctx.fillStyle = '#3B3D42';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2;
    drawRoundedRect(-10, -2 + legSwing * 0.5, 8, 10, 3.5);
    ctx.fill();
    ctx.stroke();
    drawRoundedRect(2, -2 - legSwing * 0.5, 8, 10, 3.5);
    ctx.fill();
    ctx.stroke();

    if (player.dir === 'up' || player.dir === 'left' || player.dir === 'right') {
      const bx = player.dir === 'left' ? 5 : player.dir === 'right' ? -15 : -11;
      ctx.fillStyle = '#6D8FA8';
      drawRoundedRect(bx, -26, player.dir === 'up' ? 22 : 11, 18, 5);
      ctx.fill();
      ctx.stroke();
    }

    ctx.fillStyle = '#E34F4B';
    drawRoundedRect(-14, -28, 28, 26, 10);
    ctx.fill();
    ctx.stroke();

    if (player.dir !== 'up') {
      ctx.fillStyle = '#5CA4D6';
      ctx.fillRect(4, -21, 6, 5);
    }

    ctx.fillStyle = '#FBF7EE';
    ctx.beginPath();
    ctx.ellipse(0, -28, 16, 6.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#E34F4B';
    ctx.beginPath();
    ctx.arc(0, -43, 18, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    if (player.dir !== 'up') {
      const shiftX = player.dir === 'left' ? -3 : player.dir === 'right' ? 3 : 0;
      ctx.fillStyle = '#FBF7EE';
      ctx.beginPath();
      ctx.arc(shiftX, -42, 14.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#FCE1CE';
      ctx.beginPath();
      ctx.arc(shiftX, -41, 12, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#4B4842';
      ctx.beginPath();
      ctx.arc(shiftX, -46, 11.5, Math.PI, 0);
      ctx.fill();

      ctx.fillStyle = '#3E3A34';
      ctx.beginPath();
      ctx.arc(shiftX - 4.2, -40, 2, 0, Math.PI * 2);
      ctx.arc(shiftX + 4.2, -40, 2, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#F4A3A3';
      ctx.beginPath();
      ctx.ellipse(shiftX - 7, -36.5, 2.5, 1.5, 0, 0, Math.PI * 2);
      ctx.ellipse(shiftX + 7, -36.5, 2.5, 1.5, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    // Explorer Headlamp on Hat in Polar Night mode!
    if (state.season === 'polarNight') {
      const lx = player.dir === 'left' ? -11 : player.dir === 'right' ? 11 : 0;
      const ly = player.dir === 'up' ? -55 : -51;
      ctx.fillStyle = '#4B525C';
      ctx.strokeStyle = INK;
      ctx.lineWidth = 1.6;
      drawRoundedRect(lx - 5, ly - 3, 10, 6, 3);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#FFF5B8';
      ctx.beginPath();
      ctx.arc(lx, ly, 3.2, 0, Math.PI * 2);
      ctx.fill();
    }

    if (state.playerEmote) {
      ctx.fillStyle = '#FFF9EB';
      ctx.strokeStyle = '#C94D3E';
      ctx.lineWidth = 2;
      drawRoundedRect(-24, -84, 48, 22, 11);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#C94D3E';
      ctx.font = 'bold 12px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(state.playerEmote.text, 0, -69);
    }
    ctx.restore();
  }

  function drawNpc(npc) {
    const isNear = state.nearestNpc === npc && !state.dialogue.active;
    ctx.save();
    if (npc.id === 'captain') drawCaptain(npc);
    else if (npc.id === 'tern') drawArcticTern(npc);
    else if (npc.id === 'fox') drawArcticFox(npc);
    else if (npc.id === 'saxifrage') drawSaxifrage(npc);
    else if (npc.id === 'willow') drawArcticWillow(npc);
    else if (npc.id === 'lichen') drawLichen(npc);
    else if (npc.id === 'seal') drawRingedSeal(npc);
    else if (npc.id === 'bear') drawPolarBear(npc);
    else if (npc.id === 'araonSign') drawAraonSign(npc);
    else if (npc.id === 'drillSpot') drawDrillSpot(npc);
    else if (npc.id === 'marineSpot') drawMarineSpot(npc);
    else if (npc.id === 'soilSpot') drawSoilSpot(npc);
    else if (npc.id === 'dasanDoor') drawDasanDoor(npc);
    else if (npc.id === 'radioSign') drawRadioSign(npc);
    else if (npc.id === 'freezer') drawIndoorFreezer(npc);
    else if (npc.id === 'safetyGear') drawIndoorSafetyGear(npc);
    else if (npc.id === 'microscopeBench') drawIndoorMicroscopeBench(npc);
    else if (npc.id === 'gasAnalyzerBench') drawIndoorGasBench(npc);
    else if (npc.id === 'dualClock') drawDualWallClock(npc);
    else if (npc.id === 'seaIceMonitor') drawSeaIceMonitorDesk(npc);
    else if (npc.id === 'exitDoor') drawIndoorExitMat(npc);
    else if (npc.id === 'patternedGround') drawPatternedGround(npc);
    else if (npc.id === 'bedroomWindow') drawBedroomWindow(npc);
    else if (npc.id === 'rooftopDome') drawRooftopDomeHatch(npc);
    else if (npc.id === 'vlbiDish') drawVlbiDish(npc);
    else if (npc.id === 'radiosondeSpot') drawRadiosondeSpot(npc);
    else if (npc.id === 'triopsPool') drawTriopsPool(npc);
    else if (npc.id === 'fossilStream') drawFossilStream(npc);
    else if (npc.id === 'reindeer') drawReindeer(npc);

    const floatY =
      npc.id === 'tern'
        ? npc.y - 94
        : npc.id === 'bear'
          ? npc.y - 84
          : npc.id === 'dasanDoor'
            ? npc.y - 36
            : npc.y - 68;
    const bob = Math.sin(state.time * 3.5 + npc.baseX) * 3;
    const isSpotPending =
      npc.isSpot &&
      (npc.missionId === 'curtainQuiz'
        ? !state.phenomena.midnightSun
        : npc.missionId === 'auroraQuiz'
          ? !state.phenomena.aurora
          : npc.missionId === 'seaIceViewer'
            ? !state.research.indoorItems.seaIceMonitor
            : npc.missionId === 'vlbiObservatory'
              ? !state.research.dasanJunior.vlbi && state.research.indoorItems.radioSign
              : npc.missionId === 'radiosondeLaunch'
                ? !state.research.dasanJunior.radiosonde
                : npc.missionId === 'triopsInspect'
                  ? !state.research.dasanJunior.triops
                  : npc.missionId === 'fossilInspect'
                    ? !state.research.dasanJunior.fossilStream
                    : Boolean(state.research[npc.missionId] && !state.research[npc.missionId].done));

    if (isNear) {
      ctx.fillStyle = '#FFF9EB';
      ctx.strokeStyle = '#8D7C62';
      ctx.lineWidth = 2;
      drawRoundedRect(npc.x - 16, floatY - 14 + bob, 32, 24, 12);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#D95D4E';
      ctx.font = 'bold 13px sans-serif';
      ctx.textAlign = 'center';
      const icon =
        npc.id === 'bear'
          ? '🔭'
          : npc.isDoor || npc.isExitDoor
            ? '🚪'
            : npc.isSpot || npc.plantKey
              ? '🔍'
              : npc.indoorItemKey || npc.phenomenonKey
                ? '📘'
                : '💬';
      ctx.fillText(icon, npc.x, floatY + 3 + bob);
    } else if (
      isSpotPending ||
      (npc.plantKey && !state.research.tundraPlants.plants[npc.plantKey]) ||
      (npc.dasanJuniorKey && !state.research.dasanJunior[npc.dasanJuniorKey])
    ) {
      ctx.fillStyle = '#EDD99A';
      ctx.strokeStyle = '#8C7A5B';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.arc(npc.x, floatY + bob, 8, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    } else if (npc.indoorItemKey && !state.research.indoorItems[npc.indoorItemKey]) {
      ctx.fillStyle = '#B8DDE8';
      ctx.strokeStyle = '#56859B';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(npc.x, floatY + bob, 7, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    } else if (npc.phenomenonKey && !state.phenomena[npc.phenomenonKey]) {
      ctx.fillStyle = '#D9C8F2';
      ctx.strokeStyle = '#6D5499';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(npc.x, floatY + bob, 7, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawCaptain(npc) {
    const bob = Math.sin(state.time * 2.2) * 1.5;
    ctx.save();
    ctx.translate(npc.x, npc.y);
    ctx.fillStyle = 'rgba(85, 110, 128, 0.25)';
    ctx.beginPath();
    ctx.ellipse(0, 8, 18, 7, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.translate(0, -bob);
    ctx.fillStyle = '#3B3D42';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2;
    drawRoundedRect(-10, -2, 8, 9, 3);
    ctx.fill();
    ctx.stroke();
    drawRoundedRect(2, -2, 8, 9, 3);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#D94B43';
    drawRoundedRect(-15, -30, 30, 28, 10);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#FBF7EE';
    ctx.beginPath();
    ctx.ellipse(0, -30, 15, 5.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#FAD8C0';
    ctx.beginPath();
    ctx.arc(0, -43, 13.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#4A6B82';
    ctx.beginPath();
    ctx.arc(0, -48, 14, Math.PI, 0);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#EDD99A';
    drawRoundedRect(-13, -50, 26, 6, 3);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#3E3A34';
    ctx.beginPath();
    ctx.arc(-4.5, -42, 1.9, 0, Math.PI * 2);
    ctx.arc(4.5, -42, 1.9, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#EFEAE2';
    ctx.beginPath();
    ctx.ellipse(0, -36, 7.5, 3.2, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  function drawArcticTern(npc) {
    const hover = Math.sin(state.time * 6) * 4;
    const flap = Math.sin(state.time * 13) * 8;
    ctx.save();
    ctx.fillStyle = 'rgba(85, 110, 128, 0.22)';
    ctx.beginPath();
    ctx.ellipse(npc.x, npc.y + 6, 15, 6, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.translate(npc.x, npc.y - 54 + hover);
    ctx.fillStyle = '#E8F0F4';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-6, 0);
    ctx.quadraticCurveTo(-22, -14 + flap, -28, -2 + flap);
    ctx.quadraticCurveTo(-14, 6, -4, 4);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(6, 0);
    ctx.quadraticCurveTo(22, -14 + flap, 28, -2 + flap);
    ctx.quadraticCurveTo(14, 6, 4, 4);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.ellipse(0, 3, 12, 10, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(0, -7, 9, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#4B4E54';
    ctx.beginPath();
    ctx.arc(0, -9, 8.8, Math.PI, 0);
    ctx.fill();
    ctx.fillStyle = '#E65C4F';
    ctx.beginPath();
    ctx.moveTo(7, -8);
    ctx.lineTo(18, -6);
    ctx.lineTo(7, -4);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  function drawQuadrupedLegs({ legs, hipY, footY, legW, pawColor }) {
    for (const leg of legs) {
      ctx.save();
      ctx.translate(leg.x, hipY);
      ctx.rotate(leg.swing);
      ctx.fillStyle = leg.fill;
      ctx.strokeStyle = INK;
      ctx.lineWidth = 1.9;
      const len = footY - hipY;
      drawRoundedRect(-legW / 2, 0, legW, len, legW * 0.45);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = pawColor;
      ctx.beginPath();
      ctx.ellipse(0.6, len - 1, legW * 0.56, 2.6, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  function drawArcticFox(npc) {
    const summerCoat = state.season === 'midnightSun';
    const foxMain = summerCoat ? '#BFB29B' : '#FFFDF8';
    const foxFar = summerCoat ? '#A69880' : '#E8E3D8';
    const stride = npc.isMoving ? Math.sin(npc.walkCycle || 0) * 0.34 : 0;
    const bounce = npc.isMoving ? Math.abs(Math.sin(npc.walkCycle || 0)) * 2.2 : Math.sin(state.time * 2.6) * 0.7;
    const dir = npc.facing || 1;
    ctx.save();
    ctx.translate(npc.x, npc.y);

    // Shadow on tundra ground
    ctx.fillStyle = 'rgba(105, 118, 92, 0.24)';
    ctx.beginPath();
    ctx.ellipse(0, 8, 20, 7, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.scale(dir, 1);

    // Far-side legs (drawn behind body)
    drawQuadrupedLegs({
      legs: [
        { x: -8, swing: stride, fill: foxFar },
        { x: 6, swing: -stride, fill: foxFar },
      ],
      hipY: -10 - bounce * 0.4,
      footY: 6,
      legW: 5.5,
      pawColor: '#6A655B',
    });

    // Fluffy tail + torso
    ctx.save();
    ctx.translate(0, -bounce);
    ctx.fillStyle = foxMain;
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(-18, -17, 12, 7.2, -0.42, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(0, -17, 15, 10.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Ears & head
    ctx.beginPath();
    ctx.moveTo(4, -33);
    ctx.lineTo(7, -44);
    ctx.lineTo(13, -33);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(12, -32);
    ctx.lineTo(17, -43);
    ctx.lineTo(20, -30);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(11, -27, 12, 10, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Eye & nose
    ctx.fillStyle = '#3E3A34';
    ctx.beginPath();
    ctx.arc(14, -28, 1.8, 0, Math.PI * 2);
    ctx.arc(21.5, -26, 2.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Near-side legs (drawn in front of body)
    drawQuadrupedLegs({
      legs: [
        { x: -11, swing: -stride, fill: foxMain },
        { x: 9, swing: stride, fill: foxMain },
      ],
      hipY: -11 - bounce * 0.4,
      footY: 7,
      legW: 5.8,
      pawColor: '#57554B',
    });

    ctx.restore();
  }

  function drawSaxifrage(npc) {
    const sway = Math.sin(state.time * 2.6) * 1.5;
    ctx.save();
    ctx.translate(npc.x, npc.y);
    ctx.fillStyle = '#8FA666';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(0, 0, 21, 12, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    for (const [fx, fy, sc] of [[-8, -7, 1], [6, -9, 0.9], [0, -2, 0.85]]) {
      ctx.save();
      ctx.translate(fx + sway * 0.5, fy);
      ctx.scale(sc, sc);
      ctx.fillStyle = '#B78BE4';
      for (let i = 0; i < 5; i++) {
        const a = (i * Math.PI * 2) / 5;
        ctx.beginPath();
        ctx.arc(Math.cos(a) * 4.5, Math.sin(a) * 4.5, 3.2, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = '#F7E08B';
      ctx.beginPath();
      ctx.arc(0, 0, 2.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
    ctx.fillStyle = '#4B5836';
    ctx.font = 'bold 10.5px "Noto Sans KR", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('🌸 자주범의귀', 0, 22);
    ctx.restore();
  }

  function drawArcticWillow(npc) {
    const sway = Math.sin(state.time * 2.2 + 1) * 1.5;
    ctx.save();
    ctx.translate(npc.x, npc.y);
    ctx.strokeStyle = '#85674D';
    ctx.lineWidth = 4.5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-18, 2);
    ctx.quadraticCurveTo(0, -3, 18, 2);
    ctx.stroke();
    ctx.fillStyle = '#9EB887';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.6;
    for (const [lx, ly, ang] of [[-12, -4, -0.4], [-3, -8, 0.2], [9, -6, 0.4]]) {
      ctx.save();
      ctx.translate(lx + sway * 0.4, ly);
      ctx.rotate(ang);
      ctx.beginPath();
      ctx.ellipse(0, 0, 7, 4, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }
    ctx.fillStyle = '#FBF7EE';
    ctx.beginPath();
    ctx.ellipse(-6 + sway, -12, 4, 5.5, 0, 0, Math.PI * 2);
    ctx.ellipse(6 + sway, -11, 3.8, 5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#4B5836';
    ctx.font = 'bold 10.5px "Noto Sans KR", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('🌿 북극버들', 0, 20);
    ctx.restore();
  }

  function drawLichen(npc) {
    ctx.save();
    ctx.translate(npc.x, npc.y);
    ctx.fillStyle = '#9D9990';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(0, 2, 24, 13, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#D3DC94';
    ctx.beginPath();
    ctx.ellipse(-5, -4, 13, 7, -0.2, 0, Math.PI * 2);
    ctx.ellipse(8, -2, 10, 6, 0.3, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#E8A565';
    ctx.beginPath();
    ctx.arc(-6, -5, 2.5, 0, Math.PI * 2);
    ctx.arc(7, -3, 2.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#4B5836';
    ctx.font = 'bold 10.5px "Noto Sans KR", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('🌱 지의류', 0, 26);
    ctx.restore();
  }

  function drawRingedSeal(npc) {
    const bob = Math.sin(state.time * 2.3) * 3;
    ctx.save();
    ctx.translate(npc.x, npc.y);
    ctx.fillStyle = '#CBE6F2';
    ctx.strokeStyle = '#7FB4CA';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.ellipse(0, 4, 38, 22, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#3B7894';
    ctx.beginPath();
    ctx.ellipse(0, 4, 29, 15, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.translate(0, bob);
    ctx.fillStyle = '#D5DEE2';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.arc(0, -10, 17, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#33302A';
    ctx.beginPath();
    ctx.arc(-6, -12, 2.5, 0, Math.PI * 2);
    ctx.arc(6, -12, 2.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(0, -7, 3.2, 2.2, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawPolarBear(npc) {
    const breathe = Math.sin(state.time * 1.8) * 1.5;
    ctx.save();
    ctx.translate(npc.x, npc.y);
    ctx.fillStyle = 'rgba(85, 115, 140, 0.25)';
    ctx.beginPath();
    ctx.ellipse(0, 12, 34, 13, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.translate(0, -breathe);
    ctx.fillStyle = '#F7F3E9';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.4;
    drawRoundedRect(-24, -6, 14, 18, 6);
    ctx.fill();
    ctx.stroke();
    drawRoundedRect(10, -6, 14, 18, 6);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#FBF8F0';
    ctx.beginPath();
    ctx.ellipse(0, -18, 30, 23, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(-15, -52, 6, 0, Math.PI * 2);
    ctx.arc(15, -52, 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(0, -37, 21, 18, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#3B3832';
    ctx.beginPath();
    ctx.arc(-8, -40, 2.4, 0, Math.PI * 2);
    ctx.arc(8, -40, 2.4, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(0, -34, 4, 2.8, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawAraonSign(npc) {
    ctx.save();
    ctx.translate(npc.x, npc.y);
    ctx.fillStyle = '#7C6D59';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2;
    ctx.fillRect(-4, -18, 8, 22);
    ctx.strokeRect(-4, -18, 8, 22);
    ctx.fillStyle = '#FFF9EB';
    drawRoundedRect(-36, -40, 72, 26, 7);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#D94B43';
    ctx.font = 'bold 11.5px "Noto Sans KR", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('🚢 아라온호', 0, -23);
    ctx.restore();
  }

  function drawDrillSpot(npc) {
    ctx.save();
    ctx.translate(npc.x, npc.y);
    // Tripod & Ice Core Drill Rig
    ctx.fillStyle = 'rgba(110, 145, 175, 0.25)';
    ctx.beginPath();
    ctx.ellipse(0, 6, 26, 10, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#E69A45';
    ctx.lineWidth = 3.5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-18, 6);
    ctx.lineTo(0, -36);
    ctx.lineTo(18, 6);
    ctx.moveTo(0, -36);
    ctx.lineTo(0, 4);
    ctx.stroke();
    ctx.fillStyle = '#5B9BC7';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2;
    drawRoundedRect(-8, -22, 16, 16, 4);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  function drawMarineSpot(npc) {
    ctx.save();
    ctx.translate(npc.x, npc.y);
    ctx.fillStyle = '#CBE6F2';
    ctx.strokeStyle = '#7FB4CA';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.ellipse(0, 3, 28, 16, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#387693';
    ctx.beginPath();
    ctx.ellipse(0, 3, 20, 10, 0, 0, Math.PI * 2);
    ctx.fill();
    // Little research bucket & fishing rod
    ctx.fillStyle = '#EDD99A';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.8;
    drawRoundedRect(-30, -14, 14, 14, 3);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-16, -8);
    ctx.lineTo(2, -26);
    ctx.lineTo(2, 2);
    ctx.stroke();
    ctx.restore();
  }

  function drawSoilSpot(npc) {
    ctx.save();
    ctx.translate(npc.x, npc.y);
    ctx.fillStyle = '#9B7D61';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(0, 2, 22, 11, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    // Shovel stuck in ground
    ctx.strokeStyle = '#8C6E54';
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.moveTo(-4, 0);
    ctx.lineTo(10, -28);
    ctx.stroke();
    ctx.fillStyle = '#EDD99A';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.8;
    drawRoundedRect(6, -34, 12, 8, 3);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  function drawDasanDoor(npc) {
    ctx.save();
    ctx.translate(npc.x, npc.y);
    ctx.fillStyle = '#D8B388';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.8;
    drawRoundedRect(-26, -6, 52, 16, 6);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#5E4B39';
    ctx.font = 'bold 10px "Noto Sans KR", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('입장 ⬆', 0, 5);
    ctx.restore();
  }

  function drawRadioSign(npc) {
    ctx.save();
    ctx.translate(npc.x, npc.y);
    ctx.fillStyle = 'rgba(110, 145, 175, 0.22)';
    ctx.beginPath();
    ctx.ellipse(0, 6, 20, 7, 0, 0, Math.PI * 2);
    ctx.fill();

    // Sign post
    ctx.fillStyle = '#6A7A85';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2;
    ctx.fillRect(-3, -16, 6, 22);
    ctx.strokeRect(-3, -16, 6, 22);

    // Sign board
    ctx.fillStyle = '#FFFFFF';
    drawRoundedRect(-52, -56, 104, 42, 8);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#3B5C78';
    ctx.fillRect(-50, -54, 100, 14);
    ctx.fillStyle = '#FFF';
    ctx.font = 'bold 9.5px "Noto Sans KR", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('북위 78° 55′ 다산기지', 0, -44);

    ctx.fillStyle = '#C94D3E';
    ctx.font = 'bold 9.5px "Noto Sans KR", sans-serif';
    ctx.fillText('📵 Wi-Fi / BT OFF', 0, -23);
    ctx.restore();
  }

  // =========================================================
  // 13B. INDOOR DASAN STATION RENDERER (1F LAB & 2F SUPPORT)
  // =========================================================
  function renderIndoor() {
    // Cozy warm dark-slate room backdrop
    ctx.fillStyle = '#C7D9E0';
    ctx.fillRect(-400, -400, INDOOR_WORLD_W + 800, INDOOR_WORLD_H + 800);

    // Outer wooden building frame
    ctx.fillStyle = '#DFC4A1';
    ctx.strokeStyle = '#7C664F';
    ctx.lineWidth = 4;
    drawRoundedRect(105, 85, 950, 645, 24);
    ctx.fill();
    ctx.stroke();

    // --- 2F Support & Living Room (Top) ---
    ctx.fillStyle = '#FBF4E4';
    ctx.fillRect(130, 105, 900, 95); // 2F Back wall
    ctx.fillStyle = '#EAD1AF';
    ctx.fillRect(130, 195, 900, 165); // 2F Oak floor

    // 2F Back wall Arctic windows (reacting to season!)
    const winSky =
      state.season === 'midnightSun' ? '#F8BA8E' : state.season === 'polarNight' ? '#192F4F' : '#CBE7F4';
    for (const wx of [185, 795]) {
      ctx.fillStyle = winSky;
      ctx.strokeStyle = '#8B735B';
      ctx.lineWidth = 2.4;
      drawRoundedRect(wx, 118, 72, 48, 8);
      ctx.fill();
      ctx.stroke();
      ctx.strokeStyle = '#FFFDF9';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(wx + 36, 118);
      ctx.lineTo(wx + 36, 166);
      ctx.stroke();
    }

    // 2F Cozy Sofa (left)
    ctx.fillStyle = '#E68A73';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.2;
    drawRoundedRect(172, 202, 100, 52, 12);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#F4B6A4';
    drawRoundedRect(182, 198, 80, 22, 8);
    ctx.fill();
    ctx.stroke();

    // 2F Balcony Divider Wall + Railing (separating 2F and 1F except stairs on right)
    ctx.fillStyle = '#9C7B5C';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.2;
    ctx.fillRect(130, 355, 782, 16);
    ctx.strokeRect(130, 355, 782, 16);

    // 1F Back Wall
    ctx.fillStyle = '#EEF4F6';
    ctx.fillRect(130, 371, 782, 76);

    // 1F Lab Floor (clean pastel lab tiles)
    ctx.fillStyle = '#E5EFF3';
    ctx.fillRect(130, 445, 900, 265);
    ctx.strokeStyle = 'rgba(130, 164, 182, 0.25)';
    ctx.lineWidth = 1.5;
    for (let tx = 130; tx <= 1030; tx += 45) {
      ctx.beginPath();
      ctx.moveTo(tx, 445);
      ctx.lineTo(tx, 710);
      ctx.stroke();
    }
    for (let ty = 445; ty <= 710; ty += 45) {
      ctx.beginPath();
      ctx.moveTo(130, ty);
      ctx.lineTo(1030, ty);
      ctx.stroke();
    }

    // Cozy rug under 1F benches
    ctx.fillStyle = 'rgba(237, 217, 154, 0.38)';
    drawRoundedRect(515, 480, 395, 130, 18);
    ctx.fill();

    // Wooden Staircase connecting 2F and 1F on the right (x: 912..1025, y: 205..455)
    ctx.fillStyle = '#D5B289';
    ctx.strokeStyle = '#7C664F';
    ctx.lineWidth = 2.2;
    ctx.fillRect(912, 210, 112, 245);
    ctx.strokeRect(912, 210, 112, 245);
    for (let sy = 228; sy < 445; sy += 22) {
      ctx.fillStyle = '#C49E72';
      ctx.fillRect(916, sy, 104, 14);
      ctx.strokeRect(916, sy, 104, 14);
    }

    // Floor labels
    ctx.save();
    ctx.font = 'bold 14px "Jua", "Noto Sans KR", sans-serif';
    ctx.fillStyle = '#6B5C49';
    ctx.textAlign = 'left';
    ctx.fillText('🏠 2층 · 연구 지원실 & 생활 공간', 150, 134);
    ctx.fillText('🔬 1층 · 습식 · 건식 실험실', 150, 405);
    ctx.textAlign = 'center';
    ctx.fillText('2층 ⬆ / 1층 ⬇', 968, 198);
    ctx.restore();

    // Y-sort indoor objects + player
    const drawList = INDOOR_OBJECTS.map((obj) => ({
      footY: obj.y,
      draw: () => drawNpc(obj),
    }));
    drawList.push({ footY: player.y, draw: drawPlayer });
    drawList.sort((a, b) => a.footY - b.footY);
    for (const item of drawList) item.draw();

    // Click ripple inside room
    if (state.clickRipple) {
      const prog = state.clickRipple.age / 0.65;
      const r = 8 + prog * 20;
      ctx.strokeStyle = `rgba(227, 108, 92, ${1 - prog})`;
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.ellipse(state.clickRipple.x, state.clickRipple.y, r, r * 0.6, 0, 0, Math.PI * 2);
      ctx.stroke();
    }
  }

  function drawIndoorFreezer(npc) {
    ctx.save();
    ctx.translate(npc.x, npc.y);
    ctx.fillStyle = 'rgba(110, 145, 165, 0.25)';
    drawRoundedRect(-44, -14, 88, 22, 8);
    ctx.fill();

    // Main upright -80C Freezer body
    ctx.fillStyle = '#F7FBFE';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.4;
    drawRoundedRect(-44, -84, 88, 76, 10);
    ctx.fill();
    ctx.stroke();

    ctx.strokeStyle = '#9BB8C7';
    ctx.beginPath();
    ctx.moveTo(-40, -42);
    ctx.lineTo(40, -42);
    ctx.stroke();

    // Digital -80℃ display
    ctx.fillStyle = '#36444E';
    drawRoundedRect(-28, -74, 56, 20, 5);
    ctx.fill();
    ctx.fillStyle = '#FF7C70';
    ctx.font = 'bold 12px monospace';
    ctx.textAlign = 'center';
    ctx.fillText('-80℃', 0, -60);

    // Handle
    ctx.fillStyle = '#6FA8C2';
    drawRoundedRect(26, -54, 7, 24, 3);
    ctx.fill();

    ctx.fillStyle = INK;
    ctx.font = 'bold 11px "Noto Sans KR", sans-serif';
    ctx.fillText('초저온 냉동고', 0, 12);
    ctx.restore();
  }

  function drawIndoorSafetyGear(npc) {
    ctx.save();
    ctx.translate(npc.x, npc.y);
    ctx.fillStyle = 'rgba(110, 145, 165, 0.22)';
    drawRoundedRect(-54, -12, 108, 20, 8);
    ctx.fill();

    // Wooden Rack Frame
    ctx.fillStyle = '#B8936C';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.2;
    drawRoundedRect(-54, -80, 108, 72, 10);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#EAD8BE';
    drawRoundedRect(-46, -72, 92, 54, 6);
    ctx.fill();

    // Red Arctic Parka hanging
    ctx.fillStyle = '#E34F4B';
    drawRoundedRect(-40, -64, 28, 36, 7);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#FBF7EE';
    ctx.fillRect(-35, -66, 18, 6);

    // Metal Crampons (아이젠)
    ctx.fillStyle = '#737D85';
    drawRoundedRect(-4, -56, 20, 14, 4);
    ctx.fill();
    ctx.stroke();

    // Orange Flare Gun (신호탄)
    ctx.fillStyle = '#F0884E';
    drawRoundedRect(22, -60, 18, 11, 3);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#4B4E54';
    ctx.fillRect(22, -49, 6, 11);

    ctx.fillStyle = INK;
    ctx.font = 'bold 11px "Noto Sans KR", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('안전 장비 거치대', 0, 12);
    ctx.restore();
  }

  function drawIndoorMicroscopeBench(npc) {
    ctx.save();
    ctx.translate(npc.x, npc.y);
    ctx.fillStyle = 'rgba(110, 145, 165, 0.24)';
    drawRoundedRect(-64, -14, 128, 24, 10);
    ctx.fill();

    // Lab Bench Top
    ctx.fillStyle = '#FFFFFF';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.4;
    drawRoundedRect(-64, -64, 128, 56, 10);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#B5D6E6';
    ctx.fillRect(-60, -24, 120, 14);

    // Stereo Microscope
    ctx.fillStyle = '#6E8494';
    drawRoundedRect(-24, -46, 32, 10, 4);
    ctx.fill();
    ctx.stroke();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(0, -46);
    ctx.quadraticCurveTo(8, -68, -6, -78);
    ctx.stroke();
    ctx.fillStyle = '#F7FAFC';
    ctx.lineWidth = 2;
    drawRoundedRect(-18, -84, 12, 22, 4);
    ctx.fill();
    ctx.stroke();

    // Petri dish slide
    ctx.fillStyle = '#9AD5EC';
    ctx.beginPath();
    ctx.ellipse(32, -46, 14, 9, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = INK;
    ctx.font = 'bold 11px "Noto Sans KR", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('🔬 실체 현미경 (미션 A)', 0, 12);
    ctx.restore();
  }

  function drawIndoorGasBench(npc) {
    ctx.save();
    ctx.translate(npc.x, npc.y);
    ctx.fillStyle = 'rgba(110, 145, 165, 0.24)';
    drawRoundedRect(-62, -14, 124, 24, 10);
    ctx.fill();

    ctx.fillStyle = '#FFFFFF';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.4;
    drawRoundedRect(-62, -64, 124, 56, 10);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#C4D9BA';
    ctx.fillRect(-58, -24, 116, 14);

    // Graph Monitor
    ctx.fillStyle = '#3E5563';
    drawRoundedRect(-44, -84, 52, 34, 6);
    ctx.fill();
    ctx.stroke();
    ctx.strokeStyle = '#FF8678';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(-36, -58);
    ctx.lineTo(-24, -60);
    ctx.lineTo(-12, -65);
    ctx.lineTo(0, -78);
    ctx.stroke();

    // Ice Core Tube holder
    ctx.fillStyle = '#B8E5F5';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.8;
    drawRoundedRect(20, -72, 20, 32, 6);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = INK;
    ctx.font = 'bold 11px "Noto Sans KR", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('📊 온실가스 분석대 (미션 B)', 0, 12);
    ctx.restore();
  }

  function drawDualWallClock(npc) {
    const tInfo = formatKstAndSvalbard();
    ctx.save();
    ctx.translate(npc.x, npc.y);

    // Backing wooden plaque on 2F wall
    ctx.fillStyle = '#F7EEDB';
    ctx.strokeStyle = '#8C745B';
    ctx.lineWidth = 2.2;
    drawRoundedRect(-74, -82, 148, 66, 12);
    ctx.fill();
    ctx.stroke();

    const drawFace = (cx, dateObj, title, accent) => {
      ctx.fillStyle = '#FFFFFF';
      ctx.strokeStyle = INK;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(cx, -56, 18, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      const hr = (dateObj.getHours() % 12) + dateObj.getMinutes() / 60;
      const mn = dateObj.getMinutes();
      const ha = (hr / 12) * Math.PI * 2 - Math.PI / 2;
      const ma = (mn / 60) * Math.PI * 2 - Math.PI / 2;

      ctx.strokeStyle = accent;
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(cx, -56);
      ctx.lineTo(cx + Math.cos(ha) * 9, -56 + Math.sin(ha) * 9);
      ctx.stroke();

      ctx.strokeStyle = INK;
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(cx, -56);
      ctx.lineTo(cx + Math.cos(ma) * 13, -56 + Math.sin(ma) * 13);
      ctx.stroke();

      ctx.fillStyle = INK;
      ctx.font = 'bold 9.5px "Noto Sans KR", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(title, cx, -24);
    };

    drawFace(-36, tInfo.kstDate, `서울 ${String(tInfo.kstDate.getHours()).padStart(2, '0')}:${String(tInfo.kstDate.getMinutes()).padStart(2, '0')}`, '#D94B43');
    drawFace(36, tInfo.svalDate, `스발바르 ${String(tInfo.svalDate.getHours()).padStart(2, '0')}:${String(tInfo.svalDate.getMinutes()).padStart(2, '0')}`, '#4E8DAA');

    ctx.restore();
  }

  function drawSeaIceMonitorDesk(npc) {
    ctx.save();
    ctx.translate(npc.x, npc.y);
    ctx.fillStyle = 'rgba(110, 145, 165, 0.22)';
    drawRoundedRect(-66, -12, 132, 22, 8);
    ctx.fill();

    // Wooden desk
    ctx.fillStyle = '#C99E72';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.4;
    drawRoundedRect(-66, -62, 132, 52, 10);
    ctx.fill();
    ctx.stroke();

    // Wide Satellite Monitor
    ctx.fillStyle = '#3B6E8C';
    drawRoundedRect(-50, -90, 100, 44, 7);
    ctx.fill();
    ctx.stroke();

    // Arctic Ocean & Sea Ice Contours on screen
    ctx.fillStyle = '#F5FAFD';
    ctx.beginPath();
    ctx.arc(0, -68, 14, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#E26356';
    ctx.lineWidth = 1.8;
    ctx.setLineDash([3, 2]);
    ctx.beginPath();
    ctx.arc(0, -68, 18, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.fillStyle = INK;
    ctx.font = 'bold 11px "Noto Sans KR", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('🛰️ 해빙 위성 지도 모니터', 0, 12);
    ctx.restore();
  }

  function drawIndoorExitMat(npc) {
    ctx.save();
    ctx.translate(npc.x, npc.y);
    ctx.fillStyle = '#D96B58';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2;
    drawRoundedRect(-44, -10, 88, 26, 8);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#FFF9EB';
    ctx.font = 'bold 11.5px "Noto Sans KR", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('🚪 밖으로 나가기', 0, 7);
    ctx.restore();
  }

  function drawZoneSignLabels() {
    ctx.save();
    ctx.font = 'bold 14px "Jua", "Noto Sans KR", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillStyle = 'rgba(87, 108, 122, 0.55)';
    ctx.fillText('⚓ 얼음 선착장', 440, 645);
    ctx.fillText('🏡 다산과학기지 광장', 1325, 620);
    ctx.fillText('🌿 툰드라 구역', 2090, 215);
    ctx.fillText('⛏️ 빙하 시추 지점', 2320, 342);
    ctx.fillText('🧊 바다 얼음 (해빙)', 2210, 892);
    ctx.fillText('🏔️ 푸른 빙하', 2520, 395);
    ctx.restore();
  }

  function drawSnowOverlay() {
    ctx.save();
    ctx.fillStyle = 'rgba(255, 255, 255, 0.78)';
    for (const s of state.snowflakes) {
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  function drawPatternedGround(npc) {
    ctx.save();
    ctx.translate(npc.x, npc.y);
    // Polygonal stone circles (구조토)
    const drawPoly = (ox, oy, r) => {
      ctx.fillStyle = '#C9D3A9';
      ctx.strokeStyle = '#7C786C';
      ctx.lineWidth = 3;
      ctx.beginPath();
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2;
        const px = ox + Math.cos(a) * r;
        const py = oy + Math.sin(a) * r * 0.68;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    };
    drawPoly(-18, -4, 20);
    drawPoly(16, 4, 18);
    drawPoly(2, -16, 16);

    ctx.fillStyle = '#525A44';
    ctx.font = 'bold 11px "Noto Sans KR", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('🪨 구조토', 0, 26);
    ctx.restore();
  }

  function drawVlbiDish(npc) {
    ctx.save();
    ctx.translate(npc.x, npc.y);
    ctx.fillStyle = 'rgba(110, 145, 175, 0.25)';
    ctx.beginPath();
    ctx.ellipse(2, 6, 26, 10, 0, 0, Math.PI * 2);
    ctx.fill();

    // Base pedestal
    ctx.fillStyle = '#738593';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2;
    drawRoundedRect(-12, -24, 24, 28, 5);
    ctx.fill();
    ctx.stroke();

    // Rotating dish bowl
    const tilt = Math.sin(state.time * 0.7) * 0.14;
    ctx.save();
    ctx.translate(0, -32);
    ctx.rotate(-0.32 + tilt);
    ctx.fillStyle = '#F7FAFC';
    ctx.strokeStyle = '#4A6B82';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.ellipse(0, 0, 24, 13, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.strokeStyle = '#D95D4E';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(12, -16);
    ctx.stroke();
    ctx.fillStyle = '#E8B84B';
    ctx.beginPath();
    ctx.arc(13, -17, 3.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    ctx.fillStyle = '#36546C';
    ctx.font = 'bold 10px "Noto Sans KR", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('📡 VLBI 망원경', 0, 21);
    ctx.restore();
  }

  function drawRadiosondeSpot(npc) {
    ctx.save();
    ctx.translate(npc.x, npc.y);
    ctx.fillStyle = 'rgba(110, 145, 175, 0.22)';
    ctx.beginPath();
    ctx.ellipse(0, 4, 20, 8, 0, 0, Math.PI * 2);
    ctx.fill();

    // Pad
    ctx.fillStyle = '#B7C4CE';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.8;
    drawRoundedRect(-16, -6, 32, 12, 4);
    ctx.fill();
    ctx.stroke();

    // Floating tethered weather balloon
    const bob = Math.sin(state.time * 2.4) * 4;
    ctx.strokeStyle = '#756F63';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(0, -4);
    ctx.lineTo(0, -36 + bob);
    ctx.stroke();

    // Orange sensor box
    ctx.fillStyle = '#F29559';
    ctx.strokeStyle = INK;
    drawRoundedRect(-6, -24 + bob * 0.6, 12, 9, 2);
    ctx.fill();
    ctx.stroke();

    // White balloon sphere
    ctx.fillStyle = '#FFFDF9';
    ctx.strokeStyle = '#6A8396';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(0, -48 + bob, 14, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#36546C';
    ctx.font = 'bold 10px "Noto Sans KR", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('🎈 라디오존데', 0, 20);
    ctx.restore();
  }

  function drawTriopsPool(npc) {
    ctx.save();
    ctx.translate(npc.x, npc.y);
    ctx.fillStyle = '#7BC4D9';
    ctx.strokeStyle = '#4B8EA3';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.ellipse(0, 0, 32, 18, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Swimming Triops tiny silhouettes
    const swim = Math.sin(state.time * 2.6) * 6;
    ctx.fillStyle = '#6B7A4A';
    ctx.beginPath();
    ctx.ellipse(-6 + swim * 0.5, -2, 6, 4, 0.2, 0, Math.PI * 2);
    ctx.ellipse(10 - swim * 0.4, 4, 5, 3.5, -0.3, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#2B5B6E';
    ctx.font = 'bold 10px "Noto Sans KR", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('🦐 트리옵스 웅덩이', 0, 31);
    ctx.restore();
  }

  function drawFossilStream(npc) {
    ctx.save();
    ctx.translate(npc.x, npc.y);
    // Rust-red hematite stream ribbon
    ctx.fillStyle = '#C9654B';
    ctx.strokeStyle = '#85402E';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(-6, 6, 36, 13, -0.15, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Fossil rock slab beside stream
    ctx.fillStyle = '#A6A298';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(18, -10, 18, 13, 0.1, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    // Ammonite spiral mark
    ctx.strokeStyle = '#57554B';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(18, -10, 6, 0, Math.PI * 1.6);
    ctx.stroke();

    ctx.fillStyle = '#6D3526';
    ctx.font = 'bold 10px "Noto Sans KR", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('🪨 적철석·화석', 4, 32);
    ctx.restore();
  }

  function drawReindeer(npc) {
    const winter = state.season === 'polarNight';
    const coat = winter ? '#F4F1EA' : '#C9B192';
    const farCoat = winter ? '#DDD8CE' : '#B09677';
    const mane = winter ? '#FFFFFF' : '#EFE7D6';
    const face = npc.facing || 1;
    const stride = npc.isMoving ? Math.sin(npc.walkCycle || 0) * 0.32 : 0;
    const bounce = npc.isMoving ? Math.abs(Math.sin(npc.walkCycle || 0)) * 2 : Math.sin(state.time * 2.2) * 0.6;

    ctx.save();
    ctx.translate(npc.x, npc.y);

    // Shadow on tundra ground
    ctx.fillStyle = 'rgba(100, 118, 95, 0.25)';
    ctx.beginPath();
    ctx.ellipse(0, 9, 23, 9, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.scale(face, 1);

    // Far-side legs with dark hooves
    drawQuadrupedLegs({
      legs: [
        { x: -11, swing: stride, fill: farCoat },
        { x: 6, swing: -stride, fill: farCoat },
      ],
      hipY: -14 - bounce * 0.4,
      footY: 6,
      legW: 5.4,
      pawColor: '#4D4339',
    });

    // Body, chest mane, head & antlers
    ctx.save();
    ctx.translate(0, -bounce);
    ctx.fillStyle = coat;
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.ellipse(-2, -21, 20, 12.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Cute bob tail
    ctx.fillStyle = mane;
    ctx.beginPath();
    ctx.ellipse(-22, -23, 4.5, 3.5, -0.3, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Fluffy chest
    ctx.fillStyle = mane;
    ctx.beginPath();
    ctx.ellipse(10, -23, 9, 9.5, 0.2, 0, Math.PI * 2);
    ctx.fill();

    // Head
    ctx.fillStyle = coat;
    ctx.beginPath();
    ctx.ellipse(14, -37, 11, 9, -0.1, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Antlers
    ctx.strokeStyle = '#8C6D46';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(10, -44);
    ctx.lineTo(4, -58);
    ctx.moveTo(7, -51);
    ctx.lineTo(13, -56);
    ctx.moveTo(16, -44);
    ctx.lineTo(20, -57);
    ctx.stroke();

    // Eye & Nose
    ctx.fillStyle = '#3B362E';
    ctx.beginPath();
    ctx.arc(17, -38, 1.9, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(24, -35, 2.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Near-side legs with dark hooves
    drawQuadrupedLegs({
      legs: [
        { x: -14, swing: -stride, fill: coat },
        { x: 9, swing: stride, fill: coat },
      ],
      hipY: -13 - bounce * 0.4,
      footY: 7.5,
      legW: 5.8,
      pawColor: '#4D4339',
    });

    ctx.restore();
  }

  function drawBedroomWindow(npc) {
    ctx.save();
    ctx.translate(npc.x, npc.y);

    // 2F Back-wall Bedroom Window
    const winSky =
      state.season === 'midnightSun' ? '#F6AF84' : state.season === 'polarNight' ? '#1A3052' : '#CBE7F4';
    ctx.fillStyle = winSky;
    ctx.strokeStyle = '#8B735B';
    ctx.lineWidth = 2.6;
    drawRoundedRect(-38, -96, 76, 48, 8);
    ctx.fill();
    ctx.stroke();

    if (state.season === 'midnightSun') {
      ctx.fillStyle = '#FFE494';
      ctx.beginPath();
      ctx.arc(0, -72, 12, 0, Math.PI * 2);
      ctx.fill();
    }

    // Blackout Curtains (closed if completed!)
    const curtainW = state.phenomena.midnightSun ? 36 : 12;
    ctx.fillStyle = '#3B5270';
    ctx.fillRect(-36, -94, curtainW, 44);
    ctx.fillRect(36 - curtainW, -94, curtainW, 44);

    // Cozy Bed right beneath window
    ctx.fillStyle = '#A67C59';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.2;
    drawRoundedRect(-36, -24, 72, 46, 8);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#FFF9EB';
    drawRoundedRect(-30, -20, 60, 14, 5);
    ctx.fill();
    ctx.fillStyle = '#7CB5D2';
    drawRoundedRect(-30, -4, 60, 22, 5);
    ctx.fill();

    ctx.fillStyle = INK;
    ctx.font = 'bold 10.5px "Noto Sans KR", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('🛏️ 침실 창문(암막 커튼)', 0, 34);
    ctx.restore();
  }

  function drawRooftopDomeHatch(npc) {
    ctx.save();
    ctx.translate(npc.x, npc.y);

    // Rooftop Access Ladder & Observatory Dome Sign
    ctx.fillStyle = '#243C5E';
    ctx.strokeStyle = '#7C664F';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(0, -64, 24, Math.PI, 0);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#6CF5B8';
    ctx.beginPath();
    ctx.arc(0, -74, 5, 0, Math.PI * 2);
    ctx.fill();

    // Wooden ladder rungs leading up
    ctx.strokeStyle = '#8C6A4A';
    ctx.lineWidth = 3.2;
    ctx.beginPath();
    ctx.moveTo(-12, -56);
    ctx.lineTo(-12, 0);
    ctx.moveTo(12, -56);
    ctx.lineTo(12, 0);
    for (let ry = -46; ry <= -10; ry += 12) {
      ctx.moveTo(-12, ry);
      ctx.lineTo(12, ry);
    }
    ctx.stroke();

    ctx.fillStyle = INK;
    ctx.font = 'bold 10.5px "Noto Sans KR", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('🔭 옥상 관측 돔', 0, 14);
    ctx.restore();
  }

  const lightCanvas = document.createElement('canvas');
  const lightCtx = lightCanvas.getContext('2d');

  function drawSeasonAtmosphereOverlay() {
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;

    // 1. Midnight Sun warm golden-coral sunset glaze outdoors
    if (state.season === 'midnightSun' && state.mode !== 'indoor') {
      ctx.save();
      ctx.fillStyle = 'rgba(255, 178, 120, 0.16)';
      ctx.fillRect(0, 0, w, h);
      ctx.restore();
    }

    // 2. Diamond Dust sparkling starlight crystals ONLY in freezing clear weather ('normal') outdoors
    if (state.season === 'normal' && state.mode !== 'indoor') {
      ctx.save();
      for (const dp of state.fieldEvents.diamondParticles) {
        const sx = dp.x % w;
        const sy = dp.y % h;
        const tw = (Math.sin(state.time * 4.5 + dp.phase) + 1) * 0.5;
        if (tw < 0.25) continue;
        ctx.globalAlpha = tw * 0.88;
        ctx.fillStyle = '#FFFFFF';
        const r = dp.size * (0.6 + tw * 0.5);
        ctx.beginPath();
        ctx.moveTo(sx, sy - r);
        ctx.lineTo(sx + r * 0.28, sy - r * 0.28);
        ctx.lineTo(sx + r, sy);
        ctx.lineTo(sx + r * 0.28, sy + r * 0.28);
        ctx.lineTo(sx, sy + r);
        ctx.lineTo(sx - r * 0.28, sy + r * 0.28);
        ctx.lineTo(sx - r, sy);
        ctx.lineTo(sx - r * 0.28, sy - r * 0.28);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();
    }

    // 3. Polar Night Darkness Mask + Explorer Directional Headlamp Beam!
    if (state.season === 'polarNight') {
      if (lightCanvas.width !== w || lightCanvas.height !== h) {
        lightCanvas.width = w;
        lightCanvas.height = h;
      }
      lightCtx.clearRect(0, 0, w, h);
      lightCtx.fillStyle =
        state.mode === 'indoor' ? 'rgba(16, 26, 48, 0.24)' : 'rgba(12, 22, 42, 0.58)';
      lightCtx.fillRect(0, 0, w, h);

      // Compute player's screen position
      const px = (player.x - state.camera.x) * state.camera.scale;
      const py = (player.y - 36 - state.camera.y) * state.camera.scale;

      lightCtx.save();
      lightCtx.globalCompositeOperation = 'destination-out';

      // Soft warm ambient halo around explorer
      const halo = lightCtx.createRadialGradient(px, py, 16, px, py, 115);
      halo.addColorStop(0, 'rgba(0,0,0,0.95)');
      halo.addColorStop(1, 'rgba(0,0,0,0)');
      lightCtx.fillStyle = halo;
      lightCtx.beginPath();
      lightCtx.arc(px, py, 115, 0, Math.PI * 2);
      lightCtx.fill();

      // Directional Headlamp Beam Cone
      const dirAngle =
        player.dir === 'right'
          ? 0
          : player.dir === 'down'
            ? Math.PI / 2
            : player.dir === 'left'
              ? Math.PI
              : -Math.PI / 2;
      const coneLen = 280;
      const coneGrad = lightCtx.createRadialGradient(px, py, 10, px, py, coneLen);
      coneGrad.addColorStop(0, 'rgba(0,0,0,1)');
      coneGrad.addColorStop(0.7, 'rgba(0,0,0,0.75)');
      coneGrad.addColorStop(1, 'rgba(0,0,0,0)');
      lightCtx.fillStyle = coneGrad;
      lightCtx.beginPath();
      lightCtx.moveTo(px, py);
      lightCtx.arc(px, py, coneLen, dirAngle - 0.42, dirAngle + 0.42);
      lightCtx.closePath();
      lightCtx.fill();

      lightCtx.restore();
      ctx.drawImage(lightCanvas, 0, 0);

      // Subtle warm golden tint inside headlamp cone
      ctx.save();
      const beamGlow = ctx.createRadialGradient(px, py, 8, px, py, 240);
      beamGlow.addColorStop(0, 'rgba(255, 240, 175, 0.22)');
      beamGlow.addColorStop(1, 'rgba(255, 240, 175, 0)');
      ctx.fillStyle = beamGlow;
      ctx.beginPath();
      ctx.moveTo(px, py);
      ctx.arc(px, py, 240, dirAngle - 0.4, dirAngle + 0.4);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }
  }

  // =========================================================
  // 14. MAIN LOOP
  // =========================================================
  let lastTs = performance.now();
  function loop(ts) {
    const dt = Math.min(0.05, (ts - lastTs) / 1000);
    lastTs = ts;
    update(dt);
    if (world3d) {
      world3d.renderFrame(
        {
          mode: state.mode,
          time: state.time,
          season: state.season,
          playerState: player,
          npcs: NPCS,
          indoorObjects: INDOOR_OBJECTS,
          nearestNpc: state.nearestNpc,
          clickRipple: state.clickRipple,
          intro: state.intro,
          fieldEvents: state.fieldEvents,
          curtainClosed: state.phenomena.midnightSun,
          modalOpen: isAnyModalOpen(),
          research: state.research,
          phenomena: state.phenomena,
        },
        dt
      );
    } else {
      render();
    }
    requestAnimationFrame(loop);
  }

  refreshAllProgressUI();
  updateCamera();
  requestAnimationFrame(loop);
})();
