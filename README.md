# Weather App (React + Vite)

A simple, fully responsive weather app built with **React only** (no UI
libraries, no CSS frameworks). It uses **Open-Meteo**, a free weather API
that needs **no API key**, so it runs immediately after `npm install`.

## Features

- Search any city worldwide, or use your current location (geolocation)
- Current conditions: temperature, "feels like", humidity, wind
- 24-hour hourly forecast (horizontal scroll)
- 7-day forecast with min/max range bars
- Loading and error states
- Fully responsive, mobile-first layout

## Getting started

```bash
npm install
npm run dev
```

Then open the URL Vite prints (usually `http://localhost:5173`).

To build for production:

```bash
npm run build
npm run preview
```

## Folder structure

```
weather-app/
├── index.html                 # HTML entry point (Vite loads main.jsx from here)
├── package.json
├── vite.config.js
├── src/
│   ├── main.jsx                # React root render
│   ├── App.jsx                 # Top-level layout, wires hook + components
│   ├── App.css
│   ├── index.css               # Global reset + design tokens (CSS variables)
│   ├── api/
│   │   └── weatherApi.js       # fetch calls to Open-Meteo (geocoding + forecast)
│   ├── hooks/
│   │   └── useWeather.js       # All state logic: loading, error, search, geolocation
│   ├── utils/
│   │   ├── weatherCodes.js     # Maps Open-Meteo weather codes -> label/icon
│   │   └── formatDate.js       # Date/time formatting helpers
│   └── components/
│       ├── SearchBar/
│       ├── CurrentWeather/     # Hero block: big temperature, condition
│       ├── HourlyForecast/     # Horizontal scrolling 24h strip
│       ├── ForecastList/       # Wraps the 7-day list
│       ├── ForecastCard/       # One row inside ForecastList
│       ├── WeatherDetails/     # Humidity / wind / feels-like tiles
│       ├── WeatherIcon/        # Shared inline SVG icon set
│       ├── Loader/
│       └── ErrorMessage/
```

Each component folder holds its own `ComponentName.jsx` and
`ComponentName.css`, so styles stay scoped to the component they belong to
instead of one giant stylesheet.

## Why Open-Meteo

Most weather API tutorials use OpenWeatherMap, which requires signing up
for a key and can take a while to activate on the free tier. Open-Meteo
is free, requires no key, and is well suited for a client-only React app
like this one. If you'd rather use OpenWeatherMap, you only need to change
`src/api/weatherApi.js` — the rest of the app (components, hook) doesn't
need to know which API is behind it.

## Notes

- Default city on first load is Kathmandu — change `DEFAULT_CITY` in
  `src/hooks/useWeather.js` if you want a different default.
- Colors and fonts are defined as CSS variables in `src/index.css`, so
  re-theming the app means editing one file.
