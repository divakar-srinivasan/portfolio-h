import { motion } from 'framer-motion'
import { cn } from '../../utils/cn'

const variants = {
  primary:
    'bg-indigo-500 text-white shadow-[0_0_30px_rgba(99,102,241,0.28)] hover:bg-indigo-400 hover:shadow-[0_0_40px_rgba(99,102,241,0.42)]',
  outline:
    'border border-white/10 bg-white/[0.03] text-slate-100 hover:border-indigo-400/60 hover:bg-indigo-500/10',
  ghost: 'text-slate-300 hover:bg-white/5 hover:text-white',
}

export function Button({ as: Component = 'button', variant = 'primary', className, children, ...props }) {
  const MotionComponent = Component === 'a' ? motion.a : motion.button

  return (
    <MotionComponent
      whileTap={{ scale: 0.97 }}
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.18, ease: 'easeOut' }}
      className={cn(
        'inline-flex h-11 items-center justify-center rounded-lg px-5 text-sm font-semibold transition-all duration-300',
        'focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950',
        'active:scale-[0.98]',
        variants[variant],
        className,
      )}
      {...props}
    >
      {children}
    </MotionComponent>
  )
}
