import { useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';

/** Animated confidence meter — fills from 0 to target percentage on mount/reveal. */
export function ConfidenceBar({
  value,
  label = 'Confidence',
  className,
}: {
  value: number;
  label?: string;
  className?: string;
}) {
  const [width, setWidth] = useState(0);
  const targetRef = useRef(value);
  targetRef.current = value;

  useEffect(() => {
    const frame = requestAnimationFrame(() => setWidth(targetRef.current));
    return () => cancelAnimationFrame(frame);
  }, [value]);

  return (
    <div className={cn('space-y-1.5', className)}>
      <div className="flex items-center justify-between text-xs">
        <span className="font-medium text-muted-foreground uppercase tracking-wide">
          {label}
        </span>
        <span
          data-testid="text-confidence-value"
          className="font-mono font-semibold text-foreground"
        >
          {value.toFixed(1)}%
        </span>
      </div>
      <div className="h-2 w-full overflow-hidden rounded-full bg-primary/10">
        <div
          className="h-full rounded-full bg-gradient-to-r from-primary to-accent transition-[width] duration-1000 ease-out"
          style={{ width: `${width}%` }}
        />
      </div>
    </div>
  );
}
