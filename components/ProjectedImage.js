import Image from 'next/image';

export const RENOVATION_CAPTION = 'Visualización de la renovación proyectada';

export default function ProjectedImage({ className = '', label, alt, ...imageProps }) {
  return (
    <figure className={`projected-image ${className}`.trim()}>
      <Image {...imageProps} alt={alt} />
      <figcaption className="renovation-caption">
        {label && <strong>{label}</strong>}
        <span>{RENOVATION_CAPTION}</span>
      </figcaption>
    </figure>
  );
}
