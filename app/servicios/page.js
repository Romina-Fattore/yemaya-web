import Footer from '../../components/Footer';
import Header from '../../components/Header';
import ScrollEffects from '../../components/ScrollEffects';
import ServiceIcon from '../../components/ServiceIcon';
import WeatherWidget from '../../components/WeatherWidget';

export const metadata = { title: 'Servicios | Yemaya Club de Mar' };

const services = [
  ['sun', 'Carpas', 'Tu lugar durante todo el día.'],
  ['umbrella', 'Sombrillas', 'Sombra y comodidad frente al mar.'],
  ['pool', 'Pileta', 'Un espacio para refrescarse y disfrutar.'],
  ['padel', 'Cancha de pádel', 'Una pausa activa durante el día.'],
  ['shower', 'Duchas', 'Comodidad después de la playa.'],
  ['dining', 'Quincho para almorzar con vajilla', 'Compartí el almuerzo sin preocuparte por nada.'],
  ['fire', 'Parrilla', 'El clásico encuentro alrededor del fuego.'],
  ['party', 'Espacio ideal para festejos con reserva previa', 'Celebrá momentos especiales junto al mar.']
];

export default function ServicesPage() {
  return <><Header/><main><section className="services page-section"><div className="container"><div className="eyebrow">Todo para disfrutar el día</div><h1 className="section-title">Espacios y servicios pensados para compartir.</h1><p className="section-intro">Una propuesta familiar que combina playa, descanso, recreación y momentos de encuentro.</p><div className="service-grid">{services.map(([icon,title,description])=><div className="service" key={title}><ServiceIcon type={icon}/>{title}<p className="service-description">{description}</p></div>)}</div><div className="projected-experiences" aria-label="Visualizaciones de la renovación proyectada"><figure className="projected-feature projected-pool"><img src="/assets/pileta-yemaya.jpg" alt="Visualización de la pileta proyectada para Yemaya Club de Mar"/><figcaption><span>Pileta</span><small>Visualización de la renovación proyectada</small></figcaption></figure><figure className="projected-feature projected-padel"><img src="/assets/padel-yemaya-sin-acento.png" alt="Visualización de la cancha de pádel proyectada para Yemaya Club de Mar"/><figcaption><span>Pádel</span><small>Visualización de la renovación proyectada</small></figcaption></figure></div></div></section></main><Footer/><WeatherWidget/><ScrollEffects/></>;
}
