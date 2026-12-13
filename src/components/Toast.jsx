import { createContext, useCallback, useContext, useEffect, useState } from 'react'
import { AnimatePresence, m } from 'framer-motion'

const ToastContext = createContext(() => {})
export const useToast = () => useContext(ToastContext)

export function ToastProvider({ children }) {
  const [toast, setToast] = useState(null)
  const show = useCallback((message) => setToast({ message, id: Date.now() }), [])

  useEffect(() => {
    if (!toast) return
    const timer = setTimeout(() => setToast(null), 3200)
    return () => clearTimeout(timer)
  }, [toast])

  return (
    <ToastContext value={show}>
      {children}
      <div role="status" className="pointer-events-none fixed inset-x-0 bottom-6 z-[60] flex justify-center px-4">
        <AnimatePresence mode="wait">
          {toast && (
            <m.p
              key={toast.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              className="rounded-xl border border-mint/40 bg-[#16132b] px-5 py-3 text-sm font-medium shadow-2xl"
            >
              {toast.message}
            </m.p>
          )}
        </AnimatePresence>
      </div>
    </ToastContext>
  )
}
