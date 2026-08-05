import { cn } from '@/lib/utils';

/**
 * AgriMind brand mark: a stylised sensor/leaf glyph — three growth rings
 * radiating from a rooted node, read as both a plant sprout and a signal
 * pulse. Renders in currentColor so it adapts to light/dark contexts.
 */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      className={cn('h-6 w-6', className)}
      aria-hidden="true"
    >
      <path
        d="M16 29V15"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M16 15C16 15 8 14.5 6 7C13.8 6 16 15 16 15Z"
        fill="currentColor"
        fillOpacity="0.9"
      />
      <path
        d="M16 19C16 19 24 18.5 26 11C18.2 10 16 19 16 19Z"
        fill="currentColor"
      />
      <circle cx="16" cy="29" r="2" fill="currentColor" />
    </svg>
  );
}
