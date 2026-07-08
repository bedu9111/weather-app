import WeatherIcon from "../WeatherIcon/WeatherIcon";
import { getWeatherInfo } from "../../utils/weatherCodes";
import { formatFullDate } from "../../utils/formatDate";
import "./CurrentWeather.css";

export default function CurrentWeather({ city, current, todayHigh, todayLow }) {
  const { label, icon } = getWeatherInfo(current.weather_code);
  const isDay = current.is_day === 1;

  return (
    <section className={`current-weather ${isDay ? "is-day" : "is-night"}`}>
      <div className="current-weather__top">
        <div>
          <p className="current-weather__location">
            {city.name}
            {city.admin1 ? `, ${city.admin1}` : ""}
            {city.country ? ` — ${city.country}` : ""}
          </p>
          <p className="current-weather__date">{formatFullDate()}</p>
        </div>
        <WeatherIcon type={icon} isDay={isDay} size={44} />
      </div>

      <div className="current-weather__temp">
        <span className="current-weather__temp-value">
          {Math.round(current.temperature_2m)}
        </span>
        <span className="current-weather__temp-unit">°C</span>
      </div>

      <p className="current-weather__label">{label}</p>

      <div className="current-weather__minmax">
        <span>
          <span className="dot dot--warm" /> H: {Math.round(todayHigh)}°
        </span>
        <span>
          <span className="dot dot--cool" /> L: {Math.round(todayLow)}°
        </span>
        <span>Feels like {Math.round(current.apparent_temperature)}°</span>
      </div>
    </section>
  );
}
