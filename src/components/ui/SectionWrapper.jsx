import { motion } from 'framer-motion'
import { cn } from '../../utils/cn'

export function SectionWrapper({ id, className, children }) {
  return (
    <motion.section
      id={id}
      className={cn('relative py-24', className)}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
    >
      <div className="mx-auto max-w-6xl px-6">{children}</div>
    </motion.section>
  )
}
