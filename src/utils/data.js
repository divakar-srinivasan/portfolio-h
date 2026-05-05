import profileImage from '../assets/img-profile.jpeg'
export const profile = {
  name: 'Hansiga P',
  initials: 'HP',
  role: 'Full Stack Developer specializing in scalable backend systems and DevOps-driven architecture',
  summary:
    'Full stack developer focused on backend reliability, containerized delivery, and user-facing systems that can grow beyond a prototype.',
  avatar: profileImage,
}

export const navLinks = [
  { label: 'Home', page: 'home', section: 'hero' },
  { label: 'Projects', page: 'projects' },
  { label: 'About', page: 'about' },
  { label: 'Contact', page: 'contact' },
]

export const metrics = [
  { value: '5', label: 'Engineering projects', icon: 'PR' },
  { value: '14+', label: 'Technologies across stack', icon: 'TS' },
  { value: '4', label: 'Competitive achievements', icon: 'AC' },
  { value: '4', label: 'DevOps focus areas', icon: 'DO' },
]

export const techGroups = [
  {
    title: 'Languages',
    description: 'Core implementation languages for backend services, UI logic, and system workflows.',
    items: ['Java', 'JavaScript'],
  },
  {
    title: 'Frontend',
    description: 'Responsive interfaces with clean component boundaries and maintainable styling.',
    items: ['React', 'HTML', 'Tailwind CSS', 'CSS'],
  },
  {
    title: 'Backend',
    description: 'API layers and service logic designed around clear contracts and durable data access.',
    items: ['Node.js', 'Spring Boot', 'PostgreSQL', 'MongoDB'],
  },
  {
    title: 'DevOps',
    description: 'Containerized delivery, automated pipelines, cloud deployment, and orchestration fundamentals.',
    items: ['Docker', 'Jenkins', 'AWS', 'Kubernetes'],
  },
  {
    title: 'Tools',
    description: 'Version control and collaboration workflows for shipping code with traceability.',
    items: ['Git', 'GitHub'],
  },
]

import projectImage1 from '../assets/projects/project1.png'
import projectImage2 from '../assets/projects/project2.png'
import projectImage3 from '../assets/projects/project3.png'
import projectImage4 from '../assets/projects/project4.png'
import projectImage5 from '../assets/projects/project5.png'

export const projects = [
  {
    id: 'smart-hpa',
    title: 'Priority-Aware Smart HPA',
    img: projectImage1,
    category: 'DevOps',
    problem: 'Standard autoscaling treats services uniformly, even when some workloads are more critical than others.',
    solution:
      'Designed a Kubernetes autoscaling workflow that prioritizes critical services and exposes scaling logic through a Spring Boot control layer.',
    impact:
      'Improves resource allocation decisions under load and supports more reliable behavior for priority workloads.',
    tech: ['Java', 'Spring Boot', 'Docker', 'Kubernetes'],
    github: 'https://github.com/Hansiga/Smart-HPA',
    live: 'https://example.com',
    hasCaseStudy: true,
  },
  {
    id: 'devops-app',
    title: 'Multi-Container DevOps Application',
    img: projectImage2,
    category: 'DevOps',
    problem: 'Backend services need repeatable environments, automated delivery, and runtime visibility.',
    solution:
      'Containerized a backend and database stack, wired Jenkins CI/CD, and integrated Prometheus monitoring for service visibility.',
    impact:
      'Creates a deployment workflow with consistent builds, faster release feedback, and clearer operational signals.',
    tech: ['Docker', 'MySQL', 'Jenkins', 'Prometheus'],
    github: 'https://github.com/Hansiga/multi-container-app',
    live: 'https://example.com',
    hasCaseStudy: true,
  },
  {
    id: 'campus-connect',
    title: 'Campus Connect',
    img: projectImage3,
    category: 'Full Stack',
    problem: 'Campus events often lack a centralized discovery and registration flow for students and organizers.',
    solution:
      'Structured an event platform with discovery, registration, and organizer-facing workflows across a MERN and Next.js stack.',
    impact:
      'Improves event visibility, reduces registration friction, and gives organizers a cleaner operational surface.',
    tech: ['MongoDB', 'Express', 'React', 'Node.js', 'Next.js'],
    github: 'https://github.com/Hansiga/campus_connect',
    live: 'https://example.com',
    hasCaseStudy: true,
  },
  {
    id: 'quickstay',
    title: 'QuickStay',
    img: projectImage4,
    category: 'Full Stack',
    problem: 'Hotel booking flows need accurate availability, reservation state, and a smooth user path from search to booking.',
    solution:
      'Implemented a reservation-oriented booking system with hotel listings, availability checks, and booking management.',
    impact:
      'Supports clearer inventory decisions and a more dependable booking experience for users.',
    tech: ['MongoDB', 'Express', 'React', 'Node.js'],
    github: 'https://github.com/Hansiga/Hotel_Booking',
    live: 'https://example.com',
  },
  {
    id: 'smart-door-lock',
    title: 'AI Smart Door Lock',
    img: projectImage5,
    category: 'AI',
    problem: 'Physical access systems need stronger verification than a single static credential.',
    solution:
      'Combined face recognition with OTP verification to create a two-step security flow for smart door access.',
    impact:
      'Adds layered authentication and reduces dependency on one access signal for entry decisions.',
    tech: ['Python', 'OpenCV', 'Face Recognition', 'OTP'],
    github: 'https://github.com/Hansiga/AI-Door-Lock',
    live: 'https://example.com',
  },
]

export const projectCaseStudies = {
  'smart-hpa': {
    ...projects.find((project) => project.id === 'smart-hpa'),
    shortDescription:
      'A Kubernetes autoscaling control concept that makes scaling decisions aware of service priority instead of treating all workloads equally.',
    architecture:
      'The system separates policy evaluation from cluster execution. A Spring Boot control service receives workload priority, observes demand signals, and maps scaling intent to Kubernetes HPA behavior. Docker packages the service so the control plane can be deployed consistently beside the workloads it manages.',
    features: [
      'Priority-aware scaling policy for critical and non-critical services.',
      'Spring Boot service layer for scaling rules and decision boundaries.',
      'Containerized deployment model for repeatable runtime behavior.',
      'Kubernetes-driven orchestration for replica management under load.',
    ],
    challenges: [
      'Balancing priority rules without starving lower-priority services.',
      'Keeping scaling logic explicit enough to debug during load changes.',
      'Designing a control layer that complements Kubernetes instead of duplicating it.',
    ],
    stack: {
      Frontend: [],
      Backend: ['Java', 'Spring Boot'],
      DevOps: ['Docker', 'Kubernetes', 'HPA'],
    },
  },
  'devops-app': {
    ...projects.find((project) => project.id === 'devops-app'),
    shortDescription:
      'A multi-container backend delivery system with containerized services, Jenkins automation, and monitoring feedback.',
    architecture:
      'The application is split into service and database containers, with Jenkins responsible for build and delivery automation. Prometheus provides runtime metrics so deployment health can be evaluated after changes move through the pipeline.',
    features: [
      'Backend and MySQL services isolated into separate containers.',
      'Jenkins pipeline for repeatable build and release steps.',
      'Prometheus monitoring hooks for service-level visibility.',
      'Environment consistency from local execution to deployment workflow.',
    ],
    challenges: [
      'Managing service startup order and database connectivity across containers.',
      'Keeping pipeline stages clear enough to troubleshoot failed releases.',
      'Exposing useful metrics without overcomplicating the runtime surface.',
    ],
    stack: {
      Frontend: [],
      Backend: ['Backend API', 'MySQL'],
      DevOps: ['Docker', 'Jenkins', 'Prometheus'],
    },
  },
  'campus-connect': {
    ...projects.find((project) => project.id === 'campus-connect'),
    shortDescription:
      'An event discovery and registration platform structured around clean user flows and organizer operations.',
    architecture:
      'Campus Connect uses a MERN foundation with Next.js for interface routing and product flow. The backend exposes event and registration resources, MongoDB stores event state, and the frontend keeps discovery, registration, and organizer workflows distinct.',
    features: [
      'Event discovery flow with searchable, readable event data.',
      'Registration workflow designed around clear user state transitions.',
      'Organizer-facing structure for managing event visibility and participation.',
      'MERN-based separation between interface, API behavior, and persistence.',
    ],
    challenges: [
      'Modeling event capacity and registration state without confusing users.',
      'Keeping organizer workflows separate from student-facing discovery.',
      'Designing API resources that stay predictable as event data grows.',
    ],
    stack: {
      Frontend: ['React', 'Next.js'],
      Backend: ['Node.js', 'Express'],
      DevOps: ['Git', 'GitHub'],
      Database: ['MongoDB'],
    },
  },
}

export const devOpsPractices = [
  {
    title: 'Dockerized delivery',
    text: 'Packages services with consistent runtime assumptions so local, CI, and deployment environments stay aligned.',
  },
  {
    title: 'Kubernetes scaling',
    text: 'Uses orchestration and autoscaling patterns to keep services responsive when workload pressure changes.',
  },
  {
    title: 'CI/CD pipelines',
    text: 'Automates build and release feedback with Jenkins so integration problems surface early.',
  },
  {
    title: 'Monitoring signals',
    text: 'Adds Prometheus-style visibility so service health can be evaluated from data, not guesswork.',
  },
]

export const buildPrinciples = [
  {
    title: 'API design',
    text: 'Define contracts around clear resources, predictable responses, and frontend workflows that do not leak backend complexity.',
  },
  {
    title: 'Scalability',
    text: 'Separate critical paths, database responsibilities, and deployment concerns before the system becomes hard to change.',
  },
  {
    title: 'Clean architecture',
    text: 'Keep UI, service logic, persistence, and infrastructure responsibilities readable and independently testable.',
  },
  {
    title: 'Containerization',
    text: 'Treat Docker images as deployable units with explicit dependencies, repeatable startup behavior, and clean environment boundaries.',
  },
]

export const achievements = [
  { rank: '2nd Prize', event: 'Inception Day', year: '2024' },
  { rank: '2nd Prize', event: 'MarkUs-25', year: '2025' },
  { rank: '3rd Prize', event: 'Ideathon-25', year: '2025' },
  { rank: '3rd Prize', event: 'SignIn-25', year: '2025' },
]

export const leadership = [
  {
    role: 'Joint Secretary',
    organization: 'IT Association',
    year: '2025',
    scope: 'Coordinated technical initiatives, event execution, and communication across student engineering groups.',
  },
  {
    role: 'Executive Member',
    organization: 'IT Association',
    year: '2024',
    scope: 'Supported program planning, peer collaboration, and execution of department-level technical activities.',
  },
  {
    role: 'Class Representative',
    organization: 'Academic cohort',
    year: '2024',
    scope: 'Represented student priorities and kept academic coordination structured and reliable.',
  },
]

export const aboutBlocks = [
  {
    title: 'Backend systems',
    text: 'Designs service layers with clear API contracts, durable persistence choices, and maintainable business logic.',
  },
  {
    title: 'Product interfaces',
    text: 'Builds React experiences that make complex workflows easier to understand and operate.',
  },
  {
    title: 'DevOps execution',
    text: 'Connects containerization, CI/CD, orchestration, and monitoring into practical delivery workflows.',
  },
]

export const socials = [
  { label: 'Email', icon: 'EM', value: 'hansiga2105@gmail.com', href: 'mailto:hansiga2105@gmail.com' },
  { label: 'GitHub', icon: 'GH', value: 'github.com/Hansiga', href: 'https://github.com/Hansiga' },
  { label: 'LinkedIn', icon: 'IN', value: 'linkedin.com/in/hansiga/', href: 'https://www.linkedin.com/in/hansiga/' },
]
