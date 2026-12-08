import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check } from 'lucide-react'

type Msg = { id: number; text: string }
let push: ((t: string) => void) | null = null
export const toast = (text: string) => push?.(text)

export function Toaster() {
  const [msgs, setMsgs] = useState<Msg[]>([])
  useEffect(() => {
    push = (text) => {
      const id = Date.now() + Math.random()
      setMsgs((m) => [...m.slice(-2), { id, text }])
      setTimeout(() => setMsgs((m) => m.filter((x) => x.id !== id)), 2800)
    }
    return () => { push = null }
  }, [])
  return (
    <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-[60] flex flex-col gap-2 w-[calc(100%-32px)] max-w-sm" aria-live="polite">
      <AnimatePresence>
        {msgs.map((m) => (
          <motion.div key={m.id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 8 }}
            className="bg-charcoal text-ivory text-[13px] px-4 py-3 flex items-center gap-3 shadow-lg">
            <Check size={15} strokeWidth={1.6} className="shrink-0 text-accent" /> {m.text}
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  )
}
