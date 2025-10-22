import { ROLE_INFO } from '../utils/gameLogic'

export default function EndGame({ gameState, resetGame }) {
  const winners = gameState.winners
  const alivePlayers = gameState.players.filter(p => p.isAlive)
  const deadPlayers = gameState.players.filter(p => !p.isAlive)

  const getWinnerTitle = () => {
    switch (winners) {
      case 'village':
        return '🏆 Il Villaggio ha Vinto! 🏆'
      case 'wolves':
        return '🏆 I Lupi hanno Vinto! 🏆'
      default:
        return '🏆 Partita Terminata 🏆'
    }
  }

  const getWinnerMessage = () => {
    switch (winners) {
      case 'village':
        return 'Tutti i lupi mannari sono stati eliminati! Il villaggio è salvo!'
      case 'wolves':
        return 'I lupi hanno sopraffatto il villaggio! L\'oscurità regna!'
      default:
        return 'La partita è terminata'
    }
  }

  const getWinnerNarrative = () => {
    switch (winners) {
      case 'village':
        return 'L\'alba sorge finalmente su un villaggio libero dalla maledizione. Le bestie sono state sconfitte e la pace può tornare tra le case. Gli eroi che hanno lottato per la giustizia vengono celebrati, mentre si piangono i caduti.'
      case 'wolves':
        return 'L\'oscurità ha trionfato. Gli ululati risuonano nelle strade deserte mentre i pochi sopravvissuti si rendono conto dell\'orribile verità: i lupi hanno conquistato il villaggio. La notte eterna è calata su queste terre.'
      default:
        return 'La leggenda di questo villaggio verrà raccontata per generazioni...'
    }
  }

  return (
    <div className="end-game">
      <div className="card">
        <div className={`victory-header ${winners}`}>
          <h1>{getWinnerTitle()}</h1>
          <p className="victory-message">{getWinnerMessage()}</p>
        </div>

        <div className="narrative-box">
          <p className="narrative-text">{getWinnerNarrative()}</p>
        </div>

        <div className="survivors">
          <h3>Sopravvissuti ({alivePlayers.length}):</h3>
          <div className="player-grid">
            {alivePlayers.map(player => (
              <div key={player.id} className={`player-card ${ROLE_INFO[player.role].team}`}>
                <div className="player-icon">{ROLE_INFO[player.role].icon}</div>
                <div className="player-name">{player.name}</div>
                <div className="player-role">{ROLE_INFO[player.role].name}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="casualties">
          <h3>Caduti ({deadPlayers.length}):</h3>
          <div className="player-grid">
            {deadPlayers.map(player => (
              <div key={player.id} className={`player-card dead ${ROLE_INFO[player.role].team}`}>
                <div className="player-icon">{ROLE_INFO[player.role].icon}</div>
                <div className="player-name">{player.name}</div>
                <div className="player-role">{ROLE_INFO[player.role].name}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="game-stats">
          <h3>Statistiche Partita:</h3>
          <p>Giorni giocati: {gameState.dayNumber}</p>
          <p>Giocatori totali: {gameState.players.length}</p>
        </div>

        <div className="actions">
          <button className="btn-primary" onClick={resetGame}>
            Nuova Partita
          </button>
        </div>
      </div>
    </div>
  )
}

