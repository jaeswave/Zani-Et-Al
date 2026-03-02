import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { formatPrice } from '../../utils/products'
import { useCartStore } from '../../context/cartStore'

export default function ProductCard({ product }) {
  const [imgLoaded, setImgLoaded] = useState(false)
  const [hovered, setHovered] = useState(false)
  const { addItem } = useCartStore()

  const handleQuickAdd = (e) => {
    e.preventDefault()
    e.stopPropagation()
    // Add with default first size and color
    addItem(product, product.sizes[2] || product.sizes[0], product.colors[0])
  }

  const badgeClass = {
    'Bestseller': 'badge-black',
    'New': 'badge-coral',
    'Sale': 'badge-coral',
  }[product.badge] || 'badge-black'

  return (
    <Link
      to={`/product/${product.slug}`}
      className="product-card block group"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Image */}
      <div className="relative aspect-[3/4] bg-zinc-100 overflow-hidden mb-3">
        {product.badge && (
          <span className={`product-badge ${badgeClass}`}>
            {product.badge}
          </span>
        )}

        {/* Primary image */}
        <img
          src={product.images[0]}
          alt={product.name}
          loading="lazy"
          onLoad={() => setImgLoaded(true)}
          className={`card-image absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${
            imgLoaded ? 'opacity-100' : 'opacity-0'
          }`}
        />

        {/* Secondary image on hover */}
        {product.images[1] && (
          <img
            src={product.images[1]}
            alt={product.name}
            loading="lazy"
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-400 ${
              hovered ? 'opacity-100' : 'opacity-0'
            }`}
          />
        )}

        {/* Shimmer loading state */}
        {!imgLoaded && (
          <div className="absolute inset-0 bg-gradient-to-r from-zinc-100 via-zinc-200 to-zinc-100 animate-pulse" />
        )}

        {/* Quick add overlay */}
        <div className="card-overlay absolute bottom-0 left-0 right-0 p-4">
          <button
            onClick={handleQuickAdd}
            className="w-full bg-zinc-950 text-white text-xs font-body font-semibold tracking-[0.15em] uppercase py-3 hover:bg-coral-500 transition-colors duration-200"
            style={{ '--tw-bg-opacity': 1 }}
          >
            Quick Add
          </button>
        </div>
      </div>

      {/* Info */}
      <div className="px-0.5">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-body font-medium text-zinc-950 text-sm leading-snug group-hover:text-coral-500 transition-colors duration-200">
            {product.name}
          </h3>
          <div className="text-right flex-shrink-0">
            {product.originalPrice && (
              <span className="text-zinc-400 text-xs line-through font-body block">
                {formatPrice(product.originalPrice)}
              </span>
            )}
            <span className={`font-body font-semibold text-sm ${product.originalPrice ? 'text-coral-500' : 'text-zinc-950'}`}>
              {formatPrice(product.price)}
            </span>
          </div>
        </div>
        <p className="text-zinc-400 text-xs font-body mt-0.5">{product.category}</p>
        {/* Color dots */}
        <div className="flex gap-1.5 mt-2">
          {product.colors.slice(0, 4).map((c) => (
            <span key={c} className="text-[9px] font-body text-zinc-400 border border-zinc-200 px-1.5 py-0.5 uppercase tracking-wide">{c}</span>
          ))}
        </div>
      </div>
    </Link>
  )
}
