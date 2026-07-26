'use client';

import { useEffect, useRef, useState } from 'react';

export default function HeroVideo() {
  const videoRef = useRef(null);
  const [isReady, setIsReady] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mobileQuery = window.matchMedia('(max-width: 600px)');
    const updateMode = () => {
      setIsReady(false);
      setIsMobile(mobileQuery.matches);
    };
    updateMode();
    mobileQuery.addEventListener('change', updateMode);
    return () => mobileQuery.removeEventListener('change', updateMode);
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    const hero = video?.closest('.hero');
    if (!video || !hero || !isMobile) return undefined;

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
  }, [isMobile]);

  if (!isMobile) return <div className="hero-desktop-poster" aria-hidden="true" />;

  return <video ref={videoRef} className={`hero-video${isReady ? ' is-ready' : ''}`} src="/assets/yemaya_portada_movil_web.mp4" poster="/assets/yemaya_portada_poster.jpg" autoPlay muted loop playsInline preload="metadata" onLoadedData={() => setIsReady(true)} aria-hidden="true" />;
}
