import React, { useMemo } from 'react';

export default function FloatingPetals() {
  const petals = useMemo(() => {
    return Array.from({ length: 18 }).map((_, i) => ({
      id: i,
      left: `${(i * 5.8 + 2) % 96}%`,
      animationDuration: `${12 + (i % 6) * 2.5}s`,
      animationDelay: `${(i * 1.3) % 9}s`,
      size: 14 + (i % 4) * 5,
      rotate: (i * 35) % 360,
      opacity: 0.35 + (i % 3) * 0.18,
      isLeaf: i % 2 === 0,
      color: i % 3 === 0 ? '#d4a956' : i % 3 === 1 ? '#e8a939' : '#859b58'
    }));
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-10 overflow-hidden">
      {petals.map(p => (
        <div
          key={p.id}
          className="absolute"
          style={{
            left: p.left,
            top: '-30px',
            animation: `floatFall ${p.animationDuration} linear infinite`,
            animationDelay: p.animationDelay,
            opacity: p.opacity
          }}
        >
          {p.isLeaf ? (
            <svg
              width={p.size}
              height={p.size}
              viewBox="0 0 24 24"
              fill={p.color}
              style={{
                transform: `rotate(${p.rotate}deg)`,
                filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.1))'
              }}
            >
              <path d="M17 8C8 10 5.9 16.17 3.82 21.34L5.71 22L6.66 19.7C7.14 19.87 7.64 20 8 20C19 20 22 3 22 3C21 5 14 5.25 9 6.25C4 7.25 2 11.5 2 13.5C2 15.5 3.75 17.25 3.75 17.25C7 8 17 8 17 8Z" />
            </svg>
          ) : (
            <svg
              width={p.size}
              height={p.size}
              viewBox="0 0 24 24"
              fill={p.color}
              style={{
                transform: `rotate(${p.rotate}deg)`,
                filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.08))'
              }}
            >
              <path d="M12 2C12 2 4 9 4 15C4 19.4 7.6 23 12 23C16.4 23 20 19.4 20 15C20 9 12 2 12 2Z" />
            </svg>
          )}
        </div>
      ))}
    </div>
  );
}
