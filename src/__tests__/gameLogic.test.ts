import { describe, it, expect } from 'vitest'
import type { Board } from '../types'
import { checkWinner, isDraw, getAvailableMoves, applyMove, getWinningLine } from '../logic/gameLogic'
import { AppError } from '../AppError'

const E = null

describe('checkWinner', () => {
  it('detects row wins', () => {
    const board: Board = ['X', 'X', 'X', E, E, E, E, E, E]
    expect(checkWinner(board)).toBe('X')
  })

  it('detects column wins', () => {
    const board: Board = ['O', E, E, 'O', E, E, 'O', E, E]
    expect(checkWinner(board)).toBe('O')
  })

  it('detects diagonal win top-left to bottom-right', () => {
    const board: Board = ['X', E, E, E, 'X', E, E, E, 'X']
    expect(checkWinner(board)).toBe('X')
  })

  it('detects diagonal win top-right to bottom-left', () => {
    const board: Board = [E, E, 'O', E, 'O', E, 'O', E, E]
    expect(checkWinner(board)).toBe('O')
  })

  it('returns null when no winner', () => {
    const board: Board = ['X', 'O', 'X', E, E, E, E, E, E]
    expect(checkWinner(board)).toBeNull()
  })

  it('returns null on empty board', () => {
    const board: Board = [E, E, E, E, E, E, E, E, E]
    expect(checkWinner(board)).toBeNull()
  })
})

describe('isDraw', () => {
  it('detects a draw', () => {
    const board: Board = ['X', 'O', 'X', 'X', 'O', 'O', 'O', 'X', 'X']
    expect(isDraw(board)).toBe(true)
  })

  it('is not a draw if board not full', () => {
    const board: Board = ['X', 'O', 'X', E, 'O', 'O', 'O', 'X', 'X']
    expect(isDraw(board)).toBe(false)
  })

  it('is not a draw if there is a winner', () => {
    const board: Board = ['X', 'X', 'X', 'O', 'O', E, E, E, E]
    expect(isDraw(board)).toBe(false)
  })
})

describe('getAvailableMoves', () => {
  it('returns all indices on empty board', () => {
    const board: Board = [E, E, E, E, E, E, E, E, E]
    expect(getAvailableMoves(board)).toEqual([0, 1, 2, 3, 4, 5, 6, 7, 8])
  })

  it('returns only empty cells', () => {
    const board: Board = ['X', E, 'O', E, E, E, E, E, E]
    expect(getAvailableMoves(board)).toEqual([1, 3, 4, 5, 6, 7, 8])
  })

  it('returns empty array when board is full', () => {
    const board: Board = ['X', 'O', 'X', 'X', 'O', 'O', 'O', 'X', 'X']
    expect(getAvailableMoves(board)).toEqual([])
  })
})

describe('applyMove', () => {
  it('places the player at the given index', () => {
    const board: Board = [E, E, E, E, E, E, E, E, E]
    const next = applyMove(board, 4, 'X')
    expect(next[4]).toBe('X')
  })

  it('does not mutate the original board', () => {
    const board: Board = [E, E, E, E, E, E, E, E, E]
    applyMove(board, 4, 'X')
    expect(board[4]).toBeNull()
  })

  it('throws AppError for out-of-range index (negative)', () => {
    const board: Board = [E, E, E, E, E, E, E, E, E]
    expect(() => applyMove(board, -1, 'X')).toThrow(AppError)
  })

  it('throws AppError for out-of-range index (too large)', () => {
    const board: Board = [E, E, E, E, E, E, E, E, E]
    expect(() => applyMove(board, 9, 'X')).toThrow(AppError)
  })
})

describe('getWinningLine', () => {
  it('returns the winning line', () => {
    const board: Board = ['X', 'X', 'X', E, E, E, E, E, E]
    expect(getWinningLine(board)).toEqual([0, 1, 2])
  })

  it('returns null when no winner', () => {
    const board: Board = [E, E, E, E, E, E, E, E, E]
    expect(getWinningLine(board)).toBeNull()
  })
})
