import { Badge } from './Badge'
import { Button } from './Button'
import { GlassCard } from './GlassCard'

export function ProjectCard({ project, onOpen }) {
  return (
    <GlassCard className="flex h-full flex-col overflow-hidden p-0 shadow-lg">
      <div className="overflow-hidden rounded-t-lg border-b border-white/10 bg-slate-950/60">
        <img
          src={project.img}
          alt={`${project.title} project screenshot placeholder`}
          loading="lazy"
          className="h-auto w-full rounded-xl object-cover shadow-lg transition duration-300 group-hover:scale-105"
        />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <div className="mb-5 flex items-start justify-between gap-4">
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-indigo-300">
              {project.category}
            </p>
            <h3 className="text-xl font-bold tracking-tight text-slate-100">{project.title}</h3>
          </div>
          <div className="grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-white/10 bg-slate-950/60 text-sm font-bold text-emerald-300">
            {project.category.slice(0, 2).toUpperCase()}
          </div>
        </div>

        <div className="space-y-4 text-sm leading-6">
          <p className="text-slate-400">
            <span className="font-semibold text-slate-200">Problem:</span> {project.problem}
          </p>
          <p className="text-slate-400">
            <span className="font-semibold text-slate-200">Solution:</span> {project.solution}
          </p>
          <p className="text-slate-400">
            <span className="font-semibold text-slate-200">Impact:</span> {project.impact}
          </p>
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          {project.tech.map((item) => (
            <Badge key={item}>{item}</Badge>
          ))}
        </div>
        <div className="mt-auto pt-7">
          {onOpen && project.hasCaseStudy && (
            <Button className="mr-3 h-10 px-4" onClick={() => onOpen(project.id)}>
              Case study
            </Button>
          )}
          <Button as="a" href={project.github} variant="outline" className="h-10 px-4">
            GitHub
          </Button>
        </div>
      </div>
    </GlassCard>
  )
}
