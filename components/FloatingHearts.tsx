import React, { useEffect, useState } from 'react';

const FloatingHearts: React.FC = () => {
  const [hearts, setHearts] = useState<Array<{ id: number; left: number; duration: number; delay: number }>>([]);

  useEffect(() => {
    const newHearts = Array.from({ length: 15 }).map((_, i) => ({
      id: i,
      left: Math.random() * 100,
      duration: 5 + Math.random() * 10,
      delay: Math.random() * 5,
    }));
    setHearts(newHearts);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {hearts.map((heart) => (
        <div
          key={heart.id}
          className="absolute text-pink-200 opacity-40 animate-float"
          style={{
            left: `${heart.left}%`,
            bottom: '-10%',
            fontSize: `${Math.random() * 20 + 20}px`,
            animationDuration: `${heart.duration}s`,
            animationDelay: `${heart.delay}s`,
            transition: 'transform linear',
            transform: `translateY(-120vh)`,
          }}
        >
          ❤
        </div>
      ))}
    </div>
  );
};

export default FloatingHearts;