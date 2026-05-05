import { profile, socials } from '../../utils/data'

export function Footer({ setPage }) {
  return (
    <footer className="border-t border-white/[0.08] py-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-semibold text-slate-100">{profile.name}</p>
          <p className="mt-1 text-sm text-slate-500">Backend systems, product interfaces, and DevOps delivery.</p>
        </div>
        <div className="flex flex-wrap items-center gap-4 text-sm text-slate-400">
          <button className="hover:text-white" onClick={() => setPage('projects')}>
            Projects
          </button>
          <button className="hover:text-white" onClick={() => setPage('about')}>
            About
          </button>
          {socials.slice(0, 2).map((item) => (
            <a key={item.label} className="hover:text-white" href={item.href}>
              {item.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}
