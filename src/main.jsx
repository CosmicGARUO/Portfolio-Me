import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { LazyMotion, MotionConfig } from 'framer-motion'
import './index.css'
import App from './App'
import { ToastProvider } from './components/Toast'

const loadFeatures = () => import('./lib/motionFeatures').then((mod) => mod.default)

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <LazyMotion features={loadFeatures} strict>
      <MotionConfig reducedMotion="user">
        <ToastProvider>
          <App />
        </ToastProvider>
      </MotionConfig>
    </LazyMotion>
  </StrictMode>,
)
