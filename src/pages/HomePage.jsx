import React, { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import ProductCard from '../components/ui/ProductCard'
import { PRODUCTS, CATEGORIES } from '../utils/products'
import { useReveal } from '../hooks/useReveal'

function MarqueeBanner() {
  const tags = ['NEW ARRIVALS', 'FREE SHIPPING OVER $150', 'WEAR IT YOUR WAY', 'TOBAGO MADE',
    'STREETWEAR ESSENTIALS', 'LIMITED DROPS', 'NEW ARRIVALS', 'FREE SHIPPING OVER $150',
    'WEAR IT YOUR WAY', 'TOBAGO MADE', 'STREETWEAR ESSENTIALS', 'LIMITED DROPS']
  return (
    <div className="py-2.5 overflow-hidden" style={{ background: 'var(--accent)' }}>
      <div className="marquee-track">
        {tags.map((t, i) => (
          <span key={i} className="inline-flex items-center gap-5 px-5 text-white text-[10px] font-body font-semibold tracking-[0.2em] uppercase">
            {t}<span className="w-1 h-1 rounded-full bg-white/40 inline-block" />
          </span>
        ))}
      </div>
    </div>
  )
}

function Hero() {
  return (
    <section className="min-h-screen relative overflow-hidden flex flex-col" style={{ background: 'var(--black)' }}>
      {/* Subtle dot texture */}
      <div className="absolute inset-0 opacity-[0.03]"
        style={{ backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)', backgroundSize: '24px 24px' }} />

      <div className="flex-1 grid grid-cols-1 md:grid-cols-2 min-h-screen pt-16 md:pt-20">
        {/* Left: text */}
        <div className="flex flex-col justify-end pb-10 md:pb-16 px-5 sm:px-8 md:px-16 relative z-10 order-2 md:order-1">
          <div className="flex items-center gap-3 mb-6 md:mb-8">
            <span className="w-8 h-px" style={{ background: 'var(--accent)' }} />
            <span className="text-[10px] font-body font-semibold tracking-[0.3em] uppercase" style={{ color: 'var(--accent-light)' }}>
              SS 2025 Collection
            </span>
          </div>

          <h1 className="display-heading text-white leading-none mb-5 md:mb-6"
            style={{ fontSize: 'clamp(4rem, 11vw, 10rem)' }}>
            WEAR<br />
            <span className="text-transparent" style={{ WebkitTextStroke: '2px rgba(250,248,245,0.35)' }}>IT</span><br />
            YOUR<br />
            <span style={{ color: 'var(--accent-light)' }}>WAY.</span>
          </h1>

          <p className="font-body text-sm md:text-base leading-relaxed max-w-xs mb-8 md:mb-10" style={{ color: 'rgba(250,248,245,0.55)' }}>
            Contemporary streetwear from the island of Tobago.
            Every piece designed to move with you — wherever that takes you.
          </p>

          <div className="flex flex-wrap gap-3">
            <Link to="/shop" className="btn-accent text-xs tracking-[0.2em] uppercase">
              <span>Shop Now</span>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
            </Link>
            <Link to="/shop?category=Hoodies"
              className="border text-xs tracking-[0.2em] uppercase px-6 py-3 font-body transition-all duration-300"
              style={{ borderColor: 'rgba(250,248,245,0.25)', color: 'rgba(250,248,245,0.6)' }}
              onMouseEnter={e => { e.target.style.borderColor='rgba(250,248,245,0.7)'; e.target.style.color='#FAF8F5' }}
              onMouseLeave={e => { e.target.style.borderColor='rgba(250,248,245,0.25)'; e.target.style.color='rgba(250,248,245,0.6)' }}>
              New Drops
            </Link>
          </div>
        </div>

        {/* Right: image grid */}
        <div className="relative order-1 md:order-2 h-[50vw] md:h-auto min-h-[280px]">
          <div className="absolute inset-0 grid grid-cols-2">
            <div className="overflow-hidden">
              <img src="https://images.unsplash.com/photo-1509942774463-acf339cf87d5?w=800&q=85"
                alt="Model in hoodie" className="w-full h-full object-cover scale-105 opacity-80" />
            </div>
            <div className="grid grid-rows-2">
              <div className="overflow-hidden">
                <img src="https://images.unsplash.com/photo-1556821840-3a63f15732ce?w=600&q=85"
                  alt="Streetwear look" className="w-full h-full object-cover opacity-80" />
              </div>
              <div className="overflow-hidden" style={{ background: 'var(--accent-dark)' }}>
                <div className="w-full h-full flex items-center justify-center p-4">
                  <div className="text-center">
                    <div className="display-heading text-white text-3xl md:text-4xl lg:text-5xl mb-1">SS'25</div>
                    <div className="text-[9px] md:text-[10px] font-body font-semibold tracking-[0.25em] uppercase" style={{ color: 'rgba(255,255,255,0.6)' }}>
                      New Collection
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function FeaturedProducts() {
  const { ref, visible } = useReveal()
  const featured = PRODUCTS.filter(p => p.badge === 'Bestseller' || p.badge === 'New').slice(0, 4)
  return (
    <section ref={ref} className="py-16 md:py-24" style={{ background: 'var(--white)' }}>
      <div className="container-safe">
        <div className={`flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 md:mb-14 transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="section-divider" />
              <span className="text-[10px] font-body font-semibold tracking-[0.25em] uppercase" style={{ color: 'var(--accent)' }}>
                Featured
              </span>
            </div>
            <h2 className="display-heading text-near-black" style={{ fontSize: 'clamp(2.5rem, 6vw, 5rem)' }}>
              TOP PICKS
            </h2>
          </div>
          <Link to="/shop" className="text-xs font-body font-semibold tracking-[0.15em] uppercase flex items-center gap-2 group flex-shrink-0"
            style={{ color: 'var(--warm-500)' }}>
            View all
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
              className="transition-transform group-hover:translate-x-1"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
          </Link>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
          {featured.map((p, i) => (
            <div key={p.id} className={`transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              style={{ transitionDelay: `${i * 100}ms` }}>
              <ProductCard product={p} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function CategoriesSection() {
  const { ref, visible } = useReveal()
  const cats = [
    { name: 'T-Shirts', img: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=600&q=80', desc: 'Clean cuts, island energy' },
    { name: 'Sweatshirts', img: 'https://images.unsplash.com/photo-1556821840-3a63f15732ce?w=600&q=80', desc: 'Comfortable. Always.' },
    { name: 'Hoodies', img: 'https://images.unsplash.com/photo-1509942774463-acf339cf87d5?w=600&q=80', desc: 'Street-ready warmth' },
  ]
  return (
    <section ref={ref} className="py-16 md:py-24" style={{ background: 'var(--cream)' }}>
      <div className="container-safe">
        <div className={`mb-10 md:mb-14 transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
          <div className="flex items-center gap-3 mb-3">
            <span className="section-divider" />
            <span className="text-[10px] font-body font-semibold tracking-[0.25em] uppercase" style={{ color: 'var(--accent)' }}>Collections</span>
          </div>
          <h2 className="display-heading text-near-black" style={{ fontSize: 'clamp(2.5rem, 6vw, 5rem)' }}>
            SHOP BY CATEGORY
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-5">
          {cats.map(({ name, img, desc }, i) => (
            <Link to={`/shop?category=${name}`} key={name}
              className={`group relative overflow-hidden aspect-[3/4] sm:aspect-[2/3] block transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              style={{ transitionDelay: `${i * 150}ms` }}>
              <img src={img} alt={name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 transition-all duration-400"
                style={{ background: 'linear-gradient(to top, rgba(26,17,24,0.85) 0%, rgba(26,17,24,0.1) 60%, transparent 100%)' }} />
              <div className="absolute bottom-0 left-0 right-0 p-5 md:p-7">
                <p className="text-[10px] font-body font-semibold tracking-[0.2em] uppercase mb-1" style={{ color: 'var(--accent-light)' }}>{desc}</p>
                <h3 className="display-heading text-white text-3xl md:text-4xl mb-3">{name.toUpperCase()}</h3>
                <span className="text-[10px] font-body font-semibold tracking-[0.18em] uppercase text-white/60 flex items-center gap-2 group-hover:gap-3 transition-all">
                  Shop now
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

function EditorialBanner() {
  const { ref, visible } = useReveal()
  return (
    <section ref={ref} className="py-16 md:py-24" style={{ background: 'var(--black)' }}>
      <div className="container-safe">
        <div className={`grid md:grid-cols-2 gap-10 md:gap-16 items-center transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div>
            <div className="flex items-center gap-3 mb-6">
              <span className="w-8 h-px" style={{ background: 'var(--accent)' }} />
              <span className="text-[10px] font-body font-semibold tracking-[0.3em] uppercase" style={{ color: 'var(--accent-light)' }}>
                About Zani's
              </span>
            </div>
            <h2 className="display-heading text-white mb-6" style={{ fontSize: 'clamp(2.8rem, 7vw, 6rem)' }}>
              BORN IN<br />
              <span style={{ color: 'var(--accent-light)' }}>TOBAGO.</span><br />
              WORN<br />EVERYWHERE.
            </h2>
            <p className="font-body text-sm leading-relaxed mb-8 max-w-sm" style={{ color: 'rgba(250,248,245,0.5)' }}>
              Zani's Et Al is more than a brand — it's a movement from the Caribbean. We design for those
              who move through the world on their own terms.
            </p>
            <Link to="/shop" className="btn-accent text-xs tracking-[0.2em] uppercase">
              Explore Collection
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {[
              'https://images.unsplash.com/photo-1541963463532-d68292c34b19?w=500&q=80',
              'https://images.unsplash.com/photo-1572307480813-ceb0e59d8325?w=500&q=80',
            ].map((src, i) => (
              <div key={i} className={`overflow-hidden ${i === 1 ? 'mt-8' : ''} aspect-[3/4]`}>
                <img src={src} alt="Zani's look" className="w-full h-full object-cover opacity-75 hover:opacity-95 transition-opacity duration-400" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function Newsletter() {
  const [email, setEmail] = useState('')
  const [done, setDone] = useState(false)
  return (
    <section className="py-14 md:py-20 border-t" style={{ background: 'var(--cream)', borderColor: 'var(--cream-dark)' }}>
      <div className="container-safe text-center max-w-xl mx-auto">
        <div className="flex items-center justify-center gap-3 mb-4">
          <span className="section-divider" />
          <span className="text-[10px] font-body font-semibold tracking-[0.25em] uppercase" style={{ color: 'var(--accent)' }}>
            Stay Connected
          </span>
          <span className="section-divider" />
        </div>
        <h3 className="display-heading text-near-black mb-3" style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)' }}>
          GET EARLY ACCESS
        </h3>
        <p className="font-body text-sm mb-8" style={{ color: 'var(--warm-500)' }}>
          New drops, restocks, and exclusive offers — straight to your inbox.
        </p>
        {done ? (
          <p className="font-body font-semibold text-sm" style={{ color: 'var(--accent)' }}>You're on the list 🎉</p>
        ) : (
          <div className="flex flex-col sm:flex-row gap-0 max-w-md mx-auto">
            <input
              type="email" value={email} onChange={e => setEmail(e.target.value)}
              placeholder="your@email.com"
              className="flex-1 border px-4 py-3 text-sm font-body focus:outline-none"
              style={{ borderColor: 'var(--cream-dark)', background: 'white', color: 'var(--black)' }} />
            <button onClick={() => email && setDone(true)}
              className="btn-accent text-xs tracking-[0.15em] uppercase whitespace-nowrap">
              Subscribe
            </button>
          </div>
        )}
      </div>
    </section>
  )
}

export default function HomePage() {
  return (
    <>
      <Hero />
      <MarqueeBanner />
      <FeaturedProducts />
      <CategoriesSection />
      <EditorialBanner />
      <Newsletter />
    </>
  )
}
