// A small drawing for each game, on its box color.
import type { ReactNode } from 'react'

const ART: Record<string, ReactNode> = {
  balderdash: (
    <>
      {[34, 56, 78].map((y, i) => (
        <g key={y}>
          <rect x="60" y={y} width="120" height="15" rx="3" fill="#fff" opacity={i === 1 ? 1 : 0.35} />
          <circle cx="44" cy={y + 7.5} r="6" fill="none" stroke="#fff" strokeWidth="2.5" />
        </g>
      ))}
      <circle cx="44" cy="63.5" r="3" fill="#ffd54a" />
      <path d="M68 63.5h62M138 63.5h30" stroke="#5b4bc4" strokeWidth="3" strokeLinecap="round" />
    </>
  ),
  'line-drawing': (
    <g fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round">
      <path d="M36 30 78 96M58 22 32 74M182 28l24 60M168 100l36-18M150 22l30 12M40 100l28 4" opacity=".35" />
      <path d="M88 92V58l32-26 32 26v34zM112 92V72h16v20" stroke="#ffd54a" strokeWidth="4" strokeLinejoin="round" />
    </g>
  ),
  'letter-rip': (
    <>
      <path d="M52 20h136v72H52z" fill="#ffd94f" />
      <path d="M86 92v18M120 92v18M154 92v18" stroke="#143539" strokeWidth="2" />
      <g fill="#ffd94f">
        <path d="M54 92h31v18H54zM155 92h31v18h-31z" />
        <path d="M89 97h30v18H89z" transform="rotate(14 104 106)" />
      </g>
      <g fontFamily="inherit" fontWeight="800" textAnchor="middle" fill="#1f1a12">
        <text x="120" y="66" fontSize="34">A–Z</text>
        <g fontSize="13">
          <text x="70" y="106">R</text>
          <text x="104" y="111" transform="rotate(14 104 106)" fill="#d6361c">I</text>
          <text x="170" y="106">P</text>
        </g>
      </g>
    </>
  ),
  'last-ball': (
    <>
      {[[58, 42, 2], [120, 42, 1], [182, 62, 0]].map(([x, y, balls], i) => (
        <g key={x} transform={i === 2 ? `rotate(16 ${x} ${y})` : undefined}>
          {balls > 0 && <circle cx={x - (balls > 1 ? 9 : 0)} cy={y - 4} r="10" fill="#ffd54a" />}
          {balls > 1 && <circle cx={x + 10} cy={y - 3} r="10" fill="#8fe3ff" />}
          <path d={`M${x - 24} ${y}h48l-8 34h-32z`} fill="#fff" />
          <path d={`M${x - 20} ${y + 12}h40M${x - 17} ${y + 23}h34`} stroke="#a3402a" strokeWidth="2.5" opacity=".45" />
        </g>
      ))}
      <path d="M182 10v24M174 27l8 8 8-8" fill="none" stroke="#ffd54a" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  monikers: (
    <>
      <g fill="#fff">
        <rect x="84" y="22" width="26" height="34" rx="3" transform="rotate(-18 97 39)" />
        <rect x="108" y="16" width="26" height="36" rx="3" transform="rotate(4 121 34)" opacity=".85" />
        <rect x="132" y="24" width="26" height="34" rx="3" transform="rotate(22 145 41)" />
      </g>
      <path d="M66 56h108c0 34-22 52-54 52S66 90 66 56z" fill="#3a2508" />
      <path d="M62 56h116" stroke="#ffd54a" strokeWidth="6" strokeLinecap="round" />
    </>
  ),
  'arrow-bluff': (
    <g fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
      <g transform="rotate(-10 76 62)">
        <rect x="52" y="28" width="48" height="66" rx="6" fill="#1e90e0" strokeWidth="2.5" />
        <path d="M88 61H64M72 52l-9 9 9 9" />
      </g>
      <g transform="rotate(10 164 62)">
        <rect x="140" y="28" width="48" height="66" rx="6" fill="#e02048" strokeWidth="2.5" />
        <path d="M152 61h24M168 52l9 9-9 9" />
      </g>
      <rect x="96" y="22" width="48" height="66" rx="6" fill="#7a3cf0" strokeWidth="2.5" />
      <path d="M108 55h24M114 48l-7 7 7 7M126 48l7 7-7 7" />
    </g>
  ),
  'three-rings': (
    <g fill="#fff" fillOpacity=".14" stroke="#fff" strokeWidth="5">
      <circle cx="101" cy="48" r="30" />
      <circle cx="139" cy="48" r="30" stroke="#ffd54a" />
      <circle cx="120" cy="78" r="30" stroke="#8fe3ff" />
    </g>
  ),
  triangle: (
    <>
      <path d="M72 96 96 56 120 96zM120 96l24-40 24 40zM96 56h48L120 16z" fill="none" stroke="#fff" strokeOpacity=".4" strokeWidth="5" strokeLinejoin="round" />
      <path d="M96 56h48l-24 40z" fill="#ffd54a" fillOpacity=".3" stroke="#ffd54a" strokeWidth="6" strokeLinejoin="round" />
      {[[72, 96], [120, 96], [168, 96], [96, 56], [144, 56], [120, 16]].map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="6" fill="#fff" />
      ))}
    </>
  ),
  'ten-hats': (
    <g fontFamily="inherit" fontWeight="800" fontSize="17" textAnchor="middle">
      {[62, 120, 178].map((x, i) => (
        <g key={x}>
          <path d={`M${x - 15} 74V40q15-9 30 0v34z`} fill="#fff" />
          <rect x={x - 25} y="72" width="50" height="8" rx="4" fill="#fff" />
          <rect x={x - 15} y="64" width="30" height="6" fill="#ffd54a" />
          <text x={x} y="58" fill="#2467a8">{[7, '?', 3][i]}</text>
        </g>
      ))}
    </g>
  ),
  squares: (
    <g stroke="#6b3fa0" strokeWidth="2">
      {[[78, 18, 48, '#fff'], [126, 18, 36, '#ffd54a'], [126, 54, 12, '#8fe3ff'], [138, 54, 24, '#ff9fb8'], [78, 66, 36, '#8fe3ff'], [114, 78, 24, '#fff'], [138, 78, 24, '#ffd54a'], [114, 66, 12, '#ff9fb8'], [126, 66, 12, '#fff']].map(
        ([x, y, size, fill]) => (
          <rect key={`${x}-${y}`} x={x} y={y} width={size} height={size} fill={String(fill)} />
        ),
      )}
    </g>
  ),
  borders: (
    <>
      <g fill="#fff" fillOpacity=".12" stroke="#fff" strokeWidth="4">
        <circle cx="92" cy="60" r="38" />
        <circle cx="148" cy="60" r="38" />
      </g>
      <g fontFamily="inherit" fontWeight="800" fontSize="15" textAnchor="middle" fill="#234a20">
        {[[76, 5], [120, 9], [164, 2]].map(([x, n]) => (
          <g key={n}>
            <circle cx={x} cy="60" r="13" fill="#ffd54a" />
            <text x={x} y="65.5">{n}</text>
          </g>
        ))}
      </g>
    </>
  ),
  'pocket-turn': (
    <>
      <rect x="92" y="14" width="56" height="94" rx="9" fill="#fff" />
      <rect x="99" y="24" width="42" height="66" rx="3" fill="#0f6f8c" />
      <circle cx="120" cy="99" r="4" fill="#0f6f8c" />
      <path d="M108 48h24M108 58h16" stroke="#ffd54a" strokeWidth="5" strokeLinecap="round" />
      <g fill="none" stroke="#ffd54a" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M76 40a44 44 0 0 0 0 42M68 74l8 9 10-7" />
        <path d="M164 82a44 44 0 0 0 0-42M172 48l-8-9-10 7" />
      </g>
    </>
  ),
  blackjack: (
    <>
      <rect x="62" y="22" width="50" height="72" rx="6" fill="#fff" transform="rotate(-9 87 58)" />
      <rect x="96" y="22" width="50" height="72" rx="6" fill="#fff" transform="rotate(5 121 58)" />
      <g fontFamily="inherit" fontWeight="800" textAnchor="middle">
        <text x="76" y="52" fontSize="24" fill="#c0392b" transform="rotate(-9 87 58)">A</text>
        <text x="121" y="68" fontSize="30" fill="#1d2b24" transform="rotate(5 121 58)">10</text>
      </g>
      <path d="M176 40l-14 18 14 18M192 40l14 18-14 18" fill="none" stroke="#ffd54a" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  distance: (
    <>
      <path d="M44 20v76h156" fill="none" stroke="#fff" strokeOpacity=".5" strokeWidth="4" strokeLinecap="round" />
      <path d="M44 96C110 94 156 78 184 26" fill="none" stroke="#ffd54a" strokeWidth="6" strokeLinecap="round" />
      <circle cx="184" cy="26" r="9" fill="#fff" />
      <path d="M76 96v-6M108 96v-6M140 96v-6M172 96v-6" stroke="#fff" strokeOpacity=".5" strokeWidth="4" />
    </>
  ),
  chocolate: (
    <>
      <g fill="#c98a55" stroke="#4a2513" strokeWidth="2.5">
        {[0, 1, 2, 3].flatMap((c) => [0, 1, 2].map((r) => <rect key={`${c}-${r}`} x={56 + c * 25} y={24 + r * 25} width="25" height="25" rx="3" />))}
      </g>
      <path d="M50 82 162 42" stroke="#fff" strokeWidth="4" strokeDasharray="7 7" strokeLinecap="round" />
      <rect x="176" y="32" width="25" height="25" rx="3" fill="#ffd54a" transform="rotate(12 188 44)" />
      <path d="M188 72v18M179 81h18" stroke="#ffd54a" strokeWidth="5" strokeLinecap="round" />
    </>
  ),
  shoutlist: (
    <>
      <path d="M40 52h16l44-22v60l-44-22H40z" fill="#ffd54a" />
      <path d="M56 68l6 24h12l-5-24" fill="#ffd54a" />
      <path d="M110 46q8 14 0 28M120 38q14 22 0 44" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" />
      {[28, 46, 64, 82].map((y, i) => (
        <g key={y}>
          <rect x="146" y={y} width="56" height="12" rx="3" fill={i === 1 ? '#3ddc97' : '#fff'} opacity={i === 1 ? 1 : 0.4} />
        </g>
      ))}
    </>
  ),
  'math-drill': (
    <>
      <text x="104" y="74" fontFamily="inherit" fontWeight="800" fontSize="42" textAnchor="middle" fill="#fff">7×8</text>
      <path d="M184 24 162 64h17l-7 32 26-42h-17z" fill="#ffd54a" />
      <path d="M62 92h84" stroke="#fff" strokeOpacity=".4" strokeWidth="6" strokeLinecap="round" />
      <path d="M62 92h50" stroke="#ffd54a" strokeWidth="6" strokeLinecap="round" />
    </>
  ),
  shortcuts: (
    <g fontFamily="inherit" fontWeight="800" textAnchor="middle" fill="#1d5b4c">
      <rect x="48" y="38" width="66" height="50" rx="9" fill="#fff" fillOpacity=".5" />
      <rect x="48" y="32" width="66" height="50" rx="9" fill="#fff" />
      <text x="81" y="64" fontSize="20">Ctrl</text>
      <path d="M127 57h14M134 50v14" stroke="#fff" strokeWidth="4" strokeLinecap="round" />
      <rect x="154" y="42" width="50" height="46" rx="9" fill="#ffd54a" fillOpacity=".5" />
      <rect x="154" y="38" width="50" height="46" rx="9" fill="#ffd54a" />
      <text x="179" y="69" fontSize="24">Z</text>
    </g>
  ),
}

export default function Cover({ id }: { id: string }) {
  return (
    <svg className="cover" viewBox="0 0 240 120" aria-hidden="true">
      {ART[id]}
    </svg>
  )
}
