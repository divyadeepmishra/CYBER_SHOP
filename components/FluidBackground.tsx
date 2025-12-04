
"use client";

import { useEffect, useRef } from 'react';

interface Point {
  x: number;
  y: number;
  ox: number;
  oy: number;
  vx: number;
  vy: number;
}

const FluidBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointsRef = useRef<Map<string, Point>>(new Map());
  const mouseRef = useRef({ x: -1000, y: -1000 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = canvas.width = window.innerWidth;
    let height = canvas.height = window.innerHeight;

    const resize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      pointsRef.current.clear(); // Clear points on resize to regenerate correct positions
    };

    window.addEventListener('resize', resize);

    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
    };

    window.addEventListener('mousemove', handleMouseMove);

    // Hexagon Grid Settings
    const hexRadius = 30;
    const hexHeight = Math.sqrt(3) * hexRadius;
    const hexVertDist = hexHeight;
    const hexHorizDist = 1.5 * hexRadius;

    // Physics Settings
    const mouseRadius = 150;
    const mouseForce = 0.5;
    const springFactor = 0.05;
    const damping = 0.90;

    const getPoint = (x: number, y: number) => {
      const key = `${Math.round(x)},${Math.round(y)}`;
      if (!pointsRef.current.has(key)) {
        pointsRef.current.set(key, { x, y, ox: x, oy: y, vx: 0, vy: 0 });
      }
      return pointsRef.current.get(key)!;
    };

    const updatePoints = () => {
      pointsRef.current.forEach(p => {
        // Mouse Repulsion
        const dx = p.x - mouseRef.current.x;
        const dy = p.y - mouseRef.current.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < mouseRadius) {
          const force = (1 - dist / mouseRadius) * mouseForce;
          const angle = Math.atan2(dy, dx);
          p.vx += Math.cos(angle) * force * 5; // Push away
          p.vy += Math.sin(angle) * force * 5;
        }

        // Spring back to origin
        const ox = p.ox - p.x;
        const oy = p.oy - p.y;
        p.vx += ox * springFactor;
        p.vy += oy * springFactor;

        // Damping
        p.vx *= damping;
        p.vy *= damping;

        // Update position
        p.x += p.vx;
        p.y += p.vy;
      });
    };

    const drawDistortedHexagon = (x: number, y: number) => {
      ctx.beginPath();
      for (let i = 0; i < 6; i++) {
        const angle = 2 * Math.PI / 6 * i;
        // Calculate original vertex position
        const originalX = x + hexRadius * Math.cos(angle);
        const originalY = y + hexRadius * Math.sin(angle);

        // Get the physics point for this vertex
        const p = getPoint(originalX, originalY);

        if (i === 0) {
          ctx.moveTo(p.x, p.y);
        } else {
          ctx.lineTo(p.x, p.y);
        }
      }
      ctx.closePath();
      ctx.strokeStyle = 'rgba(0, 255, 65, 0.1)'; // Slightly more visible
      ctx.lineWidth = 1;
      ctx.stroke();
    };

    const waves = [
      { y: height * 0.5, length: 0.01, amplitude: 50, speed: 0.02, offset: 0, color: 'rgba(0, 255, 65, 0.05)' },
      { y: height * 0.5, length: 0.005, amplitude: 30, speed: 0.01, offset: 2, color: 'rgba(0, 255, 65, 0.05)' },
      { y: height * 0.5, length: 0.02, amplitude: 20, speed: 0.03, offset: 4, color: 'rgba(0, 255, 65, 0.03)' }
    ];

    const animate = () => {
      ctx.clearRect(0, 0, width, height);

      updatePoints();

      // Draw Hex Grid
      // We iterate the grid logic to find which points to draw
      // This ensures we draw the connections correctly based on the physics points
      for (let r = 0; r < height / hexVertDist + 1; r++) {
        for (let c = 0; c < width / hexHorizDist + 1; c++) {
          const x = c * hexHorizDist;
          const y = r * hexVertDist + (c % 2 === 1 ? hexVertDist / 2 : 0);
          drawDistortedHexagon(x, y);
        }
      }

      // Draw Waves (Background layer)
      waves.forEach(wave => {
        ctx.beginPath();
        ctx.moveTo(0, height);
        for (let i = 0; i < width; i++) {
          ctx.lineTo(i, wave.y + Math.sin(i * wave.length + wave.offset) * wave.amplitude);
        }
        ctx.lineTo(width, height);
        ctx.fillStyle = wave.color;
        ctx.fill();
        wave.offset += wave.speed;
      });

      requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 z-0 pointer-events-none mix-blend-screen"
    />
  );
};

export default FluidBackground;
