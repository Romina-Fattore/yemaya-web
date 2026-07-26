const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://yemaya-club-de-mar.vercel.app';
export const dynamic = 'force-static';

export default function sitemap() {
  return ['', '/servicios', '/experiencia', '/elegi-tu-lugar', '/quienes-somos', '/contacto'].map((path) => ({
    url: `${siteUrl}${path}`,
    lastModified: new Date(),
    changeFrequency: path === '' ? 'weekly' : 'monthly',
    priority: path === '' ? 1 : 0.8
  }));
}
