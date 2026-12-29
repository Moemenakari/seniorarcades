/**
 * Display helpers for the spec fields typed in the admin panel.
 *
 * The admin fields are free text, so the same thing arrives written several
 * ways ("0,15amp", "0.15", "0,3 amp", "1 m³"). These helpers only change how a
 * value is shown, never the value itself, so a visitor sees one format.
 */

/** Floor space a machine takes. Stored as "1 m³", but it is floor area. */
export function formatSpace(value?: string | null): string {
  const v = (value || '').trim();
  if (!v) return 'Ask us';
  return v.replace(/m\s*[³3]/gi, 'm²');
}

/** Current a machine draws, shown as "0.15 A". Text such as "Ask us" passes through. */
export function formatPower(value?: string | null, needsElectricity = true): string {
  if (!needsElectricity) return 'No power needed';
  const v = (value || '').trim();
  if (!v) return 'Ask us';
  const match = v.match(/^(\d+(?:[.,]\d+)?)\s*(?:a|amp|amps)?$/i);
  if (!match) return v;
  return `${match[1].replace(',', '.')} A`;
}

/** The badge set in the admin panel, or null when it is unset or "None". */
export function cleanBadge(value?: string | null): string | null {
  const v = (value || '').trim();
  if (!v || v.toLowerCase() === 'none') return null;
  return v;
}
