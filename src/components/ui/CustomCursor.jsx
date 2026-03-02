import React, { useEffect, useRef } from 'react'

export default function CustomCursor() {
  const dotRef = useRef(null)
  const ringRef = useRef(null)

  useEffect(() => {
    // Only on desktop
    if (window.matchMedia('(hover: none)').matches) return

    let mouseX = 0, mouseY = 0
    let ringX = 0, ringY = 0
    let raf

    const move = (e) => {
      mouseX = e.clientX
      mouseY = e.clientY
    }

    const hover = () => {
      ringRef.current?.classList.add('scale-150', 'border-coral-500')
    }
    const unhover = () => {
      ringRef.current?.classList.remove('scale-150', 'border-coral-500')
    }

    const animate = () => {
      ringX += (mouseX - ringX) * 0.12
      ringY += (mouseY - ringY) * 0.12

      if (dotRef.current) {
        dotRef.current.style.left = mouseX - 4 + 'px'
        dotRef.current.style.top = mouseY - 4 + 'px'
      }
      if (ringRef.current) {
        ringRef.current.style.left = ringX - 16 + 'px'
        ringRef.current.style.top = ringY - 16 + 'px'
      }
      raf = requestAnimationFrame(animate)
    }

    document.addEventListener('mousemove', move)
    document.querySelectorAll('a, button, [role="button"]').forEach(el => {
      el.addEventListener('mouseenter', hover)
      el.addEventListener('mouseleave', unhover)
    })
    raf = requestAnimationFrame(animate)

    return () => {
      document.removeEventListener('mousemove', move)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <>
      <div ref={dotRef} className="cursor-dot" />
      <div ref={ringRef} className="cursor-ring" />
    </>
  )
}
