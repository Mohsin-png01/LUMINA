import { Link } from 'react-router-dom'
import { Button } from '../Button.jsx'
import { Container } from '../Container.jsx'
import { Page } from '../Motion.jsx'

export function NotFound() {
  return (
    <Page>
      <Container>
        <div className="mx-auto max-w-xl rounded-[40px] bg-white p-16 text-center border border-slate-100 shadow-2xl shadow-slate-100">
          <div className="text-8xl font-black tracking-tighter text-slate-900 mb-6">404</div>
          <h2 className="text-2xl font-bold text-slate-900 mb-2">Lost in space?</h2>
          <p className="text-slate-500 mb-10">
            The page you're looking for has vanished or never existed.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-3">
            <Button as={Link} to="/" className="bg-slate-900 text-white px-8 h-12 rounded-xl font-bold">
              Return Home
            </Button>
            <Button as={Link} to="/shop" variant="soft" className="px-8 h-12 rounded-xl font-bold text-slate-600">
              Go to Shop
            </Button>
          </div>
        </div>
      </Container>
    </Page>
  )
}

