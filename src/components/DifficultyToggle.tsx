import type { Difficulty } from '../types'

interface DifficultyToggleProps {
  difficulty: Difficulty
  onChange: (d: Difficulty) => void
}

export function DifficultyToggle({ difficulty, onChange }: DifficultyToggleProps) {
  return (
    <div
      role="group"
      aria-label="Difficulty"
      className="flex rounded-xl border dark:border-white/10 border-slate-300 dark:bg-white/[0.03] bg-slate-100 p-1 gap-1 font-mono text-xs tracking-widest uppercase"
    >
      {(['easy', 'hard'] as Difficulty[]).map((d) => (
        <button
          key={d}
          onClick={() => onChange(d)}
          aria-pressed={difficulty === d}
          className={[
            'px-4 py-1.5 rounded-lg transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400',
            difficulty === d
              ? d === 'easy'
                ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                : 'bg-rose-500/20 text-rose-400 border border-rose-500/30'
              : 'dark:text-white/30 text-slate-400 dark:hover:text-white/60 hover:text-slate-600 border border-transparent',
          ].join(' ')}
        >
          {d}
        </button>
      ))}
    </div>
  )
}
