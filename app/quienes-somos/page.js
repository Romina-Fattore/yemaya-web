import Footer from '../../components/Footer';
import Header from '../../components/Header';
import ProjectedImage from '../../components/ProjectedImage';
import ScrollEffects from '../../components/ScrollEffects';
import WeatherWidget from '../../components/WeatherWidget';

export const metadata = { title: 'Quiénes somos' };

export default function AboutPage() {
  return <><Header/><main><section className="page-section"><div className="container story"><ProjectedImage className="story-photo" src="/assets/entrada-yemaya-sin-acento.jpg" width="941" height="1672" loading="lazy" decoding="async" alt="Entrada y fachada proyectadas de Yemaya Club de Mar"/><div className="story-card"><div className="eyebrow">Quiénes somos</div><h1 className="section-title">Un nuevo capítulo junto al mar.</h1><p><strong>Somos Romina y Gastón, y estamos detrás de Yemaya Club de Mar.</strong></p><p>Llegamos a este proyecto con muchas ganas de comenzar una nueva etapa en un balneario con historia, que desde hace décadas forma parte de los veranos de muchas familias de Miramar.</p><p>Nuestro deseo es conservar esa esencia familiar y cercana, mejorando sus espacios y sumando propuestas para que grandes y chicos puedan disfrutar cada día a su manera.</p><p>Queremos que Yemaya sea ese lugar al que elegís volver cada verano. Donde las familias se encuentran, los chicos crecen y los recuerdos se construyen temporada tras temporada.</p><p className="signature">Bienvenidos a Yemaya Club de Mar.<br/>Tu verano, tu lugar.</p></div></div></section></main><Footer/><WeatherWidget/><ScrollEffects/></>;
}
