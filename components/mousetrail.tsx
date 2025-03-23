"use client"
import React, { useEffect, useState } from 'react';
import { Box } from '@mui/material';

interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
  opacity: number;
  color: string;
}

interface MouseTrailProps {
  primaryColor: string;
  secondaryColor: string;
}

const MouseTrail: React.FC<MouseTrailProps> = ({ primaryColor = '#002fa7', secondaryColor = '#ffffff' }) => {
  const [particles, setParticles] = useState<Particle[]>([]);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [counter, setCounter] = useState(0);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
      
      // If on the left half of the screen (blue side), use white particles
      // If on the right half, use blue particles
      const isLeftSide = e.clientX < window.innerWidth / 2;
      const color = isLeftSide ? secondaryColor : primaryColor;
      
      setParticles(prevParticles => [
        ...prevParticles,
        {
          id: counter,
          x: e.clientX,
          y: e.clientY,
          size: Math.random() * 5 + 3,
          opacity: 1,
          color
        }
      ]);
      
      setCounter(prev => prev + 1);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [counter, primaryColor, secondaryColor]);

  // Animation loop
  useEffect(() => {
    const interval = setInterval(() => {
      setParticles(prevParticles => 
        prevParticles
          .map(p => ({
            ...p,
            opacity: p.opacity - 0.05,
            size: p.size - 0.1
          }))
          .filter(p => p.opacity > 0 && p.size > 0)
      );
    }, 30);
    
    return () => clearInterval(interval);
  }, []);

  return (
    <>
      {particles.map(particle => (
        <Box
          key={particle.id}
          sx={{
            position: 'fixed',
            left: particle.x,
            top: particle.y,
            width: `${particle.size}px`,
            height: `${particle.size}px`,
            backgroundColor: particle.color,
            opacity: particle.opacity,
            pointerEvents: 'none',
            zIndex: 9999,
            transform: 'translate(-50%, -50%)'
          }}
        />
      ))}
    </>
  );
};

export default MouseTrail;