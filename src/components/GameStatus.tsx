import type { Player } from '../types'

interface GameStatusProps {
  winner: Player | 'draw' | null
  currentPlayer: Player
  aiThinking: boolean
}

const STATUS_MAP = {
  X: {
    text: 'You win!',
    sub: 'Impressive.',
    color: 'text-cyan-400',
    glow: 'shadow-[0_0_32px_rgba(34,211,238,0.4)]',
  },
  O: {
    text: 'CPU wins!',
    sub: 'Try again.',
    color: 'text-violet-400',
    glow: 'shadow-[0_0_32px_rgba(167,139,250,0.4)]',
  },
  draw: {
    text: "It's a draw.",
    sub: 'So close.',
    color: 'text-amber-400',
    glow: 'shadow-[0_0_32px_rgba(251,191,36,0.4)]',
  },
}

export function GameStatus({ winner, currentPlayer, aiThinking }: GameStatusProps) {
  if (winner) {
    const { text, sub, color, glow } = STATUS_MAP[winner]
    return (
      <div className={`text-center animate-fade-in px-6 py-3 rounded-2xl border dark:border-white/10 border-slate-200 dark:bg-white/5 bg-white/80 ${glow}`}>
        <p className={`font-display text-3xl font-bold tracking-widest uppercase ${color}`}>{text}</p>
        <p className="text-sm dark:text-white/50 text-slate-500 mt-1 font-mono tracking-wide">{sub}</p>
      </div>
    )
  }

  return (
    <div className="text-center animate-fade-in px-6 py-3 rounded-2xl border dark:border-white/10 border-slate-200 dark:bg-white/5 bg-white/80">
      {aiThinking ? (
        <div className="flex items-center justify-center gap-2">
          <span className="dark:text-white/70 text-slate-500 font-mono text-sm tracking-widest uppercase">CPU thinking</span>
          <span className="flex gap-1">
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                className="inline-block h-1.5 w-1.5 rounded-full bg-violet-400 animate-bounce"
                style={{ animationDelay: `${i * 0.15}s` }}
              />
            ))}
          </span>
        </div>
      ) : (
        <p className="font-mono text-sm tracking-widest uppercase dark:text-white/70 text-slate-500">
          {currentPlayer === 'X' ? (
            <span>
              Your turn —{' '}
              <span className="text-cyan-400 font-bold">X</span>
            </span>
          ) : (
            <span>
              CPU's turn —{' '}
              <span className="text-violet-400 font-bold">O</span>
            </span>
          )}
        </p>
      )}
    </div>
  )
}
