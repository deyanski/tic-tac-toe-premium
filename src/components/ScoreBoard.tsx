import type { Player } from '../types'

interface ScoreBoardProps {
  scores: Record<Player, number>
}

export function ScoreBoard({ scores }: ScoreBoardProps) {
  return (
    <div className="flex items-center gap-4 font-mono">
      <div className="flex flex-col items-center gap-1 px-6 py-3 rounded-xl border border-cyan-400/20 dark:bg-cyan-400/5 bg-cyan-50">
        <span className="text-xs tracking-widest uppercase dark:text-white/40 text-slate-400">You</span>
        <span className="text-3xl font-bold text-cyan-400 drop-shadow-[0_0_8px_rgba(34,211,238,0.6)]">
          {scores.X}
        </span>
      </div>

      <div className="flex flex-col items-center gap-1 px-3">
        <span className="dark:text-white/20 text-slate-400 text-sm">vs</span>
      </div>

      <div className="flex flex-col items-center gap-1 px-6 py-3 rounded-xl border border-violet-400/20 dark:bg-violet-400/5 bg-violet-50">
        <span className="text-xs tracking-widest uppercase dark:text-white/40 text-slate-400">CPU</span>
        <span className="text-3xl font-bold text-violet-400 drop-shadow-[0_0_8px_rgba(167,139,250,0.6)]">
          {scores.O}
        </span>
      </div>
    </div>
  )
}
