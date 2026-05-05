import { motion } from 'framer-motion'
import { cn } from '../../utils/cn'

export function MotionGroup({ as: Component = motion.div, className, children }) {
  return (
    <Component
      className={cn(className)}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.18 }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: 0.08,
            delayChildren: 0.04,
          },
        },
      }}
    >
      {children}
    </Component>
  )
}
