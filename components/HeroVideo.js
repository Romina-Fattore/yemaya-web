'use client';

import { useEffect, useRef, useState } from 'react';

export default function HeroVideo() {
  const videoRef = useRef(null);
  const [isReady, setIsReady] = useState(false);
  const [videoSource, setVideoSource] = useState(null);

  useEffect(() => {
    const mobileQuery = window.matchMedia('(max-width: 600px)');
    const selectSource = () => {
      setIsReady(false);
      setVideoSource(mobileQuery.matches ? '/assets/yemaya_portada_movil_web.mp4' : '/assets/yemaya_portada_escritorio_web.mp4');
    };
    selectSource();
    mobileQuery.addEventListener('change', selectSource);
    return () => mobileQuery.removeEventListener('change', selectSource);
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    const hero = video?.closest('.hero');
    if (!video || !hero || !videoSource) return undefined;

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
  }, [videoSource]);

  return (
    <video key={videoSource} ref={videoRef} className={`hero-video${isReady ? ' is-ready' : ''}`} src={videoSource || undefined} autoPlay muted loop playsInline preload="auto" onPlaying={() => setIsReady(true)} aria-hidden="true" />
  );
}
