import { Button } from '../components/ui/Button'
import { GlassCard } from '../components/ui/GlassCard'
import { SectionTitle } from '../components/ui/SectionTitle'
import { SectionWrapper } from '../components/ui/SectionWrapper'
import { profile, socials } from '../utils/data'

export function Contact() {
  return (
    <SectionWrapper className="pt-32">
      <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <SectionTitle
            eyebrow="Contact"
            title="Discuss backend systems, React products, or DevOps workflows."
            subtitle="Use the placeholders below for GitHub, LinkedIn, and email until final production links are connected."
            className="mb-8"
          />
          <GlassCard className="mb-5 flex items-center gap-4 shadow-lg">
            <img
              src={profile.avatar}
              alt="Hansiga P profile placeholder"
              loading="lazy"
              className="h-auto w-16 rounded-full object-cover shadow-lg"
            />
            <div>
              <p className="font-bold text-white">{profile.name}</p>
              <p className="mt-1 text-sm text-slate-400">Full Stack + DevOps Architecture</p>
            </div>
          </GlassCard>
          <div className="space-y-3">
            {socials.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="flex items-center justify-between rounded-lg border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-slate-300 shadow-lg transition-colors hover:border-indigo-400/40 hover:text-white"
              >
                <span className="flex items-center gap-3">
                  <span className="grid h-9 w-9 place-items-center rounded-lg border border-white/10 bg-slate-950/60 text-xs font-black text-emerald-300">
                    {item.icon}
                  </span>
                  {item.label}
                </span>
                <span className="text-slate-500">{item.value}</span>
              </a>
            ))}
          </div>
        </div>
        <GlassCard className="shadow-lg">
          <form className="space-y-5">
            {['Name', 'Email'].map((label) => (
              <label key={label} className="block">
                <span className="mb-2 block text-sm font-medium text-slate-300">{label}</span>
                <input
                  className="h-12 w-full rounded-lg border border-white/10 bg-slate-950/60 px-4 text-slate-100 outline-none transition-colors placeholder:text-slate-600 focus:border-indigo-400"
                  placeholder={label === 'Name' ? 'Your name' : 'you@example.com'}
                />
              </label>
            ))}
            <label className="block">
              <span className="mb-2 block text-sm font-medium text-slate-300">Project brief</span>
              <textarea
                className="min-h-36 w-full resize-none rounded-lg border border-white/10 bg-slate-950/60 px-4 py-3 text-slate-100 outline-none transition-colors placeholder:text-slate-600 focus:border-indigo-400"
                placeholder="Backend scope, product workflow, deployment target, or DevOps problem."
              />
            </label>
            <Button className="w-full" type="button">
              Send message
            </Button>
          </form>
        </GlassCard>
      </div>
    </SectionWrapper>
  )
}
