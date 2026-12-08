import { useId } from 'react'
import type { ArtSpec } from '../../data/products'

/**
 * Ilustrasi produk art-directed (SVG). Ganti dengan <img> foto asli kapan saja
 * melalui field `art` di src/data/products.ts.
 */
export default function ProductArt({ art, title, className = '', plinth = true, shadowLight = true, bare = false }: {
  art: ArtSpec; title: string; className?: string; plinth?: boolean; shadowLight?: boolean; bare?: boolean
}) {
  const uid = useId().replace(/:/g, '')
  if (art.photo) {
    return (
      <img src={art.photo} alt={title} loading="lazy" decoding="async"
        className={`${className} ${bare ? 'object-contain' : 'object-cover'}`} style={{ backgroundColor: art.bg }} />
    )
  }
  const g = (n: string) => `${n}-${uid}`
  const ink = art.ink ?? '#2A2622'
  const short = title.split(' ').slice(0, 2).join(' ').toUpperCase()
  const baseY = bare ? 470 : plinth ? 392 : 430

  const label = (x: number, y: number, w: number, h: number) => (
    <g>
      <rect x={x} y={y} width={w} height={h} fill={art.label} />
      <text x={x + w / 2} y={y + h * 0.36} textAnchor="middle" fontFamily="Georgia, serif" fontSize={Math.min(15, w / 5)} letterSpacing="3" fill={ink}>SABDA</text>
      <line x1={x + w * 0.3} x2={x + w * 0.7} y1={y + h * 0.5} y2={y + h * 0.5} stroke={ink} strokeOpacity=".4" strokeWidth=".8" />
      <text x={x + w / 2} y={y + h * 0.7} textAnchor="middle" fontFamily="Helvetica, Arial, sans-serif" fontSize={Math.min(7, w / 11)} letterSpacing="1.2" fill={ink} fillOpacity=".8">{short}</text>
    </g>
  )

  const glass = (x: number, y: number, w: number, h: number) => (
    <>
      <rect x={x} y={y} width={w} height={h} fill={`url(#${g('shade')})`} />
      <rect x={x + w * 0.1} y={y + 6} width={w * 0.06} height={h - 12} fill="#fff" opacity=".18" />
    </>
  )

  let vessel: JSX.Element
  switch (art.vessel) {
    case 'dropper': vessel = (
      <g>
        <rect x="160" y={baseY - 170} width="80" height="170" rx="10" fill={art.body} />
        {glass(160, baseY - 170, 80, 170)}
        <rect x="178" y={baseY - 196} width="44" height="28" fill={art.cap} />
        <path d={`M186 ${baseY - 196} Q186 ${baseY - 250} 200 ${baseY - 252} Q214 ${baseY - 250} 214 ${baseY - 196} Z`} fill={art.cap} />
        {label(168, baseY - 120, 64, 70)}
      </g>); break
    case 'pump': vessel = (
      <g>
        <rect x="150" y={baseY - 200} width="100" height="200" rx="14" fill={art.body} />
        {glass(150, baseY - 200, 100, 200)}
        <rect x="184" y={baseY - 222} width="32" height="22" fill={art.cap} />
        <rect x="192" y={baseY - 248} width="16" height="28" fill={art.cap} />
        <path d={`M192 ${baseY - 248} h52 v10 h-44 v-2 z`} fill={art.cap} />
        {label(162, baseY - 140, 76, 84)}
      </g>); break
    case 'bottle': vessel = (
      <g>
        <path d={`M155 ${baseY} V${baseY - 150} Q155 ${baseY - 180} 185 ${baseY - 186} V${baseY - 206} H215 V${baseY - 186} Q245 ${baseY - 180} 245 ${baseY - 150} V${baseY} Z`} fill={art.body} />
        {glass(155, baseY - 160, 90, 160)}
        <rect x="180" y={baseY - 240} width="40" height="38" fill={art.cap} />
        {label(166, baseY - 118, 68, 76)}
      </g>); break
    case 'jar': vessel = (
      <g>
        <rect x="130" y={baseY - 100} width="140" height="100" rx="12" fill={art.body} />
        {glass(130, baseY - 100, 140, 100)}
        <rect x="126" y={baseY - 132} width="148" height="36" rx="5" fill={art.cap} />
        <rect x="126" y={baseY - 132} width="148" height="5" fill="#fff" opacity=".12" />
        {label(160, baseY - 82, 80, 62)}
      </g>); break
    case 'tube': vessel = (
      <g transform={`rotate(-6 200 ${baseY})`}>
        <path d={`M165 ${baseY - 230} H235 L228 ${baseY - 40} H172 Z`} fill={art.body} />
        <rect x="160" y={baseY - 238} width="80" height="10" fill={art.body} />
        {glass(166, baseY - 228, 68, 188)}
        <rect x="176" y={baseY - 40} width="48" height="40" rx="4" fill={art.cap} />
        {label(176, baseY - 180, 48, 90)}
      </g>); break
    case 'bar': vessel = (
      <g>
        <rect x="120" y={baseY - 56} width="160" height="56" rx="10" fill={art.body} />
        <rect x="120" y={baseY - 56} width="160" height="14" rx="8" fill="#fff" opacity=".08" />
        {Array.from({ length: 40 }).map((_, i) => (
          <circle key={i} cx={128 + ((i * 37) % 146)} cy={baseY - 48 + ((i * 13) % 44)} r={((i * 7) % 3) * 0.6 + 0.5} fill={art.label} opacity=".35" />
        ))}
        <text x="200" y={baseY - 22} textAnchor="middle" fontFamily="Georgia, serif" fontSize="14" letterSpacing="4" fill={art.label} opacity=".7">SABDA</text>
        <rect x="150" y={baseY - 120} width="100" height="58" fill={art.label} opacity=".9" transform={`rotate(8 200 ${baseY - 90})`} />
        <text x="200" y={baseY - 86} textAnchor="middle" fontFamily="Georgia, serif" fontSize="11" letterSpacing="3" fill={ink} transform={`rotate(8 200 ${baseY - 90})`}>SABDA</text>
      </g>); break
    default: vessel = (
      <g>
        <path d={`M140 ${baseY - 120} H260 L252 ${baseY} H148 Z`} fill={art.body} />
        <path d={`M140 ${baseY - 120} H260 L252 ${baseY} H148 Z`} fill={`url(#${g('shade')})`} />
        <ellipse cx="200" cy={baseY - 120} rx="60" ry="9" fill={art.cap} />
        <ellipse cx="200" cy={baseY - 119} rx="52" ry="6" fill="#E9DFCF" />
        <line x1="200" y1={baseY - 120} x2="200" y2={baseY - 134} stroke="#2A2622" strokeWidth="2" />
        {Array.from({ length: 60 }).map((_, i) => (
          <circle key={i} cx={150 + ((i * 29) % 100)} cy={baseY - 108 + ((i * 17) % 100)} r=".7" fill="#000" opacity=".15" />
        ))}
        <rect x="170" y={baseY - 76} width="60" height="34" fill={art.label} />
        <text x="200" y={baseY - 55} textAnchor="middle" fontFamily="Georgia, serif" fontSize="10" letterSpacing="3" fill="#2A2622">SABDA</text>
      </g>)
  }

  return (
    <svg viewBox="0 0 400 500" className={className} role="img" aria-label={title} preserveAspectRatio={bare ? "xMidYMax meet" : "xMidYMid slice"}>
      <defs>
        <radialGradient id={g('light')} cx="30%" cy="20%" r="90%">
          <stop offset="0" stopColor="#fff" stopOpacity=".45" />
          <stop offset="1" stopColor="#000" stopOpacity=".08" />
        </radialGradient>
        <linearGradient id={g('shade')} x1="0" x2="1">
          <stop offset="0" stopColor="#fff" stopOpacity=".16" />
          <stop offset=".45" stopColor="#fff" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity=".28" />
        </linearGradient>
        <filter id={g('blur')}><feGaussianBlur stdDeviation="10" /></filter>
        <filter id={g('grain')}><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" stitchTiles="stitch" /><feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 .06 0" /></filter>
      </defs>
      {!bare && <rect width="400" height="500" fill={art.bg} />}
      {!bare && <rect width="400" height="500" fill={`url(#${g('light')})`} />}
      {shadowLight && !bare && (
        <g opacity=".07" filter={`url(#${g('blur')})`}>
          <path d="M260 -20 L420 -20 L420 180 Z" fill="#000" />
          <path d="M300 -20 L330 -20 L120 520 L90 520 Z" fill="#000" />
          <path d="M380 -20 L410 -20 L200 520 L170 520 Z" fill="#000" />
        </g>
      )}
      {plinth && !bare && (
        <g>
          <rect x="70" y={baseY} width="260" height="140" fill="#000" opacity=".06" />
          <rect x="70" y={baseY} width="260" height="3" fill="#fff" opacity=".35" />
        </g>
      )}
      <ellipse cx="225" cy={baseY + 2} rx="95" ry="10" fill="#000" opacity=".22" filter={`url(#${g('blur')})`} />
      {vessel}
      {!bare && <rect width="400" height="500" filter={`url(#${g('grain')})`} />}
    </svg>
  )
}
