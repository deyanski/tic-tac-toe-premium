import { useCallback, useState } from 'react'
import type { Board, Difficulty, Player } from '../types'
import { checkWinner, isDraw } from '../logic/gameLogic'
import { getEasyMove, getHardMove } from '../logic/aiLogic'

const EMPTY_BOARD: Board = [null, null, null, null, null, null, null, null, null]

export function useGame() {
  const [board, setBoard] = useState<Board>([...EMPTY_BOARD])
  const [currentPlayer, setCurrentPlayer] = useState<Player>('X')
  const [winner, setWinner] = useState<Player | 'draw' | null>(null)
  const [scores, setScores] = useState<Record<Player, number>>({ X: 0, O: 0 })
  const [difficulty, setDifficulty] = useState<Difficulty>('hard')
  const [aiThinking, setAiThinking] = useState(false)

  const handleCellClick = useCallback(
    (index: number) => {
      if (board[index] !== null || winner !== null || currentPlayer !== 'X' || aiThinking) return

      const newBoard = [...board] as Board
      newBoard[index] = 'X'

      const win = checkWinner(newBoard)
      const draw = isDraw(newBoard)

      if (win) {
        setBoard(newBoard)
        setWinner(win)
        setScores((s) => ({ ...s, [win]: s[win] + 1 }))
        return
      }

      if (draw) {
        setBoard(newBoard)
        setWinner('draw')
        return
      }

      setBoard(newBoard)
      setCurrentPlayer('O')
      setAiThinking(true)

      setTimeout(() => {
        const aiMove = difficulty === 'hard' ? getHardMove(newBoard) : getEasyMove(newBoard)
        const aiBoard = [...newBoard] as Board
        aiBoard[aiMove] = 'O'

        const aiWin = checkWinner(aiBoard)
        const aiDraw = isDraw(aiBoard)

        setBoard(aiBoard)
        setAiThinking(false)

        if (aiWin) {
          setWinner(aiWin)
          setScores((s) => ({ ...s, [aiWin]: s[aiWin] + 1 }))
        } else if (aiDraw) {
          setWinner('draw')
        } else {
          setCurrentPlayer('X')
        }
      }, 400)
    },
    [board, winner, currentPlayer, aiThinking, difficulty]
  )

  const resetGame = useCallback(() => {
    setBoard([...EMPTY_BOARD])
    setCurrentPlayer('X')
    setWinner(null)
    setAiThinking(false)
  }, [])

  const changeDifficulty = useCallback((d: Difficulty) => {
    setDifficulty(d)
    setBoard([...EMPTY_BOARD])
    setCurrentPlayer('X')
    setWinner(null)
    setAiThinking(false)
  }, [])

  return {
    board,
    currentPlayer,
    winner,
    scores,
    difficulty,
    aiThinking,
    handleCellClick,
    resetGame,
    changeDifficulty,
  }
}
