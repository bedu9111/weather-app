import { useCallback, useEffect, useState } from "react";
import { getForecast, searchCity } from "../api/weatherApi";

const DEFAULT_CITY = {
  name: "Kathmandu",
  country: "Nepal",
  admin1: "",
  latitude: 27.7172,
  longitude: 85.324
};

export function useWeather() {
  const [city, setCity] = useState(DEFAULT_CITY);
  const [forecast, setForecast] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadForecast = useCallback(async (place) => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await getForecast(place.latitude, place.longitude);
      setForecast(data);
      setCity(place);
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setIsLoading(false);
    }
  }, []);

  const searchAndLoad = useCallback(
    async (query) => {
      if (!query.trim()) return;
      setIsLoading(true);
      setError(null);
      try {
        const results = await searchCity(query);
        if (results.length === 0) {
          setError(`No results for "${query}". Try a different spelling.`);
          setIsLoading(false);
          return;
        }
        await loadForecast(results[0]);
      } catch (err) {
        setError(err.message || "Something went wrong.");
        setIsLoading(false);
      }
    },
    [loadForecast]
  );

  const useMyLocation = useCallback(() => {
    if (!navigator.geolocation) {
      setError("Location access is not supported by this browser.");
      return;
    }
    setIsLoading(true);
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        await loadForecast({
          name: "My Location",
          country: "",
          admin1: "",
          latitude: position.coords.latitude,
          longitude: position.coords.longitude
        });
      },
      () => {
        setError("Location access was denied.");
        setIsLoading(false);
      }
    );
  }, [loadForecast]);

  useEffect(() => {
    loadForecast(DEFAULT_CITY);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return {
    city,
    forecast,
    isLoading,
    error,
    searchAndLoad,
    useMyLocation
  };
}
