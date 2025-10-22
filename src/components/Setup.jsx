import { useState } from 'react'
import { assignRoles } from '../utils/gameLogic'

export default function Setup({ gameState, setGameState }) {
  const [playerNames, setPlayerNames] = useState(['', '', '', '', ''])

  const updatePlayerName = (index, value) => {
    const updated = [...playerNames]
    updated[index] = value
    setPlayerNames(updated)
  }

  const addPlayer = () => {
    if (playerNames.length < 24) {
      setPlayerNames([...playerNames, ''])
    }
  }

  const removePlayer = (index) => {
    if (playerNames.length > 5) {
      const updated = playerNames.filter((_, i) => i !== index)
      setPlayerNames(updated)
    }
  }

  const startGame = () => {
    const validNames = playerNames.filter(name => name.trim() !== '')
    
    if (validNames.length < 5) {
      alert('Servono almeno 5 giocatori!')
      return
    }

    const players = assignRoles(validNames)
    
    setGameState({
      ...gameState,
      players,
      phase: 'role_reveal',
      currentRevealIndex: 0
    })
  }

  const validPlayers = playerNames.filter(name => name.trim() !== '')

  return (
    <div className="setup">
      <div className="card">
        <h2>Setup Partita</h2>
        <p className="subtitle">Inserisci i nomi dei giocatori (minimo 5, massimo 24)</p>
        
        <div className="player-inputs">
          {playerNames.map((name, index) => (
            <div key={index} className="player-input-row">
              <span className="player-number">{index + 1}.</span>
              <input
                type="text"
                value={name}
                onChange={(e) => updatePlayerName(index, e.target.value)}
                placeholder={`Giocatore ${index + 1}`}
                maxLength={20}
              />
              {playerNames.length > 5 && (
                <button 
                  className="btn-remove"
                  onClick={() => removePlayer(index)}
                >
                  ✕
                </button>
              )}
            </div>
          ))}
        </div>

        <div className="actions">
          {playerNames.length < 24 && (
            <button className="btn-secondary" onClick={addPlayer}>
              + Aggiungi Giocatore
            </button>
          )}
          
          <button 
            className="btn-primary"
            onClick={startGame}
            disabled={validPlayers.length < 5}
          >
            Inizia Partita ({validPlayers.length} giocatori)
          </button>
        </div>

        <div className="info-box">
          <h3>Ruoli che verranno assegnati:</h3>
          <ul>
            <li>🐺 Lupi Mannari: {validPlayers.length >= 5 ? Math.max(1, Math.floor(validPlayers.length / 4)) : 0}</li>
            <li>🔮 Veggente: {validPlayers.length >= 5 ? 1 : 0}</li>
            {validPlayers.length >= 7 && <li>🛡️ Guardia del Corpo: 1</li>}
            {validPlayers.length >= 10 && <li>🧙‍♀️ Strega: 1</li>}
            {validPlayers.length >= 12 && <li>🏹 Cacciatore: 1</li>}
            <li>👨‍🌾 Contadini: {validPlayers.length >= 5 ? validPlayers.length - Math.max(1, Math.floor(validPlayers.length / 4)) - 1 - (validPlayers.length >= 7 ? 1 : 0) - (validPlayers.length >= 10 ? 1 : 0) - (validPlayers.length >= 12 ? 1 : 0) : 0}</li>
          </ul>
        </div>
      </div>
    </div>
  )
}

