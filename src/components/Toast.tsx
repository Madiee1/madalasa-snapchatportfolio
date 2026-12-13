import { createContext, useContext } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

export const ToastContext = createContext<(message: string) => void>(() => {})
export const useToast = () => useContext(ToastContext)

export function Toast({ message }: { message: string }) {
  return (
    <div role="status" className="pointer-events-none fixed inset-x-0 top-20 z-[80] flex justify-center px-4">
      <AnimatePresence>
        {message && (
          <motion.p className="rounded-2xl bg-black px-5 py-3 text-sm text-white shadow-xl"
            initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }}>
            {message}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  )
}
