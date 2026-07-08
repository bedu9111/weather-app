import "./ErrorMessage.css";

export default function ErrorMessage({ message }) {
  return (
    <div className="error-message" role="alert">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <circle cx="12" cy="12" r="9" />
        <line x1="12" y1="8" x2="12" y2="13" />
        <line x1="12" y1="16.5" x2="12" y2="16.5" />
      </svg>
      <span>{message}</span>
    </div>
  );
}
