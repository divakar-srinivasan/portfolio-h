import { motion } from 'framer-motion'
import { cn } from '../../utils/cn'

export function GlassCard({ className, children }) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 18 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: 'easeOut' } },
      }}
      whileHover={{ y: -4, scale: 1.01 }}
      transition={{ duration: 0.25, ease: 'easeOut' }}
      className={cn(
        'group rounded-lg border border-white/10 bg-[var(--color-card)] p-6 shadow-lg backdrop-blur-md transition-all duration-300',
        'hover:-translate-y-1 hover:border-indigo-400/40 hover:bg-white/[0.07] hover:shadow-[0_0_30px_rgba(99,102,241,0.3)]',
        className,
      )}
    >
      {children}
    </motion.div>
  )
}
