"use client"
import React, { useEffect, useState, useRef } from 'react';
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
  primaryColor?: string;
  secondaryColor?: string;
  emissionRate?: number;
  particleLifespan?: number;
}

const MouseTrail: React.FC<MouseTrailProps> = ({
  primaryColor = '#002fa7',
  secondaryColor = '#ffffff',
  emissionRate = 200,
  particleLifespan = 600
}) => {
  const [particles, setParticles] = useState<Particle[]>([]);
  const mousePos = useRef({ x: -100, y: -100 });
  const nextId = useRef(0);
  const isMouseOnScreen = useRef(false);
  const animationFrameId = useRef<number | null>(null);
  const lastEmitTime = useRef(0);
  const particlesRef = useRef<Particle[]>([]);

  useEffect(() => {
    // Mouse event listeners using document instead of window
    const handleMouseMove = (e: MouseEvent) => {
      mousePos.current = { x: e.clientX, y: e.clientY };
      isMouseOnScreen.current = true;
    };

    const handleMouseLeave = () => {
      isMouseOnScreen.current = false;
    };

    const handleMouseEnter = () => {
      isMouseOnScreen.current = true;
    };

    // Use document for more reliable mouse tracking
    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    // Animation function
    const animate = (timestamp: number) => {
      // Emit new particles when mouse is on screen
      if (isMouseOnScreen.current && timestamp - lastEmitTime.current > 1000 / emissionRate) {
        const isLeftSide = mousePos.current.x < window.innerWidth / 2;
        const color = isLeftSide ? secondaryColor : primaryColor;
        
        const newParticle: Particle = {
          id: nextId.current++,
          x: mousePos.current.x,
          y: mousePos.current.y,
          size: Math.random() * 5 + 3,
          opacity: 1,
          color
        };
        
        particlesRef.current = [...particlesRef.current, newParticle];
        lastEmitTime.current = timestamp;
      }
      
      // Update existing particles
      particlesRef.current = particlesRef.current
        .map(p => ({
          ...p,
          opacity: p.opacity - (1 / (particleLifespan / 16.67)),
          size: p.size - (p.size / (particleLifespan / 16.67))
        }))
        .filter(p => p.opacity > 0.01 && p.size > 0.1);
      
      // Update state only when needed
      setParticles([...particlesRef.current]);
      
      // Continue animation loop
      animationFrameId.current = requestAnimationFrame(animate);
    };
    
    // Start animation
    animationFrameId.current = requestAnimationFrame(animate);
    
    // Cleanup
    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
      
      if (animationFrameId.current) {
        cancelAnimationFrame(animationFrameId.current);
      }
    };
  }, [emissionRate, particleLifespan, primaryColor, secondaryColor]);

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
            borderRadius: '50%',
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