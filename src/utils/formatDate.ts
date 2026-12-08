/**
 * Formats an ISO date string into Indonesian short display format (e.g. "20 Jan 2027").
 * Returns the original string if parsing fails.
 */
export function formatShortDateId(isoDate: string): string {
  const parsed = new Date(isoDate);
  if (Number.isNaN(parsed.getTime())) {
    return isoDate;
  }

  return new Intl.DateTimeFormat('id-ID', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(parsed);
}
