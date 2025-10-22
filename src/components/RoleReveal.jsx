import { useState } from 'react'
import { ROLE_INFO, ROLES, getWolvesIds } from '../utils/gameLogic'

export default function RoleReveal({ gameState, setGameState }) {
  const [revealed, setRevealed] = useState(false)
  const currentIndex = gameState.currentRevealIndex || 0
  const currentPlayer = gameState.players[currentIndex]

  const showRole = () => {
    setRevealed(true)
  }

  const nextPlayer = () => {
    if (currentIndex < gameState.players.length - 1) {
      setGameState({
        ...gameState,
        currentRevealIndex: currentIndex + 1
      })
      setRevealed(false)
    } else {
      // Tutti i ruoli rivelati, inizia la partita
      setGameState({
        ...gameState,
        phase: 'night',
        dayNumber: 1,
        nightPhase: 'wolves',
        nightActions: { witchPotions: { life: true, death: true } }
      })
    }
  }

  const roleInfo = ROLE_INFO[currentPlayer.role]
  const otherWolves = currentPlayer.role === ROLES.LUPO 
    ? gameState.players.filter(p => p.role === ROLES.LUPO && p.id !== currentPlayer.id)
    : []

  return (
    <div className="role-reveal">
      <div className="card">
        {!revealed ? (
          <>
            <h2>Assegnazione Ruoli</h2>
            <div className="narrative-box">
              <p className="narrative-text">
                La notte prima dell'inizio, il destino di ogni abitante è stato segnato. È tempo di scoprire quale ruolo ti è stato affidato...
              </p>
            </div>
            <div className="privacy-screen">
              <p className="pass-device">Passa il dispositivo a</p>
              <h3 className="player-name-big">{currentPlayer.name}</h3>
              <p className="privacy-instruction">⚠️ Solo {currentPlayer.name} deve vedere il prossimo schermo</p>
              <p className="instruction">Premi il pulsante quando sei pronto/a e quando nessun altro sta guardando</p>
              <button className="btn-primary" onClick={showRole}>
                Mostra il mio ruolo
              </button>
            </div>
            <div className="progress">
              Giocatore {currentIndex + 1} di {gameState.players.length}
            </div>
          </>
        ) : (
          <>
            <div className={`role-card ${roleInfo.team}`}>
              <div className="role-icon">{roleInfo.icon}</div>
              <h2>{roleInfo.name}</h2>
              <p className="role-description">{roleInfo.description}</p>
              
              {currentPlayer.role === ROLES.LUPO && otherWolves.length > 0 && (
                <div className="wolves-info">
                  <h3>Gli altri lupi sono:</h3>
                  <ul>
                    {otherWolves.map(wolf => (
                      <li key={wolf.id}>🐺 {wolf.name}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
            
            <button className="btn-primary" onClick={nextPlayer}>
              {currentIndex < gameState.players.length - 1 ? 'Ho capito, avanti' : 'Inizia la partita!'}
            </button>
          </>
        )}
      </div>
    </div>
  )
}

