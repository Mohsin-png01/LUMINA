import { Heart, ShoppingBag, TrendingUp } from 'lucide-react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useStore } from '../store/StoreProvider.jsx'
import { formatMoney } from '../lib/money.js'
import { cn } from './cn.js'

export function ProductCard({ product }) {
  const { state, dispatch } = useStore()
  const wished = state.wishlist.ids.includes(product.id)
  const onSale = product.compareAt && product.compareAt > product.price
  const discount = onSale ? Math.round(((product.compareAt - product.price) / product.compareAt) * 100) : 0

  return (
    <div 
      className="group overflow-hidden rounded-3xl bg-[#FCFBFA] border border-slate-200/60 transition-all hover:border-indigo-200 hover:shadow-xl hover:shadow-indigo-50/50 flex flex-col h-full"
    >
      <div className="relative overflow-hidden aspect-[4/5] bg-slate-50">
        <Link to={`/product/${product.id}`} className="block h-full w-full">
            <img
              src={product.image}
              alt={product.name}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              loading="lazy"
              onError={(e) => {
                const fallbacks = {
                  Shoes: 'sneaker',
                  Streetwear: 'fashion',
                  Accessories: 'luxury',
                  Tech: 'tech',
                  New: 'minimalist'
                }
                const tag = fallbacks[product.category] || 'product'
                e.target.src = `https://loremflickr.com/800/800/${tag}?lock=${product.id}`
              }}
            />
        </Link>

        {/* Sale badge */}
        {onSale && (
          <div className="absolute left-3 top-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-indigo-600 text-[10px] font-bold text-white shadow-lg shadow-indigo-200">
            {discount}% OFF
          </div>
        )}

        {/* Wishlist button */}
        <button
          type="button"
          className={cn(
            'absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-xl transition-all',
            wished 
              ? 'bg-red-500 text-white shadow-lg shadow-red-200' 
              : 'bg-white/90 backdrop-blur-sm text-slate-400 hover:text-red-500 shadow-sm border border-slate-100',
          )}
          onClick={() =>
            dispatch({ type: 'wishlist/toggle', payload: { productId: product.id } })
          }
          aria-label={wished ? 'Remove from wishlist' : 'Add to wishlist'}
        >
          <Heart size={18} className={wished ? 'fill-current' : ''} />
        </button>
      </div>

      <div className="p-5 flex flex-col flex-1">
        <div className="mb-auto">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">{product.category}</span>
            {product.rating > 4.5 && (
              <span className="inline-flex items-center gap-0.5 rounded-full bg-amber-50 px-1.5 py-0.5 text-[9px] font-bold text-amber-600">
                <TrendingUp size={8} /> TOP RATED
              </span>
            )}
          </div>
          
          <Link
            to={`/product/${product.id}`}
            className="block text-base font-bold text-slate-900 hover:text-indigo-600 transition-colors line-clamp-1 mb-1"
          >
            {product.name}
          </Link>
          
          <div className="text-xs text-slate-500 flex items-center gap-1.5 mb-4">
            <div className="flex items-center text-amber-400">
              {[...Array(5)].map((_, i) => (
                <span key={i} className={cn("text-[10px]", i < Math.floor(product.rating) ? "fill-current" : "opacity-30")}>★</span>
              ))}
            </div>
            <span className="font-medium">{product.rating.toFixed(1)}</span>
            <span className="text-slate-300">|</span>
            <span>{product.reviews} reviews</span>
          </div>
        </div>

        <div className="flex items-center justify-between gap-4 mt-2">
          <div className="flex flex-col">
            <span className="text-xl font-extrabold text-slate-900">{formatMoney(product.price)}</span>
            {onSale && (
              <span className="text-xs text-slate-400 line-through font-medium">{formatMoney(product.compareAt)}</span>
            )}
          </div>
          
          <button
            type="button"
            className="h-10 w-10 inline-flex items-center justify-center rounded-xl bg-slate-900 text-white hover:bg-indigo-600 transition-all active:scale-90 shadow-sm"
            onClick={() =>
              dispatch({
                type: 'cart/add',
                payload: { product, qty: 1, variant: product.colors?.[0] },
              })
            }
            aria-label="Add to cart"
          >
            <ShoppingBag size={18} />
          </button>
        </div>
      </div>
    </div>
  )
}

