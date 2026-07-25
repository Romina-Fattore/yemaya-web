import Link from 'next/link';

const whatsapp = 'https://wa.me/542291516920?text=Hola%2C%20quiero%20recibir%20informaci%C3%B3n%20sobre%20Yemaya%20Club%20de%20Mar%20y%20las%20reservas%20para%20la%20pr%C3%B3xima%20temporada.';
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';

export default function Header() {
  return (
    <header>
      <div className="container nav">
        <Link className="brand" href="/"><img src={`${basePath}/assets/logo.jpeg`} alt="Logo Yemaya Club de Mar"/><span>YEMAYA CLUB DE MAR</span></Link>
        <nav>
          <Link href="/servicios">Servicios</Link>
          <Link href="/experiencia">Experiencia</Link>
          <Link href="/elegi-tu-lugar">Elegí tu lugar</Link>
          <Link href="/quienes-somos">Quiénes somos</Link>
          <Link href="/contacto">Contacto</Link>
        </nav>
        <a className="cta" href={whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp</a>
      </div>
    </header>
  );
}
