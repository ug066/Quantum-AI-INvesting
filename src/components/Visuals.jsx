/* Static SVG illustrations for Quantum AI Investing. Light theme, no animation. */

export function HeroDashboard() {
  return (
    <svg viewBox="0 0 560 430" role="img" aria-label="Quantum AI Investing market dashboard preview">
      <defs>
        <linearGradient id="chartFill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0063ff" stopOpacity="0.25" />
          <stop offset="100%" stopColor="#0063ff" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* soft blue backdrops */}
      <rect x="28" y="36" width="504" height="340" rx="20" fill="rgba(0, 99, 255, 0.1)" />
      <rect x="14" y="22" width="504" height="340" rx="20" fill="rgba(0, 99, 255, 0.18)" />

      {/* main card */}
      <rect x="0" y="8" width="504" height="340" rx="20" fill="#ffffff" stroke="#e4e7ee" />

      {/* card header */}
      <circle cx="32" cy="44" r="6" fill="#e4e7ee" />
      <circle cx="50" cy="44" r="6" fill="#e4e7ee" />
      <circle cx="68" cy="44" r="6" fill="#e4e7ee" />
      <rect x="100" y="38" width="110" height="12" rx="6" fill="#1f2430" />
      <rect x="360" y="36" width="112" height="24" rx="12" fill="#eef4ff" />
      <rect x="378" y="45" width="76" height="7" rx="3.5" fill="#0063ff" />

      {/* chart area */}
      <rect x="30" y="84" width="304" height="180" rx="12" fill="#fafbfc" stroke="#eef0f4" />
      <line x1="52" y1="120" x2="312" y2="120" stroke="#eef0f4" />
      <line x1="52" y1="152" x2="312" y2="152" stroke="#eef0f4" />
      <line x1="52" y1="184" x2="312" y2="184" stroke="#eef0f4" />
      <line x1="52" y1="216" x2="312" y2="216" stroke="#eef0f4" />

      <path
        d="M52 226 L84 208 L116 214 L148 186 L180 194 L212 158 L244 168 L276 132 L308 142 L308 232 L52 232 Z"
        fill="url(#chartFill)"
      />
      <polyline
        points="52,226 84,208 116,214 148,186 180,194 212,158 244,168 276,132 308,142"
        fill="none"
        stroke="#0063ff"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <polyline
        points="308,142 328,122 348,128"
        fill="none"
        stroke="#00a5ff"
        strokeWidth="3"
        strokeLinecap="round"
        strokeDasharray="6 7"
      />
      <circle cx="308" cy="142" r="5.5" fill="#0063ff" stroke="#ffffff" strokeWidth="2.5" />
      <circle cx="348" cy="128" r="5.5" fill="#00a5ff" stroke="#ffffff" strokeWidth="2.5" />

      {/* right stat tiles */}
      <rect x="358" y="84" width="116" height="54" rx="10" fill="#f8f8f8" stroke="#eef0f4" />
      <rect x="372" y="98" width="40" height="7" rx="3.5" fill="#5d6c7b" />
      <rect x="372" y="114" width="64" height="11" rx="5.5" fill="#0063ff" />

      <rect x="358" y="150" width="116" height="54" rx="10" fill="#f8f8f8" stroke="#eef0f4" />
      <rect x="372" y="164" width="48" height="7" rx="3.5" fill="#5d6c7b" />
      <rect x="372" y="180" width="52" height="11" rx="5.5" fill="#0091d9" />

      <rect x="358" y="216" width="116" height="54" rx="10" fill="#f8f8f8" stroke="#eef0f4" />
      <rect x="372" y="230" width="36" height="7" rx="3.5" fill="#5d6c7b" />
      <rect x="372" y="246" width="70" height="11" rx="5.5" fill="#16a34a" />

      {/* floating badge: pattern found */}
      <g>
        <rect x="366" y="304" width="146" height="52" rx="12" fill="#ffffff" stroke="#e4e7ee" />
        <rect x="380" y="318" width="26" height="26" rx="8" fill="#eef4ff" />
        <rect x="386" y="324" width="7" height="7" rx="1.5" fill="#0063ff" />
        <rect x="396" y="324" width="7" height="7" rx="1.5" fill="#0063ff" />
        <rect x="386" y="334" width="7" height="7" rx="1.5" fill="#0063ff" />
        <rect x="396" y="334" width="7" height="7" rx="1.5" fill="#00a5ff" />
        <rect x="416" y="322" width="62" height="7" rx="3.5" fill="#1f2430" />
        <rect x="416" y="335" width="46" height="6" rx="3" fill="#5d6c7b" />
      </g>

      {/* floating badge: risk flag */}
      <g>
        <rect x="18" y="308" width="132" height="52" rx="12" fill="#ffffff" stroke="#e4e7ee" />
        <rect x="32" y="322" width="26" height="26" rx="8" fill="#fff4e5" />
        <path d="M45 328l5.5 9.5a1 1 0 0 1-.86 1.5h-9.28a1 1 0 0 1-.86-1.5L45 328z" fill="#d97706" />
        <rect x="46.5" y="333" width="1.8" height="3" rx="0.9" fill="#ffffff" />
        <circle cx="47.4" cy="339" r="0.9" fill="#ffffff" />
        <rect x="68" y="326" width="52" height="7" rx="3.5" fill="#1f2430" />
        <rect x="68" y="339" width="40" height="6" rx="3" fill="#5d6c7b" />
      </g>
    </svg>
  );
}

export function InsightsStack() {
  return (
    <svg viewBox="0 0 520 430" role="img" aria-label="Plain language research cards stacked together">
      {/* back card */}
      <g>
        <rect x="118" y="34" width="300" height="112" rx="14" fill="#ffffff" stroke="#e4e7ee" />
        <circle cx="146" cy="62" r="7" fill="#d7e4ff" />
        <rect x="164" y="56" width="120" height="9" rx="4.5" fill="#5d6c7b" />
        <rect x="146" y="80" width="240" height="7" rx="3.5" fill="#c6cdd9" />
        <rect x="146" y="96" width="196" height="7" rx="3.5" fill="#c6cdd9" />
        <rect x="146" y="112" width="220" height="7" rx="3.5" fill="#c6cdd9" />
      </g>

      {/* middle card with mini chart */}
      <g>
        <rect x="88" y="158" width="320" height="122" rx="14" fill="#ffffff" stroke="#e4e7ee" />
        <rect x="116" y="182" width="26" height="26" rx="8" fill="#eef4ff" />
        <polyline points="120,198 126,191 132,196 138,188" fill="none" stroke="#0063ff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="154" y="180" width="110" height="9" rx="4.5" fill="#1f2430" />
        <rect x="154" y="198" width="150" height="7" rx="3.5" fill="#c6cdd9" />
        <polyline
          points="116,266 152,252 188,258 224,238 260,246 296,224 332,232 368,214"
          fill="none"
          stroke="#00a5ff"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>

      {/* front card */}
      <g>
        <rect x="40" y="286" width="340" height="124" rx="16" fill="#ffffff" stroke="#d7e4ff" strokeWidth="1.5" />
        <rect x="40" y="286" width="340" height="44" rx="16" fill="#eef4ff" />
        <rect x="40" y="312" width="340" height="18" fill="#eef4ff" />
        <rect x="66" y="300" width="120" height="10" rx="5" fill="#0063ff" />
        <rect x="66" y="326" width="220" height="7" rx="3.5" fill="#c6cdd9" />
        <rect x="66" y="344" width="180" height="7" rx="3.5" fill="#c6cdd9" />
        <rect x="66" y="362" width="200" height="7" rx="3.5" fill="#c6cdd9" />
        <circle cx="348" cy="262" r="20" fill="#16a34a" stroke="#ffffff" strokeWidth="4" />
        <path d="M339.5 262.5l6 6 11-12" fill="none" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      </g>

      {/* floating chip */}
      <g>
        <rect x="330" y="66" width="150" height="40" rx="20" fill="#ffffff" stroke="#e4e7ee" />
        <rect x="346" y="80" width="12" height="12" rx="3" fill="#0063ff" />
        <rect x="364" y="80" width="60" height="7" rx="3.5" fill="#1f2430" />
        <rect x="364" y="93" width="44" height="6" rx="3" fill="#5d6c7b" />
      </g>
    </svg>
  );
}

export function QuantumOrbit({ tone = 'blue' }) {
  const black = tone === 'black';
  const line = black ? 'rgba(0, 0, 0, 0.12)' : 'rgba(0, 99, 255, 0.16)';
  const ringOuter = black ? 'rgba(0, 0, 0, 0.1)' : 'rgba(0, 99, 255, 0.1)';
  const ringInner = black ? 'rgba(0, 0, 0, 0.18)' : 'rgba(0, 99, 255, 0.2)';
  const discFill = black ? 'rgba(0, 0, 0, 0.04)' : 'rgba(0, 99, 255, 0.05)';
  const nodeFill = '#ffffff';
  const nodeStroke = black ? '#000000' : '#0063ff';
  const nodeStroke2 = black ? '#000000' : '#00a5ff';
  const nodeText = black ? '#000000' : '#0063ff';
  const nodeText2 = black ? '#000000' : '#0091d9';
  const label = black ? '#333333' : '#666666';

  return (
    <svg viewBox="0 0 520 430" role="img" aria-label="Quantum style network of market data points">
      {/* connections */}
      <g stroke={line} strokeWidth="2">
        <line x1="104" y1="140" x2="210" y2="196" />
        <line x1="420" y1="128" x2="312" y2="192" />
        <line x1="104" y1="306" x2="212" y2="248" />
        <line x1="424" y1="312" x2="314" y2="250" />
        <line x1="262" y1="78" x2="260" y2="150" />
        <line x1="262" y1="366" x2="260" y2="290" />
      </g>

      {/* outer ring */}
      <circle cx="260" cy="218" r="128" fill="none" stroke={ringOuter} strokeWidth="2" />
      <circle cx="260" cy="218" r="92" fill={discFill} />
      <circle cx="260" cy="218" r="92" fill="none" stroke={ringInner} strokeWidth="2" />

      {/* orbit */}
      <ellipse cx="260" cy="218" rx="118" ry="46" fill="none" stroke={black ? '#000000' : '#00a6fe'} strokeWidth="3" transform="rotate(-24 260 218)" />
      <circle cx="352" cy="172" r="9" fill={black ? '#000000' : '#00a5ff'} stroke="#ffffff" strokeWidth="3.5" />

      {/* core */}
      <circle cx="260" cy="218" r="34" fill={black ? '#000000' : '#0063ff'} />
      <circle cx="260" cy="218" r="13" fill="#ffffff" />

      {/* nodes */}
      <g>
        <circle cx="104" cy="140" r="14" fill={nodeFill} stroke={nodeStroke} strokeWidth="2" />
        <text x="104" y="145" textAnchor="middle" fontSize="13" fill={nodeText}>01</text>
      </g>
      <g>
        <circle cx="420" cy="128" r="14" fill={nodeFill} stroke={nodeStroke} strokeWidth="2" />
        <text x="420" y="133" textAnchor="middle" fontSize="13" fill={nodeText}>02</text>
      </g>
      <g>
        <circle cx="262" cy="78" r="14" fill={nodeFill} stroke={nodeStroke2} strokeWidth="2" />
        <text x="262" y="83" textAnchor="middle" fontSize="13" fill={nodeText2}>03</text>
      </g>
      <g>
        <circle cx="104" cy="306" r="14" fill={nodeFill} stroke={nodeStroke} strokeWidth="2" />
        <text x="104" y="311" textAnchor="middle" fontSize="13" fill={nodeText}>04</text>
      </g>
      <g>
        <circle cx="424" cy="312" r="14" fill={nodeFill} stroke={nodeStroke} strokeWidth="2" />
        <text x="424" y="317" textAnchor="middle" fontSize="13" fill={nodeText}>05</text>
      </g>
      <g>
        <circle cx="262" cy="366" r="14" fill={nodeFill} stroke={nodeStroke2} strokeWidth="2" />
        <text x="262" y="371" textAnchor="middle" fontSize="13" fill={nodeText2}>06</text>
      </g>

      {/* labels */}
      <g fontSize="12.5" fontWeight="400" fill={label} fontFamily="Poppins, sans-serif">
        <text x="58" y="122">Data</text>
        <text x="432" y="110">Patterns</text>
        <text x="278" y="60">Trends</text>
        <text x="52" y="292">Signals</text>
        <text x="432" y="296">Risk</text>
        <text x="290" y="386">Insights</text>
      </g>
    </svg>
  );
}

export function AustraliaMap() {
  return (
    <svg viewBox="0 0 520 440" role="img" aria-label="Map of Australia with major cities highlighted">
      {/* mainland */}
      <path
        d="M110 300
           C95 250 115 215 130 205
           C155 185 185 160 205 140
           C235 125 260 120 280 125
           C300 130 310 145 305 165
           C300 185 315 195 340 185
           C365 175 390 150 420 115
           C435 95 445 95 450 110
           C452 130 442 150 440 170
           C445 200 455 225 462 250
           C470 275 485 295 480 310
           C478 330 490 340 475 355
           C462 368 450 375 445 380
           C420 388 380 392 350 388
           C310 383 280 380 260 372
           C240 388 220 395 205 390
           C190 384 175 372 160 355
           C145 338 125 325 110 300 Z"
        fill="rgba(0, 99, 255, 0.06)"
        stroke="rgba(0, 99, 255, 0.45)"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />

      {/* tasmania */}
      <path
        d="M438 402 C448 396 468 396 475 404 C479 409 472 416 460 418 C448 419 434 412 438 402 Z"
        fill="rgba(0, 99, 255, 0.06)"
        stroke="rgba(0, 99, 255, 0.45)"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />

      {/* city dots */}
      <g fill="#0063ff" stroke="#ffffff" strokeWidth="2.5">
        <circle cx="115" cy="298" r="5.5" />
        <circle cx="278" cy="128" r="5.5" />
        <circle cx="472" cy="268" r="5.5" />
        <circle cx="488" cy="322" r="5.5" />
        <circle cx="452" cy="362" r="5.5" />
        <circle cx="330" cy="345" r="5.5" />
        <circle cx="455" cy="405" r="4.5" />
      </g>

      {/* city labels */}
      <g fontSize="12.5" fontWeight="400" fill="#333333" fontFamily="Poppins, sans-serif">
        <text x="66" y="303">Perth</text>
        <text x="288" y="133">Darwin</text>
        <text x="424" y="256">Brisbane</text>
        <text x="452" y="330">Sydney</text>
        <text x="402" y="364">Melbourne</text>
        <text x="300" y="333">Adelaide</text>
        <text x="404" y="408">Hobart</text>
      </g>

      {/* compass */}
      <g>
        <circle cx="66" cy="72" r="30" fill="#ffffff" stroke="#e4e7ee" />
        <path d="M66 50 L74 72 L66 94 L58 72 Z" fill="#0063ff" opacity="0.22" />
        <path d="M66 50 L74 72 L66 94 L58 72 Z" fill="none" stroke="#0063ff" strokeWidth="1.6" />
        <path d="M66 94 L66 50 M58 72 L74 72" stroke="#0063ff" strokeWidth="1" opacity="0.5" />
        <circle cx="66" cy="72" r="3" fill="#0063ff" />
      </g>

      {/* chip */}
      <g>
        <rect x="330" y="52" width="150" height="40" rx="20" fill="#ffffff" stroke="#e4e7ee" />
        <rect x="348" y="66" width="12" height="12" rx="3" fill="#00a5ff" />
        <rect x="366" y="66" width="66" height="7" rx="3.5" fill="#1f2430" />
        <rect x="366" y="79" width="50" height="6" rx="3" fill="#5d6c7b" />
      </g>
    </svg>
  );
}
