import { cn } from '@/lib/cn';

export function ArrowRight({ className, size = 16 }: { className?: string; size?: number }) {
  return (
    <svg
      className={cn('transition-transform duration-300', className)}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M5 12h14M13 5l7 7-7 7" />
    </svg>
  );
}
