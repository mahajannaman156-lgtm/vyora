const SVG_PROPS = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
};

export function Icon({ name }) {
  switch (name) {
    case 'shield':
      return (
        <svg {...SVG_PROPS}>
          <path d="M12 2 4 5v6c0 5 3.4 9.7 8 11 4.6-1.3 8-6 8-11V5l-8-3Z" />
          <path d="m9 12 2 2 4-4" />
        </svg>
      );
    case 'tag':
      return (
        <svg {...SVG_PROPS}>
          <path d="M20.59 13.41 11 3.83V3H3v8h.83l9.58 9.59a2 2 0 0 0 2.83 0l4.35-4.35a2 2 0 0 0 0-2.83Z" />
          <circle cx="7.5" cy="7.5" r="1.5" />
        </svg>
      );
    case 'truck':
      return (
        <svg {...SVG_PROPS}>
          <rect x="2" y="7" width="14" height="10" rx="2" />
          <path d="M16 10h4l2 3v4h-6v-7Z" />
          <circle cx="7" cy="18" r="2" />
          <circle cx="18" cy="18" r="2" />
        </svg>
      );
    case 'bag':
      return (
        <svg {...SVG_PROPS}>
          <path d="M5 10h14l-1.5 10h-11L5 10Z" />
          <path d="M8 10V7a4 4 0 0 1 8 0v3" />
        </svg>
      );
    case 'box':
      return (
        <svg {...SVG_PROPS}>
          <path d="m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Z" />
          <path d="m4 7.5 8 4.5 8-4.5" />
          <path d="M12 12v9" />
        </svg>
      );
    case 'cup':
      return (
        <svg {...SVG_PROPS}>
          <path d="M5 8h11v6a5.5 5.5 0 0 1-11 0V8Z" />
          <path d="M16 9h2a3 3 0 0 1 0 6h-2" />
          <path d="M4 20h13" />
        </svg>
      );
    case 'carton':
      return (
        <svg {...SVG_PROPS}>
          <path d="M9 3h6l1 4v13a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1V7l1-4Z" />
          <path d="M8 11h8" />
        </svg>
      );
    case 'droplet':
      return (
        <svg {...SVG_PROPS}>
          <path d="M12 3s6 6.5 6 11a6 6 0 1 1-12 0c0-4.5 6-11 6-11Z" />
        </svg>
      );
    case 'home':
      return (
        <svg {...SVG_PROPS}>
          <path d="M3 10.5 12 3l9 7.5" />
          <path d="M5 9.5V20h14V9.5" />
          <path d="M10 20v-6h4v6" />
        </svg>
      );
    case 'jar':
      return (
        <svg {...SVG_PROPS}>
          <path d="M12 3v3" />
          <path d="M5 10h14l-1.2 9a2 2 0 0 1-2 1.7H8.2a2 2 0 0 1-2-1.7L5 10Z" />
          <path d="M8 6h8v4H8V6Z" />
        </svg>
      );
    case 'heart':
      return (
        <svg {...SVG_PROPS}>
          <path d="M19 14c1.5-1.5 2-3.4 2-5a5 5 0 0 0-9-3 5 5 0 0 0-9 3c0 1.6.5 3.5 2 5l7 7 7-7Z" />
        </svg>
      );
    case 'phone':
      return (
        <svg {...SVG_PROPS}>
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.9.33 1.79.62 2.65a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.43-1.19a2 2 0 0 1 2.11-.45c.86.29 1.75.5 2.65.62A2 2 0 0 1 22 16.92Z" />
        </svg>
      );
    case 'mail':
      return (
        <svg {...SVG_PROPS}>
          <rect x="2" y="4" width="20" height="16" rx="2" />
          <path d="m22 6-10 7L2 6" />
        </svg>
      );
    case 'pin':
      return (
        <svg {...SVG_PROPS}>
          <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0Z" />
          <circle cx="12" cy="10" r="3" />
        </svg>
      );
    case 'chevron-down':
      return (
        <svg {...SVG_PROPS}>
          <path d="m6 9 6 6 6-6" />
        </svg>
      );
    case 'close':
      return (
        <svg {...SVG_PROPS}>
          <path d="M18 6 6 18" />
          <path d="m6 6 12 12" />
        </svg>
      );
    default:
      return null;
  }
}
