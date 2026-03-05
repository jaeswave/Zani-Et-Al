import React, { useState, useMemo, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import ProductCard from '../components/ui/ProductCard'
import { PRODUCTS } from '../utils/products'

const SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL']
const SORT_OPTIONS = [
  { label: 'Newest', value: 'newest' },
  { label: 'Price: Low to High', value: 'price-asc' },
  { label: 'Price: High to Low', value: 'price-desc' },
  { label: 'Bestsellers', value: 'bestseller' },
]

export default function ShopPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || 'All')
  const [selectedSizes, setSelectedSizes] = useState([])
  const [priceRange, setPriceRange] = useState([0, 200])
  const [sort, setSort] = useState('newest')
  const [showFilters, setShowFilters] = useState(false)
  const [page, setPage] = useState(1)
  const PER_PAGE = 8

  useEffect(() => {
    const cat = searchParams.get('category')
    if (cat) setSelectedCategory(cat)
  }, [searchParams])

  const categories = ['All', 'T-Shirts', 'Sweatshirts', 'Hoodies', 'Accessories']

  const filtered = useMemo(() => {
    let items = [...PRODUCTS]

    if (selectedCategory !== 'All') {
      items = items.filter(p => p.category === selectedCategory)
    }

    if (selectedSizes.length > 0) {
      items = items.filter(p => selectedSizes.some(s => p.sizes.includes(s)))
    }

    items = items.filter(p => p.price >= priceRange[0] && p.price <= priceRange[1])

    switch (sort) {
      case 'price-asc': items.sort((a, b) => a.price - b.price); break
      case 'price-desc': items.sort((a, b) => b.price - a.price); break
      case 'bestseller': items.sort((a, b) => (b.badge === 'Bestseller' ? 1 : 0) - (a.badge === 'Bestseller' ? 1 : 0)); break
      default: break
    }

    return items
  }, [selectedCategory, selectedSizes, priceRange, sort])

  const paginated = filtered.slice(0, page * PER_PAGE)
  const hasMore = paginated.length < filtered.length

  const toggleSize = (s) => {
    setSelectedSizes(prev => prev.includes(s) ? prev.filter(x => x !== s) : [...prev, s])
  }

  return (
    <main className="pt-24 md:pt-32 min-h-screen">
      {/* Header */}
      <div className="container-safe mb-10">
        <div className="flex items-end justify-between">
          <div>
            <span className="text-[10px] font-body font-semibold tracking-[0.25em] uppercase text-accent">Zani's Et Al</span>
            <h1 className="display-heading text-7xl md:text-9xl text-near-black mt-1">
              {selectedCategory === 'All' ? 'SHOP' : selectedCategory.toUpperCase()}
            </h1>
          </div>
          <p className="text-zinc-400 font-body text-sm pb-3">{filtered.length} items</p>
        </div>
      </div>

      <div className="container-safe">
        {/* Filter bar */}
        <div className="flex flex-wrap items-center gap-3 pb-8 border-b border-zinc-100 mb-8">
          {/* Category pills */}
          <div className="flex gap-2 flex-wrap">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => { setSelectedCategory(cat); setPage(1) }}
                className={`px-4 py-2 text-xs font-body font-semibold tracking-[0.12em] uppercase transition-all duration-200 ${
                  selectedCategory === cat
                    ? 'bg-near-black text-white'
                    : 'border border-zinc-200 text-zinc-500 hover:border-near-black hover:text-near-black'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="flex-1" />

          {/* Filter toggle */}
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center gap-2 text-xs font-body font-semibold tracking-[0.12em] uppercase text-zinc-500 hover:text-near-black transition-colors border border-zinc-200 px-4 py-2 hover:border-near-black"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="4" y1="6" x2="20" y2="6"/>
              <line x1="8" y1="12" x2="20" y2="12"/>
              <line x1="12" y1="18" x2="20" y2="18"/>
            </svg>
            Filters {selectedSizes.length > 0 && <span className="bg-accent text-white w-4 h-4 rounded-full text-[9px] flex items-center justify-center">{selectedSizes.length}</span>}
          </button>

          {/* Sort */}
          <select
            value={sort}
            onChange={e => setSort(e.target.value)}
            className="text-xs font-body font-semibold tracking-[0.1em] uppercase text-zinc-500 border border-zinc-200 px-4 py-2 bg-white hover:border-near-black focus:outline-none transition-colors cursor-pointer"
          >
            {SORT_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
          </select>
        </div>

        {/* Expanded filters */}
        {showFilters && (
          <div className="mb-8 p-6 bg-zinc-50 grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Sizes */}
            <div>
              <h4 className="text-[10px] font-body font-semibold tracking-[0.2em] uppercase text-zinc-500 mb-4">Size</h4>
              <div className="flex flex-wrap gap-2">
                {SIZES.map(s => (
                  <button
                    key={s}
                    onClick={() => toggleSize(s)}
                    className={`w-10 h-10 text-xs font-body font-semibold tracking-wide transition-all ${
                      selectedSizes.includes(s)
                        ? 'bg-near-black text-white'
                        : 'border border-zinc-200 text-zinc-500 hover:border-near-black'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
            {/* Price */}
            <div>
              <h4 className="text-[10px] font-body font-semibold tracking-[0.2em] uppercase text-zinc-500 mb-4">
                Price: Up to ${priceRange[1]}
              </h4>
              <input
                type="range" min={0} max={200} step={5}
                value={priceRange[1]}
                onChange={e => setPriceRange([0, Number(e.target.value)])}
                className="w-full accent-near-black"
              />
              <div className="flex justify-between text-xs text-zinc-400 font-body mt-1">
                <span>$0</span><span>$200+</span>
              </div>
            </div>
          </div>
        )}

        {/* Product grid */}
        {filtered.length === 0 ? (
          <div className="text-center py-24">
            <p className="text-zinc-400 font-body text-sm">No products found. Try adjusting your filters.</p>
            <button onClick={() => { setSelectedCategory('All'); setSelectedSizes([]); setPriceRange([0, 200]) }}
              className="mt-4 text-xs font-body font-semibold underline text-near-black">
              Clear All Filters
            </button>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
              {paginated.map((product, i) => (
                <div
                  key={product.id}
                  className="animate-fade-up"
                  style={{ animationDelay: `${(i % 8) * 50}ms`, animationFillMode: 'both' }}
                >
                  <ProductCard product={product} />
                </div>
              ))}
            </div>

            {hasMore && (
              <div className="text-center mt-16 pb-16">
                <button
                  onClick={() => setPage(p => p + 1)}
                  className="btn-outline text-xs tracking-[0.15em] uppercase"
                >
                  <span>Load More</span>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 5v14M5 12l7 7 7-7"/>
                  </svg>
                </button>
                <p className="text-zinc-300 text-xs font-body mt-3">
                  Showing {paginated.length} of {filtered.length}
                </p>
              </div>
            )}
          </>
        )}
      </div>
    </main>
  )
}
