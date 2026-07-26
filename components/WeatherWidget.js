'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';

const URL = 'https://api.open-meteo.com/v1/forecast?latitude=-38.2716&longitude=-57.8398&current=temperature_2m,apparent_temperature,weather_code,wind_speed_10m,is_day&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max&timezone=America%2FArgentina%2FBuenos_Aires&forecast_days=1';
const CODES = {
  0: ['Despejado', '☀️', '🌙'], 1: ['Mayormente despejado', '🌤️', '🌙'], 2: ['Parcialmente nublado', '⛅', '☁️'], 3: ['Nublado', '☁️', '☁️'],
  45: ['Con niebla', '🌫️', '🌫️'], 48: ['Con niebla', '🌫️', '🌫️'], 51: ['Llovizna leve', '🌦️', '🌧️'], 53: ['Llovizna', '🌦️', '🌧️'], 55: ['Llovizna intensa', '🌧️', '🌧️'],
  56: ['Llovizna helada', '🌧️', '🌧️'], 57: ['Llovizna helada', '🌧️', '🌧️'], 61: ['Lluvia leve', '🌦️', '🌧️'], 63: ['Lluvia', '🌧️', '🌧️'], 65: ['Lluvia intensa', '🌧️', '🌧️'],
  66: ['Lluvia helada', '🌧️', '🌧️'], 67: ['Lluvia helada', '🌧️', '🌧️'], 71: ['Nieve leve', '🌨️', '🌨️'], 73: ['Nieve', '🌨️', '🌨️'], 75: ['Nieve intensa', '🌨️', '🌨️'],
  77: ['Granos de nieve', '🌨️', '🌨️'], 80: ['Chaparrones leves', '🌦️', '🌧️'], 81: ['Chaparrones', '🌧️', '🌧️'], 82: ['Chaparrones intensos', '🌧️', '🌧️'],
  85: ['Nevadas leves', '🌨️', '🌨️'], 86: ['Nevadas intensas', '🌨️', '🌨️'], 95: ['Tormentas', '⛈️', '⛈️'], 96: ['Tormentas con granizo', '⛈️', '⛈️'], 99: ['Tormentas fuertes', '⛈️', '⛈️']
};
const describe = (code, isDay = 1) => {
  const item = CODES[code] || ['Tiempo variable', '🌊', '🌊'];
  return { label: item[0], icon: isDay ? item[1] : item[2] };
};
const rounded = (value) => Math.round(Number(value));

export default function WeatherWidget() {
  const [open, setOpen] = useState(false);
  const [weather, setWeather] = useState(null);
  const [failed, setFailed] = useState(false);
  const triggerRef = useRef(null);
  const closeRef = useRef(null);
  const panelRef = useRef(null);

  useEffect(() => {
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 9000);
    fetch(URL, { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error('Weather request failed');
        return response.json();
      })
      .then((data) => {
        if (!data.current || !data.daily) throw new Error('Incomplete weather data');
        setFailed(false);
        setWeather(data);
      })
      .catch((error) => {
        if (error.name !== 'AbortError') setFailed(true);
      })
      .finally(() => window.clearTimeout(timeout));
    return () => {
      controller.abort();
      window.clearTimeout(timeout);
    };
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    closeRef.current?.focus();
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setOpen(false);
        triggerRef.current?.focus();
        return;
      }
      if (event.key !== 'Tab' || !panelRef.current) return;
      const focusable = [...panelRef.current.querySelectorAll('button, a[href]')];
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open]);

  const closePanel = () => {
    setOpen(false);
    window.requestAnimationFrame(() => triggerRef.current?.focus());
  };

  const current = weather?.current;
  const daily = weather?.daily;
  const condition = current ? describe(current.weather_code, current.is_day) : null;
  const buttonText = current ? `${condition.icon} ${rounded(current.temperature_2m)} °C · Miramar` : 'Clima · Miramar';

  return (
    <aside className="weather-widget" aria-label="Clima actual en Miramar">
      {!open ? null : (
        <div ref={panelRef} className="weather-panel" id="weather-panel" role="dialog" aria-modal="true" aria-labelledby="weather-title">
          <div className="weather-panel-head">
            <div><span className="weather-kicker">El día en Miramar</span><h2 id="weather-title">Clima frente al mar</h2></div>
            <button ref={closeRef} className="weather-close" type="button" aria-label="Cerrar información del clima" onClick={closePanel}>×</button>
          </div>
          <div className="weather-content" aria-live="polite">
            {!weather && !failed && <p className="weather-loading">Consultando el clima...</p>}
            {failed && <p className="weather-error">El clima no está disponible en este momento.</p>}
            {weather && (
              <>
                <div className="weather-current"><span className="weather-icon" aria-hidden="true">{condition.icon}</span><strong className="weather-temp">{rounded(current.temperature_2m)} °C</strong><span className="weather-condition">{condition.label}</span></div>
                <dl className="weather-details"><div className="weather-detail"><dt>Sensación</dt><dd>{rounded(current.apparent_temperature)} °C</dd></div><div className="weather-detail"><dt>Viento</dt><dd>{rounded(current.wind_speed_10m)} km/h</dd></div></dl>
                <p className="weather-brief">Hoy: {describe(daily.weather_code[0]).label.toLowerCase()}, entre {rounded(daily.temperature_2m_min[0])} y {rounded(daily.temperature_2m_max[0])} °C. Probabilidad máxima de lluvia: {rounded(daily.precipitation_probability_max[0])}%.</p>
              </>
            )}
          </div>
          <div className="weather-actions"><a href="https://www.smn.gob.ar/pronostico" target="_blank" rel="noopener noreferrer">Ver pronóstico</a><Link href="/elegi-tu-lugar" onClick={closePanel}>Elegí tu lugar</Link></div>
          <p className="weather-source">Datos meteorológicos: Open-Meteo</p>
        </div>
      )}
      <button ref={triggerRef} className="weather-trigger" type="button" aria-controls="weather-panel" aria-expanded={open} onClick={() => open ? closePanel() : setOpen(true)}>
        <svg className="weather-crab" viewBox="0 0 48 48" aria-hidden="true"><path d="M13 25c0-6.5 4.9-11 11-11s11 4.5 11 11v3c0 5-4.9 8-11 8s-11-3-11-8v-3Z"/><path d="M14 21 10 18M34 21l4-3"/><path d="M10 18c-3.7 1.1-6.8-1.4-6.3-5.2.2-1.6 1-2.9 2.2-3.8.5 2 1.8 3.1 3.7 3.2.8-1.8 2.3-2.8 4.2-3-.1 4.4-1.3 7.5-3.8 8.8ZM38 18c3.7 1.1 6.8-1.4 6.3-5.2-.2-1.6-1-2.9-2.2-3.8-.5 2-1.8 3.1-3.7 3.2-.8-1.8-2.3-2.8-4.2-3 .1 4.4 1.3 7.5 3.8 8.8Z"/><path d="M13 25 7 23l-3 2M13 29l-6 1-2 3M15 33l-5 3-1 3M35 25l6-2 3 2M35 29l6 1 2 3M33 33l5 3 1 3M19 15v-3M29 15v-3"/><circle cx="19" cy="11" r="1.3"/><circle cx="29" cy="11" r="1.3"/><path d="M20 28c2.5 1.7 5.5 1.7 8 0"/></svg>
        <span className="weather-trigger-text">{buttonText}</span>
      </button>
    </aside>
  );
}
