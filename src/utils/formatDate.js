export function formatDayLabel(dateStr, index) {
  if (index === 0) return "Today";
  const date = new Date(dateStr + "T00:00:00");
  return date.toLocaleDateString("en-US", { weekday: "short" });
}

export function formatHourLabel(isoString) {
  const date = new Date(isoString);
  return date.toLocaleTimeString("en-US", {
    hour: "numeric",
    hour12: true
  });
}

export function formatFullDate(date = new Date()) {
  return date.toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric"
  });
}

export function isCurrentHour(isoString) {
  const now = new Date();
  const date = new Date(isoString);
  return (
    now.getDate() === date.getDate() && now.getHours() === date.getHours()
  );
}
