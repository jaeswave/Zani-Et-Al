import React, { useState } from 'react'

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [sent, setSent] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSent(true)
  }

  return (
    <main className="pt-24 md:pt-32 pb-20 min-h-screen">
      <div className="max-w-[1200px] mx-auto px-6">
        {/* Header */}
        <div className="mb-16">
          <span className="text-[10px] font-body font-semibold tracking-[0.25em] uppercase text-accent">Say Hello</span>
          <h1 className="display-heading text-8xl md:text-[10rem] text-near-black leading-none mt-1">CONTACT</h1>
        </div>

        <div className="grid md:grid-cols-2 gap-16">
          {/* Info */}
          <div>
            <p className="text-zinc-500 font-body leading-relaxed text-base mb-10 max-w-sm">
              We're based in the beautiful island of Tobago. Whether you have questions about an order, want to collaborate, or just want to chat about streetwear — we're here.
            </p>

            <div className="space-y-8">
              <div>
                <h3 className="text-[10px] font-body font-semibold tracking-[0.2em] uppercase text-zinc-400 mb-2">Email</h3>
                <a href="mailto:hello@zanisetal.com"
                  className="font-body text-near-black font-medium hover:text-accent transition-colors text-lg">
                  hello@zanisetal.com
                </a>
              </div>

              <div>
                <h3 className="text-[10px] font-body font-semibold tracking-[0.2em] uppercase text-zinc-400 mb-2">Instagram</h3>
                <a href="https://instagram.com/zanisetal" target="_blank" rel="noopener noreferrer"
                  className="font-body text-near-black font-medium hover:text-accent transition-colors text-lg flex items-center gap-2">
                  @zanisetal
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6M15 3h6v6M10 14L21 3"/>
                  </svg>
                </a>
              </div>

              <div>
                <h3 className="text-[10px] font-body font-semibold tracking-[0.2em] uppercase text-zinc-400 mb-2">Location</h3>
                <p className="font-body text-near-black font-medium text-lg">Tobago, Trinidad & Tobago</p>
                <p className="font-body text-zinc-400 text-sm mt-0.5">Caribbean 🌊</p>
              </div>

              <div>
                <h3 className="text-[10px] font-body font-semibold tracking-[0.2em] uppercase text-zinc-400 mb-2">Response Time</h3>
                <p className="font-body text-near-black text-sm">Usually within 24 hours. Sometimes sooner ✓</p>
              </div>
            </div>
          </div>

          {/* Form */}
          <div>
            {sent ? (
              <div className="flex flex-col items-start gap-4 py-12">
                <div className="w-16 h-16 bg-accent flex items-center justify-center">
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
                    <polyline points="20 6 9 17 4 12"/>
                  </svg>
                </div>
                <h3 className="display-heading text-4xl text-near-black">MESSAGE SENT.</h3>
                <p className="text-zinc-400 font-body text-sm">We'll be in touch soon. Thanks for reaching out.</p>
                <button onClick={() => setSent(false)} className="text-xs font-body font-semibold underline text-near-black mt-4">
                  Send another
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-body font-semibold tracking-[0.15em] uppercase text-zinc-500 mb-2">Name</label>
                    <input type="text" required placeholder="Your name" value={form.name}
                      onChange={e => setForm({...form, name: e.target.value})}
                      className="input-base" />
                  </div>
                  <div>
                    <label className="block text-[10px] font-body font-semibold tracking-[0.15em] uppercase text-zinc-500 mb-2">Email</label>
                    <input type="email" required placeholder="your@email.com" value={form.email}
                      onChange={e => setForm({...form, email: e.target.value})}
                      className="input-base" />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-body font-semibold tracking-[0.15em] uppercase text-zinc-500 mb-2">Subject</label>
                  <select value={form.subject} onChange={e => setForm({...form, subject: e.target.value})}
                    className="input-base bg-white">
                    <option value="">Select a topic</option>
                    <option>Order question</option>
                    <option>Returns & exchanges</option>
                    <option>Sizing help</option>
                    <option>Wholesale / Collaboration</option>
                    <option>Just saying hi</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] font-body font-semibold tracking-[0.15em] uppercase text-zinc-500 mb-2">Message</label>
                  <textarea required rows={5} placeholder="Your message..." value={form.message}
                    onChange={e => setForm({...form, message: e.target.value})}
                    className="input-base resize-none" />
                </div>

                <button type="submit" className="btn-accent w-full justify-center text-xs tracking-[0.15em] uppercase py-4">
                  <span>Send Message</span>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>
                  </svg>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </main>
  )
}
