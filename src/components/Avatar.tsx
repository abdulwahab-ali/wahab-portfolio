export default function Avatar() {
  return (
    <svg viewBox="0 0 320 400" xmlns="http://www.w3.org/2000/svg" className="w-full h-full drop-shadow-2xl">
      <defs>
        <radialGradient id="skinGrad" cx="45%" cy="35%" r="60%">
          <stop offset="0%" stopColor="#D4A57A" />
          <stop offset="55%" stopColor="#C08B5A" />
          <stop offset="100%" stopColor="#A06B3A" />
        </radialGradient>
        <radialGradient id="skinShadow" cx="50%" cy="60%" r="55%">
          <stop offset="0%" stopColor="#B8744A" />
          <stop offset="100%" stopColor="#8A5230" />
        </radialGradient>
        <radialGradient id="eyeWhiteL" cx="40%" cy="35%" r="60%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#dde8f0" />
        </radialGradient>
        <radialGradient id="irisL" cx="35%" cy="30%" r="60%">
          <stop offset="0%" stopColor="#5C3A18" />
          <stop offset="60%" stopColor="#2a1500" />
          <stop offset="100%" stopColor="#0d0700" />
        </radialGradient>
        <radialGradient id="shirtGrad" cx="50%" cy="0%" r="100%">
          <stop offset="0%" stopColor="#d8dfe8" />
          <stop offset="100%" stopColor="#b0bac8" />
        </radialGradient>
        <radialGradient id="hairGrad" cx="50%" cy="20%" r="75%">
          <stop offset="0%" stopColor="#1a1a1a" />
          <stop offset="60%" stopColor="#0a0a0a" />
          <stop offset="100%" stopColor="#000000" />
        </radialGradient>
        <radialGradient id="hairSheen" cx="40%" cy="15%" r="50%">
          <stop offset="0%" stopColor="#3a3a4a" stopOpacity="0.8" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0" />
        </radialGradient>
        <filter id="faceGlow" x="-10%" y="-10%" width="120%" height="120%">
          <feDropShadow dx="0" dy="6" stdDeviation="10" floodColor="#000" floodOpacity="0.45" />
        </filter>
        <filter id="hairSoft">
          <feGaussianBlur stdDeviation="0.5" />
        </filter>
        <filter id="glassBlur">
          <feGaussianBlur stdDeviation="0.3" />
        </filter>
        <filter id="glowLime">
          <feGaussianBlur stdDeviation="3" result="b" />
          <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
        <clipPath id="faceClip">
          <ellipse cx="160" cy="182" rx="74" ry="88" />
        </clipPath>
      </defs>

      <ellipse cx="160" cy="385" rx="90" ry="14" fill="#000" opacity="0.25" />

      <rect x="45" y="295" width="230" height="120" rx="22" fill="url(#shirtGrad)" filter="url(#faceGlow)" />
      <line x1="155" y1="295" x2="155" y2="415" stroke="#c0cad8" strokeWidth="1.2" opacity="0.6" />
      <line x1="162" y1="295" x2="162" y2="415" stroke="#c0cad8" strokeWidth="1.2" opacity="0.6" />
      <line x1="169" y1="295" x2="169" y2="415" stroke="#c0cad8" strokeWidth="1.2" opacity="0.6" />
      <line x1="148" y1="295" x2="148" y2="415" stroke="#c0cad8" strokeWidth="1.2" opacity="0.6" />
      <line x1="141" y1="295" x2="141" y2="415" stroke="#c0cad8" strokeWidth="1.2" opacity="0.6" />
      <line x1="134" y1="295" x2="134" y2="415" stroke="#c0cad8" strokeWidth="1.2" opacity="0.6" />
      <line x1="176" y1="295" x2="176" y2="415" stroke="#c0cad8" strokeWidth="1.2" opacity="0.6" />
      <line x1="183" y1="295" x2="183" y2="415" stroke="#c0cad8" strokeWidth="1.2" opacity="0.6" />

      <rect x="50" y="295" width="25" height="32" rx="4" fill="#c8d2de" />
      <path d="M57 305 Q62 302 68 305" stroke="#a0aaba" strokeWidth="1.5" fill="none" />

      <path d="M178 338 L195 355 L192 370 L185 375 L178 370 L175 355 Z" fill="#1a1a1a" rx="3" />
      <path d="M178 338 L195 355" stroke="#333" strokeWidth="5" strokeLinecap="round" />
      <ellipse cx="183" cy="348" rx="9" ry="13" fill="none" stroke="#222" strokeWidth="4" />
      <ellipse cx="183" cy="348" rx="7" ry="11" fill="rgba(200,241,53,0.08)" stroke="none" />
      <path d="M174 335 L196 335" stroke="#111" strokeWidth="4" strokeLinecap="round" />
      <ellipse cx="183" cy="368" rx="9" ry="12" fill="none" stroke="#222" strokeWidth="4" />
      <ellipse cx="183" cy="368" rx="7" ry="10" fill="rgba(200,241,53,0.06)" stroke="none" />

      <ellipse cx="160" cy="182" rx="74" ry="88" fill="url(#skinGrad)" filter="url(#faceGlow)" />
      <ellipse cx="148" cy="210" rx="12" ry="8" fill="#b87050" opacity="0.25" />
      <ellipse cx="172" cy="210" rx="12" ry="8" fill="#b87050" opacity="0.25" />

      <path d="M86 148 Q88 88 160 75 Q232 88 234 148 Q224 95 200 88 Q180 82 160 81 Q140 82 120 88 Q96 95 86 148Z" fill="url(#hairGrad)" />
      <path d="M88 100 Q82 125 86 155 Q90 120 96 105Z" fill="url(#hairGrad)" />
      <path d="M232 100 Q238 125 234 155 Q230 120 224 105Z" fill="url(#hairGrad)" />

      <path d="M115 78 Q130 60 160 56 Q185 58 200 72" fill="none" stroke="#1a1a1a" strokeWidth="18" strokeLinecap="round" />
      <path d="M120 72 Q140 52 165 50 Q188 52 204 66" fill="none" stroke="#111" strokeWidth="14" strokeLinecap="round" />
      <path d="M108 82 Q122 68 138 62" fill="none" stroke="#0d0d0d" strokeWidth="10" strokeLinecap="round" />
      <path d="M130 60 Q148 44 168 42 Q188 44 202 58" fill="none" stroke="#1a1a1a" strokeWidth="8" strokeLinecap="round" />
      <path d="M122 70 Q135 58 150 53" fill="none" stroke="#2a2a2a" strokeWidth="6" strokeLinecap="round" />
      <path d="M160 56 Q178 48 196 58" fill="none" stroke="#222" strokeWidth="7" strokeLinecap="round" />
      <path d="M140 58 Q158 50 178 54" fill="none" stroke="#333" strokeWidth="5" strokeLinecap="round" />

      <ellipse cx="145" cy="68" rx="18" ry="6" fill="url(#hairSheen)" transform="rotate(-20 145 68)" />
      <ellipse cx="175" cy="60" rx="20" ry="5" fill="url(#hairSheen)" transform="rotate(-10 175 60)" />

      <ellipse cx="127" cy="180" rx="23" ry="18" fill="url(#eyeWhiteL)" />
      <ellipse cx="193" cy="180" rx="23" ry="18" fill="url(#eyeWhiteL)" />

      <ellipse cx="128" cy="181" rx="13" ry="13" fill="url(#irisL)" />
      <ellipse cx="194" cy="181" rx="13" ry="13" fill="url(#irisL)" />

      <circle cx="129" cy="182" r="7.5" fill="#0d0700" />
      <circle cx="195" cy="182" r="7.5" fill="#0d0700" />

      <circle cx="133" cy="178" r="3.5" fill="white" opacity="0.85" />
      <circle cx="199" cy="178" r="3.5" fill="white" opacity="0.85" />
      <circle cx="125" cy="183" r="1.5" fill="white" opacity="0.4" />
      <circle cx="191" cy="183" r="1.5" fill="white" opacity="0.4" />

      <path d="M106 168 Q120 160 148 165" stroke="#0d0d0d" strokeWidth="3.5" fill="none" strokeLinecap="round" />
      <path d="M106 166 Q120 158 148 163" stroke="#1a1a1a" strokeWidth="2" fill="none" strokeLinecap="round" />
      <path d="M172 165 Q200 158 214 165" stroke="#0d0d0d" strokeWidth="3.5" fill="none" strokeLinecap="round" />
      <path d="M172 163 Q200 156 214 163" stroke="#1a1a1a" strokeWidth="2" fill="none" strokeLinecap="round" />

      <ellipse cx="160" cy="212" rx="9" ry="7" fill="#A06844" />
      <path d="M154 209 Q160 215 166 209" stroke="#8a5030" strokeWidth="1.5" fill="#9a5e38" />

      <path d="M138 228 Q143 224 152 223 Q160 222 168 223 Q177 224 182 228" stroke="#5a3018" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <path d="M140 230 Q160 235 180 230" stroke="#3d1e0a" strokeWidth="2" fill="none" strokeLinecap="round" />

      <path d="M143 236 Q155 232 160 232 Q165 232 177 236" stroke="#5a3018" strokeWidth="2" fill="none" strokeLinecap="round" />

      <ellipse cx="155" cy="246" rx="6" ry="3" fill="#8a5030" opacity="0.6" />
      <ellipse cx="165" cy="246" rx="6" ry="3" fill="#8a5030" opacity="0.6" />

      <path d="M135 242 Q148 255 160 257 Q172 255 185 242 Q170 253 160 254 Q150 253 135 242Z" fill="#A06844" />
      <path d="M143 242 Q160 250 177 242" stroke="#7a4828" strokeWidth="1.5" fill="none" strokeLinecap="round" />

      <path d="M112 245 Q107 250 112 258 Q117 265 126 261" stroke="#9a7050" strokeWidth="1.5" fill="none" opacity="0.5" />
      <path d="M208 245 Q213 250 208 258 Q203 265 194 261" stroke="#9a7050" strokeWidth="1.5" fill="none" opacity="0.5" />

      <path d="M120 270 Q140 280 160 282 Q180 280 200 270 Q185 278 160 280 Q135 278 120 270Z" fill="#c8d0dc" />

      <circle cx="252" cy="155" r="5" fill="#C8F135" opacity="0.85" filter="url(#glowLime)" />
      <circle cx="68" cy="195" r="3.5" fill="#C8F135" opacity="0.6" filter="url(#glowLime)" />
      <circle cx="258" cy="205" r="3" fill="#a855f7" opacity="0.7" />
      <circle cx="62" cy="155" r="2.5" fill="#ec4899" opacity="0.5" />
    </svg>
  )
}
