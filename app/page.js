import Footer from '../components/Footer';
import Header from '../components/Header';
import HeroVideo from '../components/HeroVideo';
import ProjectedImage from '../components/ProjectedImage';
import ScrollEffects from '../components/ScrollEffects';
import WeatherWidget from '../components/WeatherWidget';

const whatsapp = 'https://wa.me/542291516920?text=Hola%2C%20quiero%20recibir%20informaci%C3%B3n%20sobre%20Yemaya%20Club%20de%20Mar%20y%20las%20reservas%20para%20la%20pr%C3%B3xima%20temporada.';
export default function Home() {
  return (
    <>
      <Header />

      <main>
        <section className="hero" id="inicio">
          <HeroVideo />
          <div className="hero-overlay" aria-hidden="true" />
          <div className="hero-content">
            <h1>Yemaya<span>Club de Mar</span></h1>
            <p>Donde cada verano comienza con el sonido del mar.</p>
            <div className="hero-actions">
              <a className="hero-button hero-button-primary" href={whatsapp} target="_blank" rel="noopener noreferrer">Reservar</a>
              <a className="hero-button hero-button-secondary" href="#experiencia">Conocer el lugar</a>
            </div>
          </div>
        </section>

        <section className="tradicion home-experience" id="experiencia">
          <div className="container">
            <div className="eyebrow">La experiencia Yemaya</div>
            <h2 className="section-title">La tradición de siempre, en una nueva etapa.</h2>
            <p className="section-intro">Un lugar frente al mar para bajar el ritmo, compartir el día y volver a encontrarse cada verano.</p>
            <div className="experience-grid">
              <article className="experience-card"><h3>Tu lugar junto al mar</h3><p>Playa, descanso y todo lo necesario para disfrutar el día sin apuro.</p></article>
              <article className="experience-card"><h3>Tiempo para compartir</h3><p>Almuerzos en familia, encuentros con amigos y momentos que se vuelven recuerdos.</p></article>
              <article className="experience-card"><h3>Cada día, a tu manera</h3><p>Nadar, jugar al pádel, caminar por la playa o simplemente mirar el mar.</p></article>
            </div>
          </div>
        </section>

        <section className="home-summer">
          <div className="container imagina">
            <ProjectedImage className="imagina-photos" src="/assets/salon-yemaya.jpg" width="1448" height="1086" alt="Salón interior proyectado de Yemaya Club de Mar con vista al mar" loading="lazy" decoding="async"/>
            <div className="imagina-copy">
              <div className="eyebrow">Imaginá tu verano</div>
              <h2 className="section-title">Hay días que se disfrutan sin apuro.</h2>
              <p>Llegar a la mañana. Dejar tus cosas. Caminar hasta el mar.</p>
              <p>Un almuerzo en familia. Una tarde compartida. Una charla que se alarga.</p>
              <p>Y al final del día, saber que mañana volvés.</p>
              <a className="cta" href="/servicios">Conocer los servicios</a>
            </div>
          </div>
        </section>

        <section className="home-about" id="quienes">
          <div className="container story">
            <ProjectedImage className="story-photo" src="/assets/entrada-yemaya-sin-acento.jpg" width="941" height="1672" alt="Entrada y fachada proyectadas de Yemaya Club de Mar" loading="lazy" decoding="async"/>
            <div className="story-card">
              <div className="eyebrow">Quiénes somos</div>
              <h2 className="section-title">Un nuevo capítulo junto al mar.</h2>
              <p><strong>Somos Romina y Gastón, y estamos detrás de Yemaya Club de Mar.</strong></p>
              <p>Llegamos a este proyecto con ganas de cuidar la esencia familiar de un balneario con historia y acompañarla con una nueva etapa.</p>
              <p>Queremos que Yemaya sea ese lugar al que elegís volver cada verano, donde las familias se encuentran y los recuerdos se construyen temporada tras temporada.</p>
              <p className="signature">Bienvenidos a Yemaya Club de Mar.<br/>Tu verano, tu lugar.</p>
            </div>
          </div>
        </section>

        <section className="home-final-cta" aria-labelledby="final-cta-title">
          <div className="container final-cta-inner">
            <div><div className="eyebrow">Próxima temporada</div><h2 id="final-cta-title" className="section-title">Tu verano empieza acá.</h2><p>Elegí tu lugar y consultanos disponibilidad para la próxima temporada.</p></div>
            <div className="final-cta-actions"><a className="cta light" href="/elegi-tu-lugar">Elegí tu lugar</a><a className="cta outline" href={whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp</a></div>
          </div>
        </section>
      </main>

      <Footer />
      <WeatherWidget />
      <ScrollEffects />
    </>
  );
}
