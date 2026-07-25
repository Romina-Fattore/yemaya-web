'use client';

import { useState } from 'react';
import Link from 'next/link';

const WHATSAPP_NUMBER = '542291516920';

const umbrellas = [12,13,14,15,16,17,18,19,20,21,22,1,2,3,4,5,6,7,8,9,10,11].map((number, index) => ({
  number,
  x: 45 + (index % 11) * 71,
  y: index < 11 ? 184 : 258,
  labelY: index < 11 ? 225 : 299
}));

function tent(number, x, y, width = 40, height = 42) {
  return { number, x, y, width, height };
}

function block(header, leftStart, rightStart, x) {
  const units = header.map((number, index) => tent(number, x + index * 40, 340));
  for (let row = 0; row < 13; row += 1) {
    units.push(tent(leftStart + row, x + 40, 382 + row * 42));
    units.push(tent(rightStart - row, x + 80, 382 + row * 42));
  }
  return units;
}

const tents = [
  ...block([86, 85, 84, 83], 87, 82, 70),
  ...block([56, 55, 54, 53], 57, 52, 320),
  ...block([26, 25, 24, 23], 27, 22, 570),
  ...[1, 2, 3].map((number, index) => tent(number, 160 + index * 40, 970, 40, 46)),
  ...[4, 5, 6, 7, 8, 9].map((number, index) => tent(number, 430 + index * 40, 970, 40, 46))
];

function activate(event, callback) {
  if (event.type === 'click' || event.key === 'Enter' || event.key === ' ') {
    if (event.type !== 'click') event.preventDefault();
    callback();
  }
}

export default function SiteMap({ showBackLink = false }) {
  const [message, setMessage] = useState('Seleccioná una carpa o sombrilla para consultar su estado.');
  const [selected, setSelected] = useState(null);
  const show = (type, number) => {
    setMessage(`${type} ${number}: libre.`);
    setSelected({ type, number });
  };
  const consultationUrl = selected
    ? `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(`Hola, quiero consultar la disponibilidad de la ${selected.type.toLowerCase()} ${selected.number} en Yemaya Club de Mar.`)}`
    : null;

  return (
    <section className="choose-place" id="lugares">
      <div className="container">
        {showBackLink && <Link className="map-back-link" href="/">← Volver a Yemaya</Link>}
        <div className="eyebrow">Croquis del balneario</div>
        <h2 className="section-title">Elegí tu lugar en Yemaya</h2>
        <p className="section-intro">Encontrá tu carpa o sombrilla y consultanos disponibilidad.</p>
        <div className="site-map-wrap">
          <div className="site-map-scroll">
          <svg className="site-map is-interactive" viewBox="0 0 800 1100" role="img" aria-labelledby="map-title map-description">
            <title id="map-title">Croquis de carpas y sombrillas de Yemaya Club de Mar</title>
            <desc id="map-description">Distribución numerada de 99 carpas y 22 sombrillas, con acceso central y referencias hacia Mar del Plata y Miramar.</desc>
            <defs><linearGradient id="sea-gradient" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0e466f"/><stop offset="1" stopColor="#7eafbf"/></linearGradient><g id="map-umbrella"><path className="umbrella-canopy" d="M-24 0Q0-25 24 0Q12-6 0 0Q-12-6-24 0Z"/><path className="umbrella-detail" d="M0-19V25M0 0l-8 25"/></g></defs>
            <rect className="map-sand" width="800" height="1100" rx="28"/><path className="map-sea" d="M0 0H800V122C725 109 665 139 588 122S439 136 361 121 210 140 135 123 55 131 0 120Z"/><path className="map-wave" d="M0 113C62 125 91 106 151 116s99 5 150-3 103 13 155 3 98 5 153 1 120-12 191 0"/><text className="map-sea-label" x="400" y="67">MAR</text>
            <g className="umbrellas" aria-label="Sombrillas 1 a 22">
              {umbrellas.map(({ number, x, y, labelY }) => <g key={number} role="button" tabIndex="0" aria-label={`Sombrilla ${number}: disponible`} onClick={(event) => activate(event, () => show('Sombrilla', number))} onKeyDown={(event) => activate(event, () => show('Sombrilla', number))}><use href="#map-umbrella" transform={`translate(${x} ${y})`} className="is-disponible"/><text x={x} y={labelY} className="is-disponible">{number}</text></g>)}
            </g>
            <g className="interactive-tents">
              {tents.map(({ number, x, y, width, height }) => <g key={number} className="map-unit is-disponible" role="button" tabIndex="0" aria-label={`Carpa ${number}: disponible`} onClick={(event) => activate(event, () => show('Carpa', number))} onKeyDown={(event) => activate(event, () => show('Carpa', number))}><rect x={x} y={y} width={width} height={height}/><text x={x + width / 2} y={y + height / 2}>{number}</text></g>)}
            </g>
            <g className="map-directions"><text x="28" y="1060">← a Mar del Plata</text><text x="400" y="1060">acceso al Balneario</text><text x="772" y="1060">a Miramar →</text></g>
          </svg>
          </div>
          <div className="site-map-legend" aria-label="Estados de las unidades"><span><i className="legend-dot is-disponible"/>Libre</span><span><i className="legend-dot is-reservada"/>Reservada</span><span><i className="legend-dot is-ocupada"/>Ocupada</span></div>
          <p className="site-map-status" id="site-map-status" aria-live="polite">{message}</p>
          {consultationUrl && <div className="site-map-consult"><a className="cta" href={consultationUrl} target="_blank" rel="noopener noreferrer">Consultar {selected.type.toLowerCase()} {selected.number} por WhatsApp</a></div>}
        </div>
      </div>
    </section>
  );
}
