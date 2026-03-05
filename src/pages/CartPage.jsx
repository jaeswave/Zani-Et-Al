import React from 'react'
import { Link } from 'react-router-dom'
import { useCartStore } from '../context/cartStore'
import { formatPrice } from '../utils/products'

export default function CartPage() {
  const { items, removeItem, updateQuantity } = useCartStore()
  const subtotal = items.reduce((s, i) => s + i.product.price * i.quantity, 0)
  const shipping = subtotal >= 150 ? 0 : 12
  const total = subtotal + shipping

  if (items.length === 0) {
    return (
      <main className="pt-32 min-h-screen flex flex-col items-center justify-center px-6 text-center">
        <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#d4d4d4" strokeWidth="1">
          <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/>
          <line x1="3" y1="6" x2="21" y2="6"/>
          <path d="M16 10a4 4 0 01-8 0"/>
        </svg>
        <h2 className="display-heading text-5xl text-near-black mt-6 mb-3">YOUR BAG IS EMPTY</h2>
        <p className="text-zinc-400 font-body text-sm mb-8">Looks like you haven't added anything yet.</p>
        <Link to="/shop" className="btn-accent text-xs tracking-[0.15em] uppercase px-8 py-4">
          <span>Continue Shopping</span>
        </Link>
      </main>
    )
  }

  return (
    <main className="pt-24 md:pt-32 min-h-screen pb-20">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="mb-10">
          <span className="text-[10px] font-body font-semibold tracking-[0.25em] uppercase text-zinc-400">Review</span>
          <h1 className="display-heading text-7xl md:text-9xl text-near-black">YOUR BAG</h1>
        </div>

        <div className="grid lg:grid-cols-[1fr_360px] gap-12">
          {/* Items */}
          <div>
            {/* Header row */}
            <div className="hidden md:grid grid-cols-[2fr_1fr_1fr_40px] gap-4 pb-3 border-b border-zinc-200 text-[10px] font-body font-semibold tracking-[0.2em] uppercase text-zinc-400">
              <span>Product</span>
              <span className="text-center">Quantity</span>
              <span className="text-right">Total</span>
              <span />
            </div>

            <div className="divide-y divide-zinc-100">
              {items.map(item => (
                <div key={item.key} className="py-6 grid md:grid-cols-[2fr_1fr_1fr_40px] gap-4 items-center">
                  {/* Product info */}
                  <div className="flex gap-4">
                    <Link to={`/product/${item.product.slug}`} className="w-20 h-24 bg-zinc-100 flex-shrink-0 overflow-hidden">
                      <img src={item.product.images[0]} alt={item.product.name} className="w-full h-full object-cover" loading="lazy" />
                    </Link>
                    <div className="py-1">
                      <Link to={`/product/${item.product.slug}`}>
                        <h3 className="font-body font-semibold text-sm text-near-black hover:text-accent transition-colors leading-tight">
                          {item.product.name}
                        </h3>
                      </Link>
                      <p className="text-zinc-400 text-xs font-body mt-1">{item.size} · {item.color}</p>
                      <p className="font-body font-semibold text-sm text-near-black mt-1 md:hidden">{formatPrice(item.product.price)}</p>
                    </div>
                  </div>

                  {/* Quantity */}
                  <div className="flex items-center justify-center">
                    <div className="flex items-center border border-zinc-200">
                      <button onClick={() => updateQuantity(item.key, item.quantity - 1)}
                        className="w-9 h-9 flex items-center justify-center text-zinc-400 hover:text-near-black transition-colors text-lg">−</button>
                      <span className="w-8 text-center text-sm font-semibold font-body">{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.key, item.quantity + 1)}
                        className="w-9 h-9 flex items-center justify-center text-zinc-400 hover:text-near-black transition-colors text-lg">+</button>
                    </div>
                  </div>

                  {/* Line total */}
                  <div className="hidden md:block text-right">
                    <span className="font-body font-semibold text-sm text-near-black">{formatPrice(item.product.price * item.quantity)}</span>
                  </div>

                  {/* Remove */}
                  <button onClick={() => removeItem(item.key)}
                    className="flex items-center justify-center text-zinc-300 hover:text-red-400 transition-colors">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
                    </svg>
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Order summary */}
          <div className="bg-zinc-50 p-7 h-fit">
            <h2 className="display-heading text-3xl text-near-black mb-6">ORDER SUMMARY</h2>

            <div className="space-y-3 mb-6">
              <div className="flex justify-between text-sm font-body text-zinc-500">
                <span>Subtotal ({items.reduce((s, i) => s + i.quantity, 0)} items)</span>
                <span className="font-semibold text-near-black">{formatPrice(subtotal)}</span>
              </div>
              <div className="flex justify-between text-sm font-body text-zinc-500">
                <span>Shipping</span>
                <span className={`font-semibold ${shipping === 0 ? 'text-green-600' : 'text-near-black'}`}>
                  {shipping === 0 ? 'FREE' : formatPrice(shipping)}
                </span>
              </div>
              {shipping > 0 && (
                <p className="text-[10px] font-body text-zinc-400">
                  Add {formatPrice(150 - subtotal)} more for free shipping
                </p>
              )}
              <div className="border-t border-zinc-200 pt-3 flex justify-between">
                <span className="font-body font-semibold text-near-black">Total</span>
                <span className="font-body font-bold text-xl text-near-black">{formatPrice(total)}</span>
              </div>
            </div>

            <Link to="/checkout">
              <button className="btn-accent w-full justify-center text-xs tracking-[0.15em] uppercase py-4">
                <span>Checkout</span>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </button>
            </Link>

            <Link to="/shop">
              <button className="btn-outline w-full justify-center mt-3 text-xs tracking-[0.15em] uppercase">
                <span>Continue Shopping</span>
              </button>
            </Link>

            {/* Promo code */}
            <div className="mt-5">
              <div className="flex gap-0">
                <input type="text" placeholder="Promo code" className="input-base border-r-0 text-xs" />
                <button className="border border-zinc-200 px-4 text-xs font-body font-semibold uppercase tracking-wide text-zinc-500 hover:text-near-black hover:border-near-black transition-all">
                  Apply
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
