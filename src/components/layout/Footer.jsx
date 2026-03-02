import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import logo from '../../../public/logo.png'

export default function Footer() {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const handleSubscribe = (e) => {
    e.preventDefault()
    if (email) { setSubscribed(true); setEmail('') }
  }

  return (
    <footer className="bg-zinc-950 text-white">
      {/* Top section */}
      <div className="max-w-[1400px] mx-auto px-6 pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="md:col-span-2">
            {/* <Logo size="lg" light={true} /> */}
            <img src={logo} alt="Zani's Et Al Logo" className="w-80 h-52" />
            <p className="mt-6 text-zinc-400 font-body text-sm leading-relaxed max-w-xs">
              Contemporary streetwear from the island of Tobago. Built for those who wear it their way.
            </p>
            {/* Social */}
            <div className="mt-6 flex gap-4">
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer"
                className="w-9 h-9 border border-zinc-700 flex items-center justify-center text-zinc-400 hover:border-coral-500 hover:text-coral-500 transition-all duration-200">
                <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </a>
              <a href="mailto:hello@zanisetal.com"
                className="w-9 h-9 border border-zinc-700 flex items-center justify-center text-zinc-400 hover:border-coral-500 hover:text-coral-500 transition-all duration-200">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                  <polyline points="22,6 12,13 2,6"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-[10px] font-body font-semibold tracking-[0.2em] uppercase text-zinc-500 mb-5">Shop</h4>
            <div className="flex flex-col gap-3">
              {['All Products', 'T-Shirts', 'Sweatshirts', 'Hoodies', 'Sale'].map(l => (
                <Link key={l} to={l === 'All Products' ? '/shop' : `/shop?category=${l}`}
                  className="text-zinc-400 hover:text-white text-sm font-body transition-colors duration-200">{l}</Link>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-[10px] font-body font-semibold tracking-[0.2em] uppercase text-zinc-500 mb-5">Info</h4>
            <div className="flex flex-col gap-3">
              {[
                { label: 'About', to: '/about' },
                { label: 'Contact', to: '/contact' },
                { label: 'Shipping Policy', to: '/shipping' },
                { label: 'Returns', to: '/returns' },
                { label: 'Size Guide', to: '/sizing' },
              ].map(({ label, to }) => (
                <Link key={label} to={to}
                  className="text-zinc-400 hover:text-white text-sm font-body transition-colors duration-200">{label}</Link>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-zinc-800">
        <div className="max-w-[1400px] mx-auto px-6 py-5 flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="text-zinc-600 text-xs font-body">
            © {new Date().getFullYear()} Zani's Et Al. All rights reserved. Tobago, Trinidad & Tobago.
          </p>
          <div className="flex items-center gap-6">
            <span className="text-zinc-600 text-xs font-body">Payments secured by Stripe</span>
            <div className="flex gap-2 items-center">
              {['VISA', 'MC', 'AMEX'].map(c => (
                <span key={c} className="text-[9px] border border-zinc-700 px-1.5 py-0.5 text-zinc-500 font-body font-semibold">{c}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
