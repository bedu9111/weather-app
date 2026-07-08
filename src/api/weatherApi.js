/**
 * Open-Meteo is a free weather API that does not require an API key,
 * which keeps this project simple to run out of the box.
 * Docs: https://open-meteo.com/
 */

const GEOCODE_URL = "https://geocoding-api.open-meteo.com/v1/search";
const FORECAST_URL = "https://api.open-meteo.com/v1/forecast";

/**
 * Turns a city name typed by the user into coordinates.
 * Returns null if no match was found.
 */
export async function searchCity(query) {
  const url = `${GEOCODE_URL}?name=${encodeURIComponent(query)}&count=5&language=en&format=json`;
  const res = await fetch(url);

  if (!res.ok) {
    throw new Error("Could not reach the location service.");
  }

  const data = await res.json();

  if (!data.results || data.results.length === 0) {
    return [];
  }

  return data.results.map((place) => ({
    id: place.id,
    name: place.name,
    country: place.country,
    admin1: place.admin1 ?? "",
    latitude: place.latitude,
    longitude: place.longitude
  }));
}

/**
 * Fetches current conditions + hourly + 7-day daily forecast
 * for a given latitude/longitude pair.
 */
export async function getForecast(latitude, longitude) {
  const params = new URLSearchParams({
    latitude,
    longitude,
    current:
      "temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m,is_day",
    hourly: "temperature_2m,weather_code,precipitation_probability",
    daily: "weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max",
    timezone: "auto",
    forecast_days: "7"
  });

  const res = await fetch(`${FORECAST_URL}?${params.toString()}`);

  if (!res.ok) {
    throw new Error("Could not fetch the forecast right now.");
  }

  return res.json();
}
