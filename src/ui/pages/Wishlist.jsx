import { HeartOff } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useMemo } from 'react'
import { PRODUCTS } from '../../data/products.js'
import { useStore } from '../../store/StoreProvider.jsx'
import { Button } from '../Button.jsx'
import { Container } from '../Container.jsx'
import { Page } from '../Motion.jsx'
import { ProductCard } from '../ProductCard.jsx'
import { SectionHeader } from '../SectionHeader.jsx'

export function Wishlist() {
  const { state, products: storeProducts } = useStore()
  const items = useMemo(() => {
    const source = storeProducts && storeProducts.length > 0 ? storeProducts : PRODUCTS
    const set = new Set(state.wishlist.ids)
    return source.filter((p) => set.has(p.id))
  }, [state.wishlist.ids, storeProducts])

  return (
    <Page>
      <Container>
        <div className="pt-4">
          <SectionHeader
            eyebrow="Wishlist"
            title="Saved Items"
            subtitle="Your curated collection of favorites."
          />
        </div>

        {items.length === 0 ? (
          <div className="mt-8 rounded-[32px] bg-slate-50 p-16 text-center border-2 border-dashed border-slate-200">
            <div className="mx-auto inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-slate-300 mb-6">
              <HeartOff size={32} />
            </div>
            <h3 className="text-xl font-bold text-slate-900">Your wishlist is empty</h3>
            <p className="mt-2 text-slate-500 mb-8 max-w-xs mx-auto">
              Save your favorite items to keep track of what you love.
            </p>
            <Button as={Link} to="/shop" className="bg-slate-900 text-white px-8 h-12 rounded-xl font-bold">
              Explore Collection
            </Button>
          </div>
        ) : (
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {items.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}
      </Container>
    </Page>
  )
}

