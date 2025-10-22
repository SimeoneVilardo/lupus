import { useState, useEffect } from 'react'
import Setup from './components/Setup'
import RoleReveal from './components/RoleReveal'
import NightPhase from './components/NightPhase'
import DayPhase from './components/DayPhase'
import EndGame from './components/EndGame'

const PHASES = {
  SETUP: 'setup',
  ROLE_REVEAL: 'role_reveal',
  NIGHT: 'night',
  DAY: 'day',
  END: 'end'
}

function App() {
  const [gameState, setGameState] = useState(() => {
    const saved = localStorage.getItem('lupus_game')
    return saved ? JSON.parse(saved) : {
      phase: PHASES.SETUP,
      players: [],
      dayNumber: 0,
      nightActions: {},
      history: [],
      winners: null
    }
  })

  useEffect(() => {
    localStorage.setItem('lupus_game', JSON.stringify(gameState))
  }, [gameState])

  const resetGame = () => {
    localStorage.removeItem('lupus_game')
    setGameState({
      phase: PHASES.SETUP,
      players: [],
      dayNumber: 0,
      nightActions: {},
      history: [],
      winners: null
    })
  }

  return (
    <div className="app">
      <header>
        <h1>🐺 Lupus in Fabula 🌙</h1>
      </header>
      
      <main>
        {gameState.phase === PHASES.SETUP && (
          <Setup gameState={gameState} setGameState={setGameState} />
        )}
        
        {gameState.phase === PHASES.ROLE_REVEAL && (
          <RoleReveal gameState={gameState} setGameState={setGameState} />
        )}
        
        {gameState.phase === PHASES.NIGHT && (
          <NightPhase gameState={gameState} setGameState={setGameState} />
        )}
        
        {gameState.phase === PHASES.DAY && (
          <DayPhase gameState={gameState} setGameState={setGameState} />
        )}
        
        {gameState.phase === PHASES.END && (
          <EndGame gameState={gameState} resetGame={resetGame} />
        )}
      </main>

      {gameState.phase !== PHASES.SETUP && gameState.phase !== PHASES.END && (
        <button className="reset-btn" onClick={resetGame}>
          Ricomincia Partita
        </button>
      )}
    </div>
  )
}

export default App

