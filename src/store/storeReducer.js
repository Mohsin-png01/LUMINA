export function storeReducer(state, action) {
  switch (action.type) {
    case 'cart/add': {
      const { product, qty = 1, variant } = action.payload
      const key = variant ? `${product.id}:${variant}` : product.id
      const existing = state.cart.items[key]
      const nextQty = Math.min(99, (existing?.qty ?? 0) + qty)
      return {
        ...state,
        cart: {
          ...state.cart,
          items: {
            ...state.cart.items,
            [key]: {
              key,
              productId: product.id,
              variant: variant ?? null,
              qty: nextQty,
            },
          },
        },
      }
    }
    case 'cart/remove': {
      const { key } = action.payload
      const next = { ...state.cart.items }
      delete next[key]
      return { ...state, cart: { ...state.cart, items: next } }
    }
    case 'cart/setQty': {
      const { key, qty } = action.payload
      const existing = state.cart.items[key]
      if (!existing) return state
      const nextQty = Math.max(1, Math.min(99, qty))
      return {
        ...state,
        cart: {
          ...state.cart,
          items: {
            ...state.cart.items,
            [key]: { ...existing, qty: nextQty },
          },
        },
      }
    }
    case 'cart/clear': {
      return { ...state, cart: { ...state.cart, items: {} } }
    }
    case 'wishlist/toggle': {
      const { productId } = action.payload
      const exists = state.wishlist.ids.includes(productId)
      const ids = exists
        ? state.wishlist.ids.filter((id) => id !== productId)
        : [productId, ...state.wishlist.ids]
      return { ...state, wishlist: { ...state.wishlist, ids } }
    }
    case 'ui/setSearch': {
      return { ...state, ui: { ...state.ui, search: action.payload.search } }
    }
    case 'ui/toggleCart': {
      return { ...state, ui: { ...state.ui, cartOpen: !state.ui.cartOpen } }
    }
    case 'ui/closeCart': {
      return { ...state, ui: { ...state.ui, cartOpen: false } }
    }
    default:
      return state
  }
}

