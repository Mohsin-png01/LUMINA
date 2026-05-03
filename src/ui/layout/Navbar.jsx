import { Heart, Menu, Search, ShoppingBag, X } from 'lucide-react'
import { motion } from 'framer-motion'
import { useMemo, useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { cartSummary } from '../../store/selectors.js'
import { useStore } from '../../store/StoreProvider.jsx'
import { Container } from '../Container.jsx'
import { Input } from '../Input.jsx'
import { cn } from '../cn.js'

export function Navbar() {
  const navigate = useNavigate()
  const { state, dispatch, products } = useStore()
  const summary = useMemo(() => cartSummary(state.cart.items, products), [state.cart.items, products])
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/60 bg-[#FCFBFA]/80 backdrop-blur-xl">
      <Container className="py-3 sm:py-4">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <button
              type="button"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-slate-50 border border-slate-200 hover:bg-slate-100 lg:hidden text-slate-600"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X size={18} /> : <Menu size={18} />}
            </button>

            <Link to="/" className="group inline-flex items-center gap-2">
              <div className="h-9 w-9 rounded-xl bg-indigo-600 shadow-sm shadow-indigo-200 ring-1 ring-indigo-500/10 flex items-center justify-center">
                <div className="w-4 h-4 bg-white rounded-sm rotate-45" />
              </div>
              <div className="leading-tight">
                <div className="text-sm font-bold tracking-tight text-slate-900 uppercase">
                  LUMINA<span className="text-indigo-600">.</span>
                </div>
                <div className="text-[10px] text-slate-400 font-medium tracking-wide uppercase">Essential Wear</div>
              </div>
            </Link>
          </div>

          <nav className="hidden items-center gap-1 lg:flex">
            <NavItem to="/">Home</NavItem>
            <NavItem to="/shop">Shop</NavItem>
            <NavItem to="/wishlist">Wishlist</NavItem>
            <NavItem to="/cart">Cart</NavItem>
          </nav>

          <div className="flex flex-1 items-center justify-end gap-2">
            <div className="hidden w-[360px] lg:block">
              <div className="relative">
                <Search
                  size={15}
                  className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <Input
                  value={state.ui.search}
                  onChange={(e) =>
                    dispatch({
                      type: 'ui/setSearch',
                      payload: { search: e.target.value },
                    })
                  }
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') navigate('/shop')
                  }}
                  placeholder="Search products..."
                  className="pl-9 h-10 bg-slate-50 border-slate-200 focus:bg-white text-slate-900"
                  aria-label="Search products"
                />
              </div>
            </div>

            <Link
              to="/wishlist"
              className="relative inline-flex h-10 w-10 items-center justify-center rounded-xl bg-slate-50 border border-slate-200 hover:bg-slate-100 text-slate-600"
              aria-label="Wishlist"
            >
              <Heart size={18} />
              {state.wishlist.ids.length > 0 ? (
                <span className="absolute -right-1 -top-1 inline-flex min-w-5 items-center justify-center rounded-full bg-indigo-600 px-1.5 py-0.5 text-[10px] font-bold text-white">
                  {state.wishlist.ids.length}
                </span>
              ) : null}
            </Link>

            <button
              type="button"
              className="relative inline-flex h-10 items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 text-white hover:bg-slate-800 transition-colors"
              onClick={() => dispatch({ type: 'ui/toggleCart' })}
              aria-label="Open cart"
            >
              <ShoppingBag size={18} />
              <span className="hidden text-sm font-semibold sm:inline">
                Cart
              </span>
              {summary.itemCount > 0 ? (
                <span className="inline-flex min-w-5 items-center justify-center rounded-full bg-white px-1.5 py-0.5 text-[10px] font-bold text-slate-900">
                  {summary.itemCount}
                </span>
              ) : null}
            </button>
          </div>
        </div>

        {mobileOpen ? (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden overflow-hidden"
          >
            <div className="mt-3 space-y-3 pb-2">
              <div className="relative">
                <Search
                  size={15}
                  className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <Input
                  value={state.ui.search}
                  onChange={(e) =>
                    dispatch({
                      type: 'ui/setSearch',
                      payload: { search: e.target.value },
                    })
                  }
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      navigate('/shop')
                      setMobileOpen(false)
                    }
                  }}
                  placeholder="Search products..."
                  className="pl-9 h-10 bg-slate-50 border-slate-200"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <MobileLink to="/" onClick={() => setMobileOpen(false)}>
                  Home
                </MobileLink>
                <MobileLink to="/shop" onClick={() => setMobileOpen(false)}>
                  Shop
                </MobileLink>
                <MobileLink to="/wishlist" onClick={() => setMobileOpen(false)}>
                  Wishlist
                </MobileLink>
                <MobileLink to="/cart" onClick={() => setMobileOpen(false)}>
                  Cart
                </MobileLink>
              </div>
            </div>
          </motion.div>
        ) : null}
      </Container>
    </header>
  )
}

function NavItem({ to, children }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        cn(
          'rounded-xl px-3 py-1.5 text-sm font-semibold text-slate-500 transition hover:bg-slate-50 hover:text-slate-900',
          isActive && 'bg-slate-100 text-slate-900',
        )
      }
    >
      {children}
    </NavLink>
  )
}

function MobileLink({ to, onClick, children }) {
  return (
    <Link
      to={to}
      onClick={onClick}
      className="inline-flex items-center justify-center rounded-xl bg-slate-50 border border-slate-200 px-3 py-2 text-sm font-semibold text-slate-900 hover:bg-slate-100 transition-colors"
    >
      {children}
    </Link>
  )
}

