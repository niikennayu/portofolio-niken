import React, { useMemo } from 'react';
import { motion } from 'framer-motion';

export default function CosmicBackground() {
  // Generate stable random positions for subtle stars
  const stars = useMemo(() => {
    return Array.from({ length: 65 }).map((_, i) => ({
      id: i,
      x: (i * 17) % 100,
      y: (i * 29) % 100,
      size: (i % 3 === 0) ? 2.5 : (i % 2 === 0) ? 1.8 : 1.2,
      opacity: 0.2 + ((i % 5) * 0.15),
      duration: 3 + (i % 4) * 1.5,
      delay: (i % 6) * 0.7,
    }));
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0 bg-[#05020a]">
      {/* Base Cosmic Gradient */}
      <div 
        className="absolute inset-0 opacity-90"
        style={{
          background: 'radial-gradient(ellipse 80% 60% at 50% -10%, #1a0833 0%, #0f051d 45%, #05020a 100%)',
        }}
      />

      {/* Ambient Violet Nebula Glows */}
      <div className="absolute top-[-10%] left-[-10%] w-[55vw] h-[55vw] rounded-full bg-violet-600/10 blur-[130px] animate-pulse-slow" />
      <div className="absolute top-[35%] right-[-15%] w-[50vw] h-[50vw] rounded-full bg-purple-700/10 blur-[140px]" />
      <div className="absolute bottom-[-10%] left-[20%] w-[45vw] h-[45vw] rounded-full bg-indigo-900/15 blur-[120px]" />

      {/* Subtle Cosmic Grid Mesh (Ultra subtle) */}
      <div 
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(to right, rgba(168, 85, 247, 0.4) 1px, transparent 1px),
                            linear-gradient(to bottom, rgba(168, 85, 247, 0.4) 1px, transparent 1px)`,
          backgroundSize: '48px 48px'
        }}
      />

      {/* Twinkling Starfield */}
      {stars.map((star) => (
        <motion.div
          key={star.id}
          className="absolute rounded-full bg-white"
          style={{
            left: `${star.x}%`,
            top: `${star.y}%`,
            width: `${star.size}px`,
            height: `${star.size}px`,
            boxShadow: star.size > 2 ? '0 0 6px rgba(216, 180, 254, 0.8)' : 'none',
          }}
          animate={{
            opacity: [star.opacity * 0.3, star.opacity, star.opacity * 0.3],
            scale: [0.8, 1.2, 0.8],
          }}
          transition={{
            duration: star.duration,
            delay: star.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}

      {/* Subtle Shooting Star */}
      <motion.div
        className="absolute w-[180px] h-[1.5px]"
        style={{
          background: 'linear-gradient(90deg, rgba(168, 85, 247, 0) 0%, rgba(216, 180, 254, 0.6) 70%, rgba(255, 255, 255, 1) 100%)',
          boxShadow: '0 0 8px rgba(168, 85, 247, 0.8)',
          borderRadius: '999px',
          top: '15%',
          right: '10%',
          transform: 'rotate(-25deg)',
        }}
        initial={{ x: '100vw', y: '-50vh', opacity: 0 }}
        animate={{
          x: ['20vw', '-40vw'],
          y: ['-10vh', '40vh'],
          opacity: [0, 1, 0],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          repeatDelay: 9,
          ease: 'easeOut',
        }}
      />
    </div>
  );
}
