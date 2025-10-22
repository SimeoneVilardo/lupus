export const ROLES = {
  LUPO: 'lupo',
  CONTADINO: 'contadino',
  VEGGENTE: 'veggente',
  GUARDIA: 'guardia',
  STREGA: 'strega',
  CACCIATORE: 'cacciatore'
}

export const ROLE_INFO = {
  [ROLES.LUPO]: {
    name: 'Lupo Mannaro',
    icon: '🐺',
    team: 'wolves',
    description: 'Di notte scegli una vittima con gli altri lupi'
  },
  [ROLES.CONTADINO]: {
    name: 'Contadino',
    icon: '👨‍🌾',
    team: 'village',
    description: 'Aiuta il villaggio a trovare i lupi'
  },
  [ROLES.VEGGENTE]: {
    name: 'Veggente',
    icon: '🔮',
    team: 'village',
    description: 'Ogni notte scopri se un giocatore è un lupo'
  },
  [ROLES.GUARDIA]: {
    name: 'Guardia del Corpo',
    icon: '🛡️',
    team: 'village',
    description: 'Ogni notte proteggi un giocatore dai lupi'
  },
  [ROLES.STREGA]: {
    name: 'Strega',
    icon: '🧙‍♀️',
    team: 'village',
    description: 'Hai una pozione di vita e una di morte'
  },
  [ROLES.CACCIATORE]: {
    name: 'Cacciatore',
    icon: '🏹',
    team: 'village',
    description: 'Quando muori, elimini un altro giocatore'
  }
}

export function assignRoles(playerNames) {
  const count = playerNames.length
  let roles = []
  
  // Calcola numero lupi (circa 1/4 del totale, minimo 1 per partite piccole)
  const wolfCount = Math.max(1, Math.floor(count / 4))
  
  // Aggiungi lupi
  for (let i = 0; i < wolfCount; i++) {
    roles.push(ROLES.LUPO)
  }
  
  // Aggiungi ruoli speciali in base al numero di giocatori
  roles.push(ROLES.VEGGENTE) // Sempre presente
  
  if (count >= 7) {
    roles.push(ROLES.GUARDIA)
  }
  
  if (count >= 10) {
    roles.push(ROLES.STREGA)
  }
  
  if (count >= 12) {
    roles.push(ROLES.CACCIATORE)
  }
  
  // Riempi con contadini
  while (roles.length < count) {
    roles.push(ROLES.CONTADINO)
  }
  
  // Mescola i ruoli
  roles = shuffleArray(roles)
  
  // Crea oggetti giocatore
  return playerNames.map((name, index) => ({
    id: `player_${index}`,
    name: name.trim(),
    role: roles[index],
    isAlive: true,
    protectedByGuard: false,
    votedFor: null
  }))
}

function shuffleArray(array) {
  const shuffled = [...array]
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
  }
  return shuffled
}

export function checkVictory(players) {
  const alive = players.filter(p => p.isAlive)
  const wolves = alive.filter(p => p.role === ROLES.LUPO)
  const villagers = alive.filter(p => p.role !== ROLES.LUPO)
  
  if (wolves.length === 0) {
    return 'village'
  }
  
  if (wolves.length >= villagers.length) {
    return 'wolves'
  }
  
  return null
}

export function getWolvesIds(players) {
  return players
    .filter(p => p.role === ROLES.LUPO && p.isAlive)
    .map(p => p.id)
}

export function getPlayerById(players, id) {
  return players.find(p => p.id === id)
}

