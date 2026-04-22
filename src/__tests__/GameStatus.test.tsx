import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { GameStatus } from '../components/GameStatus'

describe('GameStatus — win states', () => {
  it('renders "You win!" for winner X', () => {
    render(<GameStatus winner="X" currentPlayer="X" aiThinking={false} />)
    expect(screen.getByText('You win!')).toBeInTheDocument()
    expect(screen.getByText('Impressive.')).toBeInTheDocument()
  })

  it('renders "CPU wins!" for winner O', () => {
    render(<GameStatus winner="O" currentPlayer="X" aiThinking={false} />)
    expect(screen.getByText('CPU wins!')).toBeInTheDocument()
    expect(screen.getByText('Try again.')).toBeInTheDocument()
  })

  it('renders draw message', () => {
    render(<GameStatus winner="draw" currentPlayer="X" aiThinking={false} />)
    expect(screen.getByText("It's a draw.")).toBeInTheDocument()
    expect(screen.getByText('So close.')).toBeInTheDocument()
  })
})

describe('GameStatus — in-progress states', () => {
  it('renders "CPU thinking" when aiThinking is true', () => {
    render(<GameStatus winner={null} currentPlayer="O" aiThinking={true} />)
    expect(screen.getByText(/cpu thinking/i)).toBeInTheDocument()
  })

  it('renders "Your turn" for player X', () => {
    render(<GameStatus winner={null} currentPlayer="X" aiThinking={false} />)
    expect(screen.getByText(/your turn/i)).toBeInTheDocument()
  })

  it('renders "CPU\'s turn" for player O when not thinking', () => {
    render(<GameStatus winner={null} currentPlayer="O" aiThinking={false} />)
    expect(screen.getByText(/cpu's turn/i)).toBeInTheDocument()
  })
})
