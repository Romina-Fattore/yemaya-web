export default function ServiceIcon({ type }) {
  const icons = {
    sun: <><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.42 1.42M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.42-1.42M17.66 6.34l1.41-1.41"/></>,
    umbrella: <><path d="M3 12a9 9 0 0 1 18 0ZM12 12v7a3 3 0 0 0 6 0"/><path d="M7 12c0-5 2-9 5-9s5 4 5 9"/></>,
    pool: <path d="M2 16c1.5 0 1.5-1 3-1s1.5 1 3 1 1.5-1 3-1 1.5 1 3 1 1.5-1 3-1 1.5 1 3 1 1.5-1 3-1M2 20c1.5 0 1.5-1 3-1s1.5 1 3 1 1.5-1 3-1 1.5 1 3 1 1.5-1 3-1 1.5 1 3 1 1.5-1 3-1M7 12V6a2 2 0 0 1 4 0M15 12V6a2 2 0 0 1 4 0M7 9h8"/>,
    padel: <><ellipse cx="14" cy="8" rx="5" ry="7" transform="rotate(45 14 8)"/><path d="m10 12-7 7M5 17l2 2"/><circle cx="19" cy="18" r="2"/></>,
    shower: <path d="M4 8h12a4 4 0 0 1 4 4v1H8a4 4 0 0 1-4-4ZM4 8V5h5M8 17v1M12 17v2M16 17v1M20 17v2"/>,
    dining: <path d="M6 2v20M3 2v5a3 3 0 0 0 6 0V2M18 2v20M14 2v7a4 4 0 0 0 4 4"/>,
    fire: <><path d="M12 22c4 0 7-3 7-7 0-3-2-5-4-7 0 3-2 4-3 5 0-4-2-7-5-10 0 5-2 7-2 11 0 4 3 8 7 8Z"/><path d="M9 18c0-2 1-3 3-5 0 2 3 3 3 5a3 3 0 0 1-6 0Z"/></>,
    party: <><path d="m4 20 5-12 7 7-12 5ZM9 8l7 7M14 4l1-2M18 7l3-1M17 11l3 2M10 5 9 2"/><circle cx="19" cy="3" r="1"/></>
  };
  return <span><svg viewBox="0 0 24 24" aria-hidden="true">{icons[type]}</svg></span>;
}
