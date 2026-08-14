import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer__container">
        <div className="footer__top">
          <div className="footer__brand">
            <a href="#" className="footer__logo">
              LEBRON
            </a>

            <p className="footer__tagline">
              El legado continúa.
            </p>
          </div>

          <div className="footer__navigation">
            <p className="footer__title">NAVEGACIÓN</p>

            <a href="#experience">Experiencia</a>
            <a href="#services">Servicios</a>
            <a href="#legacy">Legado</a>
            <a href="#opportunities">Oportunidades</a>
            <a href="#contact">Contacto</a>
          </div>

          <div className="footer__contact">
            <p className="footer__title">CONTACTO</p>

            <a href="#contact">Solicitar información</a>
            <a href="#contact">Iniciar conversación</a>
          </div>
        </div>

        <div className="footer__bottom">
          <p>
            © {new Date().getFullYear()} LeBron. Todos los derechos reservados.
          </p>

          <p>
            Una historia que trasciende el deporte.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;