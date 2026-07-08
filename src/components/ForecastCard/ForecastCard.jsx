import WeatherIcon from "../WeatherIcon/WeatherIcon";
import { getWeatherInfo } from "../../utils/weatherCodes";
import { formatDayLabel } from "../../utils/formatDate";
import "./ForecastCard.css";

export default function ForecastCard({ date, index, code, max, min, pop, rangeMin, rangeMax }) {
  const { label, icon } = getWeatherInfo(code);

  // Position the min/max bar within the week's overall range.
  const totalRange = rangeMax - rangeMin || 1;
  const leftPct = ((min - rangeMin) / totalRange) * 100;
  const widthPct = ((max - min) / totalRange) * 100;

  return (
    <div className="forecast-card">
      <span className="forecast-card__day">{formatDayLabel(date, index)}</span>

      <div className="forecast-card__icon">
        <WeatherIcon type={icon} size={22} />
      </div>

      <span className="forecast-card__label">{label}</span>

      <span className="forecast-card__pop">{pop > 0 ? `${pop}%` : ""}</span>

      <span className="forecast-card__min">{Math.round(min)}°</span>

      <div className="forecast-card__bar">
        <div
          className="forecast-card__bar-fill"
          style={{ left: `${leftPct}%`, width: `${widthPct}%` }}
        />
      </div>

      <span className="forecast-card__max">{Math.round(max)}°</span>
    </div>
  );
}
