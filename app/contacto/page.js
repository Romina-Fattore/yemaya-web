import Footer from '../../components/Footer';
import Header from '../../components/Header';
import ScrollEffects from '../../components/ScrollEffects';
import WeatherWidget from '../../components/WeatherWidget';

export const metadata = { title: 'Contacto' };
const whatsapp = 'https://wa.me/542291516920?text=Hola%2C%20quiero%20recibir%20informaci%C3%B3n%20sobre%20Yemaya%20Club%20de%20Mar%20y%20las%20reservas%20para%20la%20pr%C3%B3xima%20temporada.';

export default function ContactPage() {
  return <><Header/><main><section className="contact-page page-section"><div className="container contact-content"><div className="eyebrow">Contacto</div><h1 className="section-title">Estamos para ayudarte</h1><p className="contact-lead">Consultanos por disponibilidad, servicios o reservas para la próxima temporada.</p><div className="contact-actions"><a className="cta" href={whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp · 2291 516920</a><a className="contact-secondary" href="#redes">Redes y novedades</a></div><p className="contact-closing">Nos vemos frente al mar.</p></div></section><section className="contact-social" id="redes" aria-labelledby="redes-title"><div className="container contact-content"><div className="eyebrow">Redes</div><h2 className="section-title" id="redes-title">Seguinos y compartí el verano con nosotros</h2><p className="contact-lead">Novedades, temporada y todo lo que pasa en Yemaya Club de Mar.</p><div className="social-links"><a className="cta outline" href="https://www.instagram.com/yemayaclubdemar/" target="_blank" rel="noopener noreferrer">Instagram</a></div></div></section></main><Footer/><WeatherWidget/><ScrollEffects/></>;
}
