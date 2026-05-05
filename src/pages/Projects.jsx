import { useState } from 'react'
import { Button } from '../components/ui/Button'
import { MotionGroup } from '../components/ui/MotionGroup'
import { ProjectCard } from '../components/ui/ProjectCard'
import { SectionTitle } from '../components/ui/SectionTitle'
import { SectionWrapper } from '../components/ui/SectionWrapper'
import { projects } from '../utils/data'

const filters = ['All', 'Full Stack', 'DevOps', 'AI']

export function Projects({ openProject }) {
  const [filter, setFilter] = useState('All')
  const filtered = filter === 'All' ? projects : projects.filter((project) => project.category === filter)

  return (
    <SectionWrapper className="pt-32">
      <SectionTitle
        eyebrow="Projects"
        title="Problem-led engineering work across backend, DevOps, and product systems."
        subtitle="Each project is documented by the challenge it addresses, the system response, and the engineering value it creates."
      />
      <div className="mb-8 flex flex-wrap gap-3">
        {filters.map((item) => (
          <Button
            key={item}
            variant={filter === item ? 'primary' : 'outline'}
            className="h-10 px-4"
            onClick={() => setFilter(item)}
          >
            {item}
          </Button>
        ))}
      </div>
      <MotionGroup className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((project) => (
          <ProjectCard key={project.title} project={project} onOpen={openProject} />
        ))}
      </MotionGroup>
    </SectionWrapper>
  )
}
