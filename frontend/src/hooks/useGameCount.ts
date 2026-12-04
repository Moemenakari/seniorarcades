import { useEffect, useState } from 'react';
import { API_BASE_URL } from '../config';

/**
 * How many games are in the catalog, read from the API so every
 * "N games" figure on the site follows the admin's catalog instead of a
 * hard-coded number. One request is shared by every component on the page
 * (and the API answer itself is cached by the CDN).
 */
let pending: Promise<number | null> | null = null;
let known: number | null = null;

function loadCount(): Promise<number | null> {
  if (!pending) {
    pending = fetch(`${API_BASE_URL}/products/featured`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        const total = Number(data?.total);
        known = Number.isFinite(total) && total > 0 ? total : null;
        return known;
      })
      .catch(() => {
        pending = null; // let a later mount try again
        return null;
      });
  }
  return pending;
}

/** Number of games, or null while loading / if the API is unreachable. */
export function useGameCount(): number | null {
  const [count, setCount] = useState<number | null>(known);
  useEffect(() => {
    let alive = true;
    loadCount().then((n) => { if (alive) setCount(n); });
    return () => { alive = false; };
  }, []);
  return count;
}

/** "10 arcade games" when the count is known, a number-free phrase otherwise. */
export function gamesPhrase(count: number | null, noun = 'games'): string {
  return count ? `${count} ${noun}` : noun;
}
