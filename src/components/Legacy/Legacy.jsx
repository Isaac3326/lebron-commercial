import { useEffect, useState } from "react";
import "./Legacy.css";

function Counter({ target, duration = 1500 }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const element = document.getElementById(`counter-${target}`);

    if (!element) return;

    let animationFrame;
    let startTime = null;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          startTime = null;

          const animate = (currentTime) => {
            if (!startTime) startTime = currentTime;

            const progress = Math.min(
              (currentTime - startTime) / duration,
              1
            );

            const currentCount = Math.floor(progress * target);

            setCount(currentCount);

            if (progress < 1) {
              animationFrame = requestAnimationFrame(animate);
            } else {
              setCount(target);
            }
          };

          animationFrame = requestAnimationFrame(animate);
        } else {
          cancelAnimationFrame(animationFrame);
          setCount(0);
        }
      },
      {
        threshold: 0.4,
      }
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(animationFrame);
    };
  }, [target, duration]);

  return <strong id={`counter-${target}`}>{count}</strong>;
}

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
              <Counter target={23} />
              <span>TEMPORADAS</span>
            </div>

            <div className="legacy__stat reveal reveal-delay-4">
              <Counter target={4} />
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