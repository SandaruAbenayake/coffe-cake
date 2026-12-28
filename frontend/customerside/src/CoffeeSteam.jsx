export default function CoffeeSteam() {
  return <svg className="coffee-steam" viewBox="0 0 220 360" aria-hidden="true" focusable="false" preserveAspectRatio="none">
    <defs>
      <linearGradient id="steamVeil" x1="0" y1="360" x2="0" y2="0" gradientUnits="userSpaceOnUse">
        <stop offset="0" stopColor="#e9f1f4" stopOpacity="0" />
        <stop offset=".18" stopColor="#e9f1f4" stopOpacity=".32" />
        <stop offset=".66" stopColor="#dce7ec" stopOpacity=".18" />
        <stop offset="1" stopColor="#dce7ec" stopOpacity="0" />
      </linearGradient>
      <linearGradient id="steamRibbon" x1="0" y1="350" x2="0" y2="8" gradientUnits="userSpaceOnUse">
        <stop offset="0" stopColor="#f5fbfc" stopOpacity="0" />
        <stop offset=".13" stopColor="#f5fbfc" stopOpacity=".82" />
        <stop offset=".55" stopColor="#e8f1f4" stopOpacity=".58" />
        <stop offset="1" stopColor="#d9e6eb" stopOpacity="0" />
      </linearGradient>
      <linearGradient id="steamHighlight" x1="0" y1="350" x2="0" y2="8" gradientUnits="userSpaceOnUse">
        <stop offset="0" stopColor="#ffffff" stopOpacity="0" />
        <stop offset=".16" stopColor="#ffffff" stopOpacity=".9" />
        <stop offset=".72" stopColor="#e8f2f5" stopOpacity=".54" />
        <stop offset="1" stopColor="#d8e6eb" stopOpacity="0" />
      </linearGradient>
      <filter id="steamVeilBlur" x="-35%" y="-15%" width="170%" height="130%">
        <feGaussianBlur stdDeviation="10" />
      </filter>
      <filter id="steamRibbonBlur" x="-30%" y="-15%" width="160%" height="130%">
        <feTurbulence type="fractalNoise" baseFrequency=".018 .035" numOctaves="2" seed="7" result="steamNoise" />
        <feDisplacementMap in="SourceGraphic" in2="steamNoise" scale="3" xChannelSelector="R" yChannelSelector="G" />
        <feGaussianBlur stdDeviation="4" />
      </filter>
      <filter id="steamHighlightBlur" x="-25%" y="-15%" width="150%" height="130%">
        <feGaussianBlur stdDeviation="1" />
      </filter>
    </defs>

    <g className="steam-layer steam-veils" filter="url(#steamVeilBlur)">
      <path fill="url(#steamVeil)" d="M108 348 C83 312 126 286 103 250 C79 211 111 177 91 139 C75 108 98 75 80 25 C108 65 126 101 111 143 C95 184 135 215 119 257 C107 288 139 314 128 348 Z" />
      <path fill="url(#steamVeil)" d="M112 348 C144 310 101 278 128 241 C155 203 119 169 143 126 C162 91 137 56 157 16 C131 58 119 97 133 135 C147 174 108 207 125 248 C138 280 103 312 96 348 Z" />
    </g>

    <g className="steam-layer steam-ribbons" filter="url(#steamRibbonBlur)">
      <path fill="url(#steamRibbon)" d="M106 350 C91 321 119 301 111 274 C103 247 75 235 91 204 C107 174 143 169 137 136 C132 109 105 90 119 58 C128 38 144 24 151 7 C140 38 143 61 157 84 C177 118 148 145 132 163 C113 184 116 203 135 224 C157 248 143 274 128 291 C112 309 123 329 129 350 Z" />
      <path fill="url(#steamRibbon)" d="M113 350 C124 322 103 303 116 279 C130 253 160 241 148 212 C136 183 98 174 108 143 C117 115 148 101 137 72 C130 51 113 33 111 8 C121 36 139 48 151 70 C171 105 147 126 129 144 C111 162 116 181 137 197 C166 220 157 246 136 265 C117 283 130 303 140 323 C147 337 139 346 136 350 Z" />
      <path fill="url(#steamRibbon)" d="M107 350 C102 324 83 307 94 282 C105 257 133 246 121 219 C110 194 80 180 91 151 C101 123 130 112 123 82 C118 61 99 43 101 19 C106 43 124 58 136 78 C156 111 132 132 115 151 C97 170 101 187 119 207 C143 233 136 257 117 276 C102 291 119 311 125 332 C128 340 125 347 123 350 Z" />
    </g>

    <g className="steam-layer steam-highlights" filter="url(#steamHighlightBlur)" fill="none" stroke="url(#steamHighlight)" strokeLinecap="round">
      <path strokeWidth="1.3" d="M109 348 C95 310 128 291 113 258 C99 228 83 218 99 190 C117 160 145 153 135 120 C128 97 111 82 121 57 C129 38 143 25 149 10" />
      <path strokeWidth="1" d="M113 348 C131 316 105 291 122 263 C140 234 157 226 146 202 C134 176 105 166 114 141 C125 113 150 99 139 73 C132 55 116 35 113 13" />
      <path strokeWidth=".8" d="M106 348 C104 320 89 302 99 278 C111 251 132 240 121 215 C112 194 89 180 96 157 C104 131 130 119 123 91 C118 70 103 51 104 29" />
      <path strokeWidth=".7" d="M115 345 C125 321 114 302 128 280 C143 257 157 244 151 225 C146 209 128 199 131 181 C135 159 154 148 151 126" />
    </g>
  </svg>;
}
