import { useEffect, useRef, memo } from 'react';
import type { Particle as ParticleData } from '../hooks/useParticles';
import './Particles.css';

interface ParticlesProps {
  particles: ParticleData[];
  onDone: (id: number) => void;
}

export function Particles({ particles, onDone }: ParticlesProps) {
  return (
    <div className="particles-layer">
      {particles.map((p) => (
        <SingleParticle key={p.id} particle={p} onDone={onDone} />
      ))}
    </div>
  );
}

const SingleParticle = memo(function SingleParticle({
  particle,
  onDone,
}: {
  particle: ParticleData;
  onDone: (id: number) => void;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const handler = () => onDone(particle.id);
    el.addEventListener('animationend', handler);
    return () => el.removeEventListener('animationend', handler);
  }, [particle.id, onDone]);

  // Spread sideways and downward (impact splash)
  const angle = Math.random() * Math.PI - Math.PI; // -PI to 0 = bottom half-circle
  const speed = 20 + Math.random() * 40;
  const dx = Math.cos(angle) * speed * 1.5; // wider horizontal spread
  const dy = Math.abs(Math.sin(angle)) * speed * 0.6 + 5; // always downward
  const size = 2 + Math.random() * 4;

  return (
    <div
      ref={ref}
      className="particle"
      style={{
        left: `calc(${particle.x} * (var(--cell-size) + 1px) + var(--cell-size) / 2)`,
        top: `calc(${particle.y} * (var(--cell-size) + 1px) + var(--cell-size) / 2)`,
        '--dx': `${dx}px`,
        '--dy': `${dy}px`,
        '--size': `${size}px`,
        backgroundColor: particle.color,
      } as React.CSSProperties}
    />
  );
});
