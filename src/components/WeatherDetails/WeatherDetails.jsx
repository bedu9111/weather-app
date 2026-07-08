import "./WeatherDetails.css";

const DETAIL_ICONS = {
  humidity: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
      <path d="M12 2s7 8.5 7 13a7 7 0 0 1-14 0c0-4.5 7-13 7-13Z" />
    </svg>
  ),
  wind: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
      <path d="M3 8h11a3 3 0 1 0-3-3" />
      <path d="M3 16h13a3 3 0 1 1-3 3" />
    </svg>
  ),
  feels: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
      <rect x="9" y="2" width="6" height="14" rx="3" />
      <circle cx="12" cy="19" r="3" />
    </svg>
  ),
  rain: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
      <path d="M6.5 12h11a3.5 3.5 0 0 0 .3-6.98A5.5 5.5 0 0 0 7.1 3.2 4 4 0 0 0 6.5 12Z" />
      <line x1="9" y1="16" x2="8" y2="20" />
      <line x1="15" y1="16" x2="14" y2="20" />
    </svg>
  )
};

export default function WeatherDetails({ humidity, windSpeed, feelsLike, precipitationChance }) {
  const items = [
    { key: "feels", label: "Feels like", value: `${Math.round(feelsLike)}°C` },
    { key: "humidity", label: "Humidity", value: `${humidity}%` },
    { key: "wind", label: "Wind", value: `${Math.round(windSpeed)} km/h` },
    { key: "rain", label: "Chance of rain", value: `${precipitationChance}%` }
  ];

  return (
    <section className="details">
      <h2 className="details__title">Conditions</h2>
      <div className="details__grid">
        {items.map((item) => (
          <div className="details__tile" key={item.key}>
            <div className="details__tile-icon">{DETAIL_ICONS[item.key]}</div>
            <div>
              <p className="details__tile-label">{item.label}</p>
              <p className="details__tile-value">{item.value}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
