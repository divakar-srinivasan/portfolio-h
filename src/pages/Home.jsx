import { Badge } from '../components/ui/Badge'
import { Button } from '../components/ui/Button'
import { GlassCard } from '../components/ui/GlassCard'
import { MotionGroup } from '../components/ui/MotionGroup'
import { ProjectCard } from '../components/ui/ProjectCard'
import { SectionTitle } from '../components/ui/SectionTitle'
import { SectionWrapper } from '../components/ui/SectionWrapper'
import {
  achievements,
  buildPrinciples,
  devOpsPractices,
  leadership,
  metrics,
  profile,
  projects,
  techGroups,
} from '../utils/data'

import imgProfile from '../assets/img-profile.jpeg'

export function Home({ setPage, openProject }) {
  return (
    <>
      <section id="hero" className="relative flex min-h-screen items-center overflow-hidden pt-20">
        <div className="absolute left-1/2 top-24 h-72 w-72 -translate-x-1/2 rounded-full bg-indigo-500/20 blur-3xl animate-pulse" />
        <div className="absolute right-[-8rem] top-40 h-80 w-80 rounded-full bg-emerald-500/10 blur-3xl" />
        <div className="absolute bottom-10 left-[-8rem] h-80 w-80 rounded-full bg-purple-500/10 blur-3xl" />
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-20 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="animate-[fadeUp_0.8s_ease-out_both]">
            <Badge className="mb-6 border-emerald-400/20 bg-emerald-400/10 text-emerald-300">
              Backend-first full stack engineer
            </Badge>
            <h1 className="max-w-4xl text-5xl font-black tracking-tight text-white md:text-7xl">
              {profile.name} builds{' '}
              <span className="bg-gradient-to-r from-indigo-400 to-purple-500 bg-clip-text text-transparent">
                scalable product systems.
              </span>
            </h1>
            <p className="mt-5 text-lg font-semibold text-slate-200">{profile.role}</p>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-400">
              Backend services, React interfaces, containerized deployments, and DevOps workflows designed with clear
              contracts, operational visibility, and room to scale.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Button onClick={() => setPage('projects')} className="hover:scale-[1.03]">
                Review engineering work
              </Button>
              <Button variant="outline" onClick={() => setPage('contact')} className="hover:scale-[1.03]">
                Connect with Hansiga
              </Button>
            </div>
          </div>

          <GlassCard className="animate-[fadeUp_0.8s_0.12s_ease-out_both] p-8 shadow-lg">
            <div className="flex flex-col items-center text-center">
              <img
                src={imgProfile}
                alt="Hansiga P profile placeholder"
                className="h-auto w-36 rounded-full object-cover shadow-lg ring-4 ring-indigo-400/20"
              />
              <h2 className="mt-6 text-2xl font-black tracking-tight text-white">{profile.name}</h2>
              <p className="mt-2 max-w-sm text-sm leading-6 text-slate-400">{profile.summary}</p>
            </div>
            <div className="mt-8 space-y-5">
              {['Spring Boot service layer', 'Dockerized runtime', 'Kubernetes scaling', 'Jenkins delivery path'].map(
                (item, index) => (
                  <div key={item}>
                    <div className="mb-2 flex items-center justify-between text-sm">
                      <span className="text-slate-300">{item}</span>
                      <span className="text-slate-500">{88 + index * 3}%</span>
                    </div>
                    <div className="h-2 rounded-full bg-slate-800">
                      <div
                        className="h-2 rounded-full bg-gradient-to-r from-indigo-400 to-emerald-400"
                        style={{ width: `${88 + index * 3}%` }}
                      />
                    </div>
                  </div>
                ),
              )}
            </div>
          </GlassCard>
        </div>
      </section>

      <SectionWrapper id="metrics" className="pt-8">
        <MotionGroup className="grid gap-4 md:grid-cols-4">
          {metrics.map((metric) => (
            <GlassCard key={metric.label} className="shadow-lg">
              <div className="mb-5 grid h-11 w-11 place-items-center rounded-lg border border-white/10 bg-slate-950/60 text-xs font-black text-emerald-300">
                {metric.icon}
              </div>
              <p className="text-4xl font-black tracking-tight text-white">{metric.value}</p>
              <p className="mt-2 text-sm text-slate-400">{metric.label}</p>
            </GlassCard>
          ))}
        </MotionGroup>
      </SectionWrapper>

      <SectionWrapper id="stack">
        <SectionTitle
          eyebrow="Technical stack"
          title="A practical stack for full stack systems and DevOps execution."
          subtitle="The toolset spans service implementation, React interfaces, persistence, orchestration, automated delivery, and cloud-ready deployment."
        />
        <MotionGroup className="grid gap-5 md:grid-cols-2 lg:grid-cols-5">
          {techGroups.map((group) => (
            <GlassCard key={group.title} className="shadow-lg">
              <h3 className="text-xl font-bold tracking-tight text-slate-100">{group.title}</h3>
              <p className="mt-3 leading-7 text-slate-400">{group.description}</p>
              <div className="mt-6 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <Badge key={item}>{item}</Badge>
                ))}
              </div>
            </GlassCard>
          ))}
        </MotionGroup>
      </SectionWrapper>

      <SectionWrapper id="projects">
        <SectionTitle
          eyebrow="Featured projects"
          title="Engineering projects framed by problem, system design, and operational value."
          subtitle="These projects focus on autoscaling, container delivery, event workflows, booking state, and layered security."
        />
        <MotionGroup className="grid gap-5 lg:grid-cols-3">
          {projects.slice(0, 3).map((project) => (
            <ProjectCard key={project.title} project={project} onOpen={openProject} />
          ))}
        </MotionGroup>
      </SectionWrapper>

      <SectionWrapper id="devops">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <SectionTitle
            eyebrow="DevOps and systems"
            title="Infrastructure decisions are part of the application design."
            subtitle="Hansiga treats containers, scaling, pipelines, and monitoring as core engineering surfaces that shape reliability and release confidence."
            className="mb-0"
          />
          <MotionGroup className="grid gap-4 sm:grid-cols-2">
            {devOpsPractices.map((item) => (
              <GlassCard key={item.title} className="shadow-lg">
                <div className="mb-5 h-1.5 w-16 rounded-full bg-gradient-to-r from-indigo-400 to-emerald-400" />
                <h3 className="text-lg font-bold text-slate-100">{item.title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-400">{item.text}</p>
              </GlassCard>
            ))}
          </MotionGroup>
        </div>
      </SectionWrapper>

      <SectionWrapper id="build-systems">
        <SectionTitle
          eyebrow="How I build systems"
          title="Architecture choices that keep applications understandable under pressure."
          subtitle="The goal is not only to ship features, but to shape systems that remain clear when teams add users, services, and deployment complexity."
        />
        <MotionGroup className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {buildPrinciples.map((item, index) => (
            <GlassCard key={item.title} className="shadow-lg">
              <p className="mb-5 text-sm font-black text-emerald-300">0{index + 1}</p>
              <h3 className="text-lg font-bold text-slate-100">{item.title}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-400">{item.text}</p>
            </GlassCard>
          ))}
        </MotionGroup>
      </SectionWrapper>

      <SectionWrapper id="timeline">
        <SectionTitle eyebrow="Achievements" title="Competitive results with consistent technical execution." />
        <MotionGroup className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {achievements.map((item) => (
            <GlassCard key={`${item.event}-${item.year}`} className="shadow-lg">
              <div className="mb-5 grid h-11 w-11 place-items-center rounded-lg border border-emerald-400/20 bg-emerald-400/10 text-sm font-black text-emerald-300">
                AW
              </div>
              <p className="text-xl font-black tracking-tight text-white">{item.rank}</p>
              <p className="mt-2 text-sm font-semibold text-indigo-300">{item.event}</p>
              <p className="mt-1 text-sm text-slate-500">{item.year}</p>
            </GlassCard>
          ))}
        </MotionGroup>
      </SectionWrapper>

      <SectionWrapper id="leadership">
        <SectionTitle
          eyebrow="Leadership"
          title="Technical coordination with ownership and follow-through."
          align="center"
        />
        <MotionGroup className="grid gap-5 md:grid-cols-3">
          {leadership.map((item) => (
            <GlassCard key={`${item.role}-${item.year}`} className="shadow-lg">
              <p className="text-sm font-bold text-emerald-300">{item.year}</p>
              <h3 className="mt-2 text-lg font-bold text-slate-100">{item.role}</h3>
              <p className="mt-1 text-sm font-semibold text-indigo-300">{item.organization}</p>
              <p className="mt-3 leading-7 text-slate-400">{item.scope}</p>
            </GlassCard>
          ))}
        </MotionGroup>
      </SectionWrapper>

      <SectionWrapper id="contact">
        <div className="rounded-lg border border-white/10 bg-gradient-to-br from-white/[0.08] to-white/[0.03] p-8 text-center shadow-[0_0_30px_rgba(99,102,241,0.18)] backdrop-blur-md md:p-12">
          <h2 className="text-3xl font-black tracking-tight text-white md:text-5xl">
            Need a developer who thinks beyond the UI?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl leading-7 text-slate-400">
            Connect on backend systems, React products, containerized deployment, or DevOps-driven architecture.
          </p>
          <div className="mt-8">
            <Button onClick={() => setPage('contact')}>Contact Hansiga</Button>
          </div>
        </div>
      </SectionWrapper>
    </>
  )
}
