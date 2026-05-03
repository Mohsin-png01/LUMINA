import { SlidersHorizontal, Zap } from 'lucide-react'
import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { formatMoney } from '../../lib/money.js'
import { useStore } from '../../store/StoreProvider.jsx'
import { Container } from '../Container.jsx'
import { Page } from '../Motion.jsx'
import { ProductCard } from '../ProductCard.jsx'
import { SectionHeader } from '../SectionHeader.jsx'
import { cn } from '../cn.js'
import { containerVariants, cardVariants } from '../MotionEnhanced.jsx'
import { LoadingSkeleton } from '../WowFactor.jsx'

export function Shop() {
  const { state, products, productsLoading } = useStore()
  const [category, setCategory] = useState('All')
  const [sort, setSort] = useState('featured')
  const [maxPrice, setMaxPrice] = useState(250)

  // Get unique categories from products
  const categories = useMemo(() => {
    const cats = new Set(products.map(p => p.category))
    return Array.from(cats)
  }, [products])

  const filteredProducts = useMemo(() => {
    const q = state.ui.search.trim().toLowerCase()
    let list = products.slice()
    if (category !== 'All') list = list.filter((p) => p.category === category)
    list = list.filter((p) => p.price <= maxPrice)
    if (q) {
      list = list.filter((p) =>
        `${p.name} ${p.category} ${(p.tags ?? []).join(' ')}`
          .toLowerCase()
          .includes(q),
      )
    }
    switch (sort) {
      case 'price_asc':
        list.sort((a, b) => a.price - b.price)
        break
      case 'price_desc':
        list.sort((a, b) => b.price - a.price)
        break
      case 'rating':
        list.sort((a, b) => b.rating - a.rating)
        break
      default:
        break
    }
    return list
  }, [category, maxPrice, sort, state.ui.search, products])

  return (
    <Page>
      <Container>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between pt-4">
          <SectionHeader
            eyebrow="Shop"
            title="Explore Collection"
            subtitle={`Showing ${filteredProducts.length} premium products across ${categories.length} categories.`}
            className="text-slate-900"
          />

          <div className="flex items-center gap-2">
            <div className="inline-flex items-center gap-2 rounded-xl bg-slate-50 border border-slate-200 px-3 py-2 text-sm text-slate-600">
              <SlidersHorizontal size={16} />
              <span className="font-semibold">Filters</span>
            </div>
          </div>
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-[280px_1fr]">
          {/* Sidebar */}
          <aside className="space-y-8 lg:sticky lg:top-24 lg:self-start">
            {/* Category Filter */}
            <div className="space-y-4">
              <div className="text-[10px] font-bold uppercase tracking-[0.15em] text-slate-400">
                Category
              </div>
              <div className="flex flex-col gap-1.5">
                {['All', ...categories].map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setCategory(c)}
                    className={cn(
                      'flex items-center justify-between rounded-xl px-4 py-2.5 text-sm font-semibold transition-all',
                      category === c
                        ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-100'
                        : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900',
                    )}
                  >
                    {c}
                    {category === c && <div className="h-1.5 w-1.5 rounded-full bg-white" />}
                  </button>
                ))}
              </div>
            </div>

            {/* Price Filter */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="text-[10px] font-bold uppercase tracking-[0.15em] text-slate-400">
                  Max price
                </div>
                <div className="text-sm font-bold text-indigo-600">
                  {formatMoney(maxPrice)}
                </div>
              </div>
              <input
                type="range"
                min="10"
                max="500"
                step="5"
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-full accent-indigo-600 h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer"
              />
              <div className="text-[10px] font-medium text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                <Zap size={10} className="text-amber-500" />
                Free shipping over {formatMoney(120)}
              </div>
            </div>

            {/* Sort */}
            <div className="space-y-4">
              <div className="text-[10px] font-bold uppercase tracking-[0.15em] text-slate-400">
                Sort by
              </div>
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                className="h-11 w-full rounded-xl bg-slate-50 border border-slate-200 px-3 text-sm font-semibold text-slate-900 outline-none focus:ring-2 focus:ring-indigo-500/20 transition appearance-none"
                style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%23475569'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7'%3E%3C/path%3E%3C/svg%3E")`, backgroundRepeat: 'no-repeat', backgroundPosition: 'right 0.75rem center', backgroundSize: '1rem' }}
              >
                <option value="featured">Featured</option>
                <option value="price_asc">Price: Low to High</option>
                <option value="price_desc">Price: High to Low</option>
                <option value="rating">Top Rated</option>
              </select>
            </div>
          </aside>

          {/* Products Grid */}
          <section>
            <div className="flex items-center justify-between text-xs font-bold text-slate-400 uppercase tracking-widest mb-6">
              <div>
                Found <span className="text-slate-900">{filteredProducts.length}</span> Products
              </div>
              {state.ui.search.trim() ? (
                <div className="truncate text-indigo-600">
                  Search: &ldquo;{state.ui.search.trim()}&rdquo;
                </div>
              ) : null}
            </div>

            {productsLoading ? (
              <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                {[...Array(9)].map((_, i) => (
                  <LoadingSkeleton key={i} />
                ))}
              </div>
            ) : filteredProducts.length > 0 ? (
              <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                {filteredProducts.map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
            ) : (
              <div className="mt-12 rounded-[32px] bg-slate-50 border-2 border-dashed border-slate-200 p-20 text-center">
                <div className="mx-auto w-16 h-16 rounded-2xl bg-slate-100 flex items-center justify-center text-slate-300 mb-6">
                  <SlidersHorizontal size={32} />
                </div>
                <div className="text-lg font-bold text-slate-900">No products found</div>
                <p className="mt-2 text-slate-500 max-w-xs mx-auto">
                  Try adjusting your filters or searching for something else.
                </p>
                <button 
                  onClick={() => {setCategory('All'); setMaxPrice(500);}}
                  className="mt-6 text-sm font-bold text-indigo-600 hover:text-indigo-700 underline"
                >
                  Clear all filters
                </button>
              </div>
            )}
          </section>
        </div>
      </Container>
    </Page>
  )
}

