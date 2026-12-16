import { useMode } from '../lib/mode';

/**
 * Developer-mode switch. The knob/track position comes from CSS on html.dev
 * (index.css), so it is right on first paint; React only keeps aria in sync.
 */
export default function ModeToggle({ look = 'normal', className = '' }: { look?: 'normal' | 'dev'; className?: string }) {
  const [mode, setMode] = useMode();
  const on = mode === 'dev';
  const base =
    look === 'dev'
      ? 'font-mono text-xs border-slate-300 text-slate-700 hover:border-slate-400 dark:border-slate-700 dark:text-slate-200 dark:hover:border-emerald-500/60'
      : 'font-body text-sm font-medium border-slate-200 text-slate-700 hover:border-slate-300 dark:border-slate-700 dark:text-slate-200 dark:hover:border-slate-500';

  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      aria-label="Developer mode"
      title={on ? 'Switch to the simple view' : 'Switch to developer mode'}
      onClick={() => setMode(on ? 'normal' : 'dev')}
      className={`inline-flex items-center gap-2.5 min-h-[44px] px-3.5 rounded-full border transition-colors ${base} ${className}`}
    >
      <span
        aria-hidden="true"
        className={`font-mono font-semibold ${look === 'dev' ? 'text-emerald-600 dark:text-emerald-400' : 'text-accent dark:text-accent-light'}`}
      >
        &lt;/&gt;
      </span>
      <span className="hidden sm:inline">{look === 'dev' ? 'dev mode' : 'Developer mode'}</span>
      <span aria-hidden="true" className="mode-track relative inline-block w-[34px] h-5 rounded-full transition-colors">
        <span className="mode-knob absolute top-0.5 left-0.5 w-4 h-4 rounded-full bg-white shadow-sm transition-transform" />
      </span>
    </button>
  );
}
