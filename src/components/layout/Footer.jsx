import React from 'react'
import { Link } from 'react-router-dom'
import Logo from '../ui/Logo'

export default function Footer() {
  return (
    <footer style={{ background: 'var(--black)' }}>
      {/* Top CTA strip */}
      <div className="border-b" style={{ borderColor: 'rgba(250,248,245,0.08)' }}>
        <div className="container-safe py-10 md:py-14 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <h3 className="display-heading text-white mb-1" style={{ fontSize: 'clamp(2rem, 5vw, 4rem)' }}>
              WEAR IT YOUR WAY.
            </h3>
            <p className="font-body text-sm" style={{ color: 'rgba(250,248,245,0.4)' }}>
              Free shipping on orders over $150.
            </p>
          </div>
          <Link to="/shop" className="btn-accent text-xs tracking-[0.2em] uppercase flex-shrink-0">
            Shop Collection
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
          </Link>
        </div>
      </div>

      {/* Main footer grid */}
      <div className="container-safe pt-12 md:pt-16 pb-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 mb-12">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <Logo variant="light" size="sm" />
            <p className="font-body text-xs leading-relaxed mt-4 max-w-[200px]" style={{ color: 'rgba(250,248,245,0.4)' }}>
              Contemporary streetwear from the island of Tobago. Designed for those who move on their own terms.
            </p>
          </div>

          {[
            {
              title: 'Shop',
              links: [['All Products','/shop'],['T-Shirts','/shop?category=T-Shirts'],
                      ['Sweatshirts','/shop?category=Sweatshirts'],['Hoodies','/shop?category=Hoodies']]
            },
            {
              title: 'Info',
              links: [['About','/contact'],['Contact','/contact'],['Sizing Guide','/contact'],['Returns','/contact']]
            },
            {
              title: 'Connect',
              links: [['Instagram','#'],['TikTok','#'],['WhatsApp','#'],['Email','#']]
            }
          ].map(({ title, links }) => (
            <div key={title}>
              <h4 className="font-body font-semibold text-[10px] tracking-[0.25em] uppercase mb-4"
                style={{ color: 'rgba(250,248,245,0.35)' }}>{title}</h4>
              <div className="flex flex-col gap-2.5">
                {links.map(([label, to]) => (
                  <Link key={label} to={to}
                    className="font-body text-xs transition-colors"
                    style={{ color: 'rgba(250,248,245,0.55)' }}
                    onMouseEnter={e => e.target.style.color='#FAF8F5'}
                    onMouseLeave={e => e.target.style.color='rgba(250,248,245,0.55)'}>
                    {label}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="border-t pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3"
          style={{ borderColor: 'rgba(250,248,245,0.08)' }}>
          <p className="font-body text-[10px] tracking-widest uppercase" style={{ color: 'rgba(250,248,245,0.25)' }}>
            © {new Date().getFullYear()} Zani's Et Al. All rights reserved.
          </p>
          <p className="font-body text-[10px] tracking-widest uppercase" style={{ color: 'rgba(250,248,245,0.25)' }}>
            Made in Tobago 🌴
          </p>
        </div>
      </div>
    </footer>
  )
}
