import { useState } from "react";
import "./SearchBar.css";

export default function SearchBar({ onSearch, onUseLocation, isLoading }) {
  const [query, setQuery] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    onSearch(query);
  }

  return (
    <form className="search-bar" onSubmit={handleSubmit}>
      <svg
        className="search-bar__icon"
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
      >
        <circle cx="11" cy="11" r="7" />
        <line x1="21" y1="21" x2="16.2" y2="16.2" />
      </svg>
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search for a city..."
        aria-label="Search for a city"
      />
      <button
        type="button"
        className="search-bar__location"
        onClick={onUseLocation}
        disabled={isLoading}
        title="Use my current location"
        aria-label="Use my current location"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <circle cx="12" cy="12" r="3" />
          <path d="M12 2v3M12 19v3M22 12h-3M5 12H2" />
        </svg>
      </button>
      <button type="submit" className="search-bar__submit" disabled={isLoading}>
        Search
      </button>
    </form>
  );
}
