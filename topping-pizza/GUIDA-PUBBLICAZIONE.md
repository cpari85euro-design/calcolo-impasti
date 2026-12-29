# Pubblicare su Google Play (USA)

## 1. Account sviluppatore
- Apri https://play.google.com/console e crea un account (quota una tantum di 25 $, a memoria: verifica in fase di iscrizione).
- Con un account **personale** nuovo Google chiede un test chiuso con almeno 12 tester iscritti per 14 giorni di fila prima della pubblicazione. Recluta 15-20 persone: se scendi sotto 12 il requisito salta.
- Pubblica il file `store/privacy-policy.html` a un indirizzo web pubblico: Play chiede il link.

## 2. Crea l'app
- Nome: vedi `store/listing-en-US.md`. Lingua predefinita: English (United States). Tipo: App. Gratuita.
- Attenzione: un'app pubblicata gratis non può diventare a pagamento.
- L'identificativo `it.impasti.topping` è definitivo dopo il primo caricamento.

## 3. Contenuti dell'app
| Sezione | Risposta |
|---|---|
| Norme sulla privacy | link alla pagina privacy |
| Annunci | No |
| Accesso all'app | Tutte le funzioni disponibili senza accesso |
| Classificazione contenuti | Categoria utilità; "No" a violenza, sesso, droghe, azzardo, interazione tra utenti |
| Pubblico di destinazione | 13 anni e oltre (non selezionare fasce sotto i 13) |
| Sicurezza dei dati | Nessun dato raccolto, nessun dato condiviso |
| App governative, finanziarie, salute | No |

## 4. Scheda dello store
Testi in `store/listing-en-US.md`. Icona `icon-512.png`, grafica `feature-1024x500.png`, schermate `phone-1` … `phone-5`.

## 5. Test chiuso
1. Test > Test chiuso > crea il canale e scegli il paese dei tester (l'Italia, se sono qui).
2. Carica il file `.aab`. Accetta la firma dell'app di Google Play.
3. Aggiungi le mail dei tester e manda loro il link di iscrizione.
4. Fai usare l'app davvero e annota i commenti: Google li chiede nel modulo finale.

## 6. Produzione
Dopo i 14 giorni chiedi l'accesso alla produzione. Poi Produzione > Paesi > **solo Stati Uniti** > carica la stessa versione > invia in revisione.

## Compilare
Apri la cartella in Android Studio, poi Build > Generate App Bundles. Da terminale: `./gradlew bundleRelease` (Windows: `gradlew.bat bundleRelease`).
File prodotto: `app/build/outputs/bundle/release/app-release.aab`.
Per ogni aggiornamento aumenta `versionCode` in `app/build.gradle`.

## Chiave di firma
`upload.jks` e `keystore.properties` firmano i caricamenti. Tienine una copia al sicuro, non metterli su GitHub e non mandarli a nessuno.

## File già pronti
- `topping-pizza-1.0-PLAY.aab`: da caricare su Play.
- `topping-pizza-1.0-PROVA.apk`: da installare sul telefono per provarla. Disinstallala prima di installare la versione da Play, perché la firma è diversa.
