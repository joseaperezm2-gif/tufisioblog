import { useEffect, useState } from 'react';
import { useInView } from 'react-intersection-observer';
import { cn } from '@/utils/classNames';

interface ProgressBarProps {
  value: number;
  max?: number;
  label: string;
  className?: string;
  invert?: boolean;
}

export function ProgressBar({
  value,
  max = 100,
  label,
  className,
  invert = false,
}: ProgressBarProps) {
  const { ref, inView } = useInView({ threshold: 0.3, triggerOnce: true });
  const [width, setWidth] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const id = window.setTimeout(() => {
      setWidth((value / max) * 100);
    }, 50);
    return () => window.clearTimeout(id);
  }, [inView, value, max]);

  return (
    <div ref={ref} className={cn('w-full', className)}>
      <div
        className={cn(
          'mb-2 flex items-center justify-between text-sm font-semibold',
          invert ? 'text-white' : 'text-neutral-800',
        )}
      >
        <span>{label}</span>
        <span>{Math.round((value / max) * 100)}%</span>
      </div>
      <div
        role="progressbar"
        aria-valuenow={value}
        aria-valuemin={0}
        aria-valuemax={max}
        aria-label={label}
        className={cn(
          'h-1.5 w-full overflow-hidden rounded-full',
          invert ? 'bg-white/15' : 'bg-brand-surface',
        )}
      >
        <div
          className="h-full rounded-full bg-brand-primary transition-all duration-1000 ease-out"
          style={{ width: `${width}%` }}
        />
      </div>
    </div>
  );
}

export default ProgressBar;
