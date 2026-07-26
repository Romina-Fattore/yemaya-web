import '../styles.css';
import { Cormorant_Garamond, Montserrat } from 'next/font/google';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '600'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap'
});

const montserrat = Montserrat({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-montserrat',
  display: 'swap'
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://yemaya-club-de-mar.vercel.app';

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: 'Yemaya Club de Mar | Tu verano, tu lugar', template: '%s | Yemaya Club de Mar' },
  description: 'Yemaya Club de Mar en Miramar. Playa, descanso, servicios y espacios para disfrutar el verano frente al mar.',
  applicationName: 'Yemaya Club de Mar',
  icons: { icon: '/assets/logo-yemaya.jpg', apple: '/assets/logo-yemaya.jpg' },
  openGraph: {
    type: 'website',
    locale: 'es_AR',
    siteName: 'Yemaya Club de Mar',
    title: 'Yemaya Club de Mar | Tu verano, tu lugar',
    description: 'Un lugar frente al mar en Miramar para disfrutar el verano en familia.',
    images: [{ url: '/assets/padel-yemaya-sin-acento.jpg', width: 1672, height: 941, alt: 'Yemaya Club de Mar en Miramar' }]
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Yemaya Club de Mar | Tu verano, tu lugar',
    description: 'Un lugar frente al mar en Miramar para disfrutar el verano en familia.',
    images: ['/assets/padel-yemaya-sin-acento.jpg']
  }
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body className={`${montserrat.variable} ${cormorant.variable}`}>{children}</body>
    </html>
  );
}
