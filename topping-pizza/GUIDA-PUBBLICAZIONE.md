# Pubblicare su Google Play (prima Italia, poi USA)

Non serve Android Studio: basta caricare il file `.aab` dal browser.

## 1. Account sviluppatore
- Apri https://play.google.com/console e crea un account (quota una tantum di 25 $, a memoria: verifica in fase di iscrizione).
- Con un account **personale** nuovo Google chiede un test chiuso con almeno 12 tester iscritti per 14 giorni di fila prima della pubblicazione. Recluta 15-20 persone: se scendi sotto 12 il requisito salta.
- Pagina privacy già online: https://cpari85euro-design.github.io/calcolo-impasti/privacy-topping-pizza.html
- Per l'Unione Europea Google chiede di dichiarare se sei un operatore commerciale. Se lo sei, i tuoi contatti diventano pubblici sulla scheda. Leggi le definizioni in console prima di rispondere.

## 2. Crea l'app
- Nome: vedi `store/listing-it-IT.md`. Lingua predefinita: Italiano. Tipo: App. Gratuita.
- Attenzione: un'app pubblicata gratis non può diventare a pagamento.
- L'identificativo `it.impasti.topping` è definitivo dopo il primo caricamento.

## 3. Contenuti dell'app
| Sezione | Risposta |
|---|---|
| Norme sulla privacy | https://cpari85euro-design.github.io/calcolo-impasti/privacy-topping-pizza.html |
| Annunci | No |
| Accesso all'app | Tutte le funzioni disponibili senza accesso |
| Classificazione contenuti | Categoria utilità; "No" a violenza, sesso, droghe, azzardo, interazione tra utenti |
| Pubblico di destinazione | 13 anni e oltre (non selezionare fasce sotto i 13) |
| Sicurezza dei dati | Nessun dato raccolto, nessun dato condiviso |
| App governative, finanziarie, salute | No |

## 4. Scheda dello store
Italia: testi in `store/listing-it-IT.md`, grafica e 6 schermate in `store/it/`, icona `store/icon-512.png`. Il testo alternativo di ogni immagine è in fondo allo stesso file.
Inglese (serve quando apri agli USA): `store/listing-en-US.md`, grafica e schermate direttamente in `store/`.
Se cambiano ricette o aspetto dell'app, rifai le immagini con `node store/genera.js` e ricontrolla i numeri nei testi («Oltre 1.000», 48 e 43 gusti).

## 5. Test chiuso
1. Test > Test chiuso > crea il canale e scegli Italia.
2. Carica il file `.aab`. Accetta la firma dell'app di Google Play.
3. Aggiungi le mail dei tester e manda loro il link di iscrizione.
4. Fai usare l'app davvero e annota i commenti: Google li chiede nel modulo finale.

## 6. Produzione
Dopo i 14 giorni chiedi l'accesso alla produzione. Poi Produzione > Paesi > **solo Italia** > carica la stessa versione > invia in revisione.

## 7. Poi gli USA
Aggiungi la traduzione inglese della scheda e gli Stati Uniti tra i Paesi. L'app è già in inglese con once e libbre: non serve un nuovo file.

## Compilare
Apri la cartella in Android Studio, poi Build > Generate App Bundles. Da terminale: `./gradlew bundleRelease` (Windows: `gradlew.bat bundleRelease`).
File prodotto: `app/build/outputs/bundle/release/app-release.aab`.
Per ogni aggiornamento aumenta `versionCode` in `app/build.gradle`.

## Chiave di firma
`upload.jks` e `keystore.properties` firmano i caricamenti. Sono consegnati a parte (`chiave-play-PRIVATA.zip`) e non stanno in questa cartella. Tienine due copie al sicuro, non metterli su GitHub e non mandarli a nessuno.
Per compilare una nuova versione copiali qui, accanto a questa guida, e toglili prima di condividere la cartella.

## File già pronti
- `topping-pizza-2.2-PLAY.aab`: da caricare su Play.
- `topping-pizza-2.2-PROVA.apk`: da installare sul telefono per provarla. Disinstallala prima di installare la versione da Play, perché la firma è diversa.
