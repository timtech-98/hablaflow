const HOUR = 3_600_000;
const DAY = 24 * HOUR;

/**
 * German phrase for when the next review item becomes due,
 * shaped to follow „Die nächste ist … fällig.“
 */
export function formatNextDue(
  due: number,
  now: number,
  timeZone?: string,
): string {
  const diff = due - now;
  if (diff <= HOUR) return "in weniger als einer Stunde";
  if (diff < DAY) {
    const hours = Math.round(diff / HOUR);
    return hours === 1 ? "in etwa einer Stunde" : `in etwa ${hours} Stunden`;
  }
  const date = new Intl.DateTimeFormat("de-DE", {
    weekday: "long",
    day: "numeric",
    month: "long",
    timeZone,
  }).format(due);
  return `am ${date}`;
}
