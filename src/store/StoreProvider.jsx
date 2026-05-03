/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useEffect, useMemo, useReducer, useState } from 'react'
import { STORAGE_KEYS } from './storeKeys.js'
import { readJSON, writeJSON } from './storage.js'
import { storeReducer } from './storeReducer.js'
import { loadProducts } from '../data/api.js'

const StoreContext = createContext(null)

const initialState = {
  cart: {
    items: readJSON(STORAGE_KEYS.cart, {}),
  },
  wishlist: {
    ids: readJSON(STORAGE_KEYS.wishlist, []),
  },
  ui: {
    cartOpen: false,
    search: '',
  },
}

export function StoreProvider({ children }) {
  const [state, dispatch] = useReducer(storeReducer, initialState)
  const [products, setProducts] = useState([])
  const [productsLoading, setProductsLoading] = useState(true)

  // Load products from API on mount
  useEffect(() => {
    async function fetchProducts() {
      setProductsLoading(true)
      try {
        const data = await loadProducts()
        setProducts(data)
      } catch (error) {
        console.error('Failed to load products:', error)
      } finally {
        setProductsLoading(false)
      }
    }
    
    fetchProducts()
  }, [])

  useEffect(() => {
    writeJSON(STORAGE_KEYS.cart, state.cart.items)
  }, [state.cart.items])

  useEffect(() => {
    writeJSON(STORAGE_KEYS.wishlist, state.wishlist.ids)
  }, [state.wishlist.ids])

  const value = useMemo(() => ({ state, dispatch, products, productsLoading }), [state, products, productsLoading])
  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}

export function useStore() {
  const ctx = useContext(StoreContext)
  if (!ctx) throw new Error('useStore must be used within StoreProvider')
  return ctx
}

