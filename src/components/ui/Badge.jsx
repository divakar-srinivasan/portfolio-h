import { cn } from '../../utils/cn'

export function Badge({ children, className }) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-md border border-white/10 bg-white/[0.04] px-3 py-1 text-xs font-medium text-slate-300',
        className,
      )}
    >
      {children}
    </span>
  )
}
