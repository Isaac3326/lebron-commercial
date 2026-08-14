import "./Legacy.css";

function Legacy() {
  return (
    <section className="legacy" id="legacy">
      <div className="legacy__background"></div>

      <div className="legacy__container">
        <div className="legacy__label reveal">
          <span>03</span>
          EL LEGADO
        </div>

        <div className="legacy__content">
          <p className="legacy__eyebrow reveal reveal-delay-1">
            MÁS ALLÁ DE LA CANCHA
          </p>

          <h2 className="legacy__title reveal reveal-delay-2">
            El impacto
            <span>permanece.</span>
          </h2>

          <p className="legacy__description reveal reveal-delay-3">
            Una carrera puede medirse en estadísticas. Un legado se mide por
            las personas, las ideas y las generaciones que inspira.
          </p>

          <div className="legacy__stats">
            <div className="legacy__stat reveal reveal-delay-3">
              <strong>20+</strong>
              <span>AÑOS DE EXCELENCIA</span>
            </div>

            <div className="legacy__stat reveal reveal-delay-4">
              <strong>4</strong>
              <span>CAMPEONATOS NBA</span>
            </div>

            <div className="legacy__stat reveal reveal-delay-5">
              <strong>∞</strong>
              <span>IMPACTO GLOBAL</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Legacy;