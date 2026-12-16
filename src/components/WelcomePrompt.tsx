import { useEffect, useRef, useState } from 'react';
import { hasChosenMode, setMode, type Mode } from '../lib/mode';

/**
 * First-visit question: "Are you a developer?". Shown once; any answer (or
 * closing it) is remembered, and the </> switch changes it later.
 */
export default function WelcomePrompt() {
  const [open, setOpen] = useState(false);
  const firstButton = useRef<HTMLButtonElement | null>(null);
  const returnFocus = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (hasChosenMode()) return;
    returnFocus.current = document.activeElement as HTMLElement | null;
    setOpen(true);
  }, []);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    firstButton.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') choose('normal');
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  function choose(mode: Mode) {
    setMode(mode);
    setOpen(false);
    returnFocus.current?.focus?.();
  }

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/55 backdrop-blur-[2px] motion-safe:animate-fade-in">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="welcome-title"
        aria-describedby="welcome-desc"
        className="relative w-full max-w-[600px] rounded-3xl bg-white dark:bg-slate-900 p-7 sm:p-11 shadow-2xl font-body text-slate-900 dark:text-slate-100"
        onKeyDown={(e) => {
          // Keep Tab inside the dialog.
          if (e.key !== 'Tab') return;
          const nodes = Array.from(e.currentTarget.querySelectorAll<HTMLElement>('button'));
          const first = nodes[0];
          const last = nodes[nodes.length - 1];
          if (e.shiftKey && document.activeElement === first) {
            e.preventDefault();
            last.focus();
          } else if (!e.shiftKey && document.activeElement === last) {
            e.preventDefault();
            first.focus();
          }
        }}
      >
        <button
          type="button"
          onClick={() => choose('normal')}
          aria-label="Close and use the simple view"
          className="absolute top-3 right-3 w-11 h-11 rounded-full flex items-center justify-center text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
        >
          <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <path d="M18 6 6 18M6 6l12 12" />
          </svg>
        </button>

        <p className="text-[15px] font-semibold text-accent dark:text-accent-light mb-3">Welcome! One quick question</p>
        <h2 id="welcome-title" className="font-display text-3xl sm:text-[40px] font-bold leading-tight tracking-tight mb-4">
          Are you a developer?
        </h2>
        <p id="welcome-desc" className="text-[17px] leading-relaxed text-slate-600 dark:text-slate-300 mb-8">
          This site has two looks. Developers get a terminal-style version with commands and a few easter eggs.
          Everyone else gets a clean, simple one. The content is the same either way.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mb-6">
          <button
            ref={firstButton}
            type="button"
            onClick={() => choose('dev')}
            className="flex flex-col items-start gap-2.5 text-left p-5 rounded-2xl bg-night text-slate-200 min-h-[150px] hover:ring-2 hover:ring-emerald-400 focus-visible:ring-2 focus-visible:ring-emerald-400 outline-none transition"
          >
            <span className="font-mono text-[15px] text-emerald-400">$ ./yes</span>
            <span className="font-display text-xl font-semibold text-white">Yes, I'm a developer</span>
            <span className="text-sm text-slate-300">Show me the terminal</span>
          </button>
          <button
            type="button"
            onClick={() => choose('normal')}
            className="flex flex-col items-start gap-2.5 text-left p-5 rounded-2xl border-2 border-accent dark:border-accent-light bg-white dark:bg-slate-900 min-h-[150px] hover:bg-accent-soft dark:hover:bg-accent/15 focus-visible:ring-2 focus-visible:ring-accent outline-none transition"
          >
            <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" className="stroke-accent dark:stroke-accent-light" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 19.5V5a2 2 0 0 1 2-2h14v16H6a2 2 0 0 0-2 2z" />
              <path d="M8 7h8M8 11h6" />
            </svg>
            <span className="font-display text-xl font-semibold">No, keep it simple</span>
            <span className="text-sm text-slate-600 dark:text-slate-400">Clean and easy to read</span>
          </button>
        </div>

        <p className="text-sm text-slate-500 dark:text-slate-400 flex items-center gap-2">
          <span aria-hidden="true" className="font-mono font-semibold text-accent dark:text-accent-light">&lt;/&gt;</span>
          You can switch any time with the Developer mode button at the top.
        </p>
      </div>
    </div>
  );
}
