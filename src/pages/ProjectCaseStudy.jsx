import { Badge } from '../components/ui/Badge'
import { Button } from '../components/ui/Button'
import { GlassCard } from '../components/ui/GlassCard'
import { MotionGroup } from '../components/ui/MotionGroup'
import { projectCaseStudies } from '../utils/data'

function CaseSection({ eyebrow, title, children }) {
  return (
    <section className="py-16">
      <GlassCard className="shadow-lg">
        <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-emerald-400">{eyebrow}</p>
        <h2 className="text-2xl font-black tracking-tight text-white md:text-3xl">{title}</h2>
        <div className="mt-5 text-slate-400">{children}</div>
      </GlassCard>
    </section>
  )
}

export function ProjectCaseStudy({ projectId, openProjects }) {
  const project = projectCaseStudies[projectId]

  if (!project) {
    return (
      <main className="mx-auto max-w-5xl px-6 py-32">
        <GlassCard className="text-center shadow-lg">
          <h1 className="text-3xl font-black tracking-tight text-white">Project case study not found</h1>
          <p className="mt-4 text-slate-400">The requested project route does not exist in this portfolio.</p>
          <Button className="mt-8" onClick={openProjects}>
            Back to projects
          </Button>
        </GlassCard>
      </main>
    )
  }

  return (
    <main className="mx-auto max-w-5xl px-6 pt-32">
      <header className="pb-16">
        <Button variant="ghost" className="mb-8 px-0" onClick={openProjects}>
          Back to projects
        </Button>
        <p className="mb-4 text-xs font-bold uppercase tracking-[0.22em] text-emerald-400">{project.category}</p>
        <h1 className="max-w-4xl text-4xl font-black tracking-tight text-white md:text-6xl">{project.title}</h1>
        <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-400">{project.shortDescription}</p>
        <div className="mt-7 flex flex-wrap gap-2">
          {project.tech.map((item) => (
            <Badge key={item}>{item}</Badge>
          ))}
        </div>
        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <Button as="a" href={project.github}>
            GitHub
          </Button>
          <Button as="a" href={project.live} variant="outline">
            Live demo
          </Button>
        </div>
      </header>

      <CaseSection eyebrow="Problem" title="The operational gap">
        <p className="leading-7">{project.problem}</p>
      </CaseSection>

      <CaseSection eyebrow="Solution" title="The system response">
        <p className="leading-7">{project.solution}</p>
        <p className="mt-4 leading-7">{project.impact}</p>
      </CaseSection>

      <section className="py-16">
        <GlassCard className="shadow-lg">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-emerald-400">Architecture</p>
          <h2 className="text-2xl font-black tracking-tight text-white md:text-3xl">System architecture</h2>
          <img
            src={project.img}
            alt={`${project.title} architecture diagram placeholder`}
            loading="lazy"
            className="mt-7 w-full rounded-xl shadow-lg"
          />
          <p className="mt-6 leading-7 text-slate-400">{project.architecture}</p>
        </GlassCard>
      </section>

      <MotionGroup className="grid gap-6 py-16 lg:grid-cols-2">
        <GlassCard className="shadow-lg">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-emerald-400">Features</p>
          <h2 className="text-2xl font-black tracking-tight text-white">Key technical features</h2>
          <ul className="mt-6 space-y-4 text-sm leading-6 text-slate-400">
            {project.features.map((feature) => (
              <li key={feature} className="flex gap-3">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-400" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </GlassCard>

        <GlassCard className="shadow-lg">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-emerald-400">Challenges</p>
          <h2 className="text-2xl font-black tracking-tight text-white">Engineering constraints</h2>
          <ul className="mt-6 space-y-4 text-sm leading-6 text-slate-400">
            {project.challenges.map((challenge) => (
              <li key={challenge} className="flex gap-3">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
                <span>{challenge}</span>
              </li>
            ))}
          </ul>
        </GlassCard>
      </MotionGroup>

      <section className="py-16">
        <GlassCard className="shadow-lg">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-emerald-400">Tech stack</p>
          <h2 className="text-2xl font-black tracking-tight text-white md:text-3xl">Technology map</h2>
          <MotionGroup className="mt-8 grid gap-5 md:grid-cols-2">
            {Object.entries(project.stack).map(([category, items]) => (
              <div key={category} className="rounded-lg border border-white/10 bg-slate-950/50 p-5">
                <h3 className="font-bold text-slate-100">{category}</h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {items.length ? items.map((item) => <Badge key={item}>{item}</Badge>) : <Badge>Not required</Badge>}
                </div>
              </div>
            ))}
          </MotionGroup>
        </GlassCard>
      </section>
    </main>
  )
}
