
import React, { useEffect, useState } from 'react';

const Confetti: React.FC = () => {
  const [particles, setParticles] = useState<any[]>([]);

  useEffect(() => {
    const newParticles = Array.from({ length: 50 }).map((_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      top: `${-20 - Math.random() * 80}%`, // Start above the screen
      animationDuration: `${2 + Math.random() * 3}s`,
      animationDelay: `${Math.random() * 2}s`,
      // Use original Tailwind colors for the confetti particles
      backgroundColor: ['#4CAF50', '#DCEDC8', '#FBBF24'][Math.floor(Math.random() * 3)], // brand-primary, brand-secondary, yellow-400
      transform: `rotate(${Math.random() * 360}deg)`,
      size: `${8 + Math.random() * 8}px`
    }));
    setParticles(newParticles);
  }, []);

  const confettiKeyframes = `
    @keyframes fall {
      to {
        transform: translateY(100vh) rotate(720deg);
        opacity: 0;
      }
    }
  `;

  return (
    <>
      <style>{confettiKeyframes}</style>
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {particles.map(p => (
          <div
            key={p.id}
            className="absolute rounded-full"
            style={{
              left: p.left,
              top: p.top,
              width: p.size,
              height: p.size,
              backgroundColor: p.backgroundColor,
              animation: `fall ${p.animationDuration} ${p.animationDelay} linear forwards`,
            }}
          />
        ))}
      </div>
    </>
  );
};

export default Confetti;