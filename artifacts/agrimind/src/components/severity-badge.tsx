import { cn } from '@/lib/utils';
import { AlertTriangle, AlertOctagon, Info, ShieldAlert } from 'lucide-react';

const SEVERITY_CONFIG: Record<
  string,
  { classes: string; icon: typeof Info; pulse?: boolean }
> = {
  low: {
    classes: 'bg-[hsl(89_32%_92%)] text-[hsl(89_38%_22%)] border-[hsl(89_32%_75%)]',
    icon: Info,
  },
  medium: {
    classes: 'bg-[hsl(38_85%_92%)] text-[hsl(30_60%_28%)] border-[hsl(38_75%_72%)]',
    icon: AlertTriangle,
  },
  high: {
    classes: 'bg-[hsl(21_70%_92%)] text-[hsl(14_65%_32%)] border-[hsl(21_65%_70%)]',
    icon: ShieldAlert,
    pulse: true,
  },
  critical: {
    classes: 'bg-[hsl(7_65%_93%)] text-[hsl(7_62%_34%)] border-[hsl(7_62%_68%)]',
    icon: AlertOctagon,
    pulse: true,
  },
};

export function SeverityBadge({
  severity,
  className,
}: {
  severity: string;
  className?: string;
}) {
  const key = severity?.toLowerCase() ?? 'medium';
  const config = SEVERITY_CONFIG[key] ?? SEVERITY_CONFIG.medium;
  const Icon = config.icon;

  return (
    <span
      data-testid={`badge-severity-${key}`}
      className={cn(
        'relative inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold tracking-wide uppercase',
        config.classes,
        className,
      )}
    >
      {config.pulse && (
        <span className="absolute -left-0.5 -top-0.5 h-2 w-2 rounded-full bg-current animate-pulse-ring" />
      )}
      <Icon className="h-3.5 w-3.5" />
      {severity}
    </span>
  );
}
