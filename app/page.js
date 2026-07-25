import Footer from '../components/Footer';
import Header from '../components/Header';
import HeroVideo from '../components/HeroVideo';
import WeatherWidget from '../components/WeatherWidget';

const whatsapp = 'https://wa.me/542291516920?text=Hola%2C%20quiero%20recibir%20informaci%C3%B3n%20sobre%20Yemaya%20Club%20de%20Mar%20y%20las%20reservas%20para%20la%20pr%C3%B3xima%20temporada.';
export default function Home() {
  return (
    <>
      <Header />

      <main>
        <section className="hero" id="inicio">
          <div className="hero-intro" aria-hidden="true">
            <img src="/assets/logo.jpeg" alt="" />
          </div>
          <HeroVideo />
          <div className="hero-overlay" aria-hidden="true" />
          <div className="hero-content">
            <h1>Yemaya<span>Club de Mar</span></h1>
            <p>Donde cada verano comienza con el sonido del mar.</p>
            <div className="hero-actions">
              <a className="hero-button hero-button-primary" href={whatsapp} target="_blank" rel="noopener noreferrer">Reservar</a>
              <a className="hero-button hero-button-secondary" href="/experiencia">Conocer el lugar</a>
            </div>
          </div>
          <a className="hero-scroll" href="/servicios" aria-label="Conocer los servicios"><span /></a>
        </section>
      </main>

      <Footer />
      <WeatherWidget />
    </>
  );
}
