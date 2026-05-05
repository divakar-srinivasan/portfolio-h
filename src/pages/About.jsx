import { Badge } from '../components/ui/Badge'
import { GlassCard } from '../components/ui/GlassCard'
import { MotionGroup } from '../components/ui/MotionGroup'
import { SectionTitle } from '../components/ui/SectionTitle'
import { SectionWrapper } from '../components/ui/SectionWrapper'
import { aboutBlocks, achievements, buildPrinciples, profile, techGroups } from '../utils/data'

export function About() {
  return (
    <SectionWrapper className="pt-32">
      <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
        <GlassCard className="text-center shadow-lg">
          <img
            src={profile.avatar}
            alt="Hansiga P profile placeholder"
            loading="lazy"
            className="mx-auto h-auto w-36 rounded-full object-cover shadow-lg ring-4 ring-indigo-400/20"
          />
          <h2 className="mt-6 text-2xl font-black tracking-tight text-white">{profile.name}</h2>
          <p className="mt-3 text-sm leading-6 text-slate-400">{profile.role}</p>
        </GlassCard>
        <SectionTitle
          eyebrow="About"
          title="A full stack engineer with a backend and DevOps operating model."
          subtitle="Hansiga works across React products, Java and Node.js services, databases, containers, CI/CD, and Kubernetes-driven scaling. The focus is straightforward: clear APIs, reliable delivery, and interfaces that make system behavior easier to operate."
          className="mb-0"
        />
      </div>

      <MotionGroup className="mt-16 grid gap-5 lg:grid-cols-3">
        {aboutBlocks.map((block) => (
          <GlassCard key={block.title} className="shadow-lg">
            <h3 className="text-xl font-bold text-slate-100">{block.title}</h3>
            <p className="mt-3 leading-7 text-slate-400">{block.text}</p>
          </GlassCard>
        ))}
      </MotionGroup>

      <div className="mt-20">
        <SectionTitle
          eyebrow="Engineering mindset"
          title="How the work is structured"
          subtitle="The same principles show up across project types: service contracts first, scale paths early, and deployment concerns treated as part of the product."
        />
        <MotionGroup className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {buildPrinciples.map((item) => (
            <GlassCard key={item.title} className="shadow-lg">
              <h3 className="text-lg font-bold text-slate-100">{item.title}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-400">{item.text}</p>
            </GlassCard>
          ))}
        </MotionGroup>
      </div>

      <div className="mt-20 grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <SectionTitle
            eyebrow="Stack"
            title="Tools used with implementation intent."
            subtitle="A compact view of the technologies behind the portfolio."
            className="mb-6"
          />
          <div className="flex flex-wrap gap-2">
            {techGroups.flatMap((group) => group.items).map((item) => (
              <Badge key={item}>{item}</Badge>
            ))}
          </div>
        </div>
        <MotionGroup className="grid gap-4 sm:grid-cols-2">
          {achievements.map((item) => (
            <GlassCard key={`${item.event}-${item.year}`} className="shadow-lg">
              <p className="text-lg font-black text-white">{item.rank}</p>
              <p className="mt-2 text-sm font-semibold text-indigo-300">{item.event}</p>
              <p className="mt-1 text-sm text-slate-500">{item.year}</p>
            </GlassCard>
          ))}
        </MotionGroup>
      </div>
    </SectionWrapper>
  )
}
