import { cn } from '../../utils/cn'

export function SectionTitle({ eyebrow, title, subtitle, align = 'left', className }) {
  return (
    <div className={cn('mb-12 max-w-3xl', align === 'center' && 'mx-auto text-center', className)}>
      {eyebrow && (
        <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-emerald-400">{eyebrow}</p>
      )}
      <h2 className="text-3xl font-bold tracking-tight text-slate-100 md:text-5xl">{title}</h2>
      {subtitle && <p className="mt-4 text-base leading-7 text-slate-400 md:text-lg">{subtitle}</p>}
    </div>
  )
}
