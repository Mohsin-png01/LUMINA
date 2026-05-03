import { BrowserRouter } from 'react-router-dom'
import { StoreProvider } from './store/StoreProvider.jsx'
import { AppRoutes } from './routes/AppRoutes.jsx'
import { AnimatedBackground, FloatingParticles, SpotlightEffect } from './ui/WowFactor.jsx'

export default function App() {
  return (
    <StoreProvider>
      <BrowserRouter>
        <AnimatedBackground />
        <FloatingParticles />
        <SpotlightEffect />
        <AppRoutes />
      </BrowserRouter>
    </StoreProvider>
  )
}
