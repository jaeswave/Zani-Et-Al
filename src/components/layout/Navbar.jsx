import React, { useState, useEffect } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import logo from '../../../public/logo.png'
import CartDrawer from './CartDrawer'
import { useCartStore } from '../../context/cartStore'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const { items, isOpen, toggleCart } = useCartStore()
  const itemCount = items.reduce((s, i) => s + i.quantity, 0)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => setMenuOpen(false), [location])

  const isHomeDark = location.pathname === '/' && !scrolled

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled ? 'bg-[#fafafa]/95 backdrop-blur-sm border-b border-zinc-100 py-3' : 
          isHomeDark ? 'bg-transparent py-6' : 'bg-[#fafafa] py-4 border-b border-zinc-100'
        }`}
      >
        <nav className="max-w-[1400px] mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="relative z-10">
            <img src={logo} alt="Zani's Et Al Logo " className="w-52 h-32" />

          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-10">
            {[
              { to: '/shop', label: 'Shop' },
              { to: '/shop?category=T-Shirts', label: 'T-Shirts' },
              { to: '/shop?category=Sweatshirts', label: 'Sweatshirts' },
              { to: '/shop?category=Hoodies', label: 'Hoodies' },
              { to: '/contact', label: 'Contact' },
            ].map(({ to, label }) => (
              <Link
                key={label}
                to={to}
                className={`text-xs font-body font-semibold tracking-[0.18em] uppercase transition-colors duration-200 relative group ${
                  isHomeDark ? 'text-white/80 hover:text-white' : 'text-zinc-500 hover:text-zinc-950'
                }`}
              >
                {label}
                <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-coral-500 transition-all duration-300 group-hover:w-full" />
              </Link>
            ))}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-5">
            {/* Search icon */}
            <Link to="/shop" className={`hidden md:block transition-colors ${isHomeDark ? 'text-white/70 hover:text-white' : 'text-zinc-400 hover:text-zinc-950'}`}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
              </svg>
            </Link>

            {/* Cart */}
            <button
              onClick={toggleCart}
              className={`relative flex items-center gap-2 transition-colors ${isHomeDark ? 'text-white/80 hover:text-white' : 'text-zinc-700 hover:text-zinc-950'}`}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/>
                <line x1="3" y1="6" x2="21" y2="6"/>
                <path d="M16 10a4 4 0 01-8 0"/>
              </svg>
              {itemCount > 0 && (
                <span className="absolute -top-2 -right-2 w-4 h-4 bg-coral-500 text-white text-[9px] font-bold rounded-full flex items-center justify-center">
                  {itemCount > 9 ? '9+' : itemCount}
                </span>
              )}
            </button>

            {/* Mobile hamburger */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className={`md:hidden flex flex-col gap-[5px] p-1 ${isHomeDark ? 'text-white' : 'text-zinc-950'}`}
            >
              <span className={`block w-5 h-0.5 transition-all duration-300 ${isHomeDark ? 'bg-white' : 'bg-zinc-950'} ${menuOpen ? 'rotate-45 translate-y-[7px]' : ''}`} />
              <span className={`block w-5 h-0.5 transition-all duration-300 ${isHomeDark ? 'bg-white' : 'bg-zinc-950'} ${menuOpen ? 'opacity-0' : ''}`} />
              <span className={`block w-5 h-0.5 transition-all duration-300 ${isHomeDark ? 'bg-white' : 'bg-zinc-950'} ${menuOpen ? '-rotate-45 -translate-y-[7px]' : ''}`} />
            </button>
          </div>
        </nav>

        {/* Mobile menu */}
        <div className={`md:hidden overflow-hidden transition-all duration-400 ${menuOpen ? 'max-h-72' : 'max-h-0'}`}>
          <div className="bg-[#fafafa] border-t border-zinc-100 px-6 py-6 flex flex-col gap-6">
            {[
              { to: '/shop', label: 'All Products' },
              { to: '/shop?category=T-Shirts', label: 'T-Shirts' },
              { to: '/shop?category=Sweatshirts', label: 'Sweatshirts' },
              { to: '/shop?category=Hoodies', label: 'Hoodies' },
              { to: '/contact', label: 'Contact' },
            ].map(({ to, label }) => (
              <Link key={label} to={to}
                className="text-sm font-body font-semibold tracking-[0.15em] uppercase text-zinc-600 hover:text-zinc-950 transition-colors">
                {label}
              </Link>
            ))}
          </div>
        </div>
      </header>

      <CartDrawer />
    </>
  )
}
