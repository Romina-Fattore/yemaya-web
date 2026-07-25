import Footer from '../../components/Footer';
import Header from '../../components/Header';
import ScrollEffects from '../../components/ScrollEffects';
import SiteMap from '../../components/SiteMap';
import WeatherWidget from '../../components/WeatherWidget';

export const metadata = {
  title: 'Elegí tu lugar | Yemaya Club de Mar',
  description: 'Explorá el croquis de carpas y sombrillas de Yemaya Club de Mar y consultá disponibilidad.'
};

export default function ChooseYourPlacePage() {
  return (
    <>
      <Header />
      <main><SiteMap showBackLink /></main>
      <Footer />
      <WeatherWidget />
      <ScrollEffects />
    </>
  );
}
