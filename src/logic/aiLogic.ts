import type { Board, Player } from '../types'
import { checkWinner, isDraw, getAvailableMoves, applyMove } from './gameLogic'
import { AppError } from '../AppError'

const AI: Player = 'O'
const HUMAN: Player = 'X'

function minimax(board: Board, isMaximizing: boolean, alpha: number, beta: number, depth: number): number {
  const winner = checkWinner(board)
  if (winner === AI) return 10 - depth
  if (winner === HUMAN) return depth - 10
  if (isDraw(board)) return 0

  const moves = getAvailableMoves(board)

  if (isMaximizing) {
    let best = -Infinity
    for (const move of moves) {
      const next = applyMove(board, move, AI)
      const score = minimax(next, false, alpha, beta, depth + 1)
      best = Math.max(best, score)
      alpha = Math.max(alpha, best)
      if (beta <= alpha) break
    }
    return best
  } else {
    let best = Infinity
    for (const move of moves) {
      const next = applyMove(board, move, HUMAN)
      const score = minimax(next, true, alpha, beta, depth + 1)
      best = Math.min(best, score)
      beta = Math.min(beta, best)
      if (beta <= alpha) break
    }
    return best
  }
}

export function getHardMove(board: Board): number {
  const moves = getAvailableMoves(board)
  if (moves.length === 0) throw new AppError('getHardMove called on a full board')
  let bestScore = -Infinity
  let bestMove = moves[0]

  for (const move of moves) {
    const next = applyMove(board, move, AI)
    const score = minimax(next, false, -Infinity, Infinity, 0)
    if (score > bestScore) {
      bestScore = score
      bestMove = move
    }
  }

  return bestMove
}

export function getEasyMove(board: Board): number {
  const moves = getAvailableMoves(board)
  if (moves.length === 0) throw new AppError('getEasyMove called on a full board')
  return moves[Math.floor(Math.random() * moves.length)]
}
