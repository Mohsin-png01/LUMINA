import { Mail } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Container } from '../Container.jsx'

export function Footer() {
  return (
    <footer className="border-t border-slate-100 bg-slate-50/50">
      <Container className="py-16">
        <div className="grid gap-12 md:grid-cols-4">
          <div className="col-span-1 md:col-span-2 space-y-6">
            <Link to="/" className="inline-flex items-center gap-2.5 group">
              <div className="h-10 w-10 rounded-xl bg-slate-900 flex items-center justify-center text-white font-black text-xl">L</div>
              <div className="text-xl font-black tracking-tight text-slate-900">
                LUMINA
              </div>
            </Link>
            <p className="text-sm font-medium text-slate-500 max-w-sm leading-relaxed">
              Experience the future of digital shopping with LUMINA. 
              Minimalist design, premium quality, and effortless experience.
            </p>
          </div>

          <div className="space-y-6">
            <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400">
              Shopping
            </div>
            <div className="flex flex-col gap-3">
              <Link className="text-sm font-bold text-slate-600 hover:text-indigo-600 transition-colors" to="/shop">
                New Arrivals
              </Link>
              <Link className="text-sm font-bold text-slate-600 hover:text-indigo-600 transition-colors" to="/wishlist">
                Favorites
              </Link>
              <Link className="text-sm font-bold text-slate-600 hover:text-indigo-600 transition-colors" to="/cart">
                Your Bag
              </Link>
            </div>
          </div>

          <div className="space-y-6">
            <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400">
              Connect
            </div>
            <div className="flex flex-col gap-3">
              <a className="text-sm font-bold text-slate-600 hover:text-indigo-600 transition-colors" href="https://instagram.com" target="_blank" rel="noreferrer">
                Instagram
              </a>
              <a className="text-sm font-bold text-slate-600 hover:text-indigo-600 transition-colors" href="https://twitter.com" target="_blank" rel="noreferrer">
                Twitter
              </a>
              <a className="text-sm font-bold text-slate-600 hover:text-indigo-600 transition-colors" href="mailto:hello@lumina.store">
                Contact Us
              </a>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-6 border-t border-slate-100 pt-8 md:flex-row md:items-center md:justify-between">
          <div className="text-[10px] font-bold uppercase tracking-[0.1em] text-slate-400">
            © {new Date().getFullYear()} LUMINA. All rights reserved.
          </div>
          <div className="text-[10px] font-bold uppercase tracking-[0.1em] text-slate-400">
            Designed for Excellence
          </div>
        </div>
      </Container>
    </footer>
  )
}

