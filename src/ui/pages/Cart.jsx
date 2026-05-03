import { Minus, Plus, Trash2 } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { useMemo } from 'react'
import { cartSummary } from '../../store/selectors.js'
import { useStore } from '../../store/StoreProvider.jsx'
import { formatMoney } from '../../lib/money.js'
import { Button } from '../Button.jsx'
import { Container } from '../Container.jsx'
import { Page } from '../Motion.jsx'

export function Cart() {
  const navigate = useNavigate()
  const { state, dispatch, products } = useStore()
  const summary = useMemo(() => cartSummary(state.cart.items, products), [state.cart.items, products])

  return (
    <Page>
      <Container>
        <div className="flex flex-col gap-12 lg:flex-row lg:items-start lg:justify-between pt-4">
          <div className="min-w-0 flex-1 space-y-8">
            <div>
              <h1 className="text-4xl font-extrabold tracking-tight text-slate-900">Your Bag</h1>
              <p className="mt-2 text-slate-500">
                You have <span className="font-bold text-slate-900">{summary.itemCount}</span> items in your bag.
              </p>
            </div>

            <div className="space-y-4">
              {summary.lines.length === 0 ? (
                <div className="rounded-[32px] bg-slate-50 p-12 text-center border-2 border-dashed border-slate-200">
                  <div className="text-lg font-bold text-slate-900">Your bag is empty</div>
                  <p className="mt-2 text-slate-500">
                    Discover our latest collection and find something you love.
                  </p>
                  <div className="mt-8">
                    <Button as={Link} to="/shop" className="bg-indigo-600 text-white px-8 h-12 rounded-xl font-bold">
                      Start Shopping
                    </Button>
                  </div>
                </div>
              ) : (
                summary.lines.map((line) => (
                  <div
                    key={line.key}
                    className="flex flex-col gap-6 rounded-[32px] bg-white p-6 border border-slate-100 shadow-sm sm:flex-row sm:items-center group"
                  >
                    <Link
                      to={`/product/${line.product.id}`}
                      className="flex items-center gap-4 flex-1"
                    >
                      <div className="h-24 w-24 flex-shrink-0 overflow-hidden rounded-2xl bg-slate-50 border border-slate-100">
                        <img
                          src={line.product.image}
                          alt={line.product.name}
                          className="h-full w-full object-cover transition-transform group-hover:scale-105"
                          loading="lazy"
                        />
                      </div>
                      <div className="min-w-0">
                        <div className="text-base font-bold text-slate-900 truncate">
                          {line.product.name}
                        </div>
                        <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-1">
                          {line.variant && <span className="text-slate-900 mr-2">{line.variant}</span>}
                          {line.product.category}
                        </div>
                      </div>
                    </Link>

                    <div className="flex items-center justify-between gap-6 sm:justify-end">
                      <div className="flex items-center h-10 rounded-xl bg-slate-50 border border-slate-200 p-1">
                        <QtyBtn
                          onClick={() =>
                            dispatch({
                              type: 'cart/setQty',
                              payload: { key: line.key, qty: line.qty - 1 },
                            })
                          }
                        >
                          <Minus size={14} />
                        </QtyBtn>
                        <div className="w-10 text-center text-sm font-bold text-slate-900">
                          {line.qty}
                        </div>
                        <QtyBtn
                          onClick={() =>
                            dispatch({
                              type: 'cart/setQty',
                              payload: { key: line.key, qty: line.qty + 1 },
                            })
                          }
                        >
                          <Plus size={14} />
                        </QtyBtn>
                      </div>

                      <div className="w-24 text-right text-base font-extrabold text-slate-900">
                        {formatMoney(line.lineTotal)}
                      </div>

                      <button
                        type="button"
                        className="h-10 w-10 flex items-center justify-center rounded-xl text-slate-300 hover:text-red-500 hover:bg-red-50 transition-all"
                        onClick={() =>
                          dispatch({ type: 'cart/remove', payload: { key: line.key } })
                        }
                        aria-label="Remove"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          <aside className="w-full lg:w-[400px] space-y-6 lg:sticky lg:top-24">
            <div className="rounded-[32px] bg-slate-50 p-8 border border-slate-100">
              <h3 className="text-sm font-bold uppercase tracking-widest text-slate-400 mb-6">Order Summary</h3>
              <div className="space-y-4">
                <Row label="Subtotal" value={formatMoney(summary.subtotal)} />
                <Row label="Shipping" value={summary.shipping === 0 ? 'FREE' : formatMoney(summary.shipping)} />
                <Row label="Estimated Tax" value={formatMoney(summary.tax)} />
                <div className="my-6 h-px bg-slate-200" />
                <div className="flex items-center justify-between">
                  <div className="text-lg font-bold text-slate-900">Total</div>
                  <div className="text-2xl font-extrabold text-slate-900">
                    {formatMoney(summary.total)}
                  </div>
                </div>
              </div>

              <div className="mt-8 space-y-3">
                <Button
                  className="w-full bg-slate-900 hover:bg-slate-800 text-white h-14 rounded-xl font-bold shadow-lg shadow-slate-200 transition-all active:scale-95"
                  onClick={() => navigate('/checkout')}
                  disabled={summary.itemCount === 0}
                >
                  Checkout Now
                </Button>
                <button
                  className="w-full h-12 text-sm font-bold text-slate-400 hover:text-slate-900 transition-colors"
                  onClick={() => dispatch({ type: 'cart/clear' })}
                  disabled={summary.itemCount === 0}
                >
                  Clear Bag
                </button>
              </div>
            </div>

            <div className="text-center">
              <Link to="/shop" className="text-xs font-bold text-indigo-600 hover:text-indigo-700 uppercase tracking-widest">
                Continue Shopping
              </Link>
            </div>
          </aside>
        </div>
      </Container>
    </Page>
  )
}

function QtyBtn({ children, onClick }) {
  return (
    <button
      type="button"
      className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 hover:bg-white hover:text-slate-900 hover:shadow-sm transition-all"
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


