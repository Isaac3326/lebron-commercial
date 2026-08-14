import "./Navbar.css";

function Navbar() {
  return (
    <header className="navbar">
      <a href="#" className="navbar__logo">
        LEBRON
      </a>

      <nav className="navbar__links">
        <a href="#experience">Experiencia</a>
        <a href="#services">Servicios</a>
        <a href="#legacy">Legado</a>
        <a href="#opportunities">Oportunidades</a>
        <a href="#contact">Contacto</a>
      </nav>

      <a href="#contact" className="navbar__button">
        Comenzar
      </a>
    </header>
  );
}

export default Navbar;