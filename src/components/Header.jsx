
import meowImage from '../assets/meow.jpg'

function Header() {
  return (
    <header className="site-header" id="home">
      <a className="brand" href="#home" aria-label="Von, back to home">
        <span><img src={meowImage} alt="" /></span><strong>Von Angelo Basoy</strong>
      </a>
      <nav aria-label="Main navigation">
        <a href="#about">About</a>
        <a href="#projects">Work</a>
        <a href="#contact">Contact</a>
        <a href="https://github.com/fxrthdev" target="_blank" rel="noreferrer">GitHub</a>
      </nav>
      <a className="header-cta" href="#contact">Let’s talk <span aria-hidden="true">↗</span></a>
    </header>
  )
}

export default Header