import viteLogo from '../assets/vite.svg'
import heroImage from '../assets/hero.png'
import automationImage from '../assets/360_F_2250851615_7k4LYewlYObqsCc8h8bpHIb6BnXe3zFj.jpg'

const projects = [
  {
    number: '01 /// PORTFOLIO',
    title: 'React/Vite Developer Portfolio',
    description: 'A responsive developer portfolio focused on clean typography, accessible navigation, and reusable components.',
    tags: ['React', 'CSS', 'Vite'],
    image: viteLogo,
    repoUrl: 'https://github.com/fxrthdev/dev-portfolio',
  },
  {
    number: '02 /// FULL-STACK',
    title: 'Event Coordination Dashboard',
    description: 'A well-structured dashboard featuring organized information hierarchy, connected to a database powered by FastAPI backend.',
    tags: ['Python', 'FastAPI', 'SQL'],
    image: heroImage,
    repoUrl: 'https://github.com/fxrthdev/event-coordination-database-system',
  },
  {
    number: '03 /// AUTOMATION',
    title: 'Unified Lead Tracking System',
    description: 'A comprehensive solution for managing and tracking leads across multiple channels and platforms using n8n.',
    tags: ['n8n', 'Automation', 'Workflow Optimization'],
    image: automationImage,
    repoUrl: 'https://github.com/fxrthdev/n8n-unified-lead-tracker',
  },
]

function Projects() {
  return (
    <section className="projects section" id="projects">
      <div className="section-heading">
        <p>02 /// WORK</p>
        <h2>Projects</h2>
      </div>
      <div className="project-grid">
        {projects.map((project) => (
          <a
            className="project-card"
            key={project.title}
            href={project.repoUrl}
            target="_blank"
            rel="noreferrer"
          >
            <div className="project-top">
              <span>{project.number}</span>
              <span className="project-arrow" aria-hidden="true">↗</span>
            </div>
            <div className="project-image">
              <img src={project.image} alt="" />
            </div>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <div className="tags">
              {project.tags.map((tag) => <span key={tag}>{tag}</span>)}
            </div>
          </a>
        ))}
      </div>
    </section>
  )
}

export default Projects
