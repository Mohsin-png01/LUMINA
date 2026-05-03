import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { Navbar } from './Navbar.jsx'
import { Footer } from './Footer.jsx'
import { CartDrawer } from './CartDrawer.jsx'
import { useStore } from '../../store/StoreProvider.jsx'

export function AppLayout({ children }) {
  const location = useLocation()
  const { dispatch } = useStore()

  useEffect(() => {
    dispatch({ type: 'ui/closeCart' })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.pathname])

  return (
    <div className="min-h-svh text-slate-900">
      <Navbar />
      <CartDrawer />
      <main className="pb-16 pt-6">{children}</main>
      <Footer />
    </div>
  )
}

