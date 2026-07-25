'use client';

import { useEffect, useRef } from 'react';

export default function HeroVideo() {
  const videoRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;
    const hero = video?.closest('.hero');
    if (!video || !hero) return undefined;

    const updatePlayback = (isVisible) => {
      if (isVisible && !document.hidden) {
        video.play().catch(() => {});
      } else {
        video.pause();
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => updatePlayback(entry.isIntersecting && entry.intersectionRatio > 0.15),
      { threshold: [0, 0.15, 0.35] }
    );

    const handleVisibility = () => updatePlayback(!document.hidden && hero.getBoundingClientRect().bottom > 0);

    observer.observe(hero);
    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, []);

  return (
    <video ref={videoRef} className="hero-video" autoPlay muted loop playsInline poster="/assets/yemaya_portada_poster.jpg" preload="metadata" aria-hidden="true">
      <source src="/assets/yemaya_portada_movil_web.mp4" media="(max-width: 600px)" type="video/mp4" />
      <source src="/assets/yemaya_portada_escritorio_web.mp4" type="video/mp4" />
    </video>
  );
}
