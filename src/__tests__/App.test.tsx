import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, fireEvent, act } from '@testing-library/react'
import { App } from '../App'

// Freeze Math.random so easy mode is deterministic in tests
const originalRandom = Math.random

beforeEach(() => {
  Math.random = originalRandom
  vi.useFakeTimers()
  localStorage.clear()
  document.documentElement.classList.add('dark')
})

afterEach(() => {
  vi.useRealTimers()
  vi.restoreAllMocks()
})

describe('App — initial render', () => {
  it('renders the board with 9 empty cells', () => {
    render(<App />)
    const cells = screen.getAllByRole('button', { name: /cell/i })
    expect(cells).toHaveLength(9)
  })

  it('shows "Your turn" status initially', () => {
    render(<App />)
    expect(screen.getByText(/your turn/i)).toBeInTheDocument()
  })

  it('shows scoreboard with 0-0', () => {
    render(<App />)
    const scores = screen.getAllByText('0')
    expect(scores.length).toBeGreaterThanOrEqual(2)
  })
})

describe('App — cell interaction', () => {
  it('renders X after clicking a cell', async () => {
    render(<App />)
    const cells = screen.getAllByRole('button', { name: /cell/i })
    fireEvent.click(cells[0])
    expect(screen.getByText('X')).toBeInTheDocument()
  })

  it('disables a clicked cell after move', async () => {
    render(<App />)
    const cells = screen.getAllByRole('button', { name: /cell/i })
    fireEvent.click(cells[0])
    expect(cells[0]).toBeDisabled()
  })

  it('renders O after AI responds (hard mode)', async () => {
    render(<App />)
    const cells = screen.getAllByRole('button', { name: /cell/i })
    fireEvent.click(cells[0])

    await act(async () => {
      vi.advanceTimersByTime(500)
    })

    expect(screen.getByText('O')).toBeInTheDocument()
  })

  it('does not allow clicking the same cell twice', () => {
    render(<App />)
    const cells = screen.getAllByRole('button', { name: /cell/i })
    fireEvent.click(cells[0])
    fireEvent.click(cells[0])
    // Only one X should be rendered
    expect(screen.getAllByText('X')).toHaveLength(1)
  })
})

describe('App — reset', () => {
  it('clears the board after reset', async () => {
    render(<App />)
    const cells = screen.getAllByRole('button', { name: /cell/i })
    fireEvent.click(cells[0])

    await act(async () => {
      vi.advanceTimersByTime(500)
    })

    fireEvent.click(screen.getByRole('button', { name: /reset/i }))

    // All cells should be empty (aria-label "Cell N" without player suffix)
    const resetCells = screen.getAllByRole('button', { name: /^cell \d+$/i })
    expect(resetCells).toHaveLength(9)
  })
})

describe('App — difficulty toggle', () => {
  it('switches to easy mode when clicking Easy', () => {
    render(<App />)
    const easyBtn = screen.getByRole('button', { name: /easy/i })
    fireEvent.click(easyBtn)
    expect(easyBtn).toHaveAttribute('aria-pressed', 'true')
  })

  it('resets board when difficulty changes', async () => {
    render(<App />)
    const cells = screen.getAllByRole('button', { name: /cell/i })
    fireEvent.click(cells[0])

    await act(async () => {
      vi.advanceTimersByTime(500)
    })

    fireEvent.click(screen.getByRole('button', { name: /easy/i }))

    // All cells should be empty after difficulty change resets the board
    const resetCells = screen.getAllByRole('button', { name: /^cell \d+$/i })
    expect(resetCells).toHaveLength(9)
  })
})

describe('App — theme toggle', () => {
  it('removes dark class from <html> when toggling to light', () => {
    render(<App />)
    const themeBtn = screen.getByRole('button', { name: /switch to light mode/i })
    fireEvent.click(themeBtn)
    expect(document.documentElement.classList.contains('dark')).toBe(false)
  })

  it('adds dark class back when toggling to dark', () => {
    document.documentElement.classList.remove('dark')
    localStorage.setItem('theme', 'light')
    render(<App />)
    const themeBtn = screen.getByRole('button', { name: /switch to dark mode/i })
    fireEvent.click(themeBtn)
    expect(document.documentElement.classList.contains('dark')).toBe(true)
  })
})

describe('App — win scenario', () => {
  it('shows "You win!" when human wins', async () => {
    // Use easy mode with a predictable AI that always picks the last cell
    const aiModule = await import('../logic/aiLogic')
    vi.spyOn(aiModule, 'getEasyMove')
      .mockReturnValueOnce(8) // after human plays 0
      .mockReturnValueOnce(6) // after human plays 1
      // human plays 2 → wins; no AI call needed

    render(<App />)
    fireEvent.click(screen.getByRole('button', { name: /easy/i }))

    const getCells = () => screen.getAllByRole('button', { name: /cell/i })

    // Human: 0
    fireEvent.click(getCells()[0])
    await act(async () => { vi.advanceTimersByTime(500) })

    // Human: 1
    fireEvent.click(getCells()[1])
    await act(async () => { vi.advanceTimersByTime(500) })

    // Human: 2 → wins row [0,1,2] — no AI response needed
    fireEvent.click(getCells()[2])
    await act(async () => {})

    expect(screen.getByText(/you win/i)).toBeInTheDocument()
  })
})
