import { Button } from '../ui/Button'
import { navLinks, profile } from '../../utils/data'
import { cn } from '../../utils/cn'

export function Navbar({ page, setPage, activeSection, theme, cycleTheme }) {
  const goTo = (link) => {
    setPage(link.page)
    if (link.page === 'home') {
      window.setTimeout(() => document.getElementById(link.section || 'hero')?.scrollIntoView(), 30)
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/[0.08] bg-[var(--color-nav)] backdrop-blur-xl">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <button
          className="flex items-center gap-3 text-left"
          onClick={() => goTo({ page: 'home', section: 'hero' })}
        >
          <span className="grid h-9 w-9 place-items-center rounded-lg bg-gradient-to-br from-indigo-400 to-emerald-400 text-sm font-black text-slate-950">
            {profile.initials}
          </span>
          <span className="hidden sm:block">
            <span className="block text-sm font-bold tracking-tight text-white">{profile.name}</span>
            <span className="block text-xs text-slate-400">Full Stack + DevOps</span>
          </span>
        </button>

        <div className="hidden items-center gap-1 rounded-lg border border-white/10 bg-white/[0.03] p-1 md:flex">
          {navLinks.map((link) => {
            const isActive = page === link.page && (page !== 'home' || activeSection === link.section)
            return (
              <button
                key={link.label}
                className={cn(
                  'rounded-md px-3 py-2 text-sm font-medium text-slate-400 transition-colors',
                  isActive && 'bg-white/10 text-white',
                  !isActive && 'hover:text-white',
                )}
                onClick={() => goTo(link)}
              >
                {link.label}
              </button>
            )
          })}
        </div>

        <div className="flex items-center gap-2">
          <button
            className="grid h-10 w-10 place-items-center rounded-lg border border-white/10 bg-white/[0.04] text-xs font-black uppercase text-slate-300 transition duration-300 hover:border-indigo-400/40 hover:text-white active:scale-95"
            onClick={cycleTheme}
            aria-label={`Current theme is ${theme}. Switch theme.`}
            title={`Theme: ${theme}`}
          >
            {theme.slice(0, 2)}
          </button>
          <Button variant="outline" className="hidden h-10 px-4 sm:inline-flex" onClick={() => goTo({ page: 'contact' })}>
            Let&apos;s talk
          </Button>
        </div>
      </nav>
    </header>
  )
}
