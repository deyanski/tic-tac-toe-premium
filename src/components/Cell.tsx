import type { Cell as CellType } from '../types'
import { getWinningLine } from '../logic/gameLogic'
import type { Board } from '../types'

interface CellProps {
  value: CellType
  index: number
  board: Board
  onClick: (index: number) => void
  disabled: boolean
}

export function Cell({ value, index, board, onClick, disabled }: CellProps) {
  const winLine = getWinningLine(board)
  const isWinningCell = winLine?.includes(index as 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8) ?? false

  return (
    <button
      onClick={() => onClick(index)}
      disabled={disabled || value !== null}
      aria-label={`Cell ${index + 1}${value ? `, ${value}` : ''}`}
      className={[
        'relative flex items-center justify-center',
        'h-24 w-24 sm:h-28 sm:w-28',
        'rounded-2xl border transition-all duration-300',
        'focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400',
        isWinningCell
          ? 'border-cyan-400 bg-cyan-400/10 shadow-[0_0_24px_4px_rgba(34,211,238,0.35)] animate-win-pulse'
          : 'dark:border-white/10 border-slate-300 dark:bg-white/5 bg-slate-50 dark:hover:bg-white/10 hover:bg-white dark:hover:border-white/20 hover:border-slate-400 shadow-sm dark:shadow-none',
        value !== null ? 'cursor-default' : disabled ? 'cursor-not-allowed opacity-60' : 'cursor-pointer',
      ].join(' ')}
    >
      {value && (
        <span
          className={[
            'select-none font-mono text-5xl font-bold leading-none',
            'animate-pop-in',
            value === 'X' ? 'text-cyan-400 drop-shadow-[0_0_8px_rgba(34,211,238,0.8)]' : 'text-violet-400 drop-shadow-[0_0_8px_rgba(167,139,250,0.8)]',
          ].join(' ')}
        >
          {value}
        </span>
      )}
    </button>
  )
}
