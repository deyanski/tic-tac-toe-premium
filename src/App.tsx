import { Board } from './components/Board'
import { GameStatus } from './components/GameStatus'
import { ScoreBoard } from './components/ScoreBoard'
import { ThemeToggle } from './components/ThemeToggle'
import { DifficultyToggle } from './components/DifficultyToggle'
import { useGame } from './hooks/useGame'
import { useTheme } from './hooks/useTheme'

export function App() {
  const { board, currentPlayer, winner, scores, difficulty, aiThinking, handleCellClick, resetGame, changeDifficulty } =
    useGame()
  const { dark, toggleTheme } = useTheme()

  return (
    <div
      className={[
        'min-h-dvh w-full flex flex-col items-center justify-center',
        'px-4 py-10 transition-colors duration-500',
        dark ? 'bg-[#080b12] text-white' : 'bg-slate-200 text-slate-800',
      ].join(' ')}
    >
      {/* Ambient glow layers */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden" aria-hidden>
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 h-96 w-96 rounded-full bg-cyan-500/5 blur-3xl dark:bg-cyan-500/15" />
        <div className="absolute bottom-0 left-1/4 h-64 w-64 rounded-full bg-violet-600/5 blur-3xl dark:bg-violet-600/15" />
      </div>

      {/* Header */}
      <header className="relative z-10 flex w-full max-w-sm items-center justify-between mb-8">
        <div>
          <h1 className="font-display text-2xl font-bold tracking-[0.2em] uppercase dark:text-white text-slate-900">
            Tic<span className="text-cyan-400">·</span>Tac<span className="text-violet-400">·</span>Toe
          </h1>
          <p className="font-mono text-xs tracking-widest uppercase dark:text-white/30 text-slate-400 mt-0.5">
            Premium Edition
          </p>
        </div>
        <ThemeToggle dark={dark} onToggle={toggleTheme} />
      </header>

      {/* Main */}
      <main className="relative z-10 flex flex-col items-center gap-6">
        <ScoreBoard scores={scores} />

        <DifficultyToggle difficulty={difficulty} onChange={changeDifficulty} />

        <GameStatus winner={winner} currentPlayer={currentPlayer} aiThinking={aiThinking} />

        <Board board={board} onCellClick={handleCellClick} disabled={winner !== null || aiThinking} />

        <button
          onClick={resetGame}
          className={[
            'mt-2 px-8 py-2.5 rounded-xl font-mono text-sm tracking-widest uppercase',
            'border dark:border-white/10 border-slate-300 dark:bg-white/5 bg-slate-100 dark:text-white/60 text-slate-500',
            'dark:hover:bg-white/10 hover:bg-white hover:dark:text-white hover:text-slate-800',
            'transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400',
          ].join(' ')}
        >
          Reset
        </button>
      </main>

      {/* Footer */}
      <footer className="relative z-10 mt-12 font-mono text-xs tracking-widest uppercase dark:text-white/20 text-slate-400">
        You are X &nbsp;·&nbsp; CPU is O
      </footer>
    </div>
  )
}
