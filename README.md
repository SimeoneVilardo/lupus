# 🐺 Lupus in Fabula - Web App

Applicazione web client-only per giocare a **Lupus in Fabula** (Werewolf/Mafia) passando un singolo dispositivo tra i giocatori.

## 🎮 Caratteristiche

- **Client-only**: Nessun server richiesto, tutto funziona localmente
- **7-24 giocatori**: Supporto per partite di qualsiasi dimensione
- **Ruoli implementati**:
  - 🐺 Lupi Mannari
  - 👨‍🌾 Contadini
  - 🔮 Veggente
  - 🛡️ Guardia del Corpo
  - 🧙‍♀️ Strega
  - 🏹 Cacciatore
- **Votazione segreta**: Ogni giocatore vota privatamente
- **Salvataggio automatico**: La partita viene salvata nel browser
- **UI moderna**: Tema scuro e interfaccia intuitiva

## 🚀 Come avviare l'applicazione

### Opzione 1: Con Docker (consigliato)

#### Metodo A - Con Docker Compose (più semplice):
```bash
docker-compose up
```
L'applicazione sarà disponibile su `http://localhost:5173`

Per fermare: `Ctrl+C` oppure `docker-compose down`

#### Metodo B - Comando Docker oneliner:
```bash
docker build -t lupus-app . && docker run -p 5173:5173 -v $(pwd)/src:/app/src lupus-app
```

L'applicazione sarà disponibile su `http://localhost:5173`

> **Nota**: Il flag `-v $(pwd)/src:/app/src` monta la cartella `src` per avere hot-reload durante lo sviluppo.

**Comandi separati**:
```bash
# Build dell'immagine
docker build -t lupus-app .

# Avvia il container
docker run -p 5173:5173 lupus-app
```

**Per fermare il container**:
```bash
docker ps  # trova il CONTAINER ID
docker stop <CONTAINER_ID>
```

### Opzione 2: Installazione locale

#### Prerequisiti

- **Node.js** (versione 16 o superiore)
- **npm** (incluso con Node.js)

#### Installazione e avvio

1. **Installa le dipendenze**:
   ```bash
   npm install
   ```

2. **Avvia il server di sviluppo**:
   ```bash
   npm run dev
   ```

3. **Apri il browser**:
   L'applicazione sarà disponibile su `http://localhost:5173`

### Build per produzione

Per creare una versione ottimizzata per il deploy:

```bash
npm run build
```

I file compilati saranno nella cartella `dist/`.

Per testare la build:

```bash
npm run preview
```

## 📖 Come giocare

### Setup
1. Inserisci i nomi di tutti i giocatori (minimo 7, massimo 24)
2. Clicca su "Inizia Partita"

### Assegnazione ruoli
- Passa il dispositivo a ogni giocatore
- Ogni giocatore vedrà privatamente il proprio ruolo
- I lupi vedranno anche chi sono gli altri lupi

### Fase Notte
- Il dispositivo viene passato ai vari ruoli in sequenza:
  1. **Lupi**: Scelgono una vittima
  2. **Veggente**: Scopre se un giocatore è un lupo
  3. **Guardia**: Protegge un giocatore
  4. **Strega**: Può salvare la vittima o uccidere qualcuno

### Fase Giorno
1. Vengono annunciate le morti della notte
2. Inizia la votazione:
   - Passa il dispositivo a ogni giocatore
   - Ogni giocatore vota segretamente chi eliminare
3. Il giocatore più votato viene eliminato
4. Si torna alla fase notte

### Vittoria
- **Villaggio vince**: Tutti i lupi sono morti
- **Lupi vincono**: I lupi sono pari o superiori ai contadini

## 🎯 Regole semplificate

- **Lupi Mannari**: Di notte scelgono una vittima insieme
- **Veggente**: Ogni notte scopre se un giocatore è un lupo
- **Guardia**: Ogni notte protegge un giocatore dai lupi
- **Strega**: Ha 2 pozioni (una di vita, una di morte) da usare una volta sola
- **Cacciatore**: Quando muore, elimina un altro giocatore
- **Contadini**: Non hanno poteri speciali, devono trovare i lupi

## 🛠️ Tecnologie utilizzate

- **React 18** - Framework UI
- **Vite** - Build tool
- **JavaScript (ES6+)** - Linguaggio
- **CSS3** - Styling
- **LocalStorage** - Persistenza stato

## 📁 Struttura del progetto

```
lupus/
├── public/
│   └── wolf.svg              # Icona dell'app
├── src/
│   ├── components/
│   │   ├── Setup.jsx         # Setup giocatori
│   │   ├── RoleReveal.jsx    # Rivelazione ruoli
│   │   ├── NightPhase.jsx    # Fase notturna
│   │   ├── DayPhase.jsx      # Fase diurna e votazione
│   │   └── EndGame.jsx       # Schermata finale
│   ├── utils/
│   │   └── gameLogic.js      # Logica di gioco
│   ├── styles/
│   │   └── App.css           # Stili globali
│   ├── App.jsx               # Componente principale
│   └── main.jsx              # Entry point
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## 🎨 Personalizzazione

Per modificare i colori o lo stile, edita le variabili CSS in `src/styles/App.css`:

```css
:root {
  --bg-primary: #1a1a2e;
  --accent-primary: #e94560;
  /* ... altre variabili */
}
```

## 📝 Note

- La partita viene salvata automaticamente nel browser
- Puoi ricominciare una nuova partita in qualsiasi momento
- Se chiudi il browser, la partita rimane salvata (usa LocalStorage)
- Per cancellare una partita salvata, clicca su "Ricomincia Partita"

## 🤝 Contributi

Sentiti libero di migliorare l'applicazione! Possibili aggiunte future:
- Nuovi ruoli (Cupido, Innamorati, Anziano, Bambina)
- Timer per le discussioni
- Modalità multilingua
- Temi grafici alternativi
- Statistiche avanzate

## 📄 Licenza

Questo progetto è open source e libero da utilizzare.

---

**Buon divertimento! 🐺🌙**

