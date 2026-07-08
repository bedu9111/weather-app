import ForecastCard from "../ForecastCard/ForecastCard";
import "./ForecastList.css";

export default function ForecastList({ daily }) {
  const rangeMin = Math.min(...daily.temperature_2m_min);
  const rangeMax = Math.max(...daily.temperature_2m_max);

  return (
    <section className="forecast-list">
      <h2 className="forecast-list__title">7-day forecast</h2>
      <div>
        {daily.time.map((date, index) => (
          <ForecastCard
            key={date}
            date={date}
            index={index}
            code={daily.weather_code[index]}
            max={daily.temperature_2m_max[index]}
            min={daily.temperature_2m_min[index]}
            pop={daily.precipitation_probability_max[index]}
            rangeMin={rangeMin}
            rangeMax={rangeMax}
          />
        ))}
      </div>
    </section>
  );
}
