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

function About() {
  return (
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
    </section>
  )
}

export default About
