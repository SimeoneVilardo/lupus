import { useState } from 'react'
import { ROLES, ROLE_INFO, checkVictory } from '../utils/gameLogic'

export default function NightPhase({ gameState, setGameState }) {
  const [revealed, setRevealed] = useState(false)
  const [selectedTarget, setSelectedTarget] = useState(null)
  const [witchChoice, setWitchChoice] = useState(null) // 'life', 'death', or 'none'
  const [seerResult, setSeerResult] = useState(null) // Store result only after confirmation

  const nightPhase = gameState.nightPhase
  const alivePlayers = gameState.players.filter(p => p.isAlive)

  // Determina quale ruolo deve agire
  const getCurrentRolePlayers = () => {
    switch (nightPhase) {
      case 'wolves':
        return gameState.players.filter(p => p.isAlive && p.role === ROLES.LUPO)
      case 'seer':
        return gameState.players.filter(p => p.isAlive && p.role === ROLES.VEGGENTE)
      case 'guard':
        return gameState.players.filter(p => p.isAlive && p.role === ROLES.GUARDIA)
      case 'witch':
        return gameState.players.filter(p => p.isAlive && p.role === ROLES.STREGA)
      default:
        return []
    }
  }

  const currentRolePlayers = getCurrentRolePlayers()
  const hasActiveRole = currentRolePlayers.length > 0

  const getRoleName = () => {
    switch (nightPhase) {
      case 'wolves': return 'Lupi Mannari'
      case 'seer': return 'Veggente'
      case 'guard': return 'Guardia del Corpo'
      case 'witch': return 'Strega'
      default: return ''
    }
  }

  const getNarrative = () => {
    switch (nightPhase) {
      case 'wolves': 
        return 'Il villaggio dorme profondamente mentre le tenebre avvolgono le strade deserte. Le creature della notte si risvegliano affamate...'
      case 'seer': 
        return 'Una luce fioca illumina la stanza della veggente. I poteri mistici permettono di scrutare nelle anime...'
      case 'guard': 
        return 'La guardia veglia nel silenzio della notte, pronta a proteggere gli innocenti dalle fauci dei lupi...'
      case 'witch': 
        return 'Nella sua dimora nascosta, la strega prepara i suoi intrugli magici. Il potere della vita e della morte è nelle sue mani...'
      default: return ''
    }
  }

  const getInstruction = () => {
    switch (nightPhase) {
      case 'wolves': return 'Scegliete silenziosamente la vostra vittima'
      case 'seer': return 'Scegli un giocatore di cui scoprire la vera natura'
      case 'guard': return 'Scegli chi proteggere con la tua vigilanza questa notte'
      case 'witch': return 'La vittima dei lupi ti è stata rivelata. Vuoi usare una delle tue pozioni?'
      default: return ''
    }
  }

  const getSelectableTargets = () => {
    switch (nightPhase) {
      case 'wolves':
        return alivePlayers.filter(p => p.role !== ROLES.LUPO)
      case 'seer':
      case 'guard':
        return alivePlayers.filter(p => p.role !== nightPhase)
      case 'witch':
        return alivePlayers
      default:
        return []
    }
  }

  const showRoleScreen = () => {
    setRevealed(true)
  }

  const confirmAction = () => {
    const newActions = { ...gameState.nightActions }
    
    switch (nightPhase) {
      case 'wolves':
        newActions.wolfTarget = selectedTarget
        setGameState({
          ...gameState,
          nightActions: newActions,
          nightPhase: 'seer'
        })
        break
      
      case 'seer':
        // Only now reveal the result
        const targetPlayer = gameState.players.find(p => p.id === selectedTarget)
        const isWolf = targetPlayer.role === ROLES.LUPO
        setSeerResult(isWolf)
        newActions.seerTarget = selectedTarget
        // Don't move to next phase yet, show result first
        return
      
      case 'guard':
        newActions.guardTarget = selectedTarget
        setGameState({
          ...gameState,
          nightActions: newActions,
          nightPhase: 'witch'
        })
        break
      
      case 'witch':
        newActions.witchSaved = witchChoice === 'life'
        newActions.witchKilled = witchChoice === 'death' ? selectedTarget : null
        if (witchChoice === 'life') {
          newActions.witchPotions = { ...gameState.nightActions.witchPotions, life: false }
        }
        if (witchChoice === 'death') {
          newActions.witchPotions = { ...gameState.nightActions.witchPotions, death: false }
        }
        
        // Risolvi la notte
        resolveNight(newActions)
        return
    }
    
    setRevealed(false)
    setSelectedTarget(null)
    setWitchChoice(null)
    setSeerResult(null)
  }

  const confirmSeerResult = () => {
    // Move to next phase after seer sees result
    const newActions = { ...gameState.nightActions, seerTarget: selectedTarget }
    setGameState({
      ...gameState,
      nightActions: newActions,
      nightPhase: 'guard'
    })
    setRevealed(false)
    setSelectedTarget(null)
    setSeerResult(null)
  }

  const skipRole = () => {
    const newActions = { ...gameState.nightActions }
    
    switch (nightPhase) {
      case 'seer':
        setGameState({
          ...gameState,
          nightActions: newActions,
          nightPhase: 'guard'
        })
        break
      case 'guard':
        setGameState({
          ...gameState,
          nightActions: newActions,
          nightPhase: 'witch'
        })
        break
      case 'witch':
        resolveNight(newActions)
        return
    }
    
    setRevealed(false)
    setSelectedTarget(null)
  }

  const resolveNight = (actions) => {
    const updatedPlayers = gameState.players.map(p => ({ ...p }))
    const deaths = []
    
    // Determina chi muore
    let wolfVictim = actions.wolfTarget
    const isProtected = actions.guardTarget === wolfVictim
    const isSaved = actions.witchSaved && wolfVictim
    
    if (wolfVictim && !isProtected && !isSaved) {
      const victim = updatedPlayers.find(p => p.id === wolfVictim)
      if (victim) {
        victim.isAlive = false
        deaths.push(victim)
      }
    }
    
    // Strega uccide qualcuno
    if (actions.witchKilled) {
      const victim = updatedPlayers.find(p => p.id === actions.witchKilled)
      if (victim && victim.isAlive) {
        victim.isAlive = false
        deaths.push(victim)
      }
    }
    
    // Controlla se il cacciatore è morto
    const hunterDied = deaths.find(d => d.role === ROLES.CACCIATORE)
    
    setGameState({
      ...gameState,
      players: updatedPlayers,
      phase: 'day',
      nightDeaths: deaths,
      nightActions: { ...actions },
      hunterMustAct: hunterDied ? true : false
    })
  }

  if (!hasActiveRole) {
    // Salta questo ruolo se non c'è nessuno vivo con questo ruolo
    setTimeout(() => skipRole(), 100)
    return <div className="night-phase"><div className="card"><p>Caricamento...</p></div></div>
  }

  const selectableTargets = getSelectableTargets()
  const wolfTarget = gameState.nightActions.wolfTarget
  const targetPlayer = wolfTarget ? gameState.players.find(p => p.id === wolfTarget) : null

  return (
    <div className="night-phase">
      <div className="card">
        {!revealed ? (
          <>
            <div className="night-header">
              <h2>🌙 È Notte - Giorno {gameState.dayNumber}</h2>
              <p className="night-subtitle">Turno: {getRoleName()}</p>
            </div>
            
            <div className="narrative-box">
              <p className="narrative-text">
                La notte avvolge il villaggio. Tutti chiudono gli occhi, fingendo di dormire. Ma qualcuno veglia nell'oscurità...
              </p>
            </div>
            
            <div className="privacy-screen">
              {currentRolePlayers.length === 1 ? (
                <>
                  <p className="pass-device">Passa il dispositivo a</p>
                  <h3 className="player-name-big">{currentRolePlayers[0].name}</h3>
                  <p className="privacy-instruction">⚠️ Solo {currentRolePlayers[0].name} deve vedere lo schermo</p>
                </>
              ) : (
                <>
                  <p className="pass-device">Passate il dispositivo a</p>
                  <h3 className="player-name-big">
                    {currentRolePlayers.map(p => p.name).join(', ')}
                  </h3>
                  <p className="privacy-instruction">⚠️ Solo i lupi devono vedere lo schermo</p>
                </>
              )}
              <button className="btn-primary" onClick={showRoleScreen}>
                Sono pronto/i
              </button>
            </div>
          </>
        ) : (
          <>
            <div className="role-action-header">
              <h3>{ROLE_INFO[currentRolePlayers[0].role].icon} {getRoleName()}</h3>
              <p className="narrative-text">{getNarrative()}</p>
              <p className="instruction-text">{getInstruction()}</p>
            </div>

            {nightPhase === 'seer' && seerResult !== null && (
              <div className="seer-result">
                <h3>Hai scrutato nell'anima di {gameState.players.find(p => p.id === selectedTarget).name}...</h3>
                <p className="seer-answer">
                  {seerResult
                    ? '🐺 È UN LUPO MANNARO!'
                    : '✅ NON È UN LUPO'}
                </p>
                <button className="btn-primary" onClick={confirmSeerResult}>
                  Ho capito
                </button>
              </div>
            )}

            {nightPhase === 'witch' && (
              <div className="witch-info">
                {targetPlayer ? (
                  <p className="witch-victim">La vittima dei lupi è: <strong>{targetPlayer.name}</strong></p>
                ) : (
                  <p className="witch-victim">Questa notte nessuno è stato attaccato dai lupi.</p>
                )}
                
                <div className="witch-potions">
                  <h4>Scegli un'azione:</h4>
                  
                  {targetPlayer && gameState.nightActions.witchPotions?.life && (
                    <label className="witch-option">
                      <input
                        type="radio"
                        name="witch"
                        checked={witchChoice === 'life'}
                        onChange={() => setWitchChoice('life')}
                      />
                      <span>💚 Usa Pozione di Vita (salva {targetPlayer.name})</span>
                    </label>
                  )}
                  
                  {gameState.nightActions.witchPotions?.death && (
                    <label className="witch-option">
                      <input
                        type="radio"
                        name="witch"
                        checked={witchChoice === 'death'}
                        onChange={() => setWitchChoice('death')}
                      />
                      <span>☠️ Usa Pozione di Morte (scegli vittima sotto)</span>
                    </label>
                  )}
                  
                  <label className="witch-option">
                    <input
                      type="radio"
                      name="witch"
                      checked={witchChoice === 'none'}
                      onChange={() => setWitchChoice('none')}
                    />
                    <span>❌ Non fare nulla</span>
                  </label>
                </div>
              </div>
            )}

            {/* Only show player selection if seer hasn't seen result yet */}
            {(nightPhase !== 'witch' || witchChoice === 'death') && (nightPhase !== 'seer' || seerResult === null) && (
              <div className="player-selection">
                {selectableTargets.map(player => (
                  <button
                    key={player.id}
                    className={`player-btn ${selectedTarget === player.id ? 'selected' : ''}`}
                    onClick={() => setSelectedTarget(player.id)}
                  >
                    {player.name}
                  </button>
                ))}
              </div>
            )}

            {/* Hide action buttons when showing seer result */}
            {(nightPhase !== 'seer' || seerResult === null) && (
              <div className="actions">
                <button
                  className="btn-primary"
                  onClick={confirmAction}
                  disabled={
                    (nightPhase === 'witch' && !witchChoice) ||
                    (nightPhase !== 'witch' && !selectedTarget) ||
                    (nightPhase === 'witch' && witchChoice === 'death' && !selectedTarget)
                  }
                >
                  Conferma
                </button>
                
                {nightPhase !== 'wolves' && (
                  <button className="btn-secondary" onClick={skipRole}>
                    Salta turno
                  </button>
                )}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  )
}

