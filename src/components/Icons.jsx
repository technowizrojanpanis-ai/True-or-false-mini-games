import React from 'react';

function SvgIcon({ className = '', viewBox = '0 0 24 24', children }) {
  return (
    <svg
      className={`ui-icon ${className}`.trim()}
      viewBox={viewBox}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

export function CoinIcon({ className = '' }) {
  return (
    <SvgIcon className={className}>
      <circle cx="12" cy="12" r="8" />
      <path d="M9.5 9.5h5" />
      <path d="M9 12h6" />
      <path d="M10 14.5h4" />
    </SvgIcon>
  );
}

export function QuizIcon({ className = '' }) {
  return (
    <SvgIcon className={className}>
      <path d="M9.5 9a2.5 2.5 0 1 1 4 2l-1 1" />
      <path d="M12 17h.01" />
      <circle cx="12" cy="12" r="9" />
    </SvgIcon>
  );
}

export function GlobeIcon({ className = '' }) {
  return (
    <SvgIcon className={className}>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18" />
      <path d="M12 3a14 14 0 0 1 0 18" />
      <path d="M12 3a14 14 0 0 0 0 18" />
    </SvgIcon>
  );
}

export function CodeIcon({ className = '' }) {
  return (
    <SvgIcon className={className}>
      <path d="M8 8 4 12l4 4" />
      <path d="m16 8 4 4-4 4" />
      <path d="m13 6-2 12" />
    </SvgIcon>
  );
}

export function LevelsIcon({ className = '' }) {
  return (
    <SvgIcon className={className}>
      <path d="M5 18h4" />
      <path d="M10 14h4" />
      <path d="M15 10h4" />
      <path d="M5 18v-4" />
      <path d="M10 14v-4" />
      <path d="M15 10V6" />
    </SvgIcon>
  );
}

export function TrophyIcon({ className = '' }) {
  return (
    <SvgIcon className={className}>
      <path d="M8 4h8v3a4 4 0 0 1-8 0Z" />
      <path d="M10 15h4" />
      <path d="M12 11v4" />
      <path d="M9 20h6" />
      <path d="M16 5h2a2 2 0 0 1 0 4h-2" />
      <path d="M8 5H6a2 2 0 0 0 0 4h2" />
    </SvgIcon>
  );
}

export function SparkIcon({ className = '' }) {
  return (
    <SvgIcon className={className}>
      <path d="m12 3 1.7 4.3L18 9l-4.3 1.7L12 15l-1.7-4.3L6 9l4.3-1.7Z" />
    </SvgIcon>
  );
}

export function CheckIcon({ className = '' }) {
  return (
    <SvgIcon className={className}>
      <circle cx="12" cy="12" r="9" />
      <path d="m8.5 12 2.3 2.3 4.7-4.8" />
    </SvgIcon>
  );
}

export function XIcon({ className = '' }) {
  return (
    <SvgIcon className={className}>
      <circle cx="12" cy="12" r="9" />
      <path d="m9 9 6 6" />
      <path d="m15 9-6 6" />
    </SvgIcon>
  );
}

export function HintIcon({ className = '' }) {
  return (
    <SvgIcon className={className}>
      <path d="M9 18h6" />
      <path d="M10 21h4" />
      <path d="M8.5 10a3.5 3.5 0 1 1 7 0c0 1.4-.7 2.1-1.5 3L13 14.5v1.5h-2v-1.5L10 13c-.8-.9-1.5-1.6-1.5-3Z" />
    </SvgIcon>
  );
}

export function LockIcon({ className = '' }) {
  return (
    <SvgIcon className={className}>
      <rect x="6" y="11" width="12" height="9" rx="2" />
      <path d="M9 11V8a3 3 0 1 1 6 0v3" />
    </SvgIcon>
  );
}

export function BackIcon({ className = '' }) {
  return (
    <SvgIcon className={className}>
      <path d="m12 6-6 6 6 6" />
      <path d="M18 12H6" />
    </SvgIcon>
  );
}

