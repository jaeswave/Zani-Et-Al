import React from 'react'

export default function ZanisLogo({ size = 'md', light = false, className = '' }) {
  const sizes = {
    sm: 80,
    md: 110,
    lg: 160,
    xl: 220,
  }
  const w = sizes[size] || sizes.md

  // The real Zani's logo has a black background
  // On dark backgrounds we show it as-is; on light we add a subtle container
  return (
    <img
      src="/zanis-logo.png"
      alt="Zani's Et Al"
      className={className}
      style={{
        width: w,
        height: 'auto',
        // If on a light background, add a small dark pill behind it so it stays visible
        ...(light ? {} : {}),
      }}
    />
  )
}
