# PitchLab – Scheda progetto (da allegare quando si riprende il lavoro)

## Cos'è
App per allenatori e match analyst di calcio. È una web app installabile (PWA) che funziona su PC, iPhone e Android ed è pubblicata su GitHub Pages (repository `pitchlab`).
- Lingua: solo italiano.
- Colori "Campo notturno": verde #16A34A, lime #A3E635, grafite #0F172A, bianco.
- I dati restano sul dispositivo (localStorage, chiave `pitchlab_data_v1`), con backup JSON esportabile e importabile.

## Come riprendere il lavoro
Allegare come file singoli (niente zip): `app.js`, `exercises.js`, `diagrams.js`, `style.css`, `index.html`, `sw.js` e questo file (`pdf.min.mjs` e `pdf.worker.min.mjs` non servono: sono librerie fisse). Se la chat non accetta `.js` o `.md`, aggiungere `.txt` al nome.

## File
| File | Contenuto |
|---|---|
| index.html | Struttura, barra in alto, menu in basso, area di stampa |
| style.css | Grafica, compresa la grafica del PDF |
| app.js | Tutta la logica dell'app |
| exercises.js | 158 esercizi e 16 allenamenti pronti |
| diagrams.js | Motore degli schemi grafici e schemi della libreria (92 su 158) |
| sw.js | Funzionamento offline: alzare la versione della cache a ogni aggiornamento (ora `pitchlab-v45`) |
| pdf.min.mjs, pdf.worker.min.mjs | Lettore PDF (pdf.js, licenza Apache 2.0) usato da "Importa da PDF" (non cambiano) |
| manifest.json, logo.svg, icon-192.png, icon-512.png, apple-touch-icon.png | Icona e installazione (non cambiano) |

## Stato: versione 4.5
**Dalla v2:**
- squadra;
- rosa;
- scheda giocatore (caratteristiche con radar, test, presenze, valutazioni);
- test di squadra;
- allenamenti pronti, personalizzati o ibridi con esercizi "Miei";
- presenze e valutazioni;
- libreria esercizi;
- partite con formazione e immagine da condividere;
- Home con backup.

**Novità della v3:**
1. **Indisponibili:** rientro previsto e motivo; avviso quando la data di rientro è superata; visibili in Rosa, Home, scheda giocatore e scelta della formazione.
2. **Partita con 4 schede:**
   - **Formazione:** giocatori trascinabili, numeri di maglia per singola partita (anche automatici), panchina, note.
   - **Avversari:** secondo campo con modulo, posizioni, numero e nome degli avversari, note.
   - **Tattica:** lavagna con le due squadre e tre fasi (Base, In possesso, Non possesso), ognuna con posizioni e frecce proprie; frecce in 4 colori, continue (passaggio) o tratteggiate (movimento); immagine da condividere.
   - **Gara:** durata, giornata, risultato, sostituzioni, gol con assist, cartellini, minutaggio automatico; a un rosso si può segnare subito il giocatore come squalificato.
3. **Concludi e archivia partita**, con la giornata. Le partite si dividono tra "In programma" e "Archiviate"; quelle passate e non concluse sono segnate "Da concludere".
4. **Scheda giocatore → Partite:** presenze, partite da titolare, minuti, gol, assist, gialli, rossi, minuti a partita.
5. **PDF dell'allenamento:** stampa o "Salva come PDF" con barra dei tempi, esercizi descritti, materiale da preparare e spazio per le note.
6. **Esercizi "Miei":** campo per un link video.
7. **Avviso "Nuova versione disponibile"** con pulsante Aggiorna.

**Novità della v4:**
1. **Schemi grafici degli esercizi** in stile lavagna: campo a strisce, squadre A (blu), B (rossa), jolly (giallo), portiere, mister, coni, palloni, sagome, porticine, porte, scalette, zone; passaggio (rosso continuo), movimento (nero tratteggiato), conduzione (nero ondulato).
   - 40 schemi pronti: tutti gli esercizi di Attivazione (a01-a12), Passaggio e controllo (p01-p14), Possesso e rondo (r01-r14).
   - Anteprima nella lista esercizi e schema grande nella scheda.
   - **Editor** per gli esercizi "Miei": 3 tipi di campo, 16 strumenti, frecce anche curve seguendo il dito, lettere sui giocatori, annulla, svuota. "Copia nei Miei" copia anche lo schema.
2. **Nuovo PDF** in stile scheda professionale: tabella orari (Tempo · Fase · Titolo · Min), schema a sinistra e testo a destra per ogni esercizio, inizio e durata di ogni blocco, materiale, note.
3. **Campionato (Tuttocampo):** in Partite → 🏆 Campionato, con i widget ufficiali di classifica, risultati e marcatori; scorciatoia in Home.
4. **Aggiornamenti:** in Home i pulsanti "Cerca aggiornamenti" e "Forza aggiornamento" (svuota la cache e ricarica senza toccare i dati).

**Novità della v4.5:**
- **52 nuovi schemi:** Dribbling e 1 contro 1 (d01-d12), Tiro e finalizzazione (t01-t14), Costruzione (c01-c14), Fase difensiva (f01-f12). Totale 92 su 158.
- **Nuovo PDF PitchLab** creato dall'app stessa (funziona anche da cellulare): intestazione scura con logo, riquadri riassuntivi, "linea del tempo" (altezza = intensità), programma, una scheda colorata per esercizio (schema a sinistra; organizzazione, svolgimento, regole e varianti a destra; giocatori, durata, intensità, materiale; spazio note), materiale da preparare, numeri di pagina. Alla fine: Condividi o salva / Scarica / Apri.
- **Importa da PDF** (Allenamenti → + Allenamento → Importa da PDF): legge il testo del PDF; se il PDF contiene solo immagini usa l'OCR (Tesseract.js, scaricato da internet al primo uso). Riconosce titolo, data, ora, blocchi ("Blocco 1 | Titolo (0'-20')"), area, giocatori, volume e descrizione, e ritaglia in automatico lo schema dalla pagina. Schermata di controllo con modifica dei campi, ritaglio manuale, scelta della parte e della categoria, suggerimento di un esercizio simile della libreria. Gli esercizi vengono salvati nei "Miei" con l'immagine.
- **Immagine negli esercizi "Miei":** dalla galleria o dalla fotocamera, compressa in automatico, salvata in IndexedDB (database `pitchlab_img`) e inclusa nel backup (campo `imgs`).
- "Forza aggiornamento" ora agisce solo su cache e service worker di PitchLab.

## Da fare (in ordine)
1. **Account e squadra condivisa:** registrazione, ingresso in una squadra esistente, ruoli (allenatore, allenatore in seconda, preparatore atletico, preparatore dei portieri, match analyst, dirigente) e permessi scelti dall'allenatore. Richiede un servizio online (proposta: Supabase). Comprende la sincronizzazione tra PC e cellulare, più squadre, l'archivio delle stagioni e lo storico delle annate.
2. **Schemi mancanti (66):** Pressing e transizioni (x01-x12), Partite a tema (g01-g14), Calci piazzati (k01-k08), Portieri (g20-g31), Atletica (h01-h16), Defaticamento (z01-z04); poi descrizioni più ricche.
3. **Codice a moduli ("ecosostenibile"):** dividere app.js in file separati prima degli account.
4. **Match Analyst:** eventi con timestamp e video, statistiche per giocatore.
