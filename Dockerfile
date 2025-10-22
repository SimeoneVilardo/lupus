FROM node:18-alpine

WORKDIR /app

# Copia package.json e package-lock.json
COPY package*.json ./

# Installa le dipendenze
RUN npm install

# Copia tutto il codice sorgente
COPY . .

# Espone la porta 5173 (porta di default di Vite)
EXPOSE 5173

# Avvia il server di sviluppo Vite
CMD ["npm", "run", "dev", "--", "--host", "0.0.0.0", "--debug"]

