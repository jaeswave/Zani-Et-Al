import React, { useState, useEffect } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { PRODUCTS, formatPrice } from '../utils/products'
import { useCartStore } from '../context/cartStore'
import ProductCard from '../components/ui/ProductCard'

export default function ProductPage() {
  const { slug } = useParams()
  const navigate = useNavigate()
  const product = PRODUCTS.find(p => p.slug === slug)

  const [selectedSize, setSelectedSize] = useState(null)
  const [selectedColor, setSelectedColor] = useState(null)
  const [activeImg, setActiveImg] = useState(0)
  const [addedMsg, setAddedMsg] = useState(false)
  const [sizeError, setSizeError] = useState(false)
  const { addItem } = useCartStore()

  useEffect(() => {
    if (!product) navigate('/shop')
    else {
      setSelectedColor(product.colors[0])
      setActiveImg(0)
    }
  }, [product, navigate])

  if (!product) return null

  const related = PRODUCTS.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4)

  const handleAdd = () => {
    if (!selectedSize) { setSizeError(true); return }
    setSizeError(false)
    addItem(product, selectedSize, selectedColor)
    setAddedMsg(true)
    setTimeout(() => setAddedMsg(false), 2500)
  }

  const stockForSize = selectedSize ? product.stock[selectedSize] : null
  const isLowStock = stockForSize !== null && stockForSize <= 5 && stockForSize > 0
  const isOutOfStock = stockForSize === 0

  return (
    <main className="pt-24 md:pt-28 min-h-screen">
      {/* Breadcrumb */}
      <div className="container-safe py-4">
        <div className="flex items-center gap-2 text-[10px] font-body tracking-[0.15em] uppercase text-zinc-400">
          <Link to="/" className="hover:text-near-black transition-colors">Home</Link>
          <span>/</span>
          <Link to="/shop" className="hover:text-near-black transition-colors">Shop</Link>
          <span>/</span>
          <Link to={`/shop?category=${product.category}`} className="hover:text-near-black transition-colors">{product.category}</Link>
          <span>/</span>
          <span className="text-near-black">{product.name}</span>
        </div>
      </div>

      <div className="container-safe pb-20">
        <div className="grid md:grid-cols-2 lg:grid-cols-[1fr_480px] gap-10 lg:gap-20">
          {/* Images */}
          <div className="flex gap-3">
            {/* Thumbnails */}
            <div className="flex flex-col gap-2 w-16 flex-shrink-0">
              {product.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImg(i)}
                  className={`aspect-square overflow-hidden border-2 transition-all ${activeImg === i ? 'border-near-black' : 'border-transparent opacity-60 hover:opacity-100'}`}
                >
                  <img src={img} alt="" loading="lazy" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>

            {/* Main image */}
            <div className="flex-1 aspect-[3/4] bg-zinc-100 overflow-hidden relative">
              <img
                src={product.images[activeImg]}
                alt={product.name}
                className="w-full h-full object-cover transition-opacity duration-300"
              />
              {product.badge && (
                <span className={`absolute top-4 left-4 text-[10px] font-body font-semibold tracking-widest uppercase px-3 py-1.5 ${
                  product.badge === 'New' || product.badge === 'Sale' ? 'bg-accent text-white' : 'bg-near-black text-white'
                }`}>
                  {product.badge}
                </span>
              )}
            </div>
          </div>

          {/* Product info */}
          <div className="py-2">
            <span className="text-[10px] font-body font-semibold tracking-[0.2em] uppercase text-zinc-400">{product.category}</span>
            <h1 className="editorial-heading text-3xl md:text-4xl text-near-black mt-2 mb-4">{product.name}</h1>

            {/* Price */}
            <div className="flex items-center gap-4 mb-6">
              <span className="font-body font-bold text-2xl text-near-black">{formatPrice(product.price)}</span>
              {product.originalPrice && (
                <span className="font-body text-zinc-400 text-base line-through">{formatPrice(product.originalPrice)}</span>
              )}
              {product.originalPrice && (
                <span className="text-[10px] font-body font-semibold bg-accent text-white px-2 py-1 uppercase tracking-wider">
                  Save {Math.round((1 - product.price / product.originalPrice) * 100)}%
                </span>
              )}
            </div>

            <p className="text-zinc-500 font-body text-sm leading-relaxed mb-8">{product.description}</p>

            {/* Color */}
            <div className="mb-6">
              <div className="flex items-center justify-between mb-3">
                <span className="text-[10px] font-body font-semibold tracking-[0.2em] uppercase text-near-black">Color</span>
                <span className="text-xs font-body text-zinc-500">{selectedColor}</span>
              </div>
              <div className="flex gap-2 flex-wrap">
                {product.colors.map(c => (
                  <button
                    key={c}
                    onClick={() => setSelectedColor(c)}
                    className={`px-4 py-2 text-xs font-body font-medium tracking-wide transition-all ${
                      selectedColor === c ? 'bg-near-black text-white' : 'border border-zinc-200 text-zinc-500 hover:border-near-black'
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>

            {/* Size */}
            <div className="mb-8">
              <div className="flex items-center justify-between mb-3">
                <span className={`text-[10px] font-body font-semibold tracking-[0.2em] uppercase ${sizeError ? 'text-accent' : 'text-near-black'}`}>
                  {sizeError ? 'Please select a size' : 'Size'}
                </span>
                <button className="text-xs font-body text-zinc-400 underline">Size Guide</button>
              </div>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map(s => {
                  const stock = product.stock[s]
                  const outOfStock = stock === 0
                  return (
                    <button
                      key={s}
                      disabled={outOfStock}
                      onClick={() => { setSelectedSize(s); setSizeError(false) }}
                      className={`w-12 h-12 text-xs font-body font-semibold tracking-wide transition-all relative ${
                        selectedSize === s
                          ? 'bg-near-black text-white'
                          : outOfStock
                          ? 'border border-zinc-100 text-zinc-300 cursor-not-allowed line-through'
                          : 'border border-zinc-200 text-zinc-600 hover:border-near-black hover:text-near-black'
                      }`}
                    >
                      {s}
                    </button>
                  )
                })}
              </div>
              {isLowStock && !isOutOfStock && (
                <p className="mt-2 text-accent text-xs font-body font-semibold">
                  Only {stockForSize} left in size {selectedSize}
                </p>
              )}
            </div>

            {/* Add to cart */}
            <div className="flex gap-3 mb-6">
              <button
                onClick={handleAdd}
                disabled={isOutOfStock}
                className={`flex-1 py-4 font-body font-semibold text-xs tracking-[0.2em] uppercase flex items-center justify-center gap-3 transition-all duration-300 ${
                  addedMsg
                    ? 'bg-green-600 text-white'
                    : isOutOfStock
                    ? 'bg-zinc-100 text-zinc-300 cursor-not-allowed'
                    : 'bg-near-black text-white hover:bg-accent'
                }`}
              >
                {addedMsg ? (
                  <>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <polyline points="20 6 9 17 4 12"/>
                    </svg>
                    Added to Bag
                  </>
                ) : isOutOfStock ? (
                  'Out of Stock'
                ) : (
                  <>
                    Add to Bag
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/>
                      <line x1="3" y1="6" x2="21" y2="6"/>
                      <path d="M16 10a4 4 0 01-8 0"/>
                    </svg>
                  </>
                )}
              </button>

              {/* Wishlist */}
              <button className="w-14 h-14 border border-zinc-200 flex items-center justify-center text-zinc-400 hover:border-near-black hover:text-near-black transition-all">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/>
                </svg>
              </button>
            </div>

            {/* Trust signals */}
            <div className="border-t border-zinc-100 pt-6 grid grid-cols-3 gap-4">
              {[
                { icon: '🚚', label: 'Free Shipping', sub: 'Orders over $150' },
                { icon: '↩️', label: 'Easy Returns', sub: '30-day policy' },
                { icon: '🔒', label: 'Secure Pay', sub: 'Stripe encrypted' },
              ].map(({ icon, label, sub }) => (
                <div key={label} className="text-center">
                  <span className="text-xl block mb-1">{icon}</span>
                  <p className="text-[10px] font-body font-semibold uppercase tracking-wide text-near-black">{label}</p>
                  <p className="text-[9px] font-body text-zinc-400">{sub}</p>
                </div>
              ))}
            </div>

            {/* Details accordion */}
            <div className="mt-6 border-t border-zinc-100 pt-6">
              <h4 className="text-[10px] font-body font-semibold tracking-[0.2em] uppercase text-near-black mb-3">Product Details</h4>
              <ul className="space-y-1.5">
                {product.details.map((d, i) => (
                  <li key={i} className="flex items-start gap-2 text-xs font-body text-zinc-500">
                    <span className="w-1 h-1 rounded-full bg-accent mt-1.5 flex-shrink-0" />
                    {d}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Related products */}
        {related.length > 0 && (
          <div className="mt-20 pt-16 border-t border-zinc-100">
            <div className="flex items-end justify-between mb-10">
              <h2 className="display-heading text-5xl md:text-6xl text-near-black">YOU MAY ALSO LIKE</h2>
              <Link to={`/shop?category=${product.category}`}
                className="text-xs font-body font-semibold tracking-[0.15em] uppercase text-zinc-400 hover:text-near-black transition-colors">
                View All →
              </Link>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {related.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          </div>
        )}
      </div>
    </main>
  )
}
