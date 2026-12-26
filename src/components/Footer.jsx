const currentYear = new Date().getFullYear()

function Footer() {
  return (
    <footer>
      <p>© {currentYear} Von Angelo Basoy</p>
      <a href="#home">Back to top ↑</a>
    </footer>
  )
}

export default Footer
