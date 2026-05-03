import { AnimatePresence, motion } from 'framer-motion'
import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { useMemo } from 'react'
import { useStore } from '../../store/StoreProvider.jsx'
import { cartSummary } from '../../store/selectors.js'
import { formatMoney } from '../../lib/money.js'
import { Button } from '../Button.jsx'
import { cn } from '../cn.js'

export function CartDrawer() {
  const navigate = useNavigate()
  const { state, dispatch, products } = useStore()
  const open = state.ui.cartOpen
  const summary = useMemo(() => cartSummary(state.cart.items, products), [state.cart.items, products])

  return (
    <AnimatePresence>
      {open ? (
        <>
          <motion.button
            type="button"
            aria-label="Close cart"
            className="fixed inset-0 z-40 bg-slate-900/40 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => dispatch({ type: 'ui/closeCart' })}
          />
          <motion.aside
            className="fixed right-0 top-0 z-50 flex h-svh w-full max-w-md flex-col border-l border-slate-200 bg-[#FCFBFA] shadow-2xl"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.3, ease: [0.32, 0.72, 0, 1] }}
          >
            <div className="flex items-center justify-between border-b border-slate-100 p-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-slate-900 flex items-center justify-center text-white">
                  <ShoppingBag size={20} />
                </div>
                <div>
                  <div className="text-lg font-bold text-slate-900">Your Bag</div>
                  <div className="text-xs font-bold text-slate-400 uppercase tracking-widest">
                    {summary.itemCount} {summary.itemCount === 1 ? 'Item' : 'Items'}
                  </div>
                </div>
              </div>
              <button
                type="button"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-slate-50 text-slate-400 hover:bg-slate-100 hover:text-slate-900 transition-colors"
                onClick={() => dispatch({ type: 'ui/closeCart' })}
              >
                <X size={20} />
              </button>
            </div>

            <div className="flex-1 overflow-auto p-6">
              {summary.lines.length === 0 ? (
                <div className="rounded-[32px] bg-slate-50 p-12 text-center border-2 border-dashed border-slate-200">
                  <div className="mx-auto w-16 h-16 rounded-2xl bg-white flex items-center justify-center text-slate-200 mb-6">
                    <ShoppingBag size={32} />
                  </div>
                  <div className="text-lg font-bold text-slate-900">Your bag is empty</div>
                  <p className="mt-2 text-slate-500 mb-8">
                    Looks like you haven't added anything yet.
                  </p>
                  <Button
                    className="w-full bg-slate-900 text-white font-bold h-12 rounded-xl"
                    onClick={() => {
                      dispatch({ type: 'ui/closeCart' })
                      navigate('/shop')
                    }}
                  >
                    Start Shopping
                  </Button>
                </div>
              ) : (
                <div className="space-y-6">
                  {summary.lines.map((line) => (
                    <div
                      key={line.key}
                      className="flex gap-4 group"
                    >
                      <div className="h-24 w-20 flex-shrink-0 overflow-hidden rounded-2xl bg-slate-100 border border-slate-100">
                        <img
                          src={line.product.image}
                          alt={line.product.name}
                          className="h-full w-full object-cover"
                          loading="lazy"
                        />
                      </div>
                      <div className="min-w-0 flex-1 flex flex-col justify-between py-1">
                        <div>
                          <div className="flex items-start justify-between gap-2">
                            <Link 
                              to={`/product/${line.product.id}`}
                              onClick={() => dispatch({ type: 'ui/closeCart' })}
                              className="text-sm font-bold text-slate-900 hover:text-indigo-600 line-clamp-1"
                            >
                              {line.product.name}
                            </Link>
                            <button
                              type="button"
                              className="text-slate-300 hover:text-red-500 transition-colors"
                              onClick={() =>
                                dispatch({
                                  type: 'cart/remove',
                                  payload: { key: line.key },
                                })
                              }
                            >
                              <Trash2 size={16} />
                            </button>
                          </div>
                          <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-0.5">
                            {line.variant && <span className="text-slate-900 mr-1">{line.variant}</span>}
                            {line.product.category}
                          </div>
                        </div>

                        <div className="flex items-center justify-between">
                          <div className="flex items-center h-8 rounded-lg bg-slate-50 border border-slate-100 p-0.5">
                            <QtyButton
                              onClick={() =>
                                dispatch({
                                  type: 'cart/setQty',
                                  payload: { key: line.key, qty: line.qty - 1 },
                                })
                              }
                            >
                              <Minus size={12} />
                            </QtyButton>
                            <div className="w-8 text-center text-xs font-bold text-slate-900">
                              {line.qty}
                            </div>
                            <QtyButton
                              onClick={() =>
                                dispatch({
                                  type: 'cart/setQty',
                                  payload: { key: line.key, qty: line.qty + 1 },
                                })
                              }
                            >
                              <Plus size={12} />
                            </QtyButton>
                          </div>

                          <div className="text-sm font-bold text-slate-900">
                            {formatMoney(line.lineTotal)}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="border-t border-slate-100 p-6 space-y-6 bg-slate-50/50">
              <div className="space-y-3">
                <Row label="Subtotal" value={formatMoney(summary.subtotal)} />
                <Row label="Shipping" value={summary.shipping === 0 ? 'FREE' : formatMoney(summary.shipping)} />
                <Row label="Tax" value={formatMoney(summary.tax)} />
                <div className="h-px bg-slate-200/50 my-4" />
                <div className="flex items-center justify-between">
                  <div className="text-base font-bold text-slate-900">Total</div>
                  <div className="text-xl font-extrabold text-slate-900">
                    {formatMoney(summary.total)}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-2">
                <Button
                  className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold h-14 rounded-xl shadow-lg shadow-slate-200 transition-all active:scale-95"
                  onClick={() => {
                    dispatch({ type: 'ui/closeCart' })
                    navigate('/checkout')
                  }}
                  disabled={summary.itemCount === 0}
                >
                  Go to Checkout
                </Button>
                <button
                  className="w-full h-10 text-xs font-bold text-slate-400 uppercase tracking-widest hover:text-slate-900 transition-colors"
                  onClick={() => {
                    dispatch({ type: 'ui/closeCart' })
                    navigate('/cart')
                  }}
                  disabled={summary.itemCount === 0}
                >
                  View Full Cart
                </button>
              </div>

              <div className="text-center text-[10px] font-bold text-slate-400 uppercase tracking-[0.1em]">
                Secure checkout powered by Stripe (demo)
              </div>
            </div>
          </motion.aside>
        </>
      ) : null}
    </AnimatePresence>
  )
}

function QtyButton({ children, onClick }) {
  return (
    <button
      type="button"
      className="inline-flex h-7 w-7 items-center justify-center rounded-md hover:bg-white hover:shadow-sm text-slate-400 hover:text-slate-900 transition-all"
      onClick={onClick}
    >
      {children}
    </button>
  )
}

function Row({ label, value }) {
  return (
    <div className="flex items-center justify-between text-xs font-bold uppercase tracking-widest">
      <div className="text-slate-400">{label}</div>
      <div className="text-slate-900">{value}</div>
    </div>
  )
}


