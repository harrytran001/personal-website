import { useCallback, useEffect, useState } from 'react';

export type Theme = 'light' | 'dark';

const STORAGE_KEY = 'ht-theme';
const ANIMATION_MS = 380;

function readInitialTheme(): Theme {
  if (typeof document === 'undefined') return 'light';
  // The blocking script in index.html has already applied `data-theme` if
  // appropriate — trust the DOM as the source of truth so SSR/CSR agree.
  return document.documentElement.getAttribute('data-theme') === 'dark'
    ? 'dark'
    : 'light';
}

/**
 * Persisted, OS-aware theme state.
 *
 * - Sync-initialised from the DOM so we never re-flash after hydration.
 * - Writes to <html data-theme> and `localStorage`.
 * - Adds `html.theme-animating` briefly so CSS can crossfade colours.
 */
export function useTheme() {
  const [theme, setTheme] = useState<Theme>(readInitialTheme);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.setAttribute('data-theme', 'dark');
    } else {
      root.removeAttribute('data-theme');
    }
    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      /* private mode — ignore */
    }
  }, [theme]);

  const toggle = useCallback(() => {
    document.documentElement.classList.add('theme-animating');
    setTheme((t) => (t === 'dark' ? 'light' : 'dark'));
    window.setTimeout(() => {
      document.documentElement.classList.remove('theme-animating');
    }, ANIMATION_MS);
  }, []);

  return { theme, toggle };
}
