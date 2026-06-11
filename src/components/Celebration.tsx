import React, { useEffect, useState } from 'react';
import confetti from 'canvas-confetti';

interface FloatingItem {
  id: number;
  type: 'balloon' | 'heart';
  x: number;
  scale: number;
  color: string;
  delay: number;
  duration: number;
  sway: number;
  rotateTo: number;
}

export const Celebration: React.FC<{ active: boolean }> = ({ active }) => {
  const [items, setItems] = useState<FloatingItem[]>([]);

  useEffect(() => {
    if (!active) {
      setItems([]);
      return;
    }

    // Confetti explosion loop (optimized to run every 850ms with a modest count to save CPU cycles)
    const duration = 12 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 25, spread: 360, ticks: 50, zIndex: 40 };

    const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

    const interval = setInterval(() => {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 35 * (timeLeft / duration);
      // Fire confetti bursts from sides
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.15, 0.35), y: Math.random() - 0.2 } });
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.65, 0.85), y: Math.random() - 0.2 } });
    }, 850);

    // Generate floating balloons and hearts (18 items total, highly optimized)
    const newItems: FloatingItem[] = [];
    const itemColors = [
      '#FF6B8B', // Brand Pink
      '#FF1493', // Deep Pink
      '#FF7F50', // Coral
      '#38bdf8', // Sky Blue
      '#a855f7', // Purple
      '#eab308', // Yellow
      '#22c55e', // Green
      '#f97316'  // Orange
    ];

    for (let i = 0; i < 18; i++) {
      newItems.push({
        id: i,
        type: Math.random() > 0.4 ? 'balloon' : 'heart',
        x: Math.random() * 85 + 5, // Keep within screen borders
        scale: 0.65 + Math.random() * 0.6,
        color: itemColors[Math.floor(Math.random() * itemColors.length)],
        delay: Math.random() * 6,
        duration: 9 + Math.random() * 6, // float duration in seconds
        sway: -50 + Math.random() * 100, // horizontal sway in pixels
        rotateTo: -30 + Math.random() * 60 // rotation in degrees
      });
    }
    setItems(newItems);

    return () => {
      clearInterval(interval);
    };
  }, [active]);

  if (!active) return null;

  return (
    <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none z-15">
      {items.map((item) => (
        <div
          key={item.id}
          className="absolute bottom-0 animate-float-up"
          style={{
            left: 0,
            transform: `scale(${item.scale})`,
            '--float-duration': `${item.duration}s`,
            '--float-delay': `${item.delay}s`,
            '--sway-x': `${item.sway}px`,
            '--rotate-to': `${item.rotateTo}deg`,
            // Set left position via style variable or direct left
            marginLeft: `${item.x}vw`
          } as React.CSSProperties}
        >
          {item.type === 'balloon' ? (
            <Balloon color={item.color} />
          ) : (
            <FloatingHeart color={item.color} />
          )}
        </div>
      ))}
    </div>
  );
};

// Balloon SVG Component
const Balloon: React.FC<{ color: string }> = ({ color }) => (
  <svg width="60" height="95" viewBox="0 0 60 95" fill="none" className="filter drop-shadow-[0_4px_8px_rgba(0,0,0,0.3)]">
    {/* Balloon Body */}
    <ellipse cx="30" cy="35" rx="22" ry="28" fill={color} />
    {/* Balloon Gloss Highlight */}
    <ellipse cx="22" cy="24" rx="5" ry="9" fill="#ffffff" fillOpacity="0.35" transform="rotate(-15 22 24)" />
    {/* Knot */}
    <path d="M 28,63 L 32,63 L 30,67 Z" fill={color} />
    {/* String */}
    <path d="M 30,67 Q 25,78 32,87 T 28,95" stroke="rgba(255,255,255,0.4)" strokeWidth="1.5" fill="none" />
  </svg>
);

// Floating Heart SVG Component
const FloatingHeart: React.FC<{ color: string }> = ({ color }) => (
  <svg width="36" height="36" viewBox="-10 -10 20 20" fill={color} className="filter drop-shadow-[0_4px_6px_rgba(244,63,94,0.3)]">
    <path d="M 0, -3 C -3,-6 -8,-6 -8,-1 C -8,4 -3,7 0,11 C 3,7 8,4 8,-1 C 8,-6 3,-6 0,-3 Z" />
  </svg>
);
