# Small Giants clone
Questo è un progetto base professionale che utilizza un flusso di lavoro automatizzato. Compila i template **Pug** in HTML, processa **Sass** in CSS e gestisce le risorse statiche con **Live Reload** (aggiornamento automatico del browser).


## 📋 Requisiti Preliminari
È necessario avere **Node.js** installato sul sistema per eseguire gli script di automazione.

### **Su Windows**
1. Scarica l'installer **LTS** da [nodejs.org](https://nodejs.org/).
2. Esegui il file `.msi` e segui i passaggi (clicca sempre su "Next").
3. **IMPORTANTE:** Una volta installato, **chiudi e riapri** il terminale (CMD o PowerShell) affinché riconosca i nuovi comandi.
4. Verifica l'installazione scrivendo:
```dos
node -v
npm -v
```

### **Su Linux (Ubuntu/Debian)**
```
sudo apt update
sudo apt install -y nodejs npm
node -v
```

## Installazione e Configurazione
Una volta installato Node.js, segui questi passaggi nella cartella del progetto:
### 1. Installare le dipendenze locali:

Questo comando scarica Bootstrap, Sass, Pug e gli strumenti di sviluppo necessari:
       
        npm install

🚩 Nota: Il progetto si aprirà su http://localhost:3001. Ogni volta che salverai una modifica ai file .pug o .scss, il browser si aggiornerà da solo.


## Struttura del Progetto

Per mantenere l'ordine, il progetto è diviso in cartelle di Origine (dove programmi) e Destinazione (dove viene generata la web):

| Cartella / File | Funzione |
| :--- | :--- |
| `views/` | ✍️ Scrivi qui i tuoi file **.pug** (template). |
| `scss/` | 🎨 Scrivi qui i tuoi stili **.scss** (Sass). |
| `assets/` | 🖼️ Inserisci qui immagini, logo e icone SVG. |
| `public/` | 📦 **Risultato Finale.** Qui vengono generati i file `.html` e `.css` letti dal browser. |


## Comandi Disponibili

* `npm run dev`: Avvia la modalità sviluppo (Monitoraggio modifiche + Server + Live Reload).
* `npm run clean`: Pulisce la cartella public/ eliminando i vecchi file.
* `npm run copy:assets`: Copia manualmente le immagini dalla radice alla cartella pubblica.

## 💡 Note Importanti

*   Non modificare direttamente la cartella `public/`: Qualsiasi modifica manuale verrà sovrascritta dai compilatori di Pug e Sass. Modifica sempre i file in `views/` e `scss/`.

*   Git: Il file `.gitignore` è già configurato per non caricare la cartella `node_modules/`. Quando scarichi il progetto su un nuovo PC, devi sempre eseguire prima `npm install`.
