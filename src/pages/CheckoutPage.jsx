import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useCartStore } from '../context/cartStore'
import { formatPrice } from '../utils/products'

// Note: For real Stripe integration, install @stripe/react-stripe-js and @stripe/stripe-js
// Then wrap the payment form with <Elements stripe={stripePromise}>
// The PaymentElement component handles card input securely

function OrderConfirmation({ orderNum }) {
  return (
    <div className="text-center max-w-md mx-auto py-20 px-6">
      <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-6">
        <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="2">
          <polyline points="20 6 9 17 4 12"/>
        </svg>
      </div>
      <h2 className="display-heading text-5xl text-near-black mb-3">ORDER PLACED!</h2>
      <p className="text-zinc-400 font-body text-sm leading-relaxed mb-2">
        Thank you for your order. A confirmation has been sent to your email.
      </p>
      <p className="text-near-black font-body font-semibold text-sm mb-8">
        Order #{orderNum}
      </p>
      <Link to="/shop">
        <button className="btn-accent text-xs tracking-[0.15em] uppercase px-8 py-4">
          <span>Continue Shopping</span>
        </button>
      </Link>
    </div>
  )
}

export default function CheckoutPage() {
  const { items, clearCart } = useCartStore()
  const navigate = useNavigate()
  const [step, setStep] = useState(1) // 1: info, 2: payment
  const [confirmed, setConfirmed] = useState(false)
  const [orderNum] = useState(() => `ZA-${Math.floor(100000 + Math.random() * 900000)}`)
  const [processing, setProcessing] = useState(false)

  const subtotal = items.reduce((s, i) => s + i.product.price * i.quantity, 0)
  const shipping = subtotal >= 150 ? 0 : 12
  const total = subtotal + shipping

  const [info, setInfo] = useState({
    firstName: '', lastName: '', email: '', phone: '',
    address: '', city: '', country: 'Trinidad & Tobago', zip: '',
  })

  const handleInfo = (e) => setInfo({ ...info, [e.target.name]: e.target.value })

  const handlePayment = async (e) => {
    e.preventDefault()
    setProcessing(true)
    // In production: call your Stripe backend to create a payment intent
    // await stripe.confirmCardPayment(clientSecret, { payment_method: { card: cardElement } })
    setTimeout(() => {
      setProcessing(false)
      setConfirmed(true)
      clearCart()
    }, 2000)
  }

  if (items.length === 0 && !confirmed) {
    return (
      <main className="pt-32 min-h-screen flex flex-col items-center justify-center">
        <p className="text-zinc-400 font-body text-sm mb-4">Your cart is empty.</p>
        <Link to="/shop" className="btn-accent text-xs tracking-[0.15em] uppercase px-8 py-4"><span>Shop Now</span></Link>
      </main>
    )
  }

  if (confirmed) {
    return (
      <main className="pt-24 min-h-screen">
        <div className="max-w-[1000px] mx-auto px-6">
          <OrderConfirmation orderNum={orderNum} />
        </div>
      </main>
    )
  }

  return (
    <main className="pt-24 md:pt-28 pb-20 min-h-screen">
      <div className="max-w-[1200px] mx-auto px-6">
        {/* Header */}
        <div className="mb-10">
          <Link to="/cart" className="text-[10px] font-body font-semibold tracking-[0.2em] uppercase text-zinc-400 hover:text-near-black transition-colors flex items-center gap-2 mb-4">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M19 12H5M12 19l-7-7 7-7"/>
            </svg>
            Back to Cart
          </Link>
          <h1 className="display-heading text-7xl text-near-black">CHECKOUT</h1>
        </div>

        {/* Steps */}
        <div className="flex gap-8 mb-10">
          {['Your Info', 'Payment'].map((s, i) => (
            <div key={s} className="flex items-center gap-3">
              <span className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold ${
                step > i + 1 ? 'bg-green-500 text-white' : step === i + 1 ? 'bg-near-black text-white' : 'bg-zinc-200 text-zinc-400'
              }`}>
                {step > i + 1 ? '✓' : i + 1}
              </span>
              <span className={`text-xs font-body font-semibold tracking-wide uppercase ${step === i + 1 ? 'text-near-black' : 'text-zinc-400'}`}>{s}</span>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-[1fr_380px] gap-12">
          {/* Form */}
          <div>
            {step === 1 && (
              <div>
                <h2 className="text-lg font-body font-semibold text-near-black mb-6">Contact & Shipping</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {[
                    { name: 'firstName', label: 'First Name', placeholder: 'First name', cols: 1 },
                    { name: 'lastName', label: 'Last Name', placeholder: 'Last name', cols: 1 },
                    { name: 'email', label: 'Email', placeholder: 'your@email.com', type: 'email', cols: 2 },
                    { name: 'phone', label: 'Phone', placeholder: '+1 (868) 000-0000', cols: 2 },
                    { name: 'address', label: 'Street Address', placeholder: '123 Main Street', cols: 2 },
                    { name: 'city', label: 'City', placeholder: 'Scarborough', cols: 1 },
                    { name: 'zip', label: 'Postal Code', placeholder: 'Postal code', cols: 1 },
                  ].map(field => (
                    <div key={field.name} className={field.cols === 2 ? 'md:col-span-2' : ''}>
                      <label className="block text-[10px] font-body font-semibold tracking-[0.15em] uppercase text-zinc-500 mb-2">
                        {field.label}
                      </label>
                      <input
                        name={field.name}
                        type={field.type || 'text'}
                        value={info[field.name]}
                        onChange={handleInfo}
                        placeholder={field.placeholder}
                        required
                        className="input-base"
                      />
                    </div>
                  ))}

                  {/* Country */}
                  <div className="md:col-span-2">
                    <label className="block text-[10px] font-body font-semibold tracking-[0.15em] uppercase text-zinc-500 mb-2">Country</label>
                    <select name="country" value={info.country} onChange={handleInfo}
                      className="input-base bg-white">
                      <option>Trinidad & Tobago</option>
                      <option>United States</option>
                      <option>United Kingdom</option>
                      <option>Canada</option>
                      <option>Jamaica</option>
                      <option>Barbados</option>
                      <option>Other Caribbean</option>
                    </select>
                  </div>
                </div>

                <button
                  onClick={() => setStep(2)}
                  className="btn-accent w-full justify-center mt-8 text-xs tracking-[0.15em] uppercase py-4"
                >
                  <span>Continue to Payment</span>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M5 12h14M12 5l7 7-7 7"/>
                  </svg>
                </button>
              </div>
            )}

            {step === 2 && (
              <form onSubmit={handlePayment}>
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-lg font-body font-semibold text-near-black">Payment</h2>
                  <button type="button" onClick={() => setStep(1)}
                    className="text-xs font-body text-zinc-400 underline">Edit info</button>
                </div>

                {/* Card input placeholder */}
                <div className="mb-6">
                  <label className="block text-[10px] font-body font-semibold tracking-[0.15em] uppercase text-zinc-500 mb-2">
                    Card Details
                  </label>
                  {/* 
                    REAL STRIPE INTEGRATION:
                    Replace this div with:
                    <CardElement className="stripe-card-element" />
                    
                    Wrap the form with:
                    <Elements stripe={loadStripe('YOUR_PUBLISHABLE_KEY')}>
                    
                    In handlePayment:
                    const { error, paymentMethod } = await stripe.createPaymentMethod({
                      type: 'card',
                      card: elements.getElement(CardElement),
                    })
                  */}
                  <div className="stripe-card-element border border-zinc-200 p-4 bg-zinc-50">
                    <div className="grid grid-cols-3 gap-3">
                      <div className="col-span-3">
                        <label className="block text-[9px] text-zinc-400 font-body tracking-wider uppercase mb-1.5">Card Number</label>
                        <input type="text" placeholder="4242 4242 4242 4242" className="w-full bg-transparent text-sm font-body text-near-black placeholder-zinc-300 focus:outline-none" />
                      </div>
                      <div className="col-span-2">
                        <label className="block text-[9px] text-zinc-400 font-body tracking-wider uppercase mb-1.5">Expiry</label>
                        <input type="text" placeholder="MM / YY" className="w-full bg-transparent text-sm font-body text-near-black placeholder-zinc-300 focus:outline-none" />
                      </div>
                      <div>
                        <label className="block text-[9px] text-zinc-400 font-body tracking-wider uppercase mb-1.5">CVC</label>
                        <input type="text" placeholder="123" className="w-full bg-transparent text-sm font-body text-near-black placeholder-zinc-300 focus:outline-none" />
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 mt-3">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="2">
                      <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
                      <path d="M7 11V7a5 5 0 0110 0v4"/>
                    </svg>
                    <span className="text-[10px] font-body text-zinc-400">Secured by Stripe. We never store card details.</span>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={processing}
                  className={`btn-accent w-full justify-center text-xs tracking-[0.15em] uppercase py-4 transition-opacity ${processing ? 'opacity-70' : ''}`}
                >
                  {processing ? (
                    <>
                      <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4"/>
                      </svg>
                      Processing...
                    </>
                  ) : (
                    <>
                      <span>Pay {formatPrice(total)}</span>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <rect x="1" y="4" width="22" height="16" rx="2"/><line x1="1" y1="10" x2="23" y2="10"/>
                      </svg>
                    </>
                  )}
                </button>
              </form>
            )}
          </div>

          {/* Order summary sidebar */}
          <div className="bg-zinc-50 p-6 h-fit">
            <h3 className="display-heading text-2xl text-near-black mb-5">YOUR ORDER</h3>
            <div className="space-y-4 mb-5">
              {items.map(item => (
                <div key={item.key} className="flex gap-3">
                  <div className="relative w-14 h-16 flex-shrink-0">
                    <img src={item.product.images[0]} alt={item.product.name} className="w-full h-full object-cover" loading="lazy" />
                    <span className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-near-black text-white text-[9px] rounded-full flex items-center justify-center font-bold">
                      {item.quantity}
                    </span>
                  </div>
                  <div className="flex-1">
                    <p className="text-xs font-body font-semibold text-near-black leading-tight">{item.product.name}</p>
                    <p className="text-[10px] font-body text-zinc-400 mt-0.5">{item.size} · {item.color}</p>
                  </div>
                  <span className="text-xs font-body font-semibold text-near-black">{formatPrice(item.product.price * item.quantity)}</span>
                </div>
              ))}
            </div>

            <div className="border-t border-zinc-200 pt-4 space-y-2 text-sm font-body">
              <div className="flex justify-between text-zinc-500">
                <span>Subtotal</span>
                <span>{formatPrice(subtotal)}</span>
              </div>
              <div className="flex justify-between text-zinc-500">
                <span>Shipping</span>
                <span className={shipping === 0 ? 'text-green-600 font-semibold' : ''}>{shipping === 0 ? 'FREE' : formatPrice(shipping)}</span>
              </div>
              <div className="flex justify-between font-bold text-near-black pt-2 border-t border-zinc-200 text-base">
                <span>Total</span>
                <span>{formatPrice(total)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
