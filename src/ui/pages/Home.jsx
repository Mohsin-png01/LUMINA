import { ArrowRight, Sparkles, Zap } from 'lucide-react'
import { Link } from 'react-router-dom'
import { color, motion } from 'framer-motion'
import { useStore } from '../../store/StoreProvider.jsx'
import { Container } from '../Container.jsx'
import { Page } from '../Motion.jsx'
import { ProductCard } from '../ProductCard.jsx'
import { SectionHeader } from '../SectionHeader.jsx'
import { Button } from '../Button.jsx'
import { Badge } from '../Badge.jsx'
import { 
  containerVariants, 
  cardVariants, 
  slideInFromLeft,
  textVariants,
  ScrollReveal,
  PulseElement,
} from '../MotionEnhanced.jsx'
import { LoadingSkeleton } from '../WowFactor.jsx'

export function Home() {
  const { products, productsLoading } = useStore()
  const featured = products.slice(0, 6)

  const HERO = featured[0]?.image || 'https://picsum.photos/1200/800?random=100'

  return (
    <Page>
      <Container>
        {/* Hero Section */}
        <section className="grid items-center gap-12 lg:grid-cols-2 pt-8">
          <motion.div 
            className="space-y-6"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Badge className="bg-indigo-50 text-indigo-700 border-indigo-100 font-semibold px-3 py-1" style={{ color: 'black' }}>
              <Sparkles size={14} className="mr-1.5" /> Spring Collection 2026
            </Badge>

            <h1 className="text-balance text-5xl font-extrabold tracking-tight sm:text-6xl text-slate-900 leading-[1.1]">
              Elevate your daily <span className="text-indigo-600">essentials</span>
            </h1>

            <p className="max-w-xl text-pretty text-lg text-slate-500 leading-relaxed">
              Curated premium gear for the modern lifestyle. Quality materials, 
              minimalist design, and exceptional performance for every journey.
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <Button 
                as={Link} 
                to="/shop"
                className="bg-slate-900 hover:bg-slate-800 text-white px-8 h-12 rounded-xl text-base font-semibold shadow-lg shadow-slate-200 transition-all active:scale-95"
              >
                Shop Collection
              </Button>
              <Button
                as={Link}
                to="/shop"
                variant="soft"
                className="bg-white border border-slate-200 text-slate-600 hover:bg-slate-50 px-8 h-12 rounded-xl text-base font-semibold transition-all"
              >
                View Catalog
              </Button>
            </div>

            <div className="grid grid-cols-3 gap-8 pt-8 border-t border-slate-100">
              <Stat title="Products" value={`${products.length || 50}+`} />
              <Stat title="Customers" value="12k+" />
              <Stat title="Shipping" value="Global" />
            </div>
          </motion.div>

          {/* Hero Image */}
          <motion.div 
            className="relative"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
          >
            <div className="absolute -inset-4 bg-indigo-50 rounded-[40px] -rotate-2 -z-10" />
            <div className="overflow-hidden rounded-[32px] bg-slate-100 border border-slate-200 shadow-2xl shadow-indigo-100">
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={HERO}
                  alt="Featured collection"
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                  loading="eager"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent" />
                
                <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between gap-3">
                  <div className="text-white">
                    <div className="text-xs font-bold uppercase tracking-widest opacity-80 mb-1">New Arrival</div>
                    <div className="text-xl font-bold">Premium Essentials</div>
                  </div>
                  <Button as={Link} to="/shop" className="bg-white/20 backdrop-blur-md text-white border border-white/30 hover:bg-white/30 text-sm py-2 px-4 h-auto rounded-lg">
                    Explore
                  </Button>
                </div>
              </div>
            </div>
          </motion.div>
        </section>

        {/* Category Section */}
        <section className="mt-24">
          <SectionHeader
            eyebrow="Departments"
            title="Browse by category"
            subtitle="Explore our diverse range of premium goods"
          />
          
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <CategoryCard 
              name="Shoes" 
              image="https://picsum.photos/600/500?random=30&q=80" 
              count="6 Items"
              delay={0.1}
            />
            <CategoryCard 
              name="Streetwear" 
              image="https://picsum.photos/600/500?random=31&q=80" 
              count="6 Items"
              delay={0.2}
            />
            <CategoryCard 
              name="Accessories" 
              image="https://picsum.photos/600/500?random=32&q=80" 
              count="7 Items"
              delay={0.3}
            />
            <CategoryCard 
              name="Tech" 
              image="https://picsum.photos/600/500?random=33&q=80" 
              count="6 Items"
              delay={0.4}
            />
            <CategoryCard 
              name="New" 
              image="https://picsum.photos/600/500?random=34&q=80" 
              count="4 Items"
              delay={0.5}
            />
          </div>
        </section>

        {/* Featured Products Section */}
        <section className="mt-32">
          <SectionHeader
            eyebrow="Trending"
            title="Popular this week"
            subtitle="Our most loved products from the latest collection"
            className="text-slate-900"
          />

          {productsLoading ? (
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {[...Array(6)].map((_, i) => (
                <LoadingSkeleton key={i} />
              ))}
            </div>
          ) : (
            <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {featured.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          )}
          
          <div className="mt-16 flex justify-center">
            <Button as={Link} to="/shop" variant="soft" className="bg-slate-50 border border-slate-200 text-slate-600 hover:bg-slate-100 px-10 h-12 rounded-xl font-bold transition-all">
              View All Products
            </Button>
          </div>
        </section>

        {/* Newsletter / CTA */}
        <section className="mt-32 mb-20">
          <div className="relative overflow-hidden rounded-[40px] bg-slate-900 p-12 sm:p-20 text-center">
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_2px_2px,rgba(255,255,255,0.15)_1px,transparent_0)] bg-[size:32px_32px]" />
            </div>
            
            <div className="relative z-10 max-w-2xl mx-auto">
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
                Stay in the loop
              </h2>
              <p className="text-slate-400 text-lg mb-10">
                Subscribe to our newsletter to receive updates on new drops, exclusive offers, and more.
              </p>
              
              <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto" onSubmit={(e) => e.preventDefault()}>
                <input 
                  type="email" 
                  placeholder="Enter your email" 
                  className="flex-1 bg-white/5 border border-white/10 rounded-xl px-5 py-3 text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all"
                  required
                />
                <Button type="submit" className="bg-indigo-600 hover:bg-indigo-500 text-white font-bold h-12 px-8 rounded-xl transition-all">
                  Subscribe
                </Button>
              </form>
            </div>
          </div>
        </section>
      </Container>
    </Page>
  )
}

function Stat({ title, value }) {
  return (
    <div>
      <div className="text-2xl font-bold text-slate-900">{value}</div>
      <div className="text-sm font-medium text-slate-400 uppercase tracking-wider">{title}</div>
    </div>
  )
}

function CategoryCard({ name, image, count, delay }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      className="group relative h-64 overflow-hidden rounded-3xl bg-slate-100 cursor-pointer"
    >
      <Link to={`/shop?category=${name}`} className="block h-full w-full">
        <img 
          src={image} 
          alt={name} 
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/20 to-transparent transition-opacity group-hover:opacity-90" />
        
        <div className="absolute bottom-6 left-6 text-white">
          <div className="text-sm font-medium opacity-80 mb-1">{count}</div>
          <div className="text-2xl font-bold">{name}</div>
        </div>
        
        <div className="absolute top-6 right-6 opacity-0 group-hover:opacity-100 transition-all transform translate-x-2 group-hover:translate-x-0">
          <div className="bg-white/20 backdrop-blur-md p-2 rounded-full border border-white/30">
            <ArrowRight size={20} className="text-white" />
          </div>
        </div>
      </Link>
    </motion.div>
  )
}

