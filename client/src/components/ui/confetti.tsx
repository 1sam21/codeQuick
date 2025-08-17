import { useEffect, useState } from 'react';
import { cn } from '@/lib/utils';

interface ConfettiProps {
  active?: boolean;
  className?: string;
}

interface ConfettiPiece {
  id: number;
  x: number;
  y: number;
  color: string;
  rotation: number;
  scale: number;
  velocity: { x: number; y: number };
}

export default function Confetti({ active = false, className }: ConfettiProps) {
  const [pieces, setPieces] = useState<ConfettiPiece[]>([]);

  useEffect(() => {
    if (!active) return;

    const colors = ['#58CC02', '#6366F1', '#F59E0B', '#EF4444', '#EC4899', '#8B5CF6'];
    
    const newPieces: ConfettiPiece[] = Array.from({ length: 50 }, (_, i) => ({
      id: i,
      x: Math.random() * window.innerWidth,
      y: -10,
      color: colors[Math.floor(Math.random() * colors.length)],
      rotation: Math.random() * 360,
      scale: 0.5 + Math.random() * 0.5,
      velocity: {
        x: (Math.random() - 0.5) * 4,
        y: Math.random() * 3 + 2,
      },
    }));

    setPieces(newPieces);

    const animate = () => {
      setPieces(current => 
        current.map(piece => ({
          ...piece,
          x: piece.x + piece.velocity.x,
          y: piece.y + piece.velocity.y,
          rotation: piece.rotation + 5,
        })).filter(piece => piece.y < window.innerHeight + 10)
      );
    };

    const interval = setInterval(animate, 50);
    const timeout = setTimeout(() => {
      clearInterval(interval);
      setPieces([]);
    }, 3000);

    return () => {
      clearInterval(interval);
      clearTimeout(timeout);
    };
  }, [active]);

  if (!active && pieces.length === 0) return null;

  return (
    <div className={cn("fixed inset-0 pointer-events-none z-50", className)}>
      {pieces.map(piece => (
        <div
          key={piece.id}
          className="absolute w-2 h-2 rounded"
          style={{
            left: piece.x,
            top: piece.y,
            backgroundColor: piece.color,
            transform: `rotate(${piece.rotation}deg) scale(${piece.scale})`,
            transition: 'transform 0.05s ease-out',
          }}
        />
      ))}
    </div>
  );
}
