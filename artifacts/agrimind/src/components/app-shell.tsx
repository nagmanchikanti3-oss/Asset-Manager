import { Link, useLocation } from 'wouter';
import { ReactNode } from 'react';
import { LogoMark } from '@/components/logo-mark';
import { cn } from '@/lib/utils';
import {
  LayoutDashboard,
  Sprout,
  Stethoscope,
  History,
  Radio,
} from 'lucide-react';

const NAV_ITEMS = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/advise/crop', label: 'Crop Advisory', icon: Sprout },
  { href: '/advise/diagnose', label: 'Diagnose', icon: Stethoscope },
  { href: '/history', label: 'History', icon: History },
];

export function AppShell({ children }: { children: ReactNode }) {
  const [location] = useLocation();

  return (
    <div className="min-h-[100dvh] w-full bg-background md:flex">
      <aside className="hidden md:flex md:w-60 md:flex-col md:shrink-0 bg-sidebar text-sidebar-foreground border-r border-sidebar-border">
        <Link
          href="/"
          className="flex items-center gap-2.5 px-6 py-6 border-b border-sidebar-border"
          data-testid="link-home"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-md bg-sidebar-primary text-sidebar-primary-foreground">
            <LogoMark className="h-4.5 w-4.5" />
          </span>
          <div className="leading-tight">
            <div className="font-display font-semibold text-sm tracking-tight">
              AgriMind
            </div>
            <div className="text-[10px] uppercase tracking-[0.14em] text-sidebar-foreground/50">
              Advisory Instrument
            </div>
          </div>
        </Link>

        <nav className="flex-1 px-3 py-5 space-y-1">
          {NAV_ITEMS.map((item) => {
            const active = location === item.href;
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                data-testid={`link-nav-${item.label.toLowerCase().replace(/\s+/g, '-')}`}
                className={cn(
                  'flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium transition-colors hover-elevate',
                  active
                    ? 'bg-sidebar-accent text-sidebar-primary'
                    : 'text-sidebar-foreground/75',
                )}
              >
                <Icon className="h-4 w-4 shrink-0" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="mx-3 mb-5 rounded-lg border border-sidebar-border bg-sidebar-accent/40 p-3.5">
          <div className="flex items-center gap-2 text-sidebar-primary text-xs font-semibold uppercase tracking-wide">
            <Radio className="h-3.5 w-3.5" />
            Field Uplink
          </div>
          <p className="mt-1.5 text-[11px] leading-relaxed text-sidebar-foreground/55">
            Live advisory model synced. Every reading feeds the next
            recommendation.
          </p>
        </div>
      </aside>

      <div className="flex-1 min-w-0 flex flex-col">
        <header className="sticky top-0 z-30 flex md:hidden items-center justify-between border-b border-border bg-card px-4 py-3">
          <Link href="/" className="flex items-center gap-2" data-testid="link-home-mobile">
            <span className="flex h-7 w-7 items-center justify-center rounded-md bg-primary text-primary-foreground">
              <LogoMark className="h-4 w-4" />
            </span>
            <span className="font-display font-semibold text-sm">AgriMind</span>
          </Link>
        </header>

        <nav className="md:hidden flex overflow-x-auto border-b border-border bg-card px-2">
          {NAV_ITEMS.map((item) => {
            const active = location === item.href;
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                data-testid={`link-nav-mobile-${item.label.toLowerCase().replace(/\s+/g, '-')}`}
                className={cn(
                  'flex items-center gap-1.5 whitespace-nowrap px-3.5 py-3 text-xs font-medium border-b-2',
                  active
                    ? 'border-primary text-primary'
                    : 'border-transparent text-muted-foreground',
                )}
              >
                <Icon className="h-3.5 w-3.5" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <main className="flex-1 min-w-0">{children}</main>
      </div>
    </div>
  );
}
