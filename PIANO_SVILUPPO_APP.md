# Piano di Sviluppo - Applicazione Web Lupus in Fabula

## 🎯 Obiettivo del Progetto

Sviluppare un'applicazione web **client-only** (senza backend) che permetta a un gruppo di giocatori di giocare a Lupus in Fabula utilizzando un unico dispositivo mobile/tablet che viene passato di mano in mano tra i giocatori durante le varie fasi del gioco.

---

## 📋 Requisiti Funzionali

### RF1 - Configurazione Partita
- [ ] Inserimento numero giocatori (min 7, max 24)
- [ ] Inserimento nomi giocatori
- [ ] Selezione ruoli da includere nella partita
- [ ] Configurazione automatica bilanciata dei ruoli in base al numero di giocatori
- [ ] Configurazione manuale avanzata per utenti esperti
- [ ] Possibilità di salvare configurazioni preferite (localStorage)

### RF2 - Assegnazione Ruoli
- [ ] Assegnazione casuale dei ruoli ai giocatori
- [ ] Visualizzazione individuale del ruolo per ogni giocatore
- [ ] Schermata di privacy tra un giocatore e l'altro
- [ ] Conferma del giocatore di aver visto e memorizzato il proprio ruolo
- [ ] Prima notte speciale per il riconoscimento dei lupi

### RF3 - Gestione Fase Notturna
- [ ] Schermata di transizione "È notte"
- [ ] Chiamata sequenziale dei ruoli:
  - [ ] Cupido (solo prima notte)
  - [ ] Innamorati (solo prima notte, dopo Cupido)
  - [ ] Lupi Mannari
  - [ ] Veggente
  - [ ] Guardia del Corpo
  - [ ] Strega
  - [ ] Medium
  - [ ] Altri ruoli speciali
- [ ] Interfaccia specifica per ogni ruolo:
  - [ ] Lupi: selezione vittima + visualizzazione altri lupi
  - [ ] Veggente: selezione giocatore + visualizzazione risposta
  - [ ] Guardia: selezione giocatore da proteggere
  - [ ] Strega: decisione uso pozioni + selezione target
  - [ ] Medium: selezione morto + visualizzazione indizi
- [ ] Contatore/indicatore di quali ruoli hanno già agito
- [ ] Possibilità di tornare indietro per correggere azioni (opzionale)

### RF4 - Gestione Fase Diurna
- [ ] Annuncio delle morti notturne
- [ ] Rivelazione ruoli dei giocatori eliminati
- [ ] Gestione morti conseguenti (innamorati, cacciatore)
- [ ] Timer per la fase di discussione (configurabile)
- [ ] Interfaccia per la votazione:
  - [ ] Lista giocatori vivi votabili
  - [ ] Registrazione voto di ogni giocatore
  - [ ] Schermata privacy tra un voto e l'altro
  - [ ] Visualizzazione risultati votazione
  - [ ] Gestione pareggi
- [ ] Eliminazione del giocatore votato
- [ ] Rivelazione ruolo eliminato

### RF5 - Gestione Stati Giocatore
- [ ] Tracciamento giocatori vivi/morti
- [ ] Tracciamento innamorati
- [ ] Tracciamento poteri usati (strega, cacciatore, cavaliere)
- [ ] Tracciamento protezioni guardia
- [ ] Stato anziano (prima/seconda vita)
- [ ] Disattivazione ruoli speciali (se anziano linciato)

### RF6 - Condizioni di Vittoria
- [ ] Verifica automatica vittoria villaggio (tutti i lupi morti)
- [ ] Verifica automatica vittoria lupi (parità o maggioranza)
- [ ] Verifica automatica vittoria innamorati
- [ ] Schermata finale con:
  - [ ] Annuncio vincitori
  - [ ] Riepilogo tutti i ruoli
  - [ ] Statistiche partita (durata, numero turni, morti per fase)

### RF7 - Interfaccia Utente
- [ ] Design responsive (mobile-first)
- [ ] Supporto orientamento portrait e landscape
- [ ] Tema scuro di default (ambientazione notturna)
- [ ] Animazioni fluide per transizioni
- [ ] Icone intuitive per ogni ruolo
- [ ] Audio/suoni ambientali (opzionali, disattivabili)
- [ ] Musica di sottofondo (opzionale, disattivabile)

### RF8 - Funzionalità Aggiuntive
- [ ] Pausa partita con salvataggio stato
- [ ] Ripresa partita salvata
- [ ] Log/storia delle azioni della partita
- [ ] Modalità "Narratore automatico" vs "Narratore umano"
- [ ] Tutorial interattivo per nuovi giocatori
- [ ] Regole consultabili durante la partita
- [ ] Modalità demo/test per provare i ruoli

---

## 🎨 Requisiti Non Funzionali

### RNF1 - Usabilità
- Interfaccia intuitiva anche per utenti non esperti
- Testi chiari e leggibili (dimensione font adeguata)
- Conferme per azioni critiche
- Feedback visivo immediato per ogni azione
- Guida contestuale dove necessario

### RNF2 - Privacy e Sicurezza
- Schermate di transizione obbligatorie tra giocatori
- Warning "Passa il dispositivo a [NOME]" prima di mostrare informazioni sensibili
- Pulsante "Mostra ruolo/informazione" da premere deliberatamente
- Nessun salvataggio di dati sensibili permanenti
- Opzione per nascondere lo schermo rapidamente

### RNF3 - Performance
- Caricamento iniziale < 2 secondi
- Transizioni fluide (60fps)
- Funzionamento offline completo
- Occupazione memoria minima
- Nessun lag durante l'uso

### RNF4 - Compatibilità
- Browser moderni (Chrome, Firefox, Safari, Edge)
- iOS 13+ e Android 8+
- Supporto tablet e smartphone
- Funzionamento in modalità PWA (Progressive Web App)

### RNF5 - Affidabilità
- Salvataggio automatico stato ogni azione
- Recupero da errori graceful
- Nessuna perdita dati in caso di crash
- Gestione corretta di situazioni edge case

---

## 🏗️ Architettura Tecnica

### Stack Tecnologico Proposto

#### Opzione 1: Vanilla (Minimalista)
```
- HTML5
- CSS3 (con CSS Variables per temi)
- JavaScript ES6+ (moduli nativi)
- LocalStorage per persistenza
- Service Worker per PWA
```
**Pro**: Zero dipendenze, leggero, veloce
**Contro**: Più codice da scrivere, meno struttura

#### Opzione 2: Framework Moderno (Consigliata)
```
- React 18+ / Vue 3 / Svelte
- Vite (build tool)
- Tailwind CSS / CSS Modules
- Zustand / Pinia (state management)
- LocalStorage / IndexedDB
- Vite PWA Plugin
```
**Pro**: Struttura, riusabilità, ecosystem
**Contro**: Bundle size leggermente maggiore

#### Opzione 3: Framework Mobile-First
```
- React + Capacitor / Ionic
- Possibilità di compilare come app nativa
```

### Struttura Dati

```typescript
interface Player {
  id: string;
  name: string;
  role: Role;
  isAlive: boolean;
  isInLove: boolean;
  loverWith?: string; // player id
  protectedByGuard: boolean;
  votedFor?: string; // player id nella votazione corrente
}

interface Role {
  type: RoleType;
  team: 'village' | 'wolves' | 'lovers';
  hasUsedPower?: boolean; // per strega, cacciatore, cavaliere, cupido
  potionsAvailable?: { life: boolean; death: boolean }; // per strega
  hasSecondLife?: boolean; // per anziano
}

enum RoleType {
  LUPO = 'lupo',
  CONTADINO = 'contadino',
  VEGGENTE = 'veggente',
  GUARDIA = 'guardia',
  STREGA = 'strega',
  MEDIUM = 'medium',
  CACCIATORE = 'cacciatore',
  CUPIDO = 'cupido',
  BAMBINA = 'bambina',
  ANZIANO = 'anziano',
  CAVALIERE = 'cavaliere'
}

interface GameState {
  phase: 'setup' | 'night' | 'day' | 'voting' | 'ended';
  nightPhase?: NightPhase;
  dayNumber: number;
  players: Player[];
  config: GameConfig;
  nightActions: NightActions;
  history: GameEvent[];
  winners?: 'village' | 'wolves' | 'lovers';
}

interface NightPhase {
  current: 'cupido' | 'lovers' | 'wolves' | 'seer' | 'guard' | 'witch' | 'medium' | 'end';
  completed: string[]; // lista fasi completate
}

interface NightActions {
  wolvesTarget?: string;
  guardTarget?: string;
  seerTarget?: string;
  witchSaved?: boolean;
  witchKilled?: string;
  mediumAsked?: string;
  cupidChoices?: [string, string];
}

interface GameConfig {
  playerCount: number;
  roles: RoleType[];
  nightKillsFirstNight: boolean;
  guardCanProtectSelf: boolean;
  guardCanProtectSameTwice: boolean;
  discussionTime: number; // secondi
  soundEnabled: boolean;
  narratorMode: 'auto' | 'manual';
}

interface GameEvent {
  timestamp: number;
  phase: string;
  type: 'death' | 'vote' | 'power_used' | 'game_start' | 'game_end';
  description: string;
  involvedPlayers: string[];
}
```

---

## 🗂️ Struttura del Progetto

```
lupus-app/
│
├── public/
│   ├── icons/                    # Icone PWA
│   ├── sounds/                   # Effetti sonori
│   │   ├── night.mp3
│   │   ├── day.mp3
│   │   ├── death.mp3
│   │   └── wolf-howl.mp3
│   ├── music/                    # Musica di sottofondo
│   └── manifest.json             # PWA manifest
│
├── src/
│   ├── components/
│   │   ├── setup/
│   │   │   ├── PlayerSetup.tsx    # Inserimento giocatori
│   │   │   ├── RoleSelection.tsx  # Selezione ruoli
│   │   │   └── GameConfig.tsx     # Configurazione avanzata
│   │   │
│   │   ├── game/
│   │   │   ├── NightPhase/
│   │   │   │   ├── NightTransition.tsx
│   │   │   │   ├── WolvesAction.tsx
│   │   │   │   ├── SeerAction.tsx
│   │   │   │   ├── GuardAction.tsx
│   │   │   │   ├── WitchAction.tsx
│   │   │   │   ├── MediumAction.tsx
│   │   │   │   └── CupidAction.tsx
│   │   │   │
│   │   │   ├── DayPhase/
│   │   │   │   ├── DayTransition.tsx
│   │   │   │   ├── DeathAnnouncement.tsx
│   │   │   │   ├── Discussion.tsx
│   │   │   │   ├── Voting.tsx
│   │   │   │   └── VoteResults.tsx
│   │   │   │
│   │   │   └── EndGame/
│   │   │       ├── VictoryScreen.tsx
│   │   │       └── GameSummary.tsx
│   │   │
│   │   ├── shared/
│   │   │   ├── PlayerCard.tsx        # Card giocatore
│   │   │   ├── RoleIcon.tsx          # Icona ruolo
│   │   │   ├── PlayerList.tsx        # Lista giocatori
│   │   │   ├── PrivacyScreen.tsx     # Schermata privacy
│   │   │   ├── Button.tsx            # Pulsante personalizzato
│   │   │   ├── Timer.tsx             # Timer discussione
│   │   │   └── Modal.tsx             # Modale generico
│   │   │
│   │   ├── ui/
│   │   │   ├── Header.tsx
│   │   │   ├── Footer.tsx
│   │   │   └── Menu.tsx
│   │   │
│   │   └── tutorial/
│   │       ├── Tutorial.tsx
│   │       └── RulesModal.tsx
│   │
│   ├── hooks/
│   │   ├── useGameState.ts          # Hook stato gioco
│   │   ├── useNightPhase.ts         # Hook fase notte
│   │   ├── useDayPhase.ts           # Hook fase giorno
│   │   ├── useVoting.ts             # Hook votazioni
│   │   ├── useSound.ts              # Hook audio
│   │   ├── useLocalStorage.ts       # Hook persistenza
│   │   └── useTimer.ts              # Hook timer
│   │
│   ├── store/
│   │   ├── gameStore.ts             # Store principale
│   │   ├── configStore.ts           # Store configurazione
│   │   └── historyStore.ts          # Store storico
│   │
│   ├── utils/
│   │   ├── roleAssignment.ts        # Logica assegnazione ruoli
│   │   ├── gameLogic.ts             # Logica di gioco
│   │   ├── victoryConditions.ts    # Verifiche vittoria
│   │   ├── nightResolution.ts       # Risoluzione notte
│   │   ├── roleData.ts              # Dati e descrizioni ruoli
│   │   └── constants.ts             # Costanti
│   │
│   ├── styles/
│   │   ├── globals.css
│   │   ├── themes.css               # Temi (chiaro/scuro)
│   │   └── animations.css           # Animazioni
│   │
│   ├── types/
│   │   └── index.ts                 # Tipi TypeScript
│   │
│   ├── App.tsx                      # Componente root
│   ├── main.tsx                     # Entry point
│   └── sw.ts                        # Service Worker
│
├── tests/
│   ├── unit/
│   │   ├── roleAssignment.test.ts
│   │   ├── gameLogic.test.ts
│   │   └── victoryConditions.test.ts
│   │
│   └── integration/
│       └── gameFlow.test.ts
│
├── .gitignore
├── package.json
├── tsconfig.json
├── vite.config.ts
├── README.md
└── LUPUS_IN_FABULA_REGOLE.md       # Regole complete (già creato)
```

---

## 🎮 Flusso dell'Applicazione

### 1. Schermata Iniziale
```
┌─────────────────────────┐
│   LUPUS IN FABULA      │
│                         │
│   [Nuova Partita]      │
│   [Riprendi Partita]   │
│   [Tutorial]           │
│   [Regole]             │
│   [Impostazioni]       │
└─────────────────────────┘
```

### 2. Setup Partita

#### 2.1 Inserimento Giocatori
```
Inserisci giocatori (7-24):
┌─────────────────────────┐
│ 1. [Nome giocatore 1___]│
│ 2. [Nome giocatore 2___]│
│ 3. [Nome giocatore 3___]│
│ ...                     │
│ [+ Aggiungi giocatore]  │
│                         │
│        [Avanti]         │
└─────────────────────────┘
```

#### 2.2 Selezione Ruoli
```
Selezione Ruoli (12 giocatori):

[x] Configurazione Automatica ✓

━━━━━━━━━━━━━━━━━━━━━━━━
Ruoli Obbligatori:
• Lupi Mannari: 3
• Veggente: 1
• Guardia del Corpo: 1

Ruoli Opzionali:
[ ] Strega
[ ] Medium
[x] Cacciatore
[ ] Cupido
[ ] Bambina
[ ] Anziano

Contadini: 6

        [Avanti]
```

### 3. Assegnazione Ruoli

```
┌─────────────────────────┐
│   ASSEGNAZIONE RUOLI    │
│                         │
│  Passa il dispositivo a │
│                         │
│      ★ MARCO ★          │
│                         │
│  [Mostra il mio ruolo]  │
└─────────────────────────┘

↓ (click)

┌─────────────────────────┐
│      🐺 LUPO MANNARO 🐺 │
│                         │
│  Sei un Lupo Mannaro!   │
│  Durante la notte       │
│  scegli una vittima con │
│  gli altri lupi.        │
│                         │
│  Gli altri lupi sono:   │
│  • GIULIA               │
│  • FRANCESCO            │
│                         │
│   [Ho capito, avanti]   │
└─────────────────────────┘

↓ (loop per ogni giocatore)
```

### 4. Fase Notte

```
┌─────────────────────────┐
│         🌙              │
│                         │
│      È NOTTE            │
│   Il villaggio dorme    │
│                         │
│  Giorno 1 - Notte 1     │
│                         │
│      [Inizia]           │
└─────────────────────────┘

↓

┌─────────────────────────┐
│   🐺 TURNO DEI LUPI 🐺  │
│                         │
│  Passa a MARCO (Lupo)   │
│                         │
│   [Sono pronto]         │
└─────────────────────────┘

↓

┌─────────────────────────┐
│  Lupi, scegliete la     │
│  vostra vittima:        │
│                         │
│  ○ Anna                 │
│  ○ Luca                 │
│  ○ Sofia                │
│  ○ Pietro               │
│  ...                    │
│                         │
│  [Conferma scelta]      │
└─────────────────────────┘

↓ (Veggente, Guardia, etc.)
```

### 5. Fase Giorno

```
┌─────────────────────────┐
│         ☀️              │
│                         │
│    IL VILLAGGIO         │
│    SI RISVEGLIA         │
│                         │
│  Giorno 1               │
│                         │
│      [Continua]         │
└─────────────────────────┘

↓

┌─────────────────────────┐
│   💀 STANOTTE È        │
│      MORTO/A           │
│                         │
│   ╔═══════════════╗    │
│   ║    LUCA 🌾    ║    │
│   ║  (Contadino)  ║    │
│   ╚═══════════════╝    │
│                         │
│      [Continua]         │
└─────────────────────────┘

↓

┌─────────────────────────┐
│     DISCUSSIONE         │
│                         │
│  Tempo rimasto: 5:00    │
│  ━━━━━━━━━━━━━━━━       │
│                         │
│  Discutete tra voi...   │
│                         │
│  [Inizia votazione]     │
│  [Salta discussione]    │
└─────────────────────────┘

↓

┌─────────────────────────┐
│     VOTAZIONE           │
│                         │
│  Passa a MARCO          │
│                         │
│  [Sono pronto]          │
└─────────────────────────┘

↓

┌─────────────────────────┐
│  Chi vuoi eliminare?    │
│                         │
│  ○ Anna                 │
│  ○ Sofia                │
│  ○ Pietro               │
│  ○ [Non voto]           │
│                         │
│  [Conferma voto]        │
└─────────────────────────┘

↓ (loop per ogni giocatore)

┌─────────────────────────┐
│  RISULTATI VOTAZIONE    │
│                         │
│  Sofia:  ████ 4 voti    │
│  Pietro: ███ 3 voti     │
│  Anna:   ██ 2 voti      │
│                         │
│  SOFIA viene eliminata! │
│                         │
│  [Mostra ruolo]         │
└─────────────────────────┘

↓

┌─────────────────────────┐
│   💀 SOFIA ERA          │
│                         │
│   ╔═══════════════╗    │
│   ║  🔮 VEGGENTE 🔮║    │
│   ╚═══════════════╝    │
│                         │
│  Il villaggio ha perso  │
│  un ruolo importante!   │
│                         │
│      [Continua]         │
└─────────────────────────┘
```

### 6. Fine Partita

```
┌─────────────────────────┐
│      🏆 VITTORIA! 🏆    │
│                         │
│   I LUPI HANNO VINTO!   │
│                         │
│  Sono rimasti:          │
│  • Marco (Lupo 🐺)      │
│  • Giulia (Lupo 🐺)     │
│  • Anna (Contadina 🌾)  │
│                         │
│  Durata: 23 minuti      │
│  Turni: 4               │
│                         │
│  [Mostra tutti i ruoli] │
│  [Nuova partita]        │
│  [Menu principale]      │
└─────────────────────────┘
```

---

## 🎨 Design e UI/UX

### Palette Colori

#### Tema Scuro (Default)
```css
:root {
  /* Colori principali */
  --bg-primary: #1a1a2e;        /* Sfondo principale */
  --bg-secondary: #16213e;      /* Sfondo carte */
  --bg-elevated: #0f3460;       /* Sfondo elementi elevated */
  
  /* Colori testo */
  --text-primary: #e8e8e8;
  --text-secondary: #a0a0a0;
  --text-disabled: #606060;
  
  /* Colori accento */
  --accent-primary: #e94560;    /* Rosso sangue */
  --accent-secondary: #533483;  /* Viola mistico */
  
  /* Colori ruoli */
  --color-wolf: #8b0000;        /* Rosso scuro */
  --color-village: #4a7c4e;     /* Verde */
  --color-lovers: #ff69b4;      /* Rosa */
  --color-neutral: #808080;     /* Grigio */
}
```

#### Colori Specifici Ruoli
```css
--role-lupo: #8b0000;
--role-contadino: #8b7355;
--role-veggente: #9370db;
--role-guardia: #4169e1;
--role-strega: #9932cc;
--role-medium: #483d8b;
--role-cacciatore: #a0522d;
--role-cupido: #ff1493;
--role-bambina: #ffb6c1;
--role-anziano: #696969;
--role-cavaliere: #b8860b;
```

### Tipografia
```css
/* Font principale */
font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;

/* Font titoli - stile medievale/fantasy */
font-family: 'Cinzel', 'Georgia', serif;

/* Dimensioni */
--text-xs: 0.75rem;    /* 12px */
--text-sm: 0.875rem;   /* 14px */
--text-base: 1rem;     /* 16px */
--text-lg: 1.125rem;   /* 18px */
--text-xl: 1.25rem;    /* 20px */
--text-2xl: 1.5rem;    /* 24px */
--text-3xl: 1.875rem;  /* 30px */
--text-4xl: 2.25rem;   /* 36px */
```

### Spaziatura
```css
--space-xs: 0.25rem;   /* 4px */
--space-sm: 0.5rem;    /* 8px */
--space-md: 1rem;      /* 16px */
--space-lg: 1.5rem;    /* 24px */
--space-xl: 2rem;      /* 32px */
--space-2xl: 3rem;     /* 48px */
```

### Componenti UI

#### Pulsanti
```
Primario: Sfondo accent, testo bianco, bordo arrotondato
Secondario: Outline accent, testo accent, trasparente
Disabilitato: Grigio, opacità ridotta
```

#### Card
```
Sfondo bg-secondary
Padding: space-lg
Border-radius: 1rem
Box-shadow: 0 4px 6px rgba(0, 0, 0, 0.3)
```

#### Liste Giocatori
```
Vivi: Sfondo normale, testo bianco
Morti: Sfondo più scuro, testo grigio, opacità 0.5, strikethrough
Selezionato: Bordo accent, sfondo accent/10
```

### Animazioni

```css
/* Transizione tra fasi */
@keyframes fadeOut {
  from { opacity: 1; }
  to { opacity: 0; }
}

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

/* Morte giocatore */
@keyframes deathAnimation {
  0% { transform: scale(1) rotate(0deg); opacity: 1; }
  50% { transform: scale(1.1) rotate(5deg); }
  100% { transform: scale(0.9) rotate(0deg); opacity: 0.5; }
}

/* Notte che cala */
@keyframes nightFall {
  from { filter: brightness(1); }
  to { filter: brightness(0.3); }
}

/* Alba */
@keyframes dawn {
  from { filter: brightness(0.3); }
  to { filter: brightness(1); }
}

/* Pulse per elementi interattivi */
@keyframes pulse {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.05); }
}
```

---

## 🔊 Audio e Suoni

### Effetti Sonori
```
- night-transition.mp3: Transizione verso la notte (gufo, grilli)
- day-transition.mp3: Transizione verso il giorno (gallo, uccellini)
- wolf-howl.mp3: Ululato quando si svegliano i lupi
- death.mp3: Suono morte (campane funebri)
- vote.mp3: Click votazione
- victory-village.mp3: Fanfara vittoria villaggio
- victory-wolves.mp3: Ululati vittoria lupi
- button-click.mp3: Click generico pulsanti
```

### Musica di Sottofondo (Loop)
```
- night-ambience.mp3: Atmosfera notturna (15-20 min)
- day-ambience.mp3: Atmosfera diurna tranquilla (15-20 min)
- tension.mp3: Musica tensione durante discussioni (10 min)
```

### Controlli Audio
```
- Volume master: 0-100%
- Toggle suoni: ON/OFF
- Toggle musica: ON/OFF
- Rispetta le preferenze del dispositivo (silenzioso/vibrazione)
```

---

## 💾 Gestione Stato e Persistenza

### LocalStorage Keys
```typescript
// Stato partita corrente
CURRENT_GAME_STATE = 'lupus:game:current'

// Configurazioni salvate
SAVED_CONFIGS = 'lupus:configs:saved'

// Preferenze utente
USER_PREFERENCES = 'lupus:preferences'

// Storico partite
GAME_HISTORY = 'lupus:history'

// Tutorial completato
TUTORIAL_COMPLETED = 'lupus:tutorial:completed'
```

### Salvataggio Automatico
```
- Ogni azione importante viene salvata immediatamente
- Timestamp di ultima modifica
- Versione schema dati (per migrazioni future)
- Compressione se > 1MB (LZ-string)
```

### Gestione Errori
```typescript
// Backup ridondante
try {
  localStorage.setItem(key, value);
  localStorage.setItem(key + ':backup', value);
} catch (e) {
  // Quota exceeded o errori
  alert("Memoria piena, elimina partite vecchie");
}

// Validazione al caricamento
function loadGameState() {
  try {
    const state = JSON.parse(localStorage.getItem(CURRENT_GAME_STATE));
    if (validateGameState(state)) {
      return state;
    }
  } catch {
    // Prova backup
    return loadBackup();
  }
}
```

---

## 🧪 Testing

### Unit Tests
```
- roleAssignment.test.ts: Test assegnazione casuale e bilanciata
- victoryConditions.test.ts: Test tutte le condizioni di vittoria
- nightResolution.test.ts: Test risoluzione azioni notturne
- gameLogic.test.ts: Test logica core
```

### Integration Tests
```
- gameFlow.test.ts: Test flusso completo partita
- Simulazione partita automatica
- Test edge cases (tutti morti insieme, pareggi, etc.)
```

### Manual Testing Checklist
```
□ Partita completa 8 giocatori
□ Partita completa 15 giocatori
□ Partita completa 24 giocatori
□ Vittoria villaggio
□ Vittoria lupi
□ Vittoria innamorati
□ Tutti i ruoli almeno una volta
□ Pareggi nelle votazioni
□ Guardia salva la vittima
□ Strega usa entrambe le pozioni
□ Cacciatore elimina al momento giusto
□ Morte innamorati consecutiva
□ Anziano linciato (perdita poteri)
□ Salvataggio e ripristino partita
□ Funzionamento offline
□ Responsive su vari dispositivi
```

---

## 📱 PWA (Progressive Web App)

### Manifest
```json
{
  "name": "Lupus in Fabula",
  "short_name": "Lupus",
  "description": "Gioca a Lupus in Fabula sul tuo dispositivo",
  "start_url": "/",
  "display": "standalone",
  "orientation": "portrait",
  "background_color": "#1a1a2e",
  "theme_color": "#e94560",
  "icons": [
    {
      "src": "/icons/icon-192.png",
      "sizes": "192x192",
      "type": "image/png",
      "purpose": "any maskable"
    },
    {
      "src": "/icons/icon-512.png",
      "sizes": "512x512",
      "type": "image/png",
      "purpose": "any maskable"
    }
  ]
}
```

### Service Worker
```typescript
// Cache statico
const CACHE_NAME = 'lupus-v1';
const STATIC_ASSETS = [
  '/',
  '/index.html',
  '/assets/main.js',
  '/assets/main.css',
  '/sounds/*',
  '/icons/*'
];

// Strategia: Cache First per assets, Network First per dati
```

### Installazione
```
- Banner "Installa app" su dispositivi supportati
- Prompt installazione dopo prima partita completata
- Icona home screen con branding
```

---

## 🚀 Roadmap di Sviluppo

### Fase 1: MVP (Minimum Viable Product) - 2 settimane
```
✓ Setup progetto
✓ Struttura base
✓ Setup giocatori
✓ Assegnazione ruoli base (Lupi, Contadini, Veggente, Guardia)
✓ Fase notte base
✓ Fase giorno base
✓ Votazione semplice
✓ Condizioni vittoria base
✓ UI minimale ma funzionale
```

### Fase 2: Ruoli Completi - 1 settimana
```
✓ Implementazione tutti i ruoli
✓ Strega con pozioni
✓ Medium
✓ Cacciatore
✓ Cupido e innamorati
✓ Ruoli avanzati (Bambina, Anziano, Cavaliere)
✓ Test tutte le interazioni
```

### Fase 3: UX e Polish - 1 settimana
```
✓ Design raffinato
✓ Animazioni fluide
✓ Feedback visivi
✓ Schermate privacy migliorate
✓ Tutorial interattivo
✓ Regole integrate
```

### Fase 4: Audio e Atmosfera - 3 giorni
```
✓ Effetti sonori
✓ Musica di sottofondo
✓ Controlli audio
✓ Test audio su vari dispositivi
```

### Fase 5: Features Avanzate - 1 settimana
```
✓ Salvataggio e ripristino
✓ Storico partite
✓ Configurazioni personalizzate
✓ Statistiche
✓ Modalità varianti
```

### Fase 6: PWA e Deployment - 3 giorni
```
✓ Service Worker
✓ Funzionamento offline
✓ Installabilità
✓ Testing cross-browser
✓ Deployment (Netlify/Vercel/GitHub Pages)
```

### Fase 7: Testing e Bug Fixing - 1 settimana
```
✓ Testing estensivo
✓ Bug fixing
✓ Ottimizzazioni performance
✓ Accessibilità
✓ Documentazione
```

**TOTALE STIMATO: 6-7 settimane**

---

## 📦 Deployment

### Hosting Consigliati (Gratuiti)

#### 1. Netlify (Consigliato)
```bash
# Deploy automatico da Git
- Connetti repository GitHub
- Build command: npm run build
- Publish directory: dist
- Deploy automatico ad ogni push
```

#### 2. Vercel
```bash
# Deploy con CLI
npm i -g vercel
vercel --prod
```

#### 3. GitHub Pages
```bash
# Deploy manuale
npm run build
gh-pages -d dist
```

### CI/CD Pipeline
```yaml
# .github/workflows/deploy.yml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
      - run: npm ci
      - run: npm run build
      - run: npm test
      - uses: netlify/actions/cli@master
        with:
          args: deploy --prod
```

---

## 🔐 Sicurezza e Privacy

### Considerazioni Privacy
```
✓ Nessun dato personale raccolto
✓ Nessuna tracciatura analitica (opzionale)
✓ Tutti i dati rimangono sul dispositivo
✓ Nessuna comunicazione con server esterni
✓ Possibilità di cancellare tutti i dati locali
```

### Sicurezza Informazioni
```
✓ Schermate di transizione obbligatorie
✓ Warning chiari prima di mostrare informazioni sensibili
✓ Timeout automatico se inattivo (opzionale)
✓ Possibilità di nascondere schermo rapidamente
✓ No log accessibili che rivelano ruoli durante partita
```

---

## 📚 Documentazione

### README.md
```markdown
- Descrizione progetto
- Come installare
- Come giocare
- Regole base
- FAQ
- Contributing
- Licenza
```

### Documentazione Tecnica
```
- Architettura
- Flusso dati
- API componenti
- Estendibilità (aggiungere nuovi ruoli)
- Troubleshooting
```

### Documentazione Utente
```
- Tutorial in-app
- Video guida (opzionale)
- Regole complete consultabili
- Tips & tricks
```

---

## 🎯 Metriche di Successo

### KPI Tecnici
- [ ] Lighthouse Score > 90
- [ ] First Contentful Paint < 1.5s
- [ ] Total Bundle Size < 500KB (gzipped)
- [ ] Zero errori console
- [ ] Funzionamento offline al 100%

### KPI UX
- [ ] Tempo medio setup partita < 3 minuti
- [ ] Tasso completamento partite > 90%
- [ ] Nessuna confusione nelle transizioni privacy
- [ ] Feedback positivo da playtest (>4/5)

---

## 🔮 Features Future (Post-MVP)

### V2.0
- [ ] Multilingua (Inglese, Francese, Spagnolo)
- [ ] Modalità online multiplayer (richiede backend)
- [ ] Nuovi ruoli custom
- [ ] Temi grafici alternativi
- [ ] Modalità "Party" con effetti speciali
- [ ] Integrazione con smart speaker per narratore audio
- [ ] Modalità torneo

### V3.0
- [ ] Editor di ruoli custom
- [ ] Marketplace scenari community
- [ ] Statistiche avanzate e grafici
- [ ] Achievement/badge
- [ ] Classifica globale (se online)

---

## 🤝 Contributing

### Come Contribuire
```
1. Fork del repository
2. Crea branch feature (git checkout -b feature/AmazingFeature)
3. Commit changes (git commit -m 'Add AmazingFeature')
4. Push to branch (git push origin feature/AmazingFeature)
5. Open Pull Request
```

### Convenzioni Codice
```
- ESLint + Prettier
- Conventional Commits
- Commenti JSDoc per funzioni pubbliche
- Test per nuove features
```

---

## 📄 Licenza

```
MIT License o GPL v3 (da decidere)
```

---

## 📞 Contatti e Supporto

```
- GitHub Issues per bug e feature request
- Discord/Telegram per community (opzionale)
- Email supporto
```

---

## ✅ Checklist Pre-Launch

### Funzionalità
- [ ] Tutte le features MVP implementate
- [ ] Tutti i ruoli funzionanti
- [ ] Condizioni vittoria corrette
- [ ] Salvataggio/ripristino funzionante

### Qualità
- [ ] Zero bug critici
- [ ] Testing su almeno 3 dispositivi diversi
- [ ] Testing su almeno 3 browser diversi
- [ ] Performance ottimali
- [ ] Accessibilità base

### Contenuti
- [ ] Tutte le descrizioni ruoli complete
- [ ] Tutorial completo
- [ ] Regole integrate
- [ ] README completo
- [ ] Licenza aggiunta

### Deployment
- [ ] Build production ottimizzata
- [ ] PWA funzionante
- [ ] Dominio configurato (opzionale)
- [ ] HTTPS attivo
- [ ] Analytics configurato (opzionale)

### Marketing
- [ ] Screenshot per store/social
- [ ] Video demo (opzionale)
- [ ] Landing page
- [ ] Social media ready

---

## 🎉 Conclusione

Questo piano fornisce una roadmap completa per sviluppare un'applicazione web client-only per Lupus in Fabula. L'applicazione sarà:

✅ **Facile da usare**: Interfaccia intuitiva, passaggio dispositivo guidato
✅ **Completa**: Tutti i ruoli e varianti del gioco
✅ **Offline-first**: Nessuna connessione richiesta
✅ **Mobile-optimized**: Pensata per smartphone e tablet
✅ **Privacy-focused**: Meccanismi per proteggere le informazioni sensibili
✅ **Atmosferica**: Audio, animazioni, design immersivo

L'obiettivo è creare l'app definitiva per giocare a Lupus in Fabula senza bisogno di carte fisiche, narratore umano (opzionale), e con un'esperienza utente ottimale.

**Tempo di sviluppo stimato**: 6-7 settimane per un singolo developer full-time.
**Stack consigliato**: React + Vite + Tailwind + Zustand
**Hosting consigliato**: Netlify o Vercel

🚀 **Pronto a iniziare lo sviluppo!**

