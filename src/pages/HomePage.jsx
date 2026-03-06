import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import ProductCard from '../components/ui/ProductCard'
import { PRODUCTS } from '../utils/products'
import { useReveal } from '../hooks/useReveal'

function MarqueeBanner() {
  const tags = [
    'NEW ARRIVALS', 'FREE SHIPPING OVER $150', 'WEAR IT YOUR WAY', 'TOBAGO MADE',
    'STREETWEAR ESSENTIALS', 'LIMITED DROPS', 'NEW ARRIVALS', 'FREE SHIPPING OVER $150',
    'WEAR IT YOUR WAY', 'TOBAGO MADE', 'STREETWEAR ESSENTIALS', 'LIMITED DROPS',
  ]
  return (
    <div className="py-2.5 overflow-hidden" style={{ background: 'var(--orange)' }}>
      <div className="marquee-track">
        {tags.map((t, i) => (
          <span key={i} className="inline-flex items-center gap-5 px-5 text-white text-[10px] font-body font-bold tracking-[0.25em] uppercase">
            {t}<span className="w-1.5 h-1.5 rounded-full bg-white/40 inline-block" />
          </span>
        ))}
      </div>
    </div>
  )
}

function Hero() {
  return (
    <section className="min-h-screen relative overflow-hidden flex flex-col" style={{ background: 'var(--black)' }}>
      {/* Retro halftone dots background */}
      <div className="absolute inset-0 opacity-[0.06]"
        style={{ backgroundImage: 'radial-gradient(circle, #F4622A 1px, transparent 1px)', backgroundSize: '28px 28px' }} />

      {/* Purple diagonal accent block */}
      <div className="absolute top-0 right-0 w-1/2 h-full opacity-20"
        style={{ background: 'linear-gradient(135deg, transparent 40%, var(--purple) 100%)' }} />

      <div className="flex-1 grid grid-cols-1 md:grid-cols-2 min-h-screen pt-16 md:pt-20">
        {/* Left: text */}
        <div className="flex flex-col justify-end pb-10 md:pb-16 px-5 sm:px-8 md:px-16 relative z-10 order-2 md:order-1">
          {/* Real logo */}
          <div className="mb-6 md:mb-8">
            <img src="/zanis-logo.png" alt="Zani's Et Al" style={{ width: 180, height: 'auto' }} />
          </div>

          <div className="flex items-center gap-3 mb-4">
            <span className="w-8 h-0.5" style={{ background: 'var(--yellow)' }} />
            <span className="text-[10px] font-body font-bold tracking-[0.3em] uppercase" style={{ color: 'var(--yellow)' }}>
              SS 2025 Collection
            </span>
          </div>

          <h1 className="display-heading text-white leading-none mb-5"
            style={{ fontSize: 'clamp(4rem, 11vw, 10rem)' }}>
            WEAR<br />
            <span style={{ color: 'var(--orange)' }}>IT</span><br />
            YOUR<br />
            <span style={{ WebkitTextStroke: '2px var(--purple)', color: 'transparent' }}>WAY.</span>
          </h1>

          <p className="font-body text-sm md:text-base leading-relaxed max-w-xs mb-8" style={{ color: 'rgba(253,246,236,0.55)' }}>
            Contemporary streetwear from the island of Tobago.
            Every piece designed to move with you.
          </p>

          <div className="flex flex-wrap gap-3">
            <Link to="/shop" className="btn-accent text-xs tracking-[0.2em] uppercase">
              Shop Now
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
            </Link>
            <Link to="/shop?category=Hoodies"
              className="border text-xs tracking-[0.2em] uppercase px-6 py-3 font-body font-bold transition-all duration-300"
              style={{ borderColor: 'var(--purple)', color: 'var(--purple)' }}
              onMouseEnter={e => { e.currentTarget.style.background='var(--purple)'; e.currentTarget.style.color='white' }}
              onMouseLeave={e => { e.currentTarget.style.background='transparent'; e.currentTarget.style.color='var(--purple)' }}>
              New Drops
            </Link>
          </div>
        </div>

        {/* Right: image grid */}
        <div className="relative order-1 md:order-2 h-[50vw] md:h-auto min-h-[280px]">
          <div className="absolute inset-0 grid grid-cols-2">
            <div className="overflow-hidden">
              <img src="https://images.unsplash.com/photo-1509942774463-acf339cf87d5?w=800&q=85"
                alt="Model in hoodie" className="w-full h-full object-cover opacity-75" />
            </div>
            <div className="grid grid-rows-2">
              <div className="overflow-hidden">
                <img src="https://images.unsplash.com/photo-1556821840-3a63f15732ce?w=600&q=85"
                  alt="Streetwear" className="w-full h-full object-cover opacity-75" />
              </div>
              {/* Retro yellow block with text */}
              <div className="flex items-center justify-center p-4" style={{ background: 'var(--yellow)' }}>
                <div className="text-center">
                  <div className="display-heading text-3xl md:text-4xl lg:text-5xl mb-1" style={{ color: 'var(--black)' }}>SS'25</div>
                  <div className="text-[9px] font-body font-bold tracking-[0.25em] uppercase" style={{ color: 'rgba(15,10,10,0.6)' }}>
                    New Collection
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
    <section ref={ref} className="py-16 md:py-24" style={{ background: 'var(--off-white)' }}>
      <div className="container-safe">
        <div className={`flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 md:mb-14 transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="section-divider" />
              <span className="text-[10px] font-body font-bold tracking-[0.25em] uppercase" style={{ color: 'var(--orange)' }}>Featured</span>
            </div>
            <h2 className="display-heading" style={{ fontSize: 'clamp(2.5rem, 6vw, 5rem)', color: 'var(--black)' }}>
              TOP PICKS
            </h2>
          </div>
          <Link to="/shop" className="text-xs font-body font-bold tracking-[0.15em] uppercase flex items-center gap-2 group flex-shrink-0"
            style={{ color: 'var(--purple)' }}>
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
    { name: 'T-Shirts', img: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=600&q=80', color: 'var(--orange)', desc: 'Island energy' },
    { name: 'Sweatshirts', img: 'https://images.unsplash.com/photo-1556821840-3a63f15732ce?w=600&q=80', color: 'var(--purple)', desc: 'Comfortable. Always.' },
    { name: 'Hoodies', img: 'https://images.unsplash.com/photo-1509942774463-acf339cf87d5?w=600&q=80', color: 'var(--yellow)', desc: 'Street-ready warmth' },
  ]
  return (
    <section ref={ref} className="py-16 md:py-24" style={{ background: 'var(--cream)' }}>
      <div className="container-safe">
        <div className={`mb-10 md:mb-14 transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
          <div className="flex items-center gap-3 mb-3">
            <span className="section-divider" />
            <span className="text-[10px] font-body font-bold tracking-[0.25em] uppercase" style={{ color: 'var(--orange)' }}>Collections</span>
          </div>
          <h2 className="display-heading" style={{ fontSize: 'clamp(2.5rem, 6vw, 5rem)', color: 'var(--black)' }}>
            SHOP BY CATEGORY
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-5">
          {cats.map(({ name, img, color, desc }, i) => (
            <Link to={`/shop?category=${name}`} key={name}
              className={`group relative overflow-hidden aspect-[3/4] sm:aspect-[2/3] block transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              style={{ transitionDelay: `${i * 150}ms` }}>
              <img src={img} alt={name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              {/* Retro color overlay on hover */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-30 transition-all duration-400" style={{ background: color }} />
              <div className="absolute inset-0 flex flex-col justify-end p-5 md:p-7"
                style={{ background: 'linear-gradient(to top, rgba(15,10,10,0.88) 0%, rgba(15,10,10,0.1) 60%, transparent 100%)' }}>
                {/* Retro color tag */}
                <span className="badge mb-2 self-start" style={{ background: color, color: name === 'Hoodies' ? 'var(--black)' : 'white' }}>{desc}</span>
                <h3 className="display-heading text-white text-3xl md:text-4xl mb-2">{name.toUpperCase()}</h3>
                <span className="text-[10px] font-body font-bold tracking-[0.18em] uppercase text-white/60 flex items-center gap-2 group-hover:gap-3 transition-all">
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
    <section ref={ref} className="py-16 md:py-24 relative overflow-hidden" style={{ background: 'var(--black)' }}>
      {/* Retro halftone */}
      <div className="absolute inset-0 opacity-[0.05]"
        style={{ backgroundImage: 'radial-gradient(circle, #F5C518 1px, transparent 1px)', backgroundSize: '24px 24px' }} />
      <div className="container-safe relative z-10">
        <div className={`grid md:grid-cols-2 gap-10 md:gap-16 items-center transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div>
            <div className="flex items-center gap-3 mb-6">
              <span className="w-8 h-0.5" style={{ background: 'var(--yellow)' }} />
              <span className="text-[10px] font-body font-bold tracking-[0.3em] uppercase" style={{ color: 'var(--yellow)' }}>About Zani's</span>
            </div>
            <h2 className="display-heading text-white mb-6" style={{ fontSize: 'clamp(2.8rem, 7vw, 6rem)' }}>
              BORN IN<br />
              <span style={{ color: 'var(--orange)' }}>TOBAGO.</span><br />
              WORN<br />
              <span style={{ WebkitTextStroke: '2px var(--purple)', color: 'transparent' }}>EVERYWHERE.</span>
            </h2>
            <p className="font-body text-sm leading-relaxed mb-8 max-w-sm" style={{ color: 'rgba(253,246,236,0.5)' }}>
              Zani's Et Al is more than a brand — it's a movement from the Caribbean.
              We design for those who move through the world on their own terms.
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
                <img src={src} alt="Zani's look" className="w-full h-full object-cover opacity-80 hover:opacity-100 transition-opacity duration-400" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function PayPalBanner() {
  return (
    <section className="py-10 border-y" style={{ background: 'var(--yellow)', borderColor: 'var(--yellow)' }}>
      <div className="container-safe flex flex-col sm:flex-row items-center justify-center gap-4 text-center sm:text-left">
        <div className="flex items-center gap-3">
          {/* PayPal logo mark */}
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
            <path d="M7.076 21.337H2.47a.641.641 0 0 1-.633-.74L4.944.901C5.026.382 5.474 0 5.998 0h7.46c2.57 0 4.578.543 5.69 1.81 1.01 1.15 1.304 2.42 1.012 4.287-.023.143-.047.288-.077.437-.983 5.05-4.349 6.797-8.647 6.797h-2.19c-.524 0-.968.382-1.05.9l-1.12 7.106zm14.146-14.42a3.35 3.35 0 0 0-.607-.541c-.013.076-.026.175-.041.254-.93 4.778-4.005 7.201-9.138 7.201h-2.19a.563.563 0 0 0-.556.479l-1.187 7.527h-.506l-.24 1.516a.56.56 0 0 0 .554.647h3.882c.46 0 .85-.334.922-.788.06-.26.76-4.852.816-5.09a.932.932 0 0 1 .923-.788h.58c3.76 0 6.705-1.528 7.565-5.946.36-1.847.174-3.388-.777-4.471z" fill="#009CDE"/>
            <path d="M6.635 8.803l.532-3.374.012-.074c.1-.634.552-1.097 1.12-1.097h2.168c4.14 0 6.57 2.008 5.993 6.193-.46 3.253-2.7 4.77-5.944 4.77H8.26a.706.706 0 0 0-.697.596L6.635 8.803z" fill="#003087"/>
          </svg>
          <p className="font-body font-bold text-sm" style={{ color: 'var(--black)' }}>
            We accept PayPal — shop securely and pay the way you trust.
          </p>
        </div>
        <Link to="/shop"
          className="font-body font-bold text-xs tracking-widest uppercase px-5 py-2.5 border-2 transition-all duration-200 flex-shrink-0"
          style={{ borderColor: 'var(--black)', color: 'var(--black)' }}
          onMouseEnter={e => { e.currentTarget.style.background='var(--black)'; e.currentTarget.style.color='var(--yellow)' }}
          onMouseLeave={e => { e.currentTarget.style.background='transparent'; e.currentTarget.style.color='var(--black)' }}>
          Shop Now
        </Link>
      </div>
    </section>
  )
}

function Newsletter() {
  const [email, setEmail] = useState('')
  const [done, setDone] = useState(false)
  return (
    <section className="py-14 md:py-20" style={{ background: 'var(--purple)' }}>
      <div className="container-safe text-center max-w-xl mx-auto">
        <div className="flex items-center justify-center gap-3 mb-4">
          <span className="w-8 h-0.5 bg-white/40" />
          <span className="text-[10px] font-body font-bold tracking-[0.25em] uppercase text-white/70">Stay Connected</span>
          <span className="w-8 h-0.5 bg-white/40" />
        </div>
        <h3 className="display-heading text-white mb-3" style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)' }}>
          GET EARLY ACCESS
        </h3>
        <p className="font-body text-sm mb-8 text-white/60">
          New drops, restocks, and exclusive offers — straight to your inbox.
        </p>
        {done ? (
          <p className="font-body font-bold text-sm text-white">You're on the list 🎉</p>
        ) : (
          <div className="flex flex-col sm:flex-row gap-0 max-w-md mx-auto">
            <input type="email" value={email} onChange={e => setEmail(e.target.value)}
              placeholder="your@email.com"
              className="flex-1 px-4 py-3 text-sm font-body focus:outline-none border-0"
              style={{ background: 'rgba(255,255,255,0.12)', color: 'white', borderBottom: '2px solid rgba(255,255,255,0.3)' }} />
            <button onClick={() => email && setDone(true)} className="btn-accent text-xs tracking-[0.15em] uppercase whitespace-nowrap">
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
      <PayPalBanner />
      <CategoriesSection />
      <EditorialBanner />
      <Newsletter />
    </>
  )
}
