import type { Board as BoardType } from '../types'
import { Cell } from './Cell'

interface BoardProps {
  board: BoardType
  onCellClick: (index: number) => void
  disabled: boolean
}

export function Board({ board, onCellClick, disabled }: BoardProps) {
  return (
    <div
      role="grid"
      aria-label="Tic-tac-toe board"
      className="grid grid-cols-3 gap-3 p-4 rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-sm shadow-2xl"
    >
      {board.map((cell, i) => (
        <Cell
          key={i}
          value={cell}
          index={i}
          board={board}
          onClick={onCellClick}
          disabled={disabled}
        />
      ))}
    </div>
  )
}
