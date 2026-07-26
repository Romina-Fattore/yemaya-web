import Link from 'next/link';

const whatsapp = 'https://wa.me/542291516920?text=Hola%2C%20quiero%20consultar%20disponibilidad%20en%20Yemaya%20Club%20de%20Mar.';

export default function Footer() {
  return (
    <footer>
      <div className="container footer-grid">
        <div className="footer-brand"><strong>YEMAYA CLUB DE MAR</strong><span className="small">Miramar · Buenos Aires · Argentina</span></div>
        <nav className="footer-links" aria-label="Navegación del pie de página">
          <Link href="/servicios">Servicios</Link><Link href="/elegi-tu-lugar">Elegí tu lugar</Link><Link href="/quienes-somos">Quiénes somos</Link><Link href="/contacto">Contacto</Link>
        </nav>
        <div className="footer-social"><a href="https://www.instagram.com/yemayaclubdemar/" target="_blank" rel="noopener noreferrer">Instagram</a><a href={whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp</a></div>
      </div>
    </footer>
  );
}
