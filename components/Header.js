'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';

const whatsapp = 'https://wa.me/542291516920?text=Hola%2C%20quiero%20recibir%20informaci%C3%B3n%20sobre%20Yemaya%20Club%20de%20Mar%20y%20las%20reservas%20para%20la%20pr%C3%B3xima%20temporada.';
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';

export default function Header() {
  const [open, setOpen] = useState(false);
  const headerRef = useRef(null);

  useEffect(() => {
    const closeOutside = (event) => {
      if (open && headerRef.current && !headerRef.current.contains(event.target)) setOpen(false);
    };
    const closeOnEscape = (event) => event.key === 'Escape' && setOpen(false);
    document.addEventListener('pointerdown', closeOutside);
    document.addEventListener('keydown', closeOnEscape);
    document.body.classList.toggle('menu-open', open);
    return () => {
      document.removeEventListener('pointerdown', closeOutside);
      document.removeEventListener('keydown', closeOnEscape);
      document.body.classList.remove('menu-open');
    };
  }, [open]);

  const closeMenu = () => setOpen(false);

  return (
    <header ref={headerRef} className={open ? 'menu-is-open' : ''}>
      <div className="container nav">
        <Link className="brand" href="/"><Image src={`${basePath}/assets/logo-yemaya.jpg`} width="1536" height="1024" decoding="async" alt="Logo Yemaya Club de Mar"/><span>YEMAYA CLUB DE MAR</span></Link>
        <button className="menu-toggle" type="button" aria-label={open ? 'Cerrar menú' : 'Abrir menú'} aria-controls="main-navigation" aria-expanded={open} onClick={() => setOpen((value) => !value)}><span/><span/><span/></button>
        <nav id="main-navigation" className="main-nav">
          <Link href="/servicios" onClick={closeMenu}>Servicios</Link>
          <Link href="/#experiencia" onClick={closeMenu}>Experiencia</Link>
          <Link href="/elegi-tu-lugar" onClick={closeMenu}>Elegí tu lugar</Link>
          <Link href="/#quienes" onClick={closeMenu}>Quiénes somos</Link>
          <Link href="/contacto" onClick={closeMenu}>Contacto</Link>
          <a className="menu-whatsapp" href={whatsapp} target="_blank" rel="noopener noreferrer" onClick={closeMenu}>WhatsApp</a>
        </nav>
        <a className="cta nav-whatsapp" href={whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp</a>
      </div>
    </header>
  );
}
