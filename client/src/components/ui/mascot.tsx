import { cn } from "@/lib/utils";

interface MascotProps {
  type?: 'bounce' | 'wave' | 'celebrate' | 'dance';
  className?: string;
}

export default function Mascot({ type = 'bounce', className }: MascotProps) {
  const animations = {
    bounce: 'animate-bounce',
    wave: 'animate-pulse',
    celebrate: 'animate-bounce',
    dance: 'animate-pulse',
  };

  const emojis = {
    bounce: '🦘',
    wave: '👋',
    celebrate: '🎉',
    dance: '💃',
  };

  return (
    <div className={cn(
      "w-8 h-8 bg-accent rounded-full flex items-center justify-center",
      animations[type],
      className
    )}>
      <span className="text-sm">{emojis[type]}</span>
    </div>
  );
}
