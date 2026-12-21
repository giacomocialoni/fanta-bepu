# Fanta BePu

Un fantagioco di coppia: ogni giorno ci si danno punti a vicenda, con classifica e diario. Si installa sulla schermata Home e sincronizza due telefoni.

È un sito statico, senza passaggi di build. I dati stanno in Cloud Firestore e si leggono solo dopo l'accesso con uno dei due account indicati nelle regole.

| File | Contenuto |
|---|---|
| `index.html`, `style.css`, `app.js` | la pagina e il gioco |
| `db.js` | accesso e sincronizzazione |
| `config.js` | dati del progetto Firebase (pubblici per natura) |
| `firestore.rules` | modello delle regole di accesso |
| `sw.js`, `manifest.webmanifest`, `icone/` | installazione e uso offline |
| `vendor/` | SDK Firebase 13.5.1 e caratteri Fredoka e Nunito (licenza OFL) |

## Configurazione

1. In [Firebase](https://console.firebase.google.com) crea un progetto con il piano gratuito.
2. In Authentication attiva **Email/password**, aggiungi i due utenti e disattiva la registrazione di nuovi account.
3. Crea un database Firestore in modalità produzione e incolla nella scheda Regole il testo di `firestore.rules`, con le due email vere.
4. Registra un'app web e copia i suoi dati in `config.js`.

Email, password e punti non vanno mai salvati in questo repository, che è pubblico.

## Dati

`gioco/regole` contiene nomi e voci. `mesi/AAAA-MM_a` e `mesi/AAAA-MM_b` contengono i punti dati ogni mese da ciascun giocatore.
