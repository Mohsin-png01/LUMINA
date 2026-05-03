import { CheckCircle2, Lock } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { cartSummary } from '../../store/selectors.js'
import { useStore } from '../../store/StoreProvider.jsx'
import { formatMoney } from '../../lib/money.js'
import { Button } from '../Button.jsx'
import { Container } from '../Container.jsx'
import { Input } from '../Input.jsx'
import { Page } from '../Motion.jsx'

export function Checkout() {
  const navigate = useNavigate()
  const { state, dispatch, products } = useStore()
  const summary = useMemo(() => cartSummary(state.cart.items, products), [state.cart.items, products])
  const [submitted, setSubmitted] = useState(false)

  const disabled = summary.itemCount === 0

  if (submitted) {
    return (
      <Page>
        <Container>
          <div className="mx-auto max-w-xl rounded-[40px] bg-white p-12 text-center border border-slate-100 shadow-2xl shadow-indigo-100">
            <div className="mx-auto inline-flex h-20 w-20 items-center justify-center rounded-3xl bg-indigo-50 text-indigo-600 mb-8">
              <CheckCircle2 size={40} />
            </div>
            <h2 className="text-3xl font-extrabold text-slate-900">Order placed!</h2>
            <p className="mt-4 text-lg text-slate-500 max-w-sm mx-auto">
              Thank you for your purchase. This was a UI demonstration.
            </p>
            <div className="mt-10 flex flex-col gap-3">
              <Button as={Link} to="/shop" className="bg-slate-900 text-white h-14 rounded-xl font-bold">
                Continue Shopping
              </Button>
              <Button as={Link} to="/" variant="soft" className="h-14 rounded-xl font-bold text-slate-600">
                Back to Home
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
        <div className="flex flex-col gap-12 lg:flex-row lg:items-start lg:justify-between pt-4">
          <div className="min-w-0 flex-1 space-y-8">
            <div>
              <h1 className="text-4xl font-extrabold tracking-tight text-slate-900">Checkout</h1>
              <p className="mt-2 text-slate-500">
                Complete your order details below.
              </p>
            </div>

            {disabled ? (
              <div className="rounded-[32px] bg-slate-50 p-12 text-center border-2 border-dashed border-slate-200">
                <div className="text-lg font-bold text-slate-900">Your bag is empty</div>
                <p className="mt-2 text-slate-500">
                  Add some products before checking out.
                </p>
                <div className="mt-8">
                  <Button as={Link} to="/shop" className="bg-indigo-600 text-white px-8 h-12 rounded-xl font-bold">
                    Browse Collection
                  </Button>
                </div>
              </div>
            ) : (
              <form
                className="space-y-6"
                onSubmit={(e) => {
                  e.preventDefault()
                  setSubmitted(true)
                  dispatch({ type: 'cart/clear' })
                }}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-bold uppercase tracking-widest text-slate-400">Contact Information</h3>
                    <div className="inline-flex items-center gap-1.5 text-[10px] font-bold text-indigo-600 uppercase tracking-widest bg-indigo-50 px-2.5 py-1 rounded-full">
                      <Lock size={12} /> Secure
                    </div>
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-700 ml-1">First Name</label>
                      <Input className="bg-slate-50 border-slate-200 h-12 rounded-xl px-4 text-sm" placeholder="John" required />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-700 ml-1">Last Name</label>
                      <Input className="bg-slate-50 border-slate-200 h-12 rounded-xl px-4 text-sm" placeholder="Doe" required />
                    </div>
                    <div className="sm:col-span-2 space-y-1.5">
                      <label className="text-xs font-bold text-slate-700 ml-1">Email Address</label>
                      <Input type="email" className="bg-slate-50 border-slate-200 h-12 rounded-xl px-4 text-sm" placeholder="john@example.com" required />
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="text-sm font-bold uppercase tracking-widest text-slate-400">Shipping Details</h3>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="sm:col-span-2 space-y-1.5">
                      <label className="text-xs font-bold text-slate-700 ml-1">Street Address</label>
                      <Input className="bg-slate-50 border-slate-200 h-12 rounded-xl px-4 text-sm" placeholder="123 Main St" required />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-700 ml-1">City</label>
                      <Input className="bg-slate-50 border-slate-200 h-12 rounded-xl px-4 text-sm" placeholder="New York" required />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-700 ml-1">Postal Code</label>
                      <Input className="bg-slate-50 border-slate-200 h-12 rounded-xl px-4 text-sm" placeholder="10001" required />
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="text-sm font-bold uppercase tracking-widest text-slate-400">Payment (Demo)</h3>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="sm:col-span-2 space-y-1.5">
                      <label className="text-xs font-bold text-slate-700 ml-1">Card Number</label>
                      <Input className="bg-slate-50 border-slate-200 h-12 rounded-xl px-4 text-sm" placeholder="•••• •••• •••• ••••" required />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-700 ml-1">Expiry Date</label>
                      <Input className="bg-slate-50 border-slate-200 h-12 rounded-xl px-4 text-sm" placeholder="MM / YY" required />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-700 ml-1">CVC</label>
                      <Input className="bg-slate-50 border-slate-200 h-12 rounded-xl px-4 text-sm" placeholder="•••" required />
                    </div>
                  </div>
                </div>

                <div className="pt-4 flex flex-col sm:flex-row gap-4">
                  <Button type="submit" className="flex-1 bg-slate-900 hover:bg-slate-800 text-white h-14 rounded-xl font-bold shadow-lg shadow-slate-200 transition-all active:scale-95">
                    Complete Purchase
                  </Button>
                  <Button
                    type="button"
                    variant="soft"
                    className="h-14 rounded-xl px-8 font-bold text-slate-600"
                    onClick={() => navigate('/cart')}
                  >
                    Return to Bag
                  </Button>
                </div>
              </form>
            )}
          </div>

          <aside className="w-full lg:w-[400px] space-y-6 lg:sticky lg:top-24">
            <div className="rounded-[32px] bg-slate-50 p-8 border border-slate-100">
              <h3 className="text-sm font-bold uppercase tracking-widest text-slate-400 mb-6">Order Summary</h3>
              <div className="space-y-4">
                <Row label="Items" value={String(summary.itemCount)} />
                <Row label="Subtotal" value={formatMoney(summary.subtotal)} />
                <Row label="Shipping" value={summary.shipping === 0 ? 'FREE' : formatMoney(summary.shipping)} />
                <Row label="Estimated Tax" value={formatMoney(summary.tax)} />
                <div className="my-6 h-px bg-slate-200" />
                <div className="flex items-center justify-between">
                  <div className="text-base font-bold text-slate-900">Total</div>
                  <div className="text-2xl font-extrabold text-slate-900">
                    {formatMoney(summary.total)}
                  </div>
                </div>
              </div>
            </div>
            
            <div className="rounded-2xl border border-amber-100 bg-amber-50/50 p-4">
              <p className="text-[10px] font-bold text-amber-700 uppercase tracking-widest leading-relaxed">
                This is a developer demonstration. No real transactions will be processed.
              </p>
            </div>
          </aside>
        </div>
      </Container>
    </Page>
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


