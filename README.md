# Zani's Et Al — E-Commerce Website

> Contemporary streetwear from Tobago. Built with Vite + React + Tailwind CSS.

![Stack](https://img.shields.io/badge/React-18-61dafb?logo=react) 
![Vite](https://img.shields.io/badge/Vite-5-646cff?logo=vite)
![Tailwind](https://img.shields.io/badge/Tailwind-3-06b6d4?logo=tailwindcss)

---

## 🚀 Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Start dev server
npm run dev
# → http://localhost:5173

# 3. Build for production
npm run build

# 4. Preview production build
npm run preview
```

---

## 📁 Project Structure

```
zanis-et-al/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Layout.jsx       # Page wrapper (Navbar + Footer + Outlet)
│   │   │   ├── Navbar.jsx       # Sticky navbar with cart indicator
│   │   │   ├── CartDrawer.jsx   # Slide-in cart drawer
│   │   │   └── Footer.jsx       # Full footer with newsletter
│   │   └── ui/
│   │       ├── Logo.jsx         # SVG wordmark logo
│   │       ├── ProductCard.jsx  # Product grid card w/ hover swap
│   │       └── CustomCursor.jsx # Desktop custom cursor
│   ├── context/
│   │   └── cartStore.js         # Zustand cart with localStorage
│   ├── hooks/
│   │   └── useReveal.js         # Intersection observer, body lock, debounce
│   ├── pages/
│   │   ├── HomePage.jsx         # Hero + Featured + Categories + Newsletter
│   │   ├── ShopPage.jsx         # Grid + filters + sort + pagination
│   │   ├── ProductPage.jsx      # Detail + size picker + add to cart
│   │   ├── CartPage.jsx         # Cart items + order summary
│   │   ├── CheckoutPage.jsx     # Multi-step checkout + Stripe
│   │   ├── ContactPage.jsx      # Contact form + social links
│   │   └── NotFoundPage.jsx     # 404 page
│   ├── utils/
│   │   └── products.js          # Product catalog data
│   ├── App.jsx                  # Router + lazy loading
│   ├── main.jsx                 # Entry point
│   └── index.css                # Tailwind + global styles
├── index.html
├── vite.config.js               # Code splitting config
├── tailwind.config.js
└── postcss.config.js
```

---

## 🔗 Stripe Integration

### Setup
```bash
npm install @stripe/stripe-js @stripe/react-stripe-js
```

### Configure
Create `.env` in the project root:
```env
VITE_STRIPE_PUBLISHABLE_KEY=pk_live_your_key_here
```

### Update CheckoutPage.jsx
```jsx
import { loadStripe } from '@stripe/stripe-js'
import { Elements, CardElement, useStripe, useElements } from '@stripe/react-stripe-js'

const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY)

// Wrap the payment form:
<Elements stripe={stripePromise}>
  <PaymentForm />
</Elements>

// In handlePayment:
const { error, paymentMethod } = await stripe.createPaymentMethod({
  type: 'card',
  card: elements.getElement(CardElement),
  billing_details: { name: `${info.firstName} ${info.lastName}` }
})
```

### Backend (Node.js)
```javascript
// Create payment intent endpoint
app.post('/api/create-payment-intent', async (req, res) => {
  const paymentIntent = await stripe.paymentIntents.create({
    amount: Math.round(req.body.amount * 100), // in cents
    currency: 'usd',
    metadata: { integration_check: 'accept_a_payment' },
  })
  res.json({ clientSecret: paymentIntent.client_secret })
})
```

---

## 🛍 Adding Products

Edit `src/utils/products.js`:

```javascript
{
  id: 'ts-005',
  slug: 'my-new-product',        // URL slug
  name: 'Product Name',
  category: 'T-Shirts',          // 'T-Shirts' | 'Sweatshirts' | 'Hoodies'
  price: 45,
  originalPrice: null,           // set for sale items
  description: 'Description...',
  details: ['Detail 1', 'Detail 2'],
  images: ['/products/front.jpg', '/products/back.jpg'],
  sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
  colors: ['Black', 'White'],
  stock: { XS: 10, S: 15, M: 20, L: 18, XL: 10, XXL: 5 },
  badge: 'New',                  // 'New' | 'Bestseller' | 'Sale' | null
  featured: true,                // shows on homepage
}
```

Put product images in `public/products/` and reference as `/products/filename.jpg`.

---

## 🌐 Deployment

### Vercel (recommended)
```bash
npm i -g vercel
vercel
```

### Netlify
```bash
npm run build
# Upload dist/ folder
# Redirect rule: /* → /index.html (for React Router)
```

Add `public/_redirects`:
```
/* /index.html 200
```

### cPanel
```bash
npm run build
# Upload dist/ contents to public_html
# Ensure .htaccess rewrite rules for SPA routing
```

---

## 🎨 Design System

| Token | Value | Usage |
|-------|-------|-------|
| `zinc-950` | `#0a0a0a` | Primary text, buttons |
| `coral-500` | `#e8522a` | Accent, CTAs, badges |
| `zinc-400` | `#a1a1aa` | Secondary text |
| `zinc-100` | `#f4f4f5` | Backgrounds, borders |
| Font: Display | Bebas Neue | Section headings |
| Font: Heading | DM Serif Display | Editorial headings |
| Font: Body | DM Sans | All body copy |

---

## ⚙️ Features

- ✅ Vite 5 with code splitting (vendor, stripe, store chunks)
- ✅ React Router v6 with lazy-loaded pages
- ✅ Zustand cart with localStorage persistence
- ✅ Custom SVG logo (no image file needed)
- ✅ Custom CSS cursor (desktop only)
- ✅ Animated marquee ticker
- ✅ Product image hover swap
- ✅ Quick Add to Cart from grid
- ✅ Scroll-reveal animations
- ✅ Size + color selector with stock awareness
- ✅ Sliding cart drawer
- ✅ Multi-step checkout
- ✅ Stripe payment UI (ready for live keys)
- ✅ Mobile-first, fully responsive
- ✅ SEO meta tags
- ✅ Lazy loaded images
- ✅ 404 page

---

## 📱 Pages

| Route | Page |
|-------|------|
| `/` | Home — Hero, Featured, Categories, Newsletter |
| `/shop` | Shop — Filters, Sort, Grid |
| `/product/:slug` | Product Detail |
| `/cart` | Cart |
| `/checkout` | Checkout + Stripe |
| `/contact` | Contact form |
| `*` | 404 |
