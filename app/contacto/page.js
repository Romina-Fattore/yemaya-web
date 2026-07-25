import Footer from '../../components/Footer';
import Header from '../../components/Header';
import WeatherWidget from '../../components/WeatherWidget';

export const metadata = { title: 'Contacto | Yemaya Club de Mar' };
const whatsapp = 'https://wa.me/542291516920?text=Hola%2C%20quiero%20recibir%20informaci%C3%B3n%20sobre%20Yemaya%20Club%20de%20Mar%20y%20las%20reservas%20para%20la%20pr%C3%B3xima%20temporada.';

export default function ContactPage() {
  return <><Header/><main><section className="contact-page page-section"><div className="container"><div className="contact-box"><div><div className="eyebrow">Próxima temporada</div><h1 className="section-title">Estamos preparando todo para recibirte.</h1><p>¿Querés recibir novedades sobre Yemaya Club de Mar, disponibilidad y futuras reservas? Escribinos y te mantenemos al tanto.</p></div><div className="contact-actions"><a className="cta" href={whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp · 2291 516920</a><a className="cta outline" href="https://linktr.ee/Yemayaclubdemar" target="_blank" rel="noopener noreferrer">Redes y novedades</a></div></div></div></section></main><Footer/><WeatherWidget/></>;
}
