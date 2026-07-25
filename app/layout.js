import '../styles.css';

export const metadata = {
  title: 'Yemaya Club de Mar | Tu verano, tu lugar',
  description: 'Yemaya Club de Mar, Miramar. Un nuevo capítulo en un balneario tradicional y familiar, pensado para disfrutar el verano frente al mar.'
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
