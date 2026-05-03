/**
 * Build a product lookup map from an array of products.
 * Falls back to the static PRODUCTS list when the dynamic list is empty.
 */
import { PRODUCTS } from '../data/products.js'

function buildProductMap(products) {
  const source = products && products.length > 0 ? products : PRODUCTS
  return Object.fromEntries(source.map((p) => [p.id, p]))
}

export function cartItemsDetailed(cartItems, products = []) {
  const map = buildProductMap(products)
  return Object.values(cartItems)
    .map((line) => {
      const product = map[line.productId]
      if (!product) return null
      return {
        ...line,
        product,
        lineTotal: product.price * line.qty,
      }
    })
    .filter(Boolean)
}

export function cartSummary(cartItems, products = []) {
  const lines = cartItemsDetailed(cartItems, products)
  const subtotal = lines.reduce((sum, l) => sum + l.lineTotal, 0)
  const itemCount = lines.reduce((sum, l) => sum + l.qty, 0)
  const shipping = subtotal >= 120 ? 0 : subtotal > 0 ? 8 : 0
  const tax = subtotal > 0 ? subtotal * 0.07 : 0
  const total = subtotal + shipping + tax
  return { lines, itemCount, subtotal, shipping, tax, total }
}

