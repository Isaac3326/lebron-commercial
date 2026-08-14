import "./Contact.css";

function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="contact__container">
        <div className="contact__label reveal">
          <span>04</span>
          CONTACTO
        </div>

        <div className="contact__content">
          <p className="contact__eyebrow reveal reveal-delay-1">
            COMENCEMOS
          </p>

          <h2 className="contact__title reveal reveal-delay-2">
            El próximo
            <span>capítulo comienza aquí.</span>
          </h2>

          <p className="contact__description reveal reveal-delay-3">
            ¿Quieres conocer más sobre nuestras experiencias y oportunidades?
            Déjanos tus datos y nuestro equipo se pondrá en contacto contigo.
          </p>

          <form
            className="contact__form reveal reveal-delay-4"
            name="contact"
            method="POST"
            data-netlify="true"
            data-netlify-honeypot="bot-field"
            action="/"
          >
            <input type="hidden" name="form-name" value="contact" />

            <div className="contact__hidden">
              <label>
                No completar este campo:
                <input name="bot-field" type="text" />
              </label>
            </div>

            <div className="contact__row">
              <div className="contact__field">
                <label htmlFor="firstName">Nombre</label>
                <input
                  id="firstName"
                  name="firstName"
                  type="text"
                  placeholder="Tu nombre"
                  required
                />
              </div>

              <div className="contact__field">
                <label htmlFor="lastName">Apellido</label>
                <input
                  id="lastName"
                  name="lastName"
                  type="text"
                  placeholder="Tu apellido"
                  required
                />
              </div>
            </div>

            <div className="contact__field">
              <label htmlFor="email">Correo electrónico</label>
              <input
                id="email"
                name="email"
                type="email"
                placeholder="tu@email.com"
                required
              />
            </div>

            <div className="contact__field">
              <label htmlFor="message">Mensaje</label>
              <textarea
                id="message"
                name="message"
                rows="5"
                placeholder="Cuéntanos qué estás buscando..."
                required
              ></textarea>
            </div>

            <button type="submit" className="contact__button">
              Enviar mensaje
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

export default Contact;