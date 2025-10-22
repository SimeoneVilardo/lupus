import { useState } from 'react'
import { ROLE_INFO, ROLES, checkVictory } from '../utils/gameLogic'

export default function DayPhase({ gameState, setGameState }) {
  const [phase, setPhase] = useState(gameState.hunterMustAct ? 'hunter' : 'announcement')
  const [currentVoterIndex, setCurrentVoterIndex] = useState(0)
  const [votes, setVotes] = useState({})
  const [selectedTarget, setSelectedTarget] = useState(null)
  const [showVoteScreen, setShowVoteScreen] = useState(false)

  const alivePlayers = gameState.players.filter(p => p.isAlive)
  const deaths = gameState.nightDeaths || []

  const handleHunterKill = () => {
    if (!selectedTarget) return

    const updatedPlayers = gameState.players.map(p => {
      if (p.id === selectedTarget) {
        return { ...p, isAlive: false }
      }
      return p
    })

    const hunterVictim = updatedPlayers.find(p => p.id === selectedTarget)

    // Check victory after hunter kills
    const winner = checkVictory(updatedPlayers)
    if (winner) {
      setGameState({
        ...gameState,
        players: updatedPlayers,
        phase: 'end',
        winners: winner,
        hunterVictim
      })
      return
    }

    setGameState({
      ...gameState,
      players: updatedPlayers,
      hunterMustAct: false,
      hunterVictim
    })
    setPhase('announcement')
    setSelectedTarget(null)
  }

  const startVoting = () => {
    setPhase('voting')
    setCurrentVoterIndex(0)
    setVotes({})
  }

  const showVoteScreenForPlayer = () => {
    setShowVoteScreen(true)
  }

  const castVote = (targetId) => {
    const currentVoter = alivePlayers[currentVoterIndex]
    const newVotes = { ...votes, [currentVoter.id]: targetId }
    setVotes(newVotes)
    setShowVoteScreen(false)

    if (currentVoterIndex < alivePlayers.length - 1) {
      setCurrentVoterIndex(currentVoterIndex + 1)
    } else {
      // Tutti hanno votato
      showResults(newVotes)
    }
  }

  const showResults = (finalVotes) => {
    setPhase('results')
    
    // Conta i voti
    const voteCounts = {}
    Object.values(finalVotes).forEach(targetId => {
      if (targetId) {
        voteCounts[targetId] = (voteCounts[targetId] || 0) + 1
      }
    })

    setGameState({
      ...gameState,
      voteCounts,
      votes: finalVotes
    })
  }

  const executeVotedPlayer = () => {
    const voteCounts = gameState.voteCounts
    const maxVotes = Math.max(...Object.values(voteCounts))
    const playersWithMaxVotes = Object.keys(voteCounts).filter(id => voteCounts[id] === maxVotes)

    if (playersWithMaxVotes.length > 1) {
      alert('Pareggio! Nessuno viene eliminato.')
      goToNextNight()
      return
    }

    const eliminatedId = playersWithMaxVotes[0]
    const updatedPlayers = gameState.players.map(p => {
      if (p.id === eliminatedId) {
        return { ...p, isAlive: false }
      }
      return p
    })

    const eliminated = updatedPlayers.find(p => p.id === eliminatedId)

    // Controlla se era il cacciatore
    if (eliminated.role === ROLES.CACCIATORE) {
      setGameState({
        ...gameState,
        players: updatedPlayers,
        dayEliminated: eliminated,
        hunterMustActDay: true
      })
      setPhase('hunter_day')
      return
    }

    // Controlla vittoria
    const winner = checkVictory(updatedPlayers)
    if (winner) {
      setGameState({
        ...gameState,
        players: updatedPlayers,
        phase: 'end',
        winners: winner,
        dayEliminated: eliminated
      })
      return
    }

    setGameState({
      ...gameState,
      players: updatedPlayers,
      dayEliminated: eliminated
    })
    setPhase('day_end')
  }

  const handleDayHunterKill = () => {
    if (!selectedTarget) return

    const updatedPlayers = gameState.players.map(p => {
      if (p.id === selectedTarget) {
        return { ...p, isAlive: false }
      }
      return p
    })

    // Controlla vittoria
    const winner = checkVictory(updatedPlayers)
    if (winner) {
      setGameState({
        ...gameState,
        players: updatedPlayers,
        phase: 'end',
        winners: winner,
        hunterDayVictim: updatedPlayers.find(p => p.id === selectedTarget)
      })
      return
    }

    setGameState({
      ...gameState,
      players: updatedPlayers,
      hunterMustActDay: false,
      hunterDayVictim: updatedPlayers.find(p => p.id === selectedTarget)
    })
    setPhase('day_end')
    setSelectedTarget(null)
  }

  const goToNextNight = () => {
    // Controlla vittoria prima di andare alla prossima notte
    const winner = checkVictory(gameState.players)
    if (winner) {
      setGameState({
        ...gameState,
        phase: 'end',
        winners: winner
      })
      return
    }

    setGameState({
      ...gameState,
      phase: 'night',
      dayNumber: gameState.dayNumber + 1,
      nightPhase: 'wolves',
      nightActions: { 
        ...gameState.nightActions,
        wolfTarget: null,
        seerTarget: null,
        guardTarget: null,
        witchSaved: false,
        witchKilled: null
      },
      nightDeaths: [],
      dayEliminated: null,
      hunterVictim: null,
      hunterDayVictim: null,
      voteCounts: null,
      votes: null
    })
  }

  // Announcement phase
  if (phase === 'announcement') {
    return (
      <div className="day-phase">
        <div className="card">
          <div className="day-header">
            <h2>☀️ Il Villaggio si Risveglia</h2>
            <p>Giorno {gameState.dayNumber}</p>
          </div>

          <div className="narrative-box">
            <p className="narrative-text">
              {deaths.length > 0 
                ? "L'alba sorge pallida sul villaggio. Un grido di terrore squarcia il silenzio mattutino. Gli abitanti si radunano nella piazza, i volti segnati dalla paura e dal dolore..."
                : "Un nuovo giorno sorge sul villaggio. Incredibilmente, tutti sono sani e salvi. Un sospiro di sollievo si diffonde tra gli abitanti, ma la tensione rimane palpabile..."
              }
            </p>
          </div>

          {deaths.length > 0 ? (
            <div className="death-announcement">
              <h3>💀 Stanotte {deaths.length === 1 ? 'è morto/a' : 'sono morti/e'}:</h3>
              {deaths.map(death => (
                <div key={death.id} className={`death-card ${ROLE_INFO[death.role].team}`}>
                  <div className="death-icon">{ROLE_INFO[death.role].icon}</div>
                  <h4>{death.name}</h4>
                  <p>{ROLE_INFO[death.role].name}</p>
                </div>
              ))}
            </div>
          ) : (
            <div className="no-deaths">
              <h3>✨ Nessuno è morto stanotte!</h3>
              <p>Forse la guardia ha protetto qualcuno, o la strega ha salvato la vittima...</p>
            </div>
          )}

          {gameState.hunterVictim && (
            <div className="death-announcement">
              <h3>🏹 Il Cacciatore, prima di morire, ha eliminato:</h3>
              <div className="narrative-box">
                <p className="narrative-text">
                  Con l'ultimo respiro, il cacciatore ha scoccato la sua freccia fatale...
                </p>
              </div>
              <div className={`death-card ${ROLE_INFO[gameState.hunterVictim.role].team}`}>
                <div className="death-icon">{ROLE_INFO[gameState.hunterVictim.role].icon}</div>
                <h4>{gameState.hunterVictim.name}</h4>
                <p>{ROLE_INFO[gameState.hunterVictim.role].name}</p>
              </div>
            </div>
          )}

          <div className="narrative-box">
            <p className="narrative-text">
              È tempo di deliberare. Chi tra voi nasconde la bestia sotto mentite spoglie? Il villaggio deve decidere chi eliminare...
            </p>
          </div>

          <button className="btn-primary" onClick={startVoting}>
            Inizia Votazione
          </button>
        </div>
      </div>
    )
  }

  // Hunter must act (night death)
  if (phase === 'hunter') {
    const hunterPlayer = deaths.find(d => d.role === ROLES.CACCIATORE)
    
    return (
      <div className="day-phase">
        <div className="card">
          <div className="narrative-box">
            <p className="narrative-text">
              Uno dei caduti aveva un segreto... Un ultimo atto di vendetta sta per compiersi...
            </p>
          </div>

          <div className="privacy-screen">
            <p className="pass-device">Passa il dispositivo a</p>
            <h3 className="player-name-big">{hunterPlayer.name}</h3>
            <p className="privacy-instruction">⚠️ Solo {hunterPlayer.name} deve vedere il prossimo schermo</p>
            <button className="btn-primary" onClick={() => setPhase('hunter_action')}>
              Sono pronto/a
            </button>
          </div>
        </div>
      </div>
    )
  }

  // Hunter action
  if (phase === 'hunter_action') {
    return (
      <div className="day-phase">
        <div className="card">
          <h2>🏹 Potere del Cacciatore</h2>
          <p>Sei il cacciatore! Prima di morire puoi eliminare un giocatore.</p>
          
          <div className="player-selection">
            {alivePlayers.map(player => (
              <button
                key={player.id}
                className={`player-btn ${selectedTarget === player.id ? 'selected' : ''}`}
                onClick={() => setSelectedTarget(player.id)}
              >
                {player.name}
              </button>
            ))}
          </div>

          <button
            className="btn-primary"
            onClick={handleHunterKill}
            disabled={!selectedTarget}
          >
            Elimina Giocatore
          </button>
        </div>
      </div>
    )
  }

  // Voting phase
  if (phase === 'voting') {
    const currentVoter = alivePlayers[currentVoterIndex]

    return (
      <div className="day-phase">
        <div className="card">
          {!showVoteScreen ? (
            <>
              <h2>🗳️ Votazione</h2>
              <div className="privacy-screen">
                <p className="pass-device">Passa il dispositivo a</p>
                <h3 className="player-name-big">{currentVoter.name}</h3>
                <button className="btn-primary" onClick={showVoteScreenForPlayer}>
                  Sono pronto/a a votare
                </button>
              </div>
              <div className="progress">
                Voto {currentVoterIndex + 1} di {alivePlayers.length}
              </div>
            </>
          ) : (
            <>
              <h3>Chi vuoi eliminare?</h3>
              <div className="player-selection">
                {alivePlayers.filter(p => p.id !== currentVoter.id).map(player => (
                  <button
                    key={player.id}
                    className="player-btn"
                    onClick={() => castVote(player.id)}
                  >
                    {player.name}
                  </button>
                ))}
                <button
                  className="player-btn abstain"
                  onClick={() => castVote(null)}
                >
                  Non voto
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    )
  }

  // Results phase
  if (phase === 'results') {
    const voteCounts = gameState.voteCounts || {}
    const sortedVotes = Object.entries(voteCounts)
      .sort((a, b) => b[1] - a[1])
      .map(([playerId, count]) => ({
        player: gameState.players.find(p => p.id === playerId),
        count
      }))

    return (
      <div className="day-phase">
        <div className="card">
          <h2>📊 Risultati Votazione</h2>
          
          <div className="narrative-box">
            <p className="narrative-text">
              Tutti gli abitanti hanno espresso il loro giudizio. I sospetti si sono concentrati su alcuni membri della comunità...
            </p>
          </div>
          
          <div className="vote-results">
            {sortedVotes.map(({ player, count }) => (
              <div key={player.id} className="vote-result-row">
                <span className="player-name">{player.name}</span>
                <span className="vote-count">
                  {'█'.repeat(count)} {count} {count === 1 ? 'voto' : 'voti'}
                </span>
              </div>
            ))}
          </div>

          <button className="btn-primary" onClick={executeVotedPlayer}>
            Continua
          </button>
        </div>
      </div>
    )
  }

  // Hunter day elimination - privacy screen
  if (phase === 'hunter_day') {
    const eliminated = gameState.dayEliminated

    return (
      <div className="day-phase">
        <div className="card">
          <div className="death-announcement">
            <h3>Il villaggio ha eliminato:</h3>
            <div className={`death-card ${ROLE_INFO[eliminated.role].team}`}>
              <div className="death-icon">{ROLE_INFO[eliminated.role].icon}</div>
              <h4>{eliminated.name}</h4>
              <p>{ROLE_INFO[eliminated.role].name}</p>
            </div>
          </div>

          <div className="narrative-box">
            <p className="narrative-text">
              Il condannato aveva un segreto... L'ultimo respiro porta con sé un'ultima vendetta...
            </p>
          </div>

          <div className="privacy-screen">
            <p className="pass-device">Passa il dispositivo a</p>
            <h3 className="player-name-big">{eliminated.name}</h3>
            <p className="privacy-instruction">⚠️ Solo {eliminated.name} deve vedere il prossimo schermo</p>
            <button className="btn-primary" onClick={() => setPhase('hunter_day_action')}>
              Sono pronto/a
            </button>
          </div>
        </div>
      </div>
    )
  }

  // Hunter day action
  if (phase === 'hunter_day_action') {
    return (
      <div className="day-phase">
        <div className="card">
          <h2>🏹 Potere del Cacciatore</h2>
          <p>Sei il cacciatore! Prima di morire puoi eliminare un giocatore!</p>
          
          <div className="player-selection">
            {gameState.players.filter(p => p.isAlive).map(player => (
              <button
                key={player.id}
                className={`player-btn ${selectedTarget === player.id ? 'selected' : ''}`}
                onClick={() => setSelectedTarget(player.id)}
              >
                {player.name}
              </button>
            ))}
          </div>

          <button
            className="btn-primary"
            onClick={handleDayHunterKill}
            disabled={!selectedTarget}
          >
            Elimina Giocatore
          </button>
        </div>
      </div>
    )
  }

  // Day end
  if (phase === 'day_end') {
    const eliminated = gameState.dayEliminated

    return (
      <div className="day-phase">
        <div className="card">
          <div className="narrative-box">
            <p className="narrative-text">
              Il verdetto è stato emesso. La folla si stringe attorno al condannato mentre la sentenza viene eseguita...
            </p>
          </div>

          <div className="death-announcement">
            <h3>Il villaggio ha eliminato:</h3>
            <div className={`death-card ${ROLE_INFO[eliminated.role].team}`}>
              <div className="death-icon">{ROLE_INFO[eliminated.role].icon}</div>
              <h4>{eliminated.name}</h4>
              <p>{ROLE_INFO[eliminated.role].name}</p>
            </div>
          </div>

          {gameState.hunterDayVictim && (
            <div className="death-announcement">
              <h3>🏹 Il Cacciatore ha eliminato:</h3>
              <div className="narrative-box">
                <p className="narrative-text">
                  In un ultimo atto di disperazione, il cacciatore scaglia la sua freccia letale...
                </p>
              </div>
              <div className={`death-card ${ROLE_INFO[gameState.hunterDayVictim.role].team}`}>
                <div className="death-icon">{ROLE_INFO[gameState.hunterDayVictim.role].icon}</div>
                <h4>{gameState.hunterDayVictim.name}</h4>
                <p>{ROLE_INFO[gameState.hunterDayVictim.role].name}</p>
              </div>
            </div>
          )}

          <div className="narrative-box">
            <p className="narrative-text">
              Il sole cala all'orizzonte. Le ombre si allungano minacciose mentre il villaggio si prepara per un'altra notte di terrore...
            </p>
          </div>

          <button className="btn-primary" onClick={goToNextNight}>
            Continua alla Notte
          </button>
        </div>
      </div>
    )
  }

  return null
}

