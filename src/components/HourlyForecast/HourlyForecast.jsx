import WeatherIcon from "../WeatherIcon/WeatherIcon";
import { getWeatherInfo } from "../../utils/weatherCodes";
import { formatHourLabel, isCurrentHour } from "../../utils/formatDate";
import "./HourlyForecast.css";

export default function HourlyForecast({ hourly, isDayNow }) {
  // Show the next 24 hours starting from the current hour.
  const now = new Date();
  const startIndex = hourly.time.findIndex((t) => new Date(t) >= now);
  const sliceStart = startIndex === -1 ? 0 : startIndex;
  const hours = hourly.time.slice(sliceStart, sliceStart + 24);

  return (
    <section className="hourly">
      <h2 className="hourly__title">Hourly forecast</h2>
      <div className="hourly__scroller">
        {hours.map((time, i) => {
          const index = sliceStart + i;
          const { icon } = getWeatherInfo(hourly.weather_code[index]);
          const temp = Math.round(hourly.temperature_2m[index]);
          const pop = hourly.precipitation_probability[index];
          const current = isCurrentHour(time);

          return (
            <div key={time} className={`hourly__item ${current ? "is-now" : ""}`}>
              <span className="hourly__time">{current ? "Now" : formatHourLabel(time)}</span>
              <WeatherIcon type={icon} isDay={isDayNow} size={22} />
              <span className="hourly__temp">{temp}°</span>
              {pop > 0 && <span className="hourly__pop">{pop}%</span>}
            </div>
          );
        })}
      </div>
    </section>
  );
}
