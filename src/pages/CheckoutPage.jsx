import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useCartStore } from '../context/cartStore'
import { formatPrice } from '../utils/products'

function OrderConfirmation({ orderNum }) {
  return (
    <div className="text-center max-w-md mx-auto py-20 px-6">
      <div className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6"
        style={{ background: 'rgba(244,98,42,0.1)' }}>
        <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#F4622A" strokeWidth="2">
          <polyline points="20 6 9 17 4 12"/>
        </svg>
      </div>
      <h2 className="display-heading text-5xl mb-3" style={{ color: 'var(--black)' }}>ORDER PLACED!</h2>
      <p className="font-body text-sm leading-relaxed mb-2" style={{ color: 'var(--warm-500)' }}>
        Thank you for your order. A confirmation has been sent to your email.
      </p>
      <p className="font-body font-bold text-sm mb-8" style={{ color: 'var(--black)' }}>Order #{orderNum}</p>
      <Link to="/shop" className="btn-accent text-xs tracking-[0.15em] uppercase px-8 py-4">
        Continue Shopping
      </Link>
    </div>
  )
}

// PayPal redirect button
function PayPalButton({ total, onSuccess }) {
  const [loading, setLoading] = useState(false)

  const handlePayPal = () => {
    setLoading(true)
    // Build a PayPal.me or PayPal checkout link
    // Replace ZANIS_PAYPAL_EMAIL with the real PayPal business email
    const paypalEmail = 'zanis@example.com' // ← client should replace this
    const amount = total.toFixed(2)
    const currency = 'USD'
    const description = encodeURIComponent("Zani's Et Al Order")
    // PayPal.me deep link — simplest integration, no backend needed
    const paypalUrl = `https://www.paypal.com/cgi-bin/webscr?cmd=_xclick&business=${encodeURIComponent(paypalEmail)}&amount=${amount}&currency_code=${currency}&item_name=${description}&no_shipping=0&return=${encodeURIComponent(window.location.origin + '/checkout?success=1')}&cancel_return=${encodeURIComponent(window.location.origin + '/checkout')}`

    // Open PayPal in new tab
    window.open(paypalUrl, '_blank')

    // After redirecting, simulate success for demo
    // In production you'd verify via PayPal webhook/IPN
    setTimeout(() => {
      setLoading(false)
      onSuccess()
    }, 3000)
  }

  return (
    <button onClick={handlePayPal} disabled={loading}
      className="w-full py-4 font-body font-bold text-sm tracking-wider flex items-center justify-center gap-3 transition-all duration-200"
      style={{ background: '#FFC439', color: '#003087', opacity: loading ? 0.7 : 1 }}>
      {loading ? (
        <span>Redirecting to PayPal...</span>
      ) : (
        <>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <path d="M7.076 21.337H2.47a.641.641 0 0 1-.633-.74L4.944.901C5.026.382 5.474 0 5.998 0h7.46c2.57 0 4.578.543 5.69 1.81 1.01 1.15 1.304 2.42 1.012 4.287-.023.143-.047.288-.077.437-.983 5.05-4.349 6.797-8.647 6.797h-2.19c-.524 0-.968.382-1.05.9l-1.12 7.106zm14.146-14.42a3.35 3.35 0 0 0-.607-.541c-.013.076-.026.175-.041.254-.93 4.778-4.005 7.201-9.138 7.201h-2.19a.563.563 0 0 0-.556.479l-1.187 7.527h-.506l-.24 1.516a.56.56 0 0 0 .554.647h3.882c.46 0 .85-.334.922-.788.06-.26.76-4.852.816-5.09a.932.932 0 0 1 .923-.788h.58c3.76 0 6.705-1.528 7.565-5.946.36-1.847.174-3.388-.777-4.471z" fill="#009CDE"/>
          </svg>
          Pay with PayPal
        </>
      )}
    </button>
  )
}

export default function CheckoutPage() {
  const { items, clearCart } = useCartStore()
  const [step, setStep] = useState(1)
  const [confirmed, setConfirmed] = useState(false)
  const [orderNum] = useState(() => `ZA-${Math.floor(100000 + Math.random() * 900000)}`)
  const [payMethod, setPayMethod] = useState('paypal') // 'paypal' | 'card'
  const [processing, setProcessing] = useState(false)

  const subtotal = items.reduce((s, i) => s + i.product.price * i.quantity, 0)
  const shipping = subtotal >= 150 ? 0 : 12
  const total = subtotal + shipping

  const [info, setInfo] = useState({
    firstName: '', lastName: '', email: '', phone: '',
    address: '', city: '', country: 'Trinidad & Tobago', zip: '',
  })
  const handleInfo = (e) => setInfo({ ...info, [e.target.name]: e.target.value })

  const handleCardPayment = (e) => {
    e.preventDefault()
    setProcessing(true)
    setTimeout(() => { setProcessing(false); setConfirmed(true); clearCart() }, 2000)
  }

  if (items.length === 0 && !confirmed) {
    return (
      <main className="pt-32 min-h-screen flex flex-col items-center justify-center" style={{ background: 'var(--off-white)' }}>
        <p className="font-body text-sm mb-4" style={{ color: 'var(--warm-500)' }}>Your cart is empty.</p>
        <Link to="/shop" className="btn-accent text-xs tracking-[0.15em] uppercase px-8 py-4">Shop Now</Link>
      </main>
    )
  }

  if (confirmed) {
    return (
      <main className="pt-24 min-h-screen" style={{ background: 'var(--off-white)' }}>
        <div className="max-w-[1000px] mx-auto px-6">
          <OrderConfirmation orderNum={orderNum} />
        </div>
      </main>
    )
  }

  return (
    <main className="pt-20 min-h-screen pb-20" style={{ background: 'var(--off-white)' }}>
      <div className="max-w-[1100px] mx-auto px-4 sm:px-6">

        {/* Header */}
        <div className="py-8 border-b mb-8" style={{ borderColor: 'var(--cream-dark)' }}>
          <div className="flex items-center gap-3 mb-1">
            <span className="section-divider" />
            <span className="text-[10px] font-body font-bold tracking-[0.25em] uppercase" style={{ color: 'var(--orange)' }}>
              Secure Checkout
            </span>
          </div>
          <h1 className="display-heading text-4xl md:text-6xl" style={{ color: 'var(--black)' }}>CHECKOUT</h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-10">

          {/* Left — Steps */}
          <div>
            {/* Step indicators */}
            <div className="flex items-center gap-3 mb-8">
              {[1, 2].map(s => (
                <React.Fragment key={s}>
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold font-body"
                      style={{ background: step >= s ? 'var(--orange)' : 'var(--cream-dark)', color: step >= s ? 'white' : 'var(--warm-500)' }}>
                      {s}
                    </div>
                    <span className="text-xs font-body font-semibold" style={{ color: step >= s ? 'var(--black)' : 'var(--warm-500)' }}>
                      {s === 1 ? 'Your Info' : 'Payment'}
                    </span>
                  </div>
                  {s < 2 && <div className="flex-1 h-px" style={{ background: 'var(--cream-dark)' }} />}
                </React.Fragment>
              ))}
            </div>

            {/* Step 1 — Info */}
            {step === 1 && (
              <form onSubmit={e => { e.preventDefault(); setStep(2) }} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-body font-semibold tracking-wider uppercase mb-1.5" style={{ color: 'var(--warm-700)' }}>First Name</label>
                    <input name="firstName" value={info.firstName} onChange={handleInfo} required className="input-field" />
                  </div>
                  <div>
                    <label className="block text-xs font-body font-semibold tracking-wider uppercase mb-1.5" style={{ color: 'var(--warm-700)' }}>Last Name</label>
                    <input name="lastName" value={info.lastName} onChange={handleInfo} required className="input-field" />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-body font-semibold tracking-wider uppercase mb-1.5" style={{ color: 'var(--warm-700)' }}>Email</label>
                  <input name="email" type="email" value={info.email} onChange={handleInfo} required className="input-field" />
                </div>
                <div>
                  <label className="block text-xs font-body font-semibold tracking-wider uppercase mb-1.5" style={{ color: 'var(--warm-700)' }}>Phone</label>
                  <input name="phone" type="tel" value={info.phone} onChange={handleInfo} className="input-field" />
                </div>
                <div>
                  <label className="block text-xs font-body font-semibold tracking-wider uppercase mb-1.5" style={{ color: 'var(--warm-700)' }}>Address</label>
                  <input name="address" value={info.address} onChange={handleInfo} required className="input-field" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-body font-semibold tracking-wider uppercase mb-1.5" style={{ color: 'var(--warm-700)' }}>City</label>
                    <input name="city" value={info.city} onChange={handleInfo} required className="input-field" />
                  </div>
                  <div>
                    <label className="block text-xs font-body font-semibold tracking-wider uppercase mb-1.5" style={{ color: 'var(--warm-700)' }}>Country</label>
                    <select name="country" value={info.country} onChange={handleInfo} className="input-field">
                      <option>Trinidad & Tobago</option>
                      <option>Jamaica</option>
                      <option>Barbados</option>
                      <option>United States</option>
                      <option>United Kingdom</option>
                      <option>Canada</option>
                      <option>Nigeria</option>
                      <option>Other</option>
                    </select>
                  </div>
                </div>
                <button type="submit" className="btn-accent w-full justify-center text-xs tracking-[0.15em] uppercase mt-4">
                  Continue to Payment
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                </button>
              </form>
            )}

            {/* Step 2 — Payment */}
            {step === 2 && (
              <div className="space-y-5">
                <button onClick={() => setStep(1)}
                  className="flex items-center gap-2 text-xs font-body font-semibold tracking-wider uppercase mb-4"
                  style={{ color: 'var(--warm-500)' }}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
                  Back
                </button>

                {/* Payment method selector */}
                <div className="grid grid-cols-2 gap-3 mb-6">
                  {[
                    { id: 'paypal', label: 'PayPal', icon: '🅿️' },
                    { id: 'card', label: 'Credit Card', icon: '💳' },
                  ].map(m => (
                    <button key={m.id} onClick={() => setPayMethod(m.id)}
                      className="py-3 px-4 border-2 flex items-center gap-2 font-body font-semibold text-sm transition-all duration-200"
                      style={{
                        borderColor: payMethod === m.id ? 'var(--orange)' : 'var(--cream-dark)',
                        background: payMethod === m.id ? 'rgba(244,98,42,0.06)' : 'white',
                        color: 'var(--black)'
                      }}>
                      <span>{m.icon}</span> {m.label}
                    </button>
                  ))}
                </div>

                {/* PayPal */}
                {payMethod === 'paypal' && (
                  <div className="rounded-none border p-5 space-y-4" style={{ borderColor: 'var(--cream-dark)', background: 'white' }}>
                    <p className="font-body text-sm" style={{ color: 'var(--warm-700)' }}>
                      You'll be redirected to PayPal to complete your payment securely.
                      After payment, return here for your order confirmation.
                    </p>
                    <div className="flex items-center gap-2 text-xs font-body" style={{ color: 'var(--warm-500)' }}>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
                      Secured by PayPal — we never see your payment details
                    </div>
                    <PayPalButton total={total} onSuccess={() => { setConfirmed(true); clearCart() }} />
                  </div>
                )}

                {/* Card */}
                {payMethod === 'card' && (
                  <form onSubmit={handleCardPayment} className="space-y-4 border p-5" style={{ borderColor: 'var(--cream-dark)', background: 'white' }}>
                    <p className="font-body text-xs" style={{ color: 'var(--warm-500)' }}>
                      Card payments coming soon. Please use PayPal for now.
                    </p>
                    <div>
                      <label className="block text-xs font-body font-semibold tracking-wider uppercase mb-1.5" style={{ color: 'var(--warm-700)' }}>Card Number</label>
                      <input placeholder="1234 5678 9012 3456" className="input-field" disabled />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-body font-semibold tracking-wider uppercase mb-1.5" style={{ color: 'var(--warm-700)' }}>Expiry</label>
                        <input placeholder="MM / YY" className="input-field" disabled />
                      </div>
                      <div>
                        <label className="block text-xs font-body font-semibold tracking-wider uppercase mb-1.5" style={{ color: 'var(--warm-700)' }}>CVC</label>
                        <input placeholder="123" className="input-field" disabled />
                      </div>
                    </div>
                    <div className="p-3 text-xs font-body" style={{ background: 'rgba(245,197,24,0.15)', color: 'var(--warm-700)' }}>
                      ⚠️ Card payments are coming soon. Use PayPal to complete your purchase today.
                    </div>
                    <button type="button" onClick={() => setPayMethod('paypal')} className="btn-accent w-full justify-center text-xs tracking-widest uppercase">
                      Switch to PayPal
                    </button>
                  </form>
                )}
              </div>
            )}
          </div>

          {/* Right — Order summary */}
          <div>
            <div className="border p-5 sticky top-24" style={{ borderColor: 'var(--cream-dark)', background: 'white' }}>
              <h3 className="font-body font-bold text-xs tracking-[0.2em] uppercase mb-5 pb-4 border-b"
                style={{ color: 'var(--warm-700)', borderColor: 'var(--cream-dark)' }}>
                Order Summary
              </h3>
              <div className="space-y-3 mb-5">
                {items.map(item => (
                  <div key={`${item.product.id}-${item.size}`} className="flex gap-3">
                    <div className="w-14 h-16 flex-shrink-0 overflow-hidden" style={{ background: 'var(--cream)' }}>
                      <img src={item.product.images[0]} alt={item.product.name}
                        className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-body font-semibold text-xs truncate" style={{ color: 'var(--black)' }}>{item.product.name}</p>
                      <p className="font-body text-xs mt-0.5" style={{ color: 'var(--warm-500)' }}>
                        {item.size} · Qty {item.quantity}
                      </p>
                      <p className="font-body font-bold text-xs mt-1" style={{ color: 'var(--orange)' }}>
                        {formatPrice(item.product.price * item.quantity)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="border-t pt-4 space-y-2" style={{ borderColor: 'var(--cream-dark)' }}>
                <div className="flex justify-between text-xs font-body" style={{ color: 'var(--warm-500)' }}>
                  <span>Subtotal</span><span>{formatPrice(subtotal)}</span>
                </div>
                <div className="flex justify-between text-xs font-body" style={{ color: 'var(--warm-500)' }}>
                  <span>Shipping</span>
                  <span>{shipping === 0 ? <span style={{ color: 'var(--orange)' }}>Free</span> : formatPrice(shipping)}</span>
                </div>
                <div className="flex justify-between font-body font-bold text-sm pt-2 border-t" style={{ color: 'var(--black)', borderColor: 'var(--cream-dark)' }}>
                  <span>Total</span><span style={{ color: 'var(--orange)' }}>{formatPrice(total)}</span>
                </div>
              </div>
              {shipping > 0 && (
                <p className="text-[10px] font-body mt-3" style={{ color: 'var(--warm-500)' }}>
                  Add {formatPrice(150 - subtotal)} more for free shipping
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
