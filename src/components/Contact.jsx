function Contact() {
  return (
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
  )
}

export default Contact
