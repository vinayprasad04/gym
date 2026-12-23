// Muscle Build logo: a man pressing a barbell with a woman curling a dumbbell
// in front, on a blood-red badge. Same artwork as public/brand/logo-badge.svg
// and app/icon.svg: change them together.

export function Emblem({ className = '', title }: { className?: string; title?: string }) {
  return (
    <svg
      viewBox="0 0 240 240"
      className={className}
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      focusable="false"
    >
      <circle cx="120" cy="120" r="118" fill="#B5121B"/>
  <circle cx="120" cy="120" r="109" fill="none" stroke="#F3F1EA" strokeOpacity=".35" strokeWidth="1.6"/>
  <g fill="#F3F1EA">
    {/* barbell */}
    <rect x="38" y="70" width="164" height="5" rx="2"/>
    <rect x="44" y="52" width="9" height="41" rx="2"/><rect x="55" y="57" width="7" height="31" rx="2"/><rect x="63" y="64" width="3" height="17" rx="1"/>
    <rect x="187" y="52" width="9" height="41" rx="2"/><rect x="178" y="57" width="7" height="31" rx="2"/><rect x="174" y="64" width="3" height="17" rx="1"/>
    {/* man (behind) */}
    <rect x="68" y="62" width="22" height="20" rx="7"/>
    <rect x="150" y="62" width="22" height="20" rx="7"/>
    <path d="M70 80 L90 80 C92 97 98 108 108 116 L82 138 C69 121 67 100 70 80Z"/>
    <path d="M170 80 L150 80 C148 97 142 108 132 116 L158 138 C171 121 173 100 170 80Z"/>
    <circle cx="87" cy="130" r="17"/><circle cx="153" cy="130" r="17"/>
    <path d="M92 114 Q120 106 148 114 L156 138 Q152 166 150 198 L90 198 Q88 166 84 138 Z"/>
    <path d="M112 98 h12 v18 h-12z"/>
    <circle cx="117" cy="95" r="12"/>
  </g>
  <g fill="#B5121B" stroke="#B5121B" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="141" cy="106" r="10.5" strokeWidth="5"/>
    <path d="M131.5 102 L126 109 L131 110 Z" strokeWidth="6"/>
    <path d="M146 97 C150 86 162 82 168 90 C162 90 160 97 161 106 C160 113 155 116 151 113 Z" strokeWidth="5"/>
    <rect x="137" y="113" width="9" height="13" strokeWidth="5"/>
    <path d="M126 128 Q142 122 160 128 L163 138 Q163 150 160 159 L130 159 Q126 150 124 140 Z" strokeWidth="5"/>
    <circle cx="160" cy="134" r="7" strokeWidth="5"/>
    <path d="M130 163 L159 163 Q158 172 161 182 Q163 190 165 198 L124 198 Q126 190 128 182 Q131 172 130 163 Z" strokeWidth="5"/>
    <polyline points="128,134 115,168" fill="none" strokeWidth="16"/>
    <polyline points="115,168 101,147" fill="none" strokeWidth="14"/>
    <circle cx="97" cy="141" r="10" strokeWidth="5"/>
  </g>
  <g fill="#F3F1EA" stroke="#F3F1EA" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="141" cy="106" r="10.5" strokeWidth="0"/>
    <path d="M131.5 102 L126 109 L131 110 Z" strokeWidth="1"/>
    <path d="M146 97 C150 86 162 82 168 90 C162 90 160 97 161 106 C160 113 155 116 151 113 Z" strokeWidth="0"/>
    <rect x="137" y="113" width="9" height="13" strokeWidth="0"/>
    <path d="M126 128 Q142 122 160 128 L163 138 Q163 150 160 159 L130 159 Q126 150 124 140 Z" strokeWidth="0"/>
    <circle cx="160" cy="134" r="7" strokeWidth="0"/>
    <path d="M130 163 L159 163 Q158 172 161 182 Q163 190 165 198 L124 198 Q126 190 128 182 Q131 172 130 163 Z" strokeWidth="0"/>
    <polyline points="128,134 115,168" fill="none" strokeWidth="11"/>
    <polyline points="115,168 101,147" fill="none" strokeWidth="9"/>
    <circle cx="97" cy="141" r="10" strokeWidth="0"/>
  </g>
  <circle cx="97" cy="141" r="3" fill="#B5121B"/>
  <circle cx="97" cy="141" r="6.5" fill="none" stroke="#B5121B" strokeWidth="1.2"/>
    </svg>
  );
}
