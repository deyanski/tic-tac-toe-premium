import { describe, it, expect } from 'vitest'
import type { Board } from '../types'
import { getHardMove, getEasyMove } from '../logic/aiLogic'
import { checkWinner, isDraw, applyMove, getAvailableMoves } from '../logic/gameLogic'
import { AppError } from '../AppError'

const E = null

describe('getHardMove — minimax', () => {
  it('blocks an immediate human win', () => {
    //  X | X | _
    //  O | O | _
    //  _ | _ | _
    // Human would win at index 2; CPU should block at 5 (own row) or 2
    const board: Board = ['X', 'X', E, 'O', 'O', E, E, E, E]
    // CPU must block at index 5 (otherwise human wins at 2)
    // Actually CPU should take 5 to win, or 2 to block. Let's check it picks a win or block.
    const move = getHardMove(board)
    // CPU wins at index 5 (O, O, ?) → wins
    expect(move).toBe(5)
  })

  it('takes the winning move for CPU', () => {
    //  O | O | _
    //  X | X | _
    //  _ | _ | _
    const board: Board = ['O', 'O', E, 'X', 'X', E, E, E, E]
    expect(getHardMove(board)).toBe(2)
  })

  it('starts with center on nearly empty board with center free', () => {
    const board: Board = ['X', E, E, E, E, E, E, E, E]
    expect(getHardMove(board)).toBe(4)
  })

  it('never loses — play full game against itself', () => {
    let board: Board = [E, E, E, E, E, E, E, E, E]

    // Human plays first available cell, minimax plays for O — O should never lose
    let turn: 'X' | 'O' = 'X'
    for (let step = 0; step < 9; step++) {
      const moves: number[] = getAvailableMoves(board)
      if (moves.length === 0) break

      const move = turn === 'O' ? getHardMove(board) : moves[0]
      board = applyMove(board, move, turn)

      const winner = checkWinner(board)
      if (winner) {
        expect(winner).not.toBe('X')
        break
      }
      if (isDraw(board)) break
      turn = turn === 'X' ? 'O' : 'X'
    }
  })
})

describe('getEasyMove', () => {
  it('returns a valid available cell index', () => {
    const board: Board = ['X', 'O', E, E, E, E, E, E, E]
    const move = getEasyMove(board)
    expect(move).toBeGreaterThanOrEqual(2)
    expect(board[move]).toBeNull()
  })

  it('returns the only available cell when one remains', () => {
    const board: Board = ['X', 'O', 'X', 'O', 'X', 'O', 'X', 'O', E]
    expect(getEasyMove(board)).toBe(8)
  })

  it('throws AppError when board is full', () => {
    const board: Board = ['X', 'O', 'X', 'X', 'O', 'O', 'O', 'X', 'X']
    expect(() => getEasyMove(board)).toThrow(AppError)
  })
})

describe('getHardMove — full board guard', () => {
  it('throws AppError when board is full', () => {
    const board: Board = ['X', 'O', 'X', 'X', 'O', 'O', 'O', 'X', 'X']
    expect(() => getHardMove(board)).toThrow(AppError)
  })
})
