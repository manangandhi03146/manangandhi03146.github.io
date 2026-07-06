import { useEffect, useRef } from 'react';

const SPOTLIGHT_R = 260;

// Soft-edged spotlight as a pure CSS mask; moving it only means updating two
// CSS variables, so there is no per-frame canvas or React work.
const maskImage = `radial-gradient(circle ${SPOTLIGHT_R}px at var(--spot-x, -999px) var(--spot-y, -999px), rgb(0 0 0) 40%, rgb(0 0 0 / 0.75) 60%, rgb(0 0 0 / 0.4) 75%, rgb(0 0 0 / 0.12) 88%, transparent 100%)`;

interface RevealLayerProps {
  image: string;
}

export default function RevealLayer({ image }: RevealLayerProps) {
  const layerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const layer = layerRef.current;
    if (!layer) return;

    // Decorative hover effect: needs a hover-capable pointer, and stays off
    // when the user prefers reduced motion.
    if (
      !window.matchMedia('(pointer: fine)').matches ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    const target = { x: -999, y: -999 };
    const smooth = { x: -999, y: -999 };
    let rafId = 0;

    // Eases the spotlight toward the cursor, then stops until the next move.
    const tick = () => {
      smooth.x += (target.x - smooth.x) * 0.1;
      smooth.y += (target.y - smooth.y) * 0.1;
      layer.style.setProperty('--spot-x', `${smooth.x}px`);
      layer.style.setProperty('--spot-y', `${smooth.y}px`);
      if (Math.abs(target.x - smooth.x) > 0.5 || Math.abs(target.y - smooth.y) > 0.5) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    };

    const onMouseMove = (e: MouseEvent) => {
      target.x = e.clientX;
      target.y = e.clientY;
      if (rafId === 0) rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', onMouseMove);
    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      ref={layerRef}
      className="absolute inset-0 bg-center bg-cover bg-no-repeat z-30 pointer-events-none"
      style={{
        backgroundImage: `url(${image})`,
        maskImage,
        WebkitMaskImage: maskImage,
      }}
    />
  );
}
