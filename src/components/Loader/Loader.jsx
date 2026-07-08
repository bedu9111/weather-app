import "./Loader.css";

export default function Loader() {
  return (
    <div className="loader" role="status" aria-label="Loading forecast">
      <div className="loader__spinner" />
      <p>Fetching the forecast...</p>
    </div>
  );
}
