/** "2026-12-22" → "December 2026", for the line that says when a ledger was last reviewed */
export const monthYear = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-GB', { month: 'long', year: 'numeric', timeZone: 'UTC' });
