import React, { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import ProductCard from '../components/ui/ProductCard'
import { PRODUCTS, CATEGORIES } from '../utils/products'
import { useReveal } from '../hooks/useReveal'

// Marquee text bar
function MarqueeBanner() {
  const tags = ['NEW ARRIVALS', 'FREE SHIPPING OVER $150', 'WEAR IT YOUR WAY', 'TOBAGO MADE', 'STREETWEAR ESSENTIALS', 'LIMITED DROPS', 'NEW ARRIVALS', 'FREE SHIPPING OVER $150', 'WEAR IT YOUR WAY', 'TOBAGO MADE', 'STREETWEAR ESSENTIALS', 'LIMITED DROPS']
  return (
    <div className="bg-coral-500 py-2.5 overflow-hidden">
      <div className="marquee-track">
        {tags.map((t, i) => (
          <span key={i} className="inline-flex items-center gap-5 px-5 text-white text-[10px] font-body font-semibold tracking-[0.2em] uppercase">
            {t}
            <span className="w-1 h-1 rounded-full bg-white/50 inline-block" />
          </span>
        ))}
      </div>
    </div>
  )
}

// Hero section - full-bleed, editorial split
function Hero() {
  return (
    <section className="min-h-screen bg-zinc-950 relative overflow-hidden flex flex-col">
      {/* Background texture */}
      <div className="absolute inset-0 opacity-[0.03]"
        style={{ backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)', backgroundSize: '24px 24px' }} />

      <div className="flex-1 grid grid-cols-1 md:grid-cols-2 min-h-screen pt-20">
        {/* Left: editorial text */}
        <div className="flex flex-col justify-end pb-16 px-8 md:px-16 relative z-10">
          {/* Tag */}
          <div className="flex items-center gap-3 mb-8">
            <span className="w-8 h-px bg-coral-500" />
            <span className="text-coral-500 text-[10px] font-body font-semibold tracking-[0.3em] uppercase">SS 2025 Collection</span>
          </div>

          {/* Big headline */}
          <h1 className="display-heading text-white leading-none mb-6"
            style={{ fontSize: 'clamp(5rem, 12vw, 11rem)' }}>
            WEAR<br />
            <span className="text-transparent" style={{ WebkitTextStroke: '2px #fafafa' }}>IT</span>
            <br />
            YOUR<br />
            <span style={{ color: '#e8522a' }}>WAY.</span>
          </h1>

          <p className="text-zinc-400 font-body text-base leading-relaxed max-w-xs mb-10">
            Contemporary streetwear from the island of Tobago. 
            Every piece is designed to move with you — wherever that takes you.
          </p>

          <div className="flex gap-4 flex-wrap">
            <Link to="/shop">
              <button className="btn-coral text-xs tracking-[0.2em] uppercase px-8 py-4 font-semibold">
                <span>Shop Now</span>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </button>
            </Link>
            <Link to="/shop?category=Hoodies">
              <button className="border border-zinc-700 text-zinc-400 hover:text-white hover:border-zinc-400 text-xs tracking-[0.2em] uppercase px-8 py-4 font-body transition-all duration-300">
                New Drops
              </button>
            </Link>
          </div>
        </div>

        {/* Right: hero image grid */}
        <div className="relative hidden md:block">
          <div className="absolute inset-0 grid grid-cols-2">
            <div className="overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1509942774463-acf339cf87d5?w=800&q=85"
                alt="Model in hoodie"
                className="w-full h-full object-cover scale-105"
              />
            </div>
            <div className="grid grid-rows-2 overflow-hidden gap-0">
              <div className="overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1556821840-3a63f15732ce?w=600&q=80"
                  alt="Sweatshirt"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&q=80"
                  alt="T-shirt"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
          {/* Overlay gradient */}
          <div className="absolute inset-0 bg-gradient-to-r from-zinc-950 via-transparent to-transparent" />
        </div>
      </div>

      {/* Mobile image */}
      <div className="md:hidden h-64 overflow-hidden relative">
        <img
          src="https://images.unsplash.com/photo-1509942774463-acf339cf87d5?w=800&q=80"
          alt="Model"
          className="w-full h-full object-cover object-top"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950" />
      </div>

      {/* Scroll hint */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 hidden md:flex">
        <div className="w-px h-12 bg-white/20 animate-pulse" />
        <span className="text-white/30 text-[9px] tracking-[0.3em] uppercase font-body">Scroll</span>
      </div>
    </section>
  )
}

// Featured products
function FeaturedProducts() {
  const { ref, visible } = useReveal()
  const featured = PRODUCTS.filter(p => p.featured).slice(0, 4)

  return (
    <section ref={ref} className="py-20 md:py-28 px-6 max-w-[1400px] mx-auto">
      <div className={`flex items-end justify-between mb-12 transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}>
        <div>
          <span className="text-[10px] font-body font-semibold tracking-[0.25em] uppercase text-coral-500">Just Dropped</span>
          <h2 className="display-heading text-6xl md:text-8xl text-zinc-950 mt-1">FEATURED</h2>
        </div>
        <Link to="/shop"
          className="hidden md:flex items-center gap-2 text-xs font-body font-semibold tracking-[0.15em] uppercase text-zinc-400 hover:text-zinc-950 transition-colors group">
          All Products
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
            className="group-hover:translate-x-1 transition-transform">
            <path d="M5 12h14M12 5l7 7-7 7"/>
          </svg>
        </Link>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
        {featured.map((product, i) => (
          <div
            key={product.id}
            className={`transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
            style={{ transitionDelay: `${i * 80}ms` }}
          >
            <ProductCard product={product} />
          </div>
        ))}
      </div>
    </section>
  )
}

// Categories section - editorial full-width
function Categories() {
  const { ref, visible } = useReveal()
  return (
    <section ref={ref} className="px-6 pb-20 max-w-[1400px] mx-auto">
      <div className={`mb-10 transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}>
        <span className="text-[10px] font-body font-semibold tracking-[0.25em] uppercase text-zinc-400">Shop by Category</span>
        <h2 className="display-heading text-6xl md:text-7xl text-zinc-950 mt-1">CATEGORIES</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {CATEGORIES.map((cat, i) => (
          <Link
            key={cat.name}
            to={`/shop?category=${cat.slug}`}
            className={`relative overflow-hidden group aspect-[4/5] md:aspect-auto md:h-[500px] transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
            style={{ transitionDelay: `${i * 100}ms` }}
          >
            <img
              src={cat.image}
              alt={cat.name}
              loading="lazy"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/80 via-zinc-950/20 to-transparent" />
            <div className="absolute inset-0 p-7 flex flex-col justify-end">
              <span className="text-zinc-400 text-[10px] font-body font-semibold tracking-[0.2em] uppercase mb-1">{cat.count} Items</span>
              <h3 className="display-heading text-4xl text-white leading-none">{cat.name.toUpperCase()}</h3>
              <div className="flex items-center gap-2 mt-3 text-white/60 text-xs font-body font-semibold tracking-widest uppercase opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                Shop Now
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}

// Editorial banner
function EditorialBanner() {
  const { ref, visible } = useReveal()
  return (
    <section ref={ref} className="py-4 px-6 mb-8">
      <div
        className={`relative overflow-hidden noise transition-all duration-1000 ${visible ? 'opacity-100' : 'opacity-0'}`}
        style={{ background: 'linear-gradient(135deg, #0a0a0a 0%, #1f1f1f 100%)' }}
      >
        <div className="max-w-[1400px] mx-auto px-8 py-16 md:py-24 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <span className="text-coral-500 text-[10px] font-body font-semibold tracking-[0.3em] uppercase mb-4 block">Made Different</span>
            <h2 className="editorial-heading text-white text-5xl md:text-6xl leading-tight">
              Rooted in the<br />
              <em className="not-italic text-coral-500">Caribbean,</em><br />
              worn worldwide.
            </h2>
          </div>
          <div>
            <p className="text-zinc-400 font-body leading-relaxed text-base mb-8">
              Every piece in the Zani's Et Al lineup is designed with the island spirit in mind — 
              relaxed, confident, and unbothered. Premium materials. Thoughtful construction. 
              Made to last longer than the trends.
            </p>
            <Link to="/shop">
              <button className="btn-outline border-zinc-700 text-zinc-400 hover:bg-white hover:text-zinc-950 hover:border-white text-xs tracking-[0.15em] uppercase">
                <span>Explore The Collection</span>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

// Newsletter
function Newsletter() {
  const [email, setEmail] = useState('')
  const [done, setDone] = useState(false)
  const { ref, visible } = useReveal()

  const handleSubmit = (e) => {
    e.preventDefault()
    if (email) setDone(true)
  }

  return (
    <section ref={ref} className="py-20 px-6 border-t border-zinc-100">
      <div className={`max-w-xl mx-auto text-center transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}>
        <span className="text-coral-500 text-[10px] font-body font-semibold tracking-[0.3em] uppercase">Stay in the loop</span>
        <h2 className="display-heading text-5xl md:text-6xl text-zinc-950 mt-2 mb-4">EARLY ACCESS</h2>
        <p className="text-zinc-400 font-body text-sm leading-relaxed mb-8">
          Be first to know about new drops, exclusive offers, and everything Zani's Et Al.
        </p>
        {done ? (
          <div className="py-4">
            <p className="text-zinc-950 font-body font-semibold">You're in. Welcome to the family. 🌊</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex gap-0">
            <input
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="Your email address"
              required
              className="input-base flex-1 border-r-0"
            />
            <button type="submit" className="btn-coral px-6 py-3 text-xs tracking-[0.15em] uppercase flex-shrink-0">
              <span>Subscribe</span>
            </button>
          </form>
        )}
        <p className="text-zinc-300 text-xs font-body mt-3">No spam. Unsubscribe anytime.</p>
      </div>
    </section>
  )
}

export default function HomePage() {
  return (
    <main>
      <MarqueeBanner />
      <Hero />
      <FeaturedProducts />
      <Categories />
      <EditorialBanner />
      <Newsletter />
    </main>
  )
}
