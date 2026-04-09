function ProgressRing({ pct, color, label, sublabel, size = 110 }) {
  const radius = (size - 14) / 2
  const circumference = 2 * Math.PI * radius
  const offset = circumference - (pct / 100) * circumference
  const center = size / 2

  return (
    <div className="ring-wrapper">
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        <circle
          cx={center}
          cy={center}
          r={radius}
          fill="none"
          stroke="rgba(255,255,255,0.07)"
          strokeWidth="6"
        />
        <circle
          cx={center}
          cy={center}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth="6"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          transform={`rotate(-90 ${center} ${center})`}
          style={{ transition: 'stroke-dashoffset 0.6s ease', filter: `drop-shadow(0 0 6px ${color})` }}
        />
        <text x={center} y={center - 6} textAnchor="middle" fill={color} fontSize="18" fontFamily="'Space Mono', monospace" fontWeight="700">
          {label}
        </text>
        <text x={center} y={center + 12} textAnchor="middle" fill="rgba(255,255,255,0.4)" fontSize="9" fontFamily="'DM Sans', sans-serif" letterSpacing="2">
          {sublabel}
        </text>
      </svg>
    </div>
  )
}

export default ProgressRing