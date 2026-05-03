import { AnimatePresence } from 'framer-motion'
import { Route, Routes, useLocation } from 'react-router-dom'
import { AppLayout } from '../ui/layout/AppLayout.jsx'
import { Home } from '../ui/pages/Home.jsx'
import { Shop } from '../ui/pages/Shop.jsx'
import { Product } from '../ui/pages/Product.jsx'
import { Cart } from '../ui/pages/Cart.jsx'
import { Wishlist } from '../ui/pages/Wishlist.jsx'
import { Checkout } from '../ui/pages/Checkout.jsx'
import { NotFound } from '../ui/pages/NotFound.jsx'

export function AppRoutes() {
  const location = useLocation()

  return (
    <AppLayout>
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/product/:id" element={<Product />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/wishlist" element={<Wishlist />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </AnimatePresence>
    </AppLayout>
  )
}

