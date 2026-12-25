# PitchLab – Scheda progetto (da allegare quando si riprende il lavoro)

## Cos'è
App per allenatori e match analyst di calcio. È una web app installabile (PWA) che funziona su PC, iPhone e Android ed è pubblicata su GitHub Pages (repository `pitchlab`).
- Lingua: solo italiano.
- Colori "Campo notturno": verde #16A34A, lime #A3E635, grafite #0F172A, bianco.
- I dati restano sul dispositivo (localStorage, chiave `pitchlab_data_v1`), con backup esportabile e importabile in JSON.

## File
| File | Contenuto |
|---|---|
| index.html | Struttura, barra in alto, menu in basso |
| style.css | Tutta la grafica |
| app.js | Tutta la logica dell'app (modulo Allenatore) |
| exercises.js | Libreria di 158 esercizi e 16 allenamenti pronti |
| sw.js | Funzionamento offline (alzare la versione della cache a ogni aggiornamento, ora `pitchlab-v2`) |
| manifest.json, logo.svg, icon-192.png, icon-512.png, apple-touch-icon.png | Icona e installazione |

## Stato: versione 2, modulo Allenatore completo
1. **Squadra**: nome, categoria scelta da elenco, stagione, allenatore.
2. **Rosa**: giocatori con numero, ruolo principale, ruoli da provare, piede, stato (disponibile, infortunato, squalificato, non disponibile) e note; filtri per reparto e ricerca.
3. **Scheda giocatore**:
   - 10 caratteristiche da 1 a 10 con grafico radar;
   - 11 test atletici con storico, record, andamento e grafico;
   - presenze in percentuale, voto medio e storico delle valutazioni.
4. **Test di squadra**: inserimento di un test per tutta la rosa in una sola schermata.
5. **Allenamenti**:
   - si creano da allenamento pronto (filtrabile per fase e obiettivo) oppure da zero;
   - modalità ibrida: libreria più esercizi "Miei";
   - 4 sezioni (Attivazione, Parte centrale, Partita a tema, Defaticamento) con durata modificabile, ordine e totale automatico;
   - note, duplica ed elimina.
6. **Presenze** per allenamento: P (presente), A (assente), G (giustificato), I (infortunato), più il pulsante "Tutti presenti".
7. **Valutazioni** per allenamento: voto da 4 a 10, ruolo provato con esito, nota.
8. **Esercizi**: libreria con ricerca e filtri per 13 categorie; esercizi personali con etichetta "Miei" (creare, modificare, eliminare, copiare dalla libreria).
9. **Partite**:
   - avversario, data, casa o trasferta, competizione, risultato;
   - moduli a 11, 9, 7 e 5 giocatori;
   - formazione sul campo toccando le posizioni, panchina, note;
   - condivisione della formazione come immagine.
10. **Home**: prossimo allenamento, prossima partita, presenze delle ultime 5 sedute, indisponibili, azioni rapide, backup.

## Prossimi passi possibili
- Modulo Match Analyst: eventi della partita con timestamp e video, statistiche per giocatore.
- Disegno della lavagna tattica per gli esercizi.
- Statistiche stagionali (minuti giocati, gol, ammonizioni).
- Esportazione PDF dell'allenamento.
