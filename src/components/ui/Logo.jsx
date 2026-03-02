import React from 'react'

// Zani's Et Al logo — Bebas Neue wordmark with a geometric coral accent
export default function ZanisLogo({ size = 'md', light = false, className = '' }) {
  const sizes = {
    sm: { text: 22, sub: 9, gap: 6 },
    md: { text: 30, sub: 11, gap: 8 },
    lg: { text: 48, sub: 14, gap: 10 },
    xl: { text: 72, sub: 18, gap: 14 },
  }
  const s = sizes[size] || sizes.md
  const color = light ? '#fafafa' : '#0a0a0a'
  const totalW = s.text * 5.2
  const totalH = s.text + s.gap + s.sub + 4

  return (
    <svg
      width={totalW}
      height={totalH}
      viewBox={`0 0 ${totalW} ${totalH}`}
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Zani's Et Al"
    >
      {/* Coral accent dot — the "mark" */}
      <circle cx={totalW - 4} cy={4} r={4} fill="#e8522a" />
      
      {/* Main wordmark: ZANI'S */}
      <text
        x="0"
        y={s.text * 0.88}
        fontFamily='"Bebas Neue", Impact, sans-serif'
        fontSize={s.text}
        fill={color}
        letterSpacing={s.text * 0.04}
        fontWeight="400"
      >
        ZANI'S
      </text>

      {/* Sub text: ET AL */}
      <text
        x="2"
        y={s.text + s.gap + s.sub}
        fontFamily='"DM Sans", Helvetica Neue, sans-serif'
        fontSize={s.sub}
        fill={color}
        letterSpacing={s.sub * 0.28}
        fontWeight="500"
        opacity="0.7"
      >
        ET AL
      </text>

      {/* Coral underline accent */}
      <rect
        x="2"
        y={s.text + s.gap / 2}
        width={s.text * 1.5}
        height="1.5"
        fill="#e8522a"
        opacity="0.85"
      />
    </svg>
  )
}
