import { useEffect, useMemo, useState } from 'react'
import './App.css'
import { Footer } from './components/layout/Footer'
import { Navbar } from './components/layout/Navbar'
import { useActiveSection } from './hooks/useActiveSection'
import { useTheme } from './hooks/useTheme'
import { About } from './pages/About'
import { Contact } from './pages/Contact'
import { Home } from './pages/Home'
import { ProjectCaseStudy } from './pages/ProjectCaseStudy'
import { Projects } from './pages/Projects'

function routeFromPath(pathname) {
  const projectMatch = pathname.match(/^\/projects\/([^/]+)\/?$/)
  if (projectMatch) {
    return { page: 'project-detail', projectId: projectMatch[1] }
  }

  const page = pathname.replace(/^\/|\/$/g, '') || 'home'
  return { page: ['projects', 'about', 'contact'].includes(page) ? page : 'home', projectId: null }
}

function App() {
  const [route, setRoute] = useState(() => routeFromPath(window.location.pathname))
  const sectionIds = useMemo(
    () => ['hero', 'metrics', 'stack', 'projects', 'devops', 'build-systems', 'timeline', 'leadership', 'contact'],
    [],
  )
  const activeSection = useActiveSection(sectionIds)
  const { theme, cycleTheme } = useTheme()

  useEffect(() => {
    const syncRoute = () => setRoute(routeFromPath(window.location.pathname))
    window.addEventListener('popstate', syncRoute)
    return () => window.removeEventListener('popstate', syncRoute)
  }, [])

  const navigatePage = (page) => {
    const path = page === 'home' ? '/' : `/${page}`
    window.history.pushState({}, '', path)
    setRoute({ page, projectId: null })
  }

  const openProject = (projectId) => {
    window.history.pushState({}, '', `/projects/${projectId}`)
    setRoute({ page: 'project-detail', projectId })
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const pages = {
    home: <Home setPage={navigatePage} openProject={openProject} />,
    projects: <Projects openProject={openProject} />,
    about: <About />,
    contact: <Contact />,
    'project-detail': <ProjectCaseStudy projectId={route.projectId} openProjects={() => navigatePage('projects')} />,
  }

  return (
    <div className="min-h-screen overflow-hidden bg-[var(--color-page)] text-slate-100 transition-colors duration-300">
      <Navbar
        page={route.page}
        setPage={navigatePage}
        activeSection={activeSection}
        theme={theme}
        cycleTheme={cycleTheme}
      />
      <main>{pages[route.page]}</main>
      <Footer setPage={navigatePage} />
    </div>
  )
}

export default App