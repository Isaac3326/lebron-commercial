import "./Services.css";

const services = [
  {
    number: "01",
    title: "Rendimiento de Élite",
    description:
      "Una experiencia de alto rendimiento inspirada en la disciplina, preparación y mentalidad detrás de la competencia de élite.",
  },
  {
    number: "02",
    title: "Masterclass LeBron",
    description:
      "Una mirada profunda al liderazgo, la mentalidad, la disciplina y los principios detrás de una excelencia sostenida.",
  },
  {
    number: "03",
    title: "Experiencia de Marca",
    description:
      "Oportunidades premium para marcas que buscan conectar con la influencia, cultura y alcance global de LeBron.",
  },
  {
    number: "04",
    title: "Negocios y Liderazgo",
    description:
      "Una mirada al pensamiento, las decisiones y los principios de liderazgo que van más allá de la cancha.",
  },
  {
    number: "05",
    title: "Legado",
    description:
      "Explora la visión de construir un impacto que trascienda el deporte y continúe durante generaciones.",
  },
];

function Services() {
  return (
    <section className="services" id="services">
      <div className="services__header">
        <div className="services__label reveal">
          <span>02</span>
          LO QUE OFRECEMOS
        </div>

        <div>
          <p className="services__eyebrow reveal reveal-delay-1">
            EL ESTÁNDAR
          </p>

          <h2 className="services__title reveal reveal-delay-2">
            Creado para quienes
            <span>esperan más.</span>
          </h2>
        </div>
      </div>

      <div className="services__list">
        {services.map((service, index) => (
          <article
            className={`service reveal reveal-delay-${Math.min(
              index + 1,
              5
            )}`}
            key={service.number}
          >
            <span className="service__number">{service.number}</span>

            <div className="service__main">
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </div>

            <span className="service__arrow">↗</span>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Services;