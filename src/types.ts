export type Player = 'X' | 'O'
export type Cell = Player | null
export type Board = [Cell, Cell, Cell, Cell, Cell, Cell, Cell, Cell, Cell]
export type Difficulty = 'easy' | 'hard'

export interface GameState {
  board: Board
  currentPlayer: Player
  winner: Player | 'draw' | null
  scores: Record<Player, number>
  difficulty: Difficulty
}
