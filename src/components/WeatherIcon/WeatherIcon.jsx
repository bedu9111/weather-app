/**
 * Small line-style SVG icon set so the app doesn't depend on
 * an icon library or emoji. `type` comes from utils/weatherCodes.js.
 */
export default function WeatherIcon({ type = "cloud", isDay = true, size = 28 }) {
  const stroke = "currentColor";
  const common = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke,
    strokeWidth: 1.6,
    strokeLinecap: "round",
    strokeLinejoin: "round"
  };

  switch (type) {
    case "sun":
      return isDay ? (
        <svg {...common}>
          <circle cx="12" cy="12" r="4.2" />
          <line x1="12" y1="1.5" x2="12" y2="4" />
          <line x1="12" y1="20" x2="12" y2="22.5" />
          <line x1="1.5" y1="12" x2="4" y2="12" />
          <line x1="20" y1="12" x2="22.5" y2="12" />
          <line x1="4.5" y1="4.5" x2="6.2" y2="6.2" />
          <line x1="17.8" y1="17.8" x2="19.5" y2="19.5" />
          <line x1="4.5" y1="19.5" x2="6.2" y2="17.8" />
          <line x1="17.8" y1="6.2" x2="19.5" y2="4.5" />
        </svg>
      ) : (
        <svg {...common}>
          <path d="M20 14.5A7.5 7.5 0 0 1 9.5 4a7 7 0 1 0 10.5 10.5Z" />
        </svg>
      );
    case "sun-cloud":
      return (
        <svg {...common}>
          <circle cx="8" cy="9" r="3.2" />
          <path d="M6 18h11a3.5 3.5 0 0 0 .5-6.96A5 5 0 0 0 8.2 9.1" />
        </svg>
      );
    case "cloud":
      return (
        <svg {...common}>
          <path d="M6.5 18h11a3.5 3.5 0 0 0 .3-6.98A5.5 5.5 0 0 0 7.1 10.2 4 4 0 0 0 6.5 18Z" />
        </svg>
      );
    case "fog":
      return (
        <svg {...common}>
          <path d="M6.5 14h11a3.5 3.5 0 0 0 .3-6.98 5.5 5.5 0 0 0-10.7-1A4 4 0 0 0 6.5 14Z" />
          <line x1="4" y1="18" x2="20" y2="18" />
          <line x1="6" y1="21" x2="18" y2="21" />
        </svg>
      );
    case "drizzle":
      return (
        <svg {...common}>
          <path d="M6.5 12h11a3.5 3.5 0 0 0 .3-6.98A5.5 5.5 0 0 0 7.1 4.2 4 4 0 0 0 6.5 12Z" />
          <line x1="8" y1="16" x2="7" y2="19" />
          <line x1="12" y1="16" x2="11" y2="19" />
          <line x1="16" y1="16" x2="15" y2="19" />
        </svg>
      );
    case "rain":
      return (
        <svg {...common}>
          <path d="M6.5 11h11a3.5 3.5 0 0 0 .3-6.98A5.5 5.5 0 0 0 7.1 3.2 4 4 0 0 0 6.5 11Z" />
          <line x1="7" y1="15" x2="5.5" y2="19.5" />
          <line x1="12" y1="15" x2="10.5" y2="19.5" />
          <line x1="17" y1="15" x2="15.5" y2="19.5" />
        </svg>
      );
    case "snow":
      return (
        <svg {...common}>
          <path d="M6.5 11h11a3.5 3.5 0 0 0 .3-6.98A5.5 5.5 0 0 0 7.1 3.2 4 4 0 0 0 6.5 11Z" />
          <line x1="7" y1="16" x2="7" y2="20" />
          <line x1="5.2" y1="17" x2="8.8" y2="19" />
          <line x1="8.8" y1="17" x2="5.2" y2="19" />
          <line x1="17" y1="16" x2="17" y2="20" />
          <line x1="15.2" y1="17" x2="18.8" y2="19" />
          <line x1="18.8" y1="17" x2="15.2" y2="19" />
        </svg>
      );
    case "storm":
      return (
        <svg {...common}>
          <path d="M6.5 11h10.5a3.5 3.5 0 0 0 .3-6.98A5.5 5.5 0 0 0 7.1 3.2 4 4 0 0 0 6.5 11Z" />
          <polyline points="13 14 10 19 13.5 19 11 23" />
        </svg>
      );
    default:
      return (
        <svg {...common}>
          <path d="M6.5 18h11a3.5 3.5 0 0 0 .3-6.98A5.5 5.5 0 0 0 7.1 10.2 4 4 0 0 0 6.5 18Z" />
        </svg>
      );
  }
}
