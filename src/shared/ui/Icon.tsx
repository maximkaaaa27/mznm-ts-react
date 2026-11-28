import type { ReactNode } from 'react';

const drawings = {
  search: (
    <>
      <circle cx="11" cy="11" r="6.5" />
      <path d="m16 16 4.5 4.5" />
    </>
  ),
  arrow: <path d="M4 12h15m-6-6 6 6-6 6" />,
  external: <path d="M6 18 18 6M8 6h10v10" />,
  back: <path d="M20 12H5m6-6-6 6 6 6" />,
  play: <path d="m9 5 11 7-11 7V5Z" fill="currentColor" stroke="none" />,
  film: (
    <>
      <rect x="4" y="4" width="16" height="16" rx="2" />
      <path d="M8 4v16M16 4v16M4 9h4m-4 6h4m8-6h4m-4 6h4" />
    </>
  ),
  grid: <path d="M4 4h6v6H4zm10 0h6v6h-6zM4 14h6v6H4zm10 0h6v6h-6z" />,
  tv: (
    <>
      <rect x="3" y="5" width="18" height="13" rx="2" />
      <path d="M8 21h8" />
    </>
  ),
  user: (
    <>
      <circle cx="12" cy="8" r="3.2" />
      <path d="M5 20v-1a7 7 0 0 1 14 0v1" />
    </>
  ),
  close: <path d="m6 6 12 12M18 6 6 18" />,
  message: (
    <path d="M20 11.5a7.5 7.5 0 0 1-7.5 7.5H5l1.8-3.5A7.5 7.5 0 1 1 20 11.5Z" />
  ),
} satisfies Record<string, ReactNode>;

export function Icon({
  name,
  size = 20,
}: {
  name: keyof typeof drawings;
  size?: number;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {drawings[name]}
    </svg>
  );
}
