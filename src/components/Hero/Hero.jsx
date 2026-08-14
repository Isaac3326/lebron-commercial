import "./Hero.css";

function Hero() {
  return (
    <section className="hero">
      <div className="hero__overlay"></div>

      <div className="hero__content">
        <p className="hero__eyebrow">EL ESTÁNDAR DE LA GRANDEZA</p>

        <h1 className="hero__title">
          LEBRON
          <span>JAMES</span>
        </h1>

        <p className="hero__description">
          Más que un atleta. Un ícono global construido sobre el rendimiento,
          el liderazgo y el legado.
        </p>

        <div className="hero__actions">
          <a href="#services" className="hero__button hero__button--primary">
            Explorar servicios
          </a>

          <a href="#contact" className="hero__button hero__button--secondary">
            Contáctanos
          </a>
        </div>
      </div>

      <div className="hero__scroll">
        <span></span>
        Desliza para explorar
      </div>
    </section>
  );
}

export default Hero;

