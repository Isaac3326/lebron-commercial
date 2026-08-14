import "./Opportunities.css";

import bola from "../../assets/products/bola.webp";
import zapatillas from "../../assets/products/tenis2.webp";
import cami from "../../assets/products/camisa3.webp";

const opportunities = [
  {
    number: "01",
    title: "Balones Firmados",
    description:
      "Balones de edición especial firmados por LeBron, pensados para coleccionistas y seguidores que buscan una pieza auténtica de su legado.",
    image: bola,
  },
  {
    number: "02",
    title: "Zapatillas Exclusivas",
    description:
      "Descubre modelos icónicos de LeBron Basketball, una colección que representa rendimiento, identidad y una trayectoria única en la NBA.",
    image: zapatillas,
  },
  {
    number: "03",
    title: "Camisetas Firmadas",
    description:
      "Camisetas oficiales y piezas especiales con la firma de LeBron, creadas para quienes quieren llevar consigo una parte de su historia.",
    image: cami,
  },
];

function Opportunities() {
  return (
    <section className="opportunities" id="opportunities">
      <div className="opportunities__container">
        <div className="opportunities__header">
          <div className="opportunities__label reveal">
            <span>05</span>
            OPORTUNIDADES
          </div>

          <div className="opportunities__intro">
            <p className="opportunities__eyebrow reveal reveal-delay-1">
              LLEVA EL LEGADO CONTIGO
            </p>

            <h2 className="opportunities__title reveal reveal-delay-2">
              Una historia
              <span>que puedes tener.</span>
            </h2>

            <p className="opportunities__description reveal reveal-delay-3">
              Descubre piezas exclusivas inspiradas en la trayectoria de LeBron,
              desde balones y camisetas firmadas hasta zapatillas icónicas.
              Encuentra una pieza que represente una parte de su legado.
            </p>
          </div>
        </div>

        <div className="opportunities__list">
          {opportunities.map((opportunity, index) => (
            <article
              className={`opportunity reveal reveal-delay-${Math.min(
                index + 2,
                5
              )}`}
              key={opportunity.number}
            >
              <div className="opportunity__image">
                <img
                  src={opportunity.image}
                  alt={opportunity.title}
                />
              </div>

              <span className="opportunity__number">
                {opportunity.number}
              </span>

              <div className="opportunity__content">
                <h3>{opportunity.title}</h3>

                <p>{opportunity.description}</p>

                <a href="#contact" className="opportunity__link">
                  Solicitar información
                  <span>↗</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Opportunities;