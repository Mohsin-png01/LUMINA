import { Heart, ShoppingBag, Zap } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { PRODUCTS } from '../../data/products.js'
import { formatMoney } from '../../lib/money.js'
import { useStore } from '../../store/StoreProvider.jsx'
import { cartSummary } from '../../store/selectors.js'
import { Badge } from '../Badge.jsx'
import { Button } from '../Button.jsx'
import { Container } from '../Container.jsx'
import { Page } from '../Motion.jsx'
import { cn } from '../cn.js'

export function Product() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { state, dispatch, products, productsLoading } = useStore()

  // Look up from the dynamic products first, then fall back to the static list
  const product = useMemo(() => {
    if (productsLoading) return null
    const dyn = products.find((p) => String(p.id) === String(id))
    if (dyn) return dyn
    return PRODUCTS.find((p) => String(p.id) === String(id)) ?? null
  }, [id, products, productsLoading])

  const wished = product ? state.wishlist.ids.includes(product.id) : false
  const summary = useMemo(() => cartSummary(state.cart.items, products), [state.cart.items, products])

  const [variant, setVariant] = useState(null)
  const [qty, setQty] = useState(1)

  // Initialize variant when product is loaded
  useMemo(() => {
    if (product && !variant) {
      setVariant(product.colors?.[0] ?? null)
    }
  }, [product, variant])

  const relatedProducts = useMemo(() => {
    if (!product || !products) return []
    return products
      .filter((p) => p.category === product.category && p.id !== product.id)
      .slice(0, 4)
  }, [product, products])

  if (productsLoading) {
    return (
      <Page>
        <Container>
          <div className="grid gap-12 lg:grid-cols-2 pt-12">
            <div className="aspect-square bg-slate-50 animate-pulse rounded-[40px]" />
            <div className="space-y-6">
              <div className="h-4 w-24 bg-slate-50 animate-pulse rounded-lg" />
              <div className="h-12 w-3/4 bg-slate-50 animate-pulse rounded-xl" />
              <div className="h-32 w-full bg-slate-50 animate-pulse rounded-2xl" />
              <div className="h-12 w-full bg-slate-50 animate-pulse rounded-xl" />
            </div>
          </div>
        </Container>
      </Page>
    )
  }

  if (!product) {
    return (
      <Page>
        <Container>
          <div className="mt-12 rounded-[40px] bg-slate-50 p-20 text-center border-2 border-dashed border-slate-200">
            <div className="mx-auto w-20 h-20 rounded-3xl bg-white flex items-center justify-center text-slate-200 mb-8">
              <ShoppingBag size={40} />
            </div>
            <h2 className="text-2xl font-bold text-slate-900">Product not found</h2>
            <p className="mt-2 text-slate-500 max-w-sm mx-auto">
              The product you're looking for doesn't seem to exist or has been removed.
            </p>
            <div className="mt-10">
              <Button as={Link} to="/shop" className="bg-slate-900 text-white px-10 h-14 rounded-xl font-bold shadow-xl shadow-slate-200">
                Continue Shopping
              </Button>
            </div>
          </div>
        </Container>
      </Page>
    )
  }

  return (
    <Page>
      <Container>
        <div className="mb-8 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-slate-400">
          <Link className="hover:text-slate-900 transition-colors" to="/">Home</Link>
          <span>/</span>
          <Link className="hover:text-slate-900 transition-colors" to="/shop">Shop</Link>
          <span>/</span>
          <span className="text-indigo-600">{product.name}</span>
        </div>

        <div className="grid gap-12 lg:grid-cols-2">
          <div className="relative">
            <div className="sticky top-24">
              <div className="overflow-hidden rounded-[40px] bg-slate-50 border border-slate-100 shadow-xl shadow-slate-200/50">
                <div className="aspect-square relative">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-full w-full object-cover"
                  />
                  {product.compareAt > product.price && (
                    <div className="absolute top-6 left-6 bg-red-500 text-white px-3 py-1 rounded-lg text-xs font-extrabold shadow-lg shadow-red-200">
                      SALE
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-8">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <Badge className="bg-indigo-50 text-indigo-700 border-indigo-100 font-bold px-3 py-1">{product.category}</Badge>
                <div className="flex items-center gap-1.5 text-sm font-bold text-slate-900">
                  <span className="text-amber-400">★</span>
                  <span>{product.rating.toFixed(1)}</span>
                  <span className="text-slate-300 font-normal">({product.reviews} reviews)</span>
                </div>
              </div>

              <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900">
                {product.name}
              </h1>
              
              <div className="flex items-center gap-4">
                <div className="text-3xl font-extrabold text-slate-900">
                  {formatMoney(product.price)}
                </div>
                {product.compareAt > product.price && (
                  <div className="text-xl text-slate-400 line-through font-medium">
                    {formatMoney(product.compareAt)}
                  </div>
                )}
              </div>

              <p className="text-lg text-slate-500 leading-relaxed">
                {product.description}
              </p>
            </div>

            <div className="h-px bg-slate-100" />

            <div className="space-y-6">
              {product.colors?.length ? (
                <div className="space-y-3">
                  <div className="text-xs font-bold uppercase tracking-widest text-slate-400">
                    Select Color
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {product.colors.map((c) => (
                      <button
                        key={c}
                        type="button"
                        onClick={() => setVariant(c)}
                        className={cn(
                          'rounded-xl border-2 px-5 py-2 text-sm font-bold transition-all',
                          variant === c
                            ? 'border-indigo-600 bg-indigo-50 text-indigo-700'
                            : 'border-slate-100 text-slate-500 hover:border-slate-200 hover:text-slate-900',
                        )}
                      >
                        {c}
                      </button>
                    ))}
                  </div>
                </div>
              ) : null}

              <div className="grid gap-4 sm:grid-cols-[140px_1fr]">
                <div className="space-y-3">
                  <div className="text-xs font-bold uppercase tracking-widest text-slate-400">
                    Quantity
                  </div>
                  <div className="flex items-center h-12 rounded-xl bg-slate-50 border border-slate-200 p-1">
                    <button 
                      onClick={() => setQty(Math.max(1, qty - 1))}
                      className="w-10 h-full flex items-center justify-center text-slate-500 hover:text-slate-900"
                    >-</button>
                    <input
                      type="number"
                      min={1}
                      max={99}
                      value={qty}
                      onChange={(e) => setQty(Number(e.target.value))}
                      className="flex-1 bg-transparent text-center text-sm font-bold text-slate-900 outline-none"
                    />
                    <button 
                      onClick={() => setQty(qty + 1)}
                      className="w-10 h-full flex items-center justify-center text-slate-500 hover:text-slate-900"
                    >+</button>
                  </div>
                </div>
                
                <div className="space-y-3">
                  <div className="text-xs font-bold uppercase tracking-widest text-slate-400">
                    Add to Cart
                  </div>
                  <div className="flex gap-2">
                    <Button
                      className="flex-1 bg-slate-900 hover:bg-slate-800 text-white h-12 rounded-xl font-bold shadow-lg shadow-slate-200 transition-all active:scale-95"
                      onClick={() =>
                        dispatch({
                          type: 'cart/add',
                          payload: { product, qty, variant },
                        })
                      }
                    >
                      <ShoppingBag size={18} className="mr-2" />
                      Add to Bag
                    </Button>
                    <button
                      onClick={() =>
                        dispatch({
                          type: 'wishlist/toggle',
                          payload: { productId: product.id },
                        })
                      }
                      className={cn(
                        'w-12 h-12 flex items-center justify-center rounded-xl border-2 transition-all',
                        wished 
                          ? 'bg-red-500 border-red-500 text-white shadow-lg shadow-red-100' 
                          : 'border-slate-100 text-slate-400 hover:border-slate-200 hover:text-red-500',
                      )}
                    >
                      <Heart size={20} className={wished ? 'fill-current' : ''} />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-[24px] bg-slate-50 p-6 space-y-4 border border-slate-100">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-indigo-600 shadow-sm">
                  <Zap size={18} />
                </div>
                <div>
                  <div className="text-sm font-bold text-slate-900">Fast Shipping</div>
                  <div className="text-xs text-slate-500">Free delivery on orders over {formatMoney(120)}</div>
                </div>
              </div>
              <div className="h-px bg-white" />
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-indigo-600 shadow-sm">
                  <Heart size={18} />
                </div>
                <div>
                  <div className="text-sm font-bold text-slate-900">Easy Returns</div>
                  <div className="text-xs text-slate-500">14-day hassle-free return policy</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="mt-32 pt-16 border-t border-slate-100">
            <h2 className="text-2xl font-bold text-slate-900 mb-8">Related Products</h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {relatedProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}
      </Container>
    </Page>
  )
}

