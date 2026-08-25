type P = { className?: string };

const base = (className?: string) => ({
  className,
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  viewBox: "0 0 24 24",
  "aria-hidden": true as const,
});

export const IconLogo = ({ className }: P) => (
  <svg {...base(className)}>
    <circle cx="12" cy="12" r="10" strokeWidth="1.6" />
    <path d="M4.5 12h2l1.5-4 2.5 8 2.5-8 1.5 4h5" />
  </svg>
);

export const IconMic = ({ className }: P) => (
  <svg {...base(className)}>
    <rect x="9" y="3" width="6" height="11" rx="3" />
    <path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3M9 21h6" />
  </svg>
);

export const IconSend = ({ className }: P) => (
  <svg {...base(className)}>
    <path d="M4 12 20 4l-4.5 16-4-6.5L4 12Z" />
    <path d="M11.5 13.5 20 4" />
  </svg>
);

export const IconInfinity = ({ className }: P) => (
  <svg {...base(className)}>
    <path d="M9.2 9.2c-3.9-3.4-7.2.3-5.4 3.4 1.7 3 5.4 1.9 7.4-.4l1.6-1.8c2-2.3 5.7-3.4 7.4-.4 1.8 3.1-1.5 6.8-5.4 3.4" />
  </svg>
);

export const IconSpark = ({ className }: P) => (
  <svg {...base(className)}>
    <path d="M12 2.5 13.8 9l6.7 1.5-6.7 1.5L12 18.5 10.2 12 3.5 10.5 10.2 9 12 2.5Z" />
    <path d="M18.5 16.5l.7 2.3 2.3.7-2.3.7-.7 2.3-.7-2.3-2.3-.7 2.3-.7.7-2.3Z" strokeWidth="1.4" />
  </svg>
);

export const IconLouver = ({ className }: P) => (
  <svg {...base(className)}>
    <path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z" />
    <path d="M7 9.5 9 8.5M6.5 12.5l3-.5M7.5 15l2.5-1M14.5 8.7l2.5 1M15 12l3 .4M14.5 14.8l2.7.9" strokeWidth="1.4" />
  </svg>
);

export const IconBranch = ({ className }: P) => (
  <svg {...base(className)}>
    <circle cx="6" cy="6" r="2.5" />
    <circle cx="6" cy="18" r="2.5" />
    <circle cx="18" cy="9" r="2.5" />
    <path d="M6 8.5v7M6 12c6 0 6-3 9.5-3" />
  </svg>
);

export const IconCheck = ({ className }: P) => (
  <svg {...base(className)}>
    <path d="m4.5 12.5 5 5L19.5 7" />
  </svg>
);

export const IconPlay = ({ className }: P) => (
  <svg {...base(className)}>
    <path d="M8 5.5v13l11-6.5L8 5.5Z" />
  </svg>
);

export const IconArrowUpRight = ({ className }: P) => (
  <svg {...base(className)}>
    <path d="M6.5 17.5 17.5 6.5M8.5 6.5h9v9" />
  </svg>
);

export const IconChevronDown = ({ className }: P) => (
  <svg {...base(className)}>
    <path d="m5 9 7 7 7-7" />
  </svg>
);

export const IconLock = ({ className }: P) => (
  <svg {...base(className)}>
    <rect x="5" y="10.5" width="14" height="9.5" rx="1.5" />
    <path d="M8 10.5V8a4 4 0 0 1 8 0v2.5M12 14.5v2" />
  </svg>
);

export const IconPlus = ({ className }: P) => (
  <svg {...base(className)}>
    <path d="M12 5v14M5 12h14" />
  </svg>
);

export const IconList = ({ className }: P) => (
  <svg {...base(className)}>
    <path d="M9 6h11M9 12h11M9 18h11" />
    <path d="m3.5 5.5 1 1L6.5 4.5M3.5 11.5l1 1 2-2M3.5 17.5l1 1 2-2" strokeWidth="1.5" />
  </svg>
);

export const IconWave = ({ className }: P) => (
  <svg {...base(className)}>
    <path d="M3 12h2l2-5 2.5 10L12 7l2 8 1.5-3H21" />
  </svg>
);

export const IconCrown = ({ className }: P) => (
  <svg {...base(className)}>
    <rect x="8" y="3" width="8" height="18" rx="4" />
    <path d="M8 8h8M8 12h8M8 16h8" strokeWidth="1.4" />
  </svg>
);
