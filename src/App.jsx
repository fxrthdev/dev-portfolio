import './App.css'
import Header from './Header'
import {
  siCss,
  siFigma,
  siGit,
  siHtml5,
  siJavascript,
  siMysql,
  siPython,
  siReact,
} from 'simple-icons'
import viteLogo from './assets/vite.svg'
import heroImage from './assets/hero.png'
import automationImage from './assets/360_F_2250851615_7k4LYewlYObqsCc8h8bpHIb6BnXe3zFj.jpg'

const skills = [
  { name: 'Python', icon: siPython },
  { name: 'React', icon: siReact },
  { name: 'JavaScript', icon: siJavascript },
  { name: 'HTML', icon: siHtml5 },
  { name: 'CSS', icon: siCss },
  { name: 'UI/UX', icon: siFigma },
  { name: 'Git', icon: siGit },
  { name: 'SQL', icon: siMysql },
]
const currentYear = new Date().getFullYear()

const projects = [
  {
    number: '01 /// PORTFOLIO',
    title: 'React/Vite Developer Portfolio',
    description: 'A responsive developer portfolio focused on clean typography, accessible navigation, and reusable components.',
    tags: ['React', 'CSS', 'Vite'],
    image: viteLogo,
    repoUrl: '',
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

function App() {
  return (
    <>
      <Header />
      <main>
        <section className="hero">
          <div className="hero-copy">
            <p className="eyebrow"><span /> Available for opportunities</p>
            <h1>Hi, I’m <span>Von.</span></h1>
            <p className="hero-lead">
              Full-stack software developer and aspiring AI engineer.
            </p>
            <div className="hero-about">
              <p>
                <svg className="hero-about-icon" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="m2 9 10-6 10 6-10 6L2 9Z" />
                  <path d="M6 12v5c3.5 2.5 8.5 2.5 12 0v-5M22 9v6" />
                </svg>
                2nd Year Information Technology Student
              </p>
              <p>
                <svg className="hero-about-icon" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="m3 9 9-6 9 6H3ZM5 21V10m14 11V10M3 21h18M9 12v6m6-6v6" />
                </svg>
                University of Mindanao
              </p>
              <p>
                <svg className="hero-about-icon" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
                  <circle cx="12" cy="10" r="2.5" />
                </svg>
                Davao City, Philippines
              </p>
            </div>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">Projects<span aria-hidden="true">↓</span></a>
              <a className="button button-secondary" href="#contact">Let’s talk</a>
            </div>
          </div>
          <div className="hero-art" aria-hidden="true">
            <div className="orbit orbit-one" aria-hidden="true" />
            <div className="orbit orbit-two" aria-hidden="true" />
            <div className="code-window">
              <div className="window-bar"><i /><i /><i /></div>
              <div className="code-lines">
                <p><b>const</b> developer = {'{'}</p>
                <p><span>name</span>: <em>'Von'</em>,</p>
                <p><span>focus</span>: <em>'Web applications'</em>,</p>
                <p><span>learning</span>: <em>'Software / AI'</em></p>
                <p>{'}'}</p>
              </div>
            </div>
          </div>
        </section>

        <section className="about section" id="about">
          <div className="section-heading">
            <p>01 /// ABOUT</p>
            <h2>My Tools</h2>
          </div>
          <div className="skills" aria-label="Skills">
            {skills.map((skill) => (
              <div className="skill-item" key={skill.name}>
                <svg
                  className="skill-logo"
                  viewBox={skill.icon.viewBox}
                  role="img"
                  aria-label={`${skill.name} logo`}
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path fill={`#${skill.icon.hex}`} d={skill.icon.path} />
                </svg>
                <span>{skill.name}</span>
              </div>
            ))}
          </div>
{/*          <div className="section-heading"><br />
            <h2>Certifications</h2>
          </div>
          <div className="project-grid">
            {certifications.map((certification) => {
              const ProjectCard = certification.repoUrl ? 'a' : 'article'
              const linkProps = certification.repoUrl
                ? { href: certification.repoUrl, target: '_blank', rel: 'noreferrer' }
                : {}

              return (
                <ProjectCard className="project-card" key={certification.title} {...linkProps}>
                  <div className="project-top">
                    <span>{certification.number}</span>
                    {certification.repoUrl && <span className="project-arrow" aria-hidden="true">↗</span>}
                  </div>
                  <div className="project-image">
                    <img src={certification.image} alt="" />
                  </div>
                  <h3>{certification.title}</h3>
                  <p>{certification.description}</p>
                  <div className="tags">
                    {certification.tags.map((tag) => <span key={tag}>{tag}</span>)}
                  </div>
                </ProjectCard>
              )
            })}
          </div>*/}
        </section>

        <section className="projects section" id="projects">
          <div className="section-heading">
            <p>02 /// WORK</p>
            <h2>Projects</h2>
          </div>
          <div className="project-grid">
            {projects.map((project) => {
              const ProjectCard = project.repoUrl ? 'a' : 'article'
              const linkProps = project.repoUrl
                ? { href: project.repoUrl, target: '_blank', rel: 'noreferrer' }
                : {}

              return (
                <ProjectCard className="project-card" key={project.title} {...linkProps}>
                  <div className="project-top">
                    <span>{project.number}</span>
                    {project.repoUrl && <span className="project-arrow" aria-hidden="true">↗</span>}
                  </div>
                  <div className="project-image">
                    <img src={project.image} alt="" />
                  </div>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <div className="tags">
                    {project.tags.map((tag) => <span key={tag}>{tag}</span>)}
                  </div>
                </ProjectCard>
              )
            })}
          </div>
        </section>

        <section className="contact section" id="contact">
          <p>03 /// CONTACT</p>
          <h2>Have an idea?<br /><span>Let’s build it.</span></h2>
            <div className="hero-about">
              <p>
                <svg className="hero-about-icon" viewBox="0 0 24 24" aria-hidden="true">
                  <rect x="2.5" y="5" width="19" height="14" rx="2" />
                  <path d="m3.5 7 8.5 6 8.5-6" />
                </svg>
                fxrth.dev@gmail.com
              </p>
              <p>
                <svg className="hero-about-icon" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M7.2 3.5 10 7.2 7.8 9.4c1.4 3 3.8 5.4 6.8 6.8l2.2-2.2 3.7 2.8-.8 3.2c-.3 1.1-1.3 1.8-2.4 1.7C9.6 20.9 3.1 14.4 2.3 6.7c-.1-1.1.6-2.1 1.7-2.4l3.2-.8Z" />
                </svg>
                +63 916 242 6301
              </p>
              <p>
                <svg className="hero-about-icon" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
                  <circle cx="12" cy="10" r="2.5" />
                </svg>
                Davao City, Philippines
              </p>
            </div>
          <a className="button button-primary" href="mailto:fxrth.dev@gmail.com">Get in touch <span aria-hidden="true">↗</span></a>
        </section>
      </main>
      <footer>
        <p>© {currentYear} Von Angelo Basoy</p>
        <a href="#home">Back to top ↑</a>
      </footer>
    </>
  )
}

export default App
