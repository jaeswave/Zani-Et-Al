import React from 'react'
import { Link } from 'react-router-dom'
import { useCartStore } from '../../context/cartStore'
import { formatPrice } from '../../utils/products'
import { useLockBody } from '../../hooks/useReveal'

export default function CartDrawer() {
  const { items, isOpen, closeCart, removeItem, updateQuantity, subtotal } = useCartStore()
  const total = items.reduce((s, i) => s + i.product.price * i.quantity, 0)
  useLockBody(isOpen)

  return (
    <>
      {/* Overlay */}
      <div
        className={`fixed inset-0 bg-black/40 z-40 transition-opacity duration-400 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={closeCart}
      />

      {/* Drawer */}
      <div className={`fixed top-0 right-0 h-full w-full max-w-[420px] bg-[#FAF8F5] z-50 flex flex-col shadow-2xl cart-drawer ${isOpen ? 'open' : ''}`}>
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-zinc-100">
          <h2 className="display-heading text-2xl text-near-black">YOUR BAG</h2>
          <button onClick={closeCart} className="text-zinc-400 hover:text-near-black transition-colors">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full gap-4 text-center">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#d4d4d4" strokeWidth="1.2">
                <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/>
                <line x1="3" y1="6" x2="21" y2="6"/>
                <path d="M16 10a4 4 0 01-8 0"/>
              </svg>
              <p className="text-zinc-400 font-body text-sm tracking-wide">Your bag is empty</p>
              <button onClick={closeCart}>
                <Link to="/shop" className="btn-accent text-xs tracking-widest uppercase px-6 py-3">
                  <span>Shop Now</span>
                </Link>
              </button>
            </div>
          ) : (
            <div className="space-y-5">
              {items.map((item) => (
                <div key={item.key} className="flex gap-4">
                  <div className="w-20 h-24 bg-zinc-100 flex-shrink-0 overflow-hidden">
                    <img
                      src={item.product.images[0]}
                      alt={item.product.name}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </div>
                  <div className="flex-1 flex flex-col justify-between py-1">
                    <div>
                      <h4 className="font-body font-semibold text-sm text-near-black leading-tight">{item.product.name}</h4>
                      <p className="text-zinc-400 text-xs mt-0.5 font-body">{item.size} · {item.color}</p>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3 border border-zinc-200">
                        <button
                          onClick={() => updateQuantity(item.key, item.quantity - 1)}
                          className="w-7 h-7 flex items-center justify-center text-zinc-500 hover:text-near-black transition-colors text-lg leading-none"
                        >−</button>
                        <span className="text-xs font-semibold w-4 text-center font-body">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.key, item.quantity + 1)}
                          className="w-7 h-7 flex items-center justify-center text-zinc-500 hover:text-near-black transition-colors text-lg leading-none"
                        >+</button>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-sm font-semibold font-body">{formatPrice(item.product.price * item.quantity)}</span>
                        <button
                          onClick={() => removeItem(item.key)}
                          className="text-zinc-300 hover:text-red-400 transition-colors"
                        >
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
                          </svg>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="px-6 py-6 border-t border-zinc-100">
            <div className="flex justify-between items-center mb-1">
              <span className="text-xs text-zinc-400 font-body uppercase tracking-widest">Subtotal</span>
              <span className="text-xl font-display text-near-black">{formatPrice(total)}</span>
            </div>
            <p className="text-zinc-400 text-xs font-body mb-5">Shipping & taxes calculated at checkout</p>
            <Link to="/checkout" onClick={closeCart}>
              <button className="btn-accent w-full justify-center text-xs tracking-[0.15em] uppercase">
                <span>Checkout</span>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </button>
            </Link>
            <Link to="/cart" onClick={closeCart}>
              <button className="btn-outline w-full justify-center mt-3 text-xs tracking-[0.15em] uppercase">
                <span>View Bag</span>
              </button>
            </Link>
          </div>
        )}
      </div>
    </>
  )
}
