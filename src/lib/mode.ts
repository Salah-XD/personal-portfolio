// Site mode: "normal" (default, plain-English design) or "dev" (the terminal look).
// Source of truth is the `dev` class on <html>, set before first paint by the inline
// script in Layout.astro. Markup for both modes is rendered and CSS shows one
// (.normal-only / .dev-only in index.css), so nothing flickers on load.
import { useEffect, useState } from 'react';

export type Mode = 'normal' | 'dev';

export const MODE_STORAGE_KEY = 'site-mode';
const EVENT = 'modechange';

export function getMode(): Mode {
  if (typeof document === 'undefined') return 'normal';
  return document.documentElement.classList.contains('dev') ? 'dev' : 'normal';
}

/** True once the visitor has picked a mode (or dismissed the first-visit question). */
export function hasChosenMode(): boolean {
  try {
    const v = localStorage.getItem(MODE_STORAGE_KEY);
    return v === 'dev' || v === 'normal';
  } catch {
    return true; // storage blocked: never nag
  }
}

export function setMode(mode: Mode) {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.classList.toggle('dev', mode === 'dev');
  // Developer mode has always defaulted to dark; only apply that when the
  // visitor never picked a theme themselves.
  try {
    if (mode === 'dev' && !localStorage.getItem('theme')) root.classList.add('dark');
    localStorage.setItem(MODE_STORAGE_KEY, mode);
  } catch {}
  window.dispatchEvent(new CustomEvent<Mode>(EVENT, { detail: mode }));
}

export function isDev(): boolean {
  return getMode() === 'dev';
}

export function useMode(): [Mode, (m: Mode) => void] {
  // SSR has no mode; start from 'normal' and reconcile after mount.
  const [mode, setLocal] = useState<Mode>('normal');

  useEffect(() => {
    setLocal(getMode());
    const onChange = (e: Event) => setLocal((e as CustomEvent<Mode>).detail ?? getMode());
    const onStorage = (e: StorageEvent) => {
      if (e.key !== MODE_STORAGE_KEY) return;
      const next: Mode = e.newValue === 'dev' ? 'dev' : 'normal';
      document.documentElement.classList.toggle('dev', next === 'dev');
      setLocal(next);
    };
    window.addEventListener(EVENT, onChange);
    window.addEventListener('storage', onStorage);
    return () => {
      window.removeEventListener(EVENT, onChange);
      window.removeEventListener('storage', onStorage);
    };
  }, []);

  return [mode, setMode];
}
