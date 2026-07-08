import { useWeather } from "./hooks/useWeather";
import SearchBar from "./components/SearchBar/SearchBar";
import CurrentWeather from "./components/CurrentWeather/CurrentWeather";
import HourlyForecast from "./components/HourlyForecast/HourlyForecast";
import ForecastList from "./components/ForecastList/ForecastList";
import WeatherDetails from "./components/WeatherDetails/WeatherDetails";
import Loader from "./components/Loader/Loader";
import ErrorMessage from "./components/ErrorMessage/ErrorMessage";
import "./App.css";

function App() {
  const { city, forecast, isLoading, error, searchAndLoad, useMyLocation } = useWeather();

  return (
    <div className="app">
      <div className="app__inner">
        <header className="app__header">
          <h1 className="app__brand">Weather</h1>
        </header>

        <SearchBar onSearch={searchAndLoad} onUseLocation={useMyLocation} isLoading={isLoading} />

        {error && <ErrorMessage message={error} />}

        {isLoading && !forecast && <Loader />}

        {forecast && (
          <div className="app__content">
            <CurrentWeather
              city={city}
              current={forecast.current}
              todayHigh={forecast.daily.temperature_2m_max[0]}
              todayLow={forecast.daily.temperature_2m_min[0]}
            />

            <HourlyForecast hourly={forecast.hourly} isDayNow={forecast.current.is_day === 1} />

            <WeatherDetails
              humidity={forecast.current.relative_humidity_2m}
              windSpeed={forecast.current.wind_speed_10m}
              feelsLike={forecast.current.apparent_temperature}
              precipitationChance={forecast.hourly.precipitation_probability[0]}
            />

            <ForecastList daily={forecast.daily} />
          </div>
        )}

        <footer className="app__footer">
          <p>Data from Open-Meteo</p>
        </footer>
      </div>
    </div>
  );
}

export default App;
