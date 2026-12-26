function Hero() {
  return (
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
        <div className="orbit orbit-one" />
        <div className="orbit orbit-two" />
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
  )
}

export default Hero
