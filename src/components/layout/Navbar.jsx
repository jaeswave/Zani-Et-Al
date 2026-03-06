import React, { useState, useEffect } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import Logo from '../ui/Logo'
import CartDrawer from './CartDrawer'
import { useCartStore } from '../../context/cartStore'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const { items, toggleCart } = useCartStore()
  const itemCount = items.reduce((s, i) => s + i.quantity, 0)
  const location = useLocation()

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', fn, { passive: true })
    return () => window.removeEventListener('scroll', fn)
  }, [])

  useEffect(() => { setMenuOpen(false) }, [location])

  // Lock body scroll when menu open on mobile
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  const isHomeDark = location.pathname === '/' && !scrolled

  const navBg = scrolled
    ? 'bg-[#FAF8F5]/95 backdrop-blur-sm border-b py-2'
    : isHomeDark
      ? 'bg-transparent py-4'
      : 'bg-[#FAF8F5] border-b py-3'

  const navBorder = 'border-[#E5E0D9]'
  const linkColor = isHomeDark ? 'text-white/75 hover:text-white' : 'text-warm-700 hover:text-near-black'
  const iconColor = isHomeDark ? 'text-white/70 hover:text-white' : 'text-warm-700 hover:text-near-black'
  const hamColor  = isHomeDark ? 'bg-white' : 'bg-near-black'

  return (
    <>
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-400 ${navBg} ${navBorder}`}>
        <nav className="container-safe flex items-center justify-between h-14 md:h-auto">
          {/* Logo */}
          <Link to="/" className="relative z-10 flex-shrink-0">
            <Logo size="md" light={isHomeDark} />
          </Link>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-8 lg:gap-10">
            {[
              { to: '/shop', label: 'Shop' },
              { to: '/shop?category=T-Shirts', label: 'T-Shirts' },
              { to: '/shop?category=Sweatshirts', label: 'Sweatshirts' },
              { to: '/shop?category=Hoodies', label: 'Hoodies' },
              { to: '/shop?category=Accessories', label: 'Accessories' },
              { to: '/contact', label: 'Contact' },
            ].map(({ to, label }) => (
              <Link key={label} to={to}
                className={`text-xs font-body font-semibold tracking-[0.18em] uppercase transition-colors duration-200 relative group ${linkColor}`}>
                {label}
                <span className="absolute -bottom-0.5 left-0 w-0 h-px transition-all duration-300 group-hover:w-full"
                  style={{ background: 'var(--orange)' }} />
              </Link>
            ))}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-3 sm:gap-5">
            {/* Search — desktop only */}
            <Link to="/shop" className={`hidden md:block transition-colors ${iconColor}`}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
              </svg>
            </Link>

            {/* Cart */}
            <button onClick={toggleCart}
              className={`relative flex items-center gap-1.5 transition-colors ${iconColor}`}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/>
                <line x1="3" y1="6" x2="21" y2="6"/>
                <path d="M16 10a4 4 0 01-8 0"/>
              </svg>
              {itemCount > 0 && (
                <span className="absolute -top-2 -right-2 w-4 h-4 text-white text-[9px] font-bold rounded-full flex items-center justify-center"
                  style={{ background: 'var(--orange)' }}>
                  {itemCount > 9 ? '9+' : itemCount}
                </span>
              )}
            </button>

            {/* Hamburger — mobile only */}
            <button onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden flex flex-col justify-center gap-[5px] w-8 h-8 ml-1"
              aria-label="Menu">
              {[0, 1, 2].map(i => (
                <span key={i} className={`block w-5 h-0.5 transition-all duration-300 ${hamColor} ${
                  i === 0 && menuOpen ? 'rotate-45 translate-y-[7px]' :
                  i === 1 && menuOpen ? 'opacity-0 scale-x-0' :
                  i === 2 && menuOpen ? '-rotate-45 -translate-y-[7px]' : ''
                }`} />
              ))}
            </button>
          </div>
        </nav>

        {/* Mobile menu */}
        <div className={`md:hidden overflow-hidden transition-all duration-400 ${menuOpen ? 'max-h-screen' : 'max-h-0'}`}
          style={{ background: '#FAF8F5', borderTop: menuOpen ? '1px solid #E5E0D9' : 'none' }}>
          <div className="container-safe py-6 flex flex-col gap-1">
            {[
              { to: '/', label: 'Home' },
              { to: '/shop', label: 'All Products' },
              { to: '/shop?category=T-Shirts', label: 'T-Shirts' },
              { to: '/shop?category=Sweatshirts', label: 'Sweatshirts' },
              { to: '/shop?category=Hoodies', label: 'Hoodies' },
              { to: '/shop?category=Accessories', label: 'Accessories' },
              { to: '/contact', label: 'Contact' },
            ].map(({ to, label }) => (
              <Link key={label} to={to}
                className="py-3.5 text-sm font-body font-semibold tracking-[0.15em] uppercase border-b flex items-center justify-between"
                style={{ borderColor: '#E5E0D9', color: '#1A1118' }}>
                {label}
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
              </Link>
            ))}
            <div className="pt-4">
              <Link to="/shop" className="btn-accent w-full justify-center text-xs tracking-widest uppercase">
                Shop Now
              </Link>
            </div>
          </div>
        </div>
      </header>

      <CartDrawer />
    </>
  )
}
