import "./About.css";

function About() {
  return (
    <section className="about" id="experience">
      <div className="about__container">
        <div className="about__label">
          <span>01</span>
          LA EXPERIENCIA
        </div>

        <div className="about__content">
          <p className="about__eyebrow">
            MÁS QUE UN JUGADOR
          </p>

          <h2 className="about__title">
            La grandeza no se
            <span>regala. Se construye.</span>
          </h2>

          <p className="about__text">
            LeBron James representa un estándar construido a través de décadas
            de rendimiento, disciplina, liderazgo y una búsqueda constante de
            la excelencia.
          </p>

          <p className="about__text">
            Descubre experiencias inspiradas en los principios que convirtieron
            a un atleta en un ícono global.
          </p>

          <a href="#services" className="about__link">
            Descubre lo que ofrecemos →
          </a>
        </div>
      </div>
    </section>
  );
}

export default About;