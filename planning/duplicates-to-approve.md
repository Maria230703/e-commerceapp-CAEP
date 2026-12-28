# Doppioni da approvare prima della cancellazione

Stato: **nessuno scenario è stato cancellato.** Questo elenco aspetta l'approvazione di Gianluca.
Fonte: lettura con gli strumenti CAIP del 2026-12-28 e rilettura per intero delle coppie fatta dal CAIP Composer.

Come leggere le tabelle:
- **Id vecchio**: documento vecchio (italiano) e coda dell'id dello scenario. L'id completo si risolve con `caipGherkinSearchScenarios` al momento della cancellazione.
- **Id nuovo**: nodo C4 nuovo (inglese) e coda dell'id dello scenario che copre il vecchio.
- Alcuni nuovi sono stati completati dal Composer con i dettagli che avevano solo i vecchi (vedi "Dettagli già portati nei nuovi").

Prima di cancellare vanno rimappati i trace elencati in fondo.

## A. Decisi da Gianluca (5)

| Id vecchio | Id nuovo | Motivo |
|---|---|---|
| `couponcode` QAD-070 | `order-rules` 6KMFSS, `couponcode` QAD-060 | C7. Titolo e testo parlano di "più articoli", ma conta il subtotale sopra 50 €. |
| `scheda_prodotto` PRDT-5WKGS6 | `product-detail` 3FFCKK | C2. Ordine "prezzo, Aggiungi" contro "prezzo, link, Aggiungi". |
| `galleria_immagini` NNT-060 | `product-gallery` 48FXTE | C3. Trasparenza 50% contro bordo chiaro e `aria-pressed`. |
| `lingua` LNG-3Q3RDZ | `language-switcher` 2Y7N9Z | C4. "Italiano"/"Spagnolo" contro "Italian"/"Spanish" nel sito inglese. Il ritorno all'italiano è in 7E2GJ5. |
| `language-state` STT-9JBSY7 | `language-state` 8DN3DY, `lingua` 6A3P6V | C5. Dice che Preferiti, pagamento, esito e reso possono restare in italiano. 8DN3DY ora include queste pagine. |

## B. Identici (nuovo copre il vecchio)

### B1. Carrello e spedizione (17)

| Id vecchio | Id nuovo | Motivo |
|---|---|---|
| `carrello` KWT-010 | `cart-overview` 4MHMRA | Carrello vuoto. |
| `carrello` KWT-020 | `cart-overview` 7AJTE5 | Il riepilogo non è su Scopri. |
| `carrello` KWT-030 | `cart-overview` 65FQ5E | Aprire il carrello dal pulsante. |
| `carrello` KWT-040 | `cart-state` 3M5BW4 | Aggiungere dalla scheda. |
| `carrello` KWT-050 | `cart-state` 9WNYMW | Aggiungere due volte lo stesso articolo. |
| `carrello` KWT-060 | `cart-overview` 7VMC2M | Aumentare la quantità. |
| `carrello` KWT-070 | `cart-overview` 9VN4JS | Quantità a zero toglie la riga. |
| `carrello` KWT-080 | `cart-overview` 5KRDPK | Pulsanti quantità in verticale. |
| `carrello` KWT-090 | `cart-state` 29SES6 | Il carrello resta dopo la ricarica. |
| `carrello` KWT-100 | `cart-state` 389BX9 | Identico dopo l'aggiunta della conferma dal configuratore. |
| `carrello` KWT-110 | `cart-state` 9SRGSD | Il secondo tocco rimuove l'articolo. |
| `carrello` KWT-120 | `cart-state` 7QPBXM | Il pulsante si azzera se l'articolo esce. |
| `carrello` SPDZ-STP-010 | `cart-overview` 4KMT42, `order-rules` 2P3MWS | Costo della spedizione. |
| `carrello` SPDZ-STP-020 | `cart-overview` 77VZC9 | Barra della spedizione gratuita. |
| `carrello` SPDZ-STP-030 | `cart-overview` 77VZC9 | Spedizione gratuita raggiunta. |
| `spedizionegratuita` SPDZ-STP-040 | `cart-overview` 4KMT42 | Gratis da 79,00 €. Il 119,00 € non è nella tabella, ma la regola è la stessa. |
| `spedizionegratuita` SPDZ-STP-050 | `cart-overview` 4KMT42 | 4,90 € sotto 79,00 €. |

### B2. Coupon (10, oltre a QAD-070)

| Id vecchio | Id nuovo | Motivo |
|---|---|---|
| `couponcode` QAD-010 | `order-rules` 6KMFSS, `payment-order-summary` 5F39H4 | Coupon non applicabile sotto 50 €. |
| `couponcode` QAD-020 | `coupon-banner` 768NH5 | Messaggio nella barra superiore. Identico dopo l'aggiunta del vecchio pulsante "Coupon per te disponibile". |
| `couponcode` QAD-030 | `coupon-banner` 6P3GWZ | Stesso codice in barra e al pagamento. Il titolo vecchio dice "nel carrello": errato. |
| `couponcode` QAD-040 | `coupon-banner` 8AFABW | Copiare il codice. |
| `couponcode` QAD-050 | `payment-order-summary` 8MEHPS | Applicare il coupon al pagamento. |
| `couponcode` QAD-060 | `order-rules` 6KMFSS, `payment-order-summary` 5F39H4 | Solo sopra 50,00 €. |
| `couponcode` CPNC-6SAFGZ | `coupon-banner` 9AQAGJ | Il codice è un pulsante. |
| `couponcode` CPNC-4RG5VF | `coupon-banner` 8B2X28 | Finestra "Copia codice" al passaggio del mouse e al focus. |
| `couponcode` CPNC-2PMRGV | `coupon-banner` 4BJ9PS | Copiare con Invio, Spazio, clic o tocco. |
| `couponcode` CPNC-4MYF8T | `coupon-banner` 59CTKZ | Copia non riuscita. |

### B3. Pagamento (15)

| Id vecchio | Id nuovo | Motivo |
|---|---|---|
| `pagamento` ICN-010 | `cart-overview` 6H2TA2 | Andare al pagamento dal carrello. |
| `pagamento` ICN-020 | `require-cart-items` 5VTKKV | Niente pagamento con carrello vuoto. |
| `pagamento` ICN-030 | `payment-details` 3FJT4M | Metodi di pagamento disponibili. |
| `pagamento` ICN-040 | `payment-details` 7SGGEP | Dati di spedizione obbligatori. |
| `pagamento` ICN-050 | `payment-details` 2UA7HJ | Telefono con prefisso europeo. |
| `pagamento` ICN-060 | `payment-details` 8M7U95 | CAP non valido. |
| `pagamento` ICN-070 | `payment-details` 6Q8USQ | Email non valida. |
| `pagamento` ICN-080 | `payment-details` 6Y9Y5T | Nessun metodo scelto. |
| `pagamento` ICN-090 | `payment-order-summary` 3QTPN4 | Riepilogo dell'ordine. |
| `pagamento` PEC-010 | `order-confirmation` 9WHU7R | Carta riuscita. |
| `pagamento` PEC-020 | `order-confirmation` 8JY279 | Carta rifiutata. |
| `pagamento` PEC-030 | `order-confirmation` 326WV9 | Carta scaduta. |
| `pagamento` PEC-040 | `payment-details` 54ZA23, `order-confirmation` 49T39B | PayPal. |
| `pagamento` PEC-050 | `order-confirmation` 2VQTNA | Bonifico con IBAN di prova. |
| `pagamento` PEC-060 | `order-confirmation` 9K7T9S | I dati della carta non si salvano. |

`pagamento` PEC-070 (foto da stampare) non è un doppione: il Composer l'ha **spostato** in `order-placement`.

### B4. Preferiti (16)

| Id vecchio | Id nuovo | Motivo |
|---|---|---|
| `preferiti` BSO-010 | `browse-catalog` 7TQ9AK | Cuore dal catalogo. |
| `preferiti` BSO-020 | `favourites-state` 84FR7Y | Aggiungere dalla scheda. |
| `preferiti` BSO-030 | `favourites-state` 6CYGXU | Togliere un preferito. |
| `preferiti` BSO-040 | `favourites-overview` 3F4AEB | Vedere l'elenco. |
| `preferiti` BSO-050 | `favourites-overview` 8HFCGK | Aprire un articolo. |
| `preferiti` BSO-060 | `favourites-overview` 2GBJR9 | Tornare ai preferiti. |
| `preferiti` BSO-070 | `favourites-overview` 7WXJ7G | Nessun preferito. |
| `preferiti` BSO-080 | `favourites-state` 7FP4XZ | I preferiti restano dopo la ricarica. |
| `preferiti-e-carrello` CRRL-365ZZ2 | `favourites-overview` 2D6AW4 | Aggiungere al carrello dai preferiti. |
| `preferiti-e-carrello` CRRL-2YUAWD | `favourites-overview` 27WDEA | Aggiungere tutti. |
| `preferiti-e-carrello` CRRL-78PN9H | `favourites-overview` 2KD263 | "Aggiungi tutti" nascosto. |
| `preferiti-e-carrello` CRRL-5VKDD4 | `cart-lines` 5FS6DD | Salvare una riga nei preferiti. |
| `preferiti-e-carrello` CRRL-9CN2TP | `cart-lines` 63W3MV | Annullare lo spostamento. |
| `preferiti-e-carrello` CRRL-2WMCS3 | `cart-lines` 8EA7NN | Articolo già nei preferiti. |
| `preferiti-e-carrello` CRRL-62BSED | `favourites-state` 327QSG | Identico dopo l'aggiunta delle etichette complete. |
| `preferiti-e-carrello` CRRL-5R2BYC | `favourites-overview` 37KPMZ | Togliere dall'elenco con il cuore. Vedi i trace: ha `traces(PRFR-BSO-030)`. |

### B5. Catalogo, scheda prodotto, galleria, compra il look (26)

| Id vecchio | Id nuovo | Motivo |
|---|---|---|
| `catalogo` GSE-010 | `browse-catalog` 8EWAEE | Vedere tutti gli articoli. |
| `catalogo` GSE-020 | `browse-catalog` 46UA9Y | Filtrare per categoria. |
| `scheda_prodotto` MQI-010 | `product-detail` 9S33AH | Aprire la scheda. |
| `scheda_prodotto` MQI-020 | `product-detail` 5NH7E7 | Tornare al catalogo. |
| `scheda_prodotto` MQI-030 | `product-detail` 6MNHRZ | Tornare mantenendo il filtro. |
| `scheda_prodotto` MQI-040 | `product-detail` 69R8ZY | Identico dopo l'aggiunta di Specchio Orbita e Portavaso Trama. |
| `scheda_prodotto` PRDT-9HUQ3S | `product-detail` 38EEGF, 3FFCKK | Due colonne su schermi larghi. |
| `scheda_prodotto` PRDT-8HWQJN | `product-detail` 5NH7E7, 9JTQCK | Pulsante di ritorno sopra il titolo. Identico dopo il nuovo 9JTQCK. |
| `scheda_prodotto` PRDT-47NAJ7 | `product-detail` 88UNEJ | Titolo, prezzo e Aggiungi senza scorrere. |
| `galleria_immagini` NNT-010 | `product-gallery` 4ABQNA | Prima foto. |
| `galleria_immagini` NNT-020 | `product-gallery` 6ARR7K | Foto successiva. |
| `galleria_immagini` NNT-030 | `product-gallery` 6ARR7K | Scorrere in successione. |
| `galleria_immagini` NNT-040 | `product-gallery` 7Q8ZWM | Ricominciare dopo l'ultima. |
| `galleria_immagini` NNT-050 | `product-gallery` 9RHQCA | Foto precedente. |
| `galleria_immagini` NNT-070 | `product-gallery` 8DNBUA | Frecce nere in cerchi panna. |
| `compra_il_look` JMT-010 | `look-scene` 245W3Z | La scena prima del catalogo. |
| `compra_il_look` JMT-020 | `look-scene` 2ZKGQC | Titolo sotto la scena. |
| `compra_il_look` JMT-030 | `look-scene` 8KTQT8, 4K2RWB | Aprire un articolo in due passaggi. |
| `compra_il_look` JMT-040 | `look-scene` 3HV2PN | Tornare alla scena. |
| `compra_il_look` JMT-050 | `look-scene` 467F43 | La scena non cambia il catalogo. |
| `compra_il_look` LOOK-7TS5TT | `look-scene` 7GCNM7 | Secondo tocco chiude il nome. |
| `compra_il_look` LOOK-39SA6H | `look-scene` 5KQ3FG | Un altro punto chiude il precedente. |
| `compra_il_look` LOOK-3HDWAJ | `look-scene` 377B7K | Toccare fuori chiude. |
| `compra_il_look` LOOK-43CDAP | `look-scene` 5JB8M5 | Esc chiude. |
| `compra_il_look` LOOK-88BU4W | `look-scene` 87NSG4 | Nome dal lato con più spazio. |
| `compra_il_look` LOOK-9PKF8V | `look-scene` 5ZQZ7D | Identico dopo la traduzione dei nomi dei punti. |

### B6. Lingua, tema, testata (27)

| Id vecchio | Id nuovo | Motivo |
|---|---|---|
| `lingua` LNG-7ZCWHN | `language-switcher` 9PJUER | Il pulsante mostra ITA. |
| `lingua` LNG-7T2YSF | `language-switcher` 9PJUER | Pulsante a destra nella barra. |
| `lingua` LNG-9HRNHM | `language-switcher` 4DHX94 | Colori panna, nessun verde. Il nuovo cita anche l'eccezione passe-partout. |
| `lingua` LNG-674RJD | `language-switcher` 2Y7N9Z | Aprire la barra delle lingue. |
| `lingua` LNG-9ERFZM | `language-switcher` 7E2GJ5 | Scegliere l'inglese. |
| `lingua` LNG-7WEBWK | `language-switcher` 7E2GJ5 | Scegliere lo spagnolo. |
| `lingua` LNG-6A3P6V | `language-state` 8DN3DY | Tutti i testi si traducono. |
| `lingua` LNG-5R75GQ | `language-state` 4GTG63 | Nomi uguali, descrizioni tradotte. |
| `lingua` LNG-9NBEVB | `language-switcher` 5QJX7X | Pulsante in ogni pagina. |
| `lingua` LNG-6AEYMD | `language-state` 7KKDCJ | La lingua resta dopo la ricarica. |
| `modalita-giorno-notte` NTT-8TY6QK | `theme-toggle` 6FA3ZW, 8WQKUQ | Pulsante a destra nella barra. |
| `modalita-giorno-notte` NTT-7QA35Y | `theme-toggle` 8WQKUQ | Colori panna. Il nuovo ha in più l'eccezione verde. |
| `modalita-giorno-notte` NTT-72YRBW | `theme-toggle` 6FA3ZW | Sole in modalità giorno. |
| `modalita-giorno-notte` NTT-9ANCZM | `theme-toggle` 82GVHT | Passare alla notte. |
| `modalita-giorno-notte` NTT-7J2URW | `theme-toggle` 82GVHT | Tornare al giorno. |
| `modalita-giorno-notte` NTT-29KNY6 | `theme-state` 56VW2P | La modalità resta dopo la ricarica. |
| `testata` TSTT-2RHMB5 | `header-and-layout` 5UXHU7 | Barra superiore. |
| `testata` TSTT-5YBZQW | `header-and-layout` 6WEX7B | Testata fissa. |
| `testata` TSTT-4JJJG3 | `header-and-layout` 55U9UT | Logo E Shop. |
| `testata` TSTT-5BGBBG | `header-and-layout` 5WYKV4 | Ricerca al centro. Identico dopo l'aggiunta del configuratore. |
| `testata` TSTT-25XBT9 | `header-and-layout` 6H562R | Pulsante Preferiti. |
| `testata` TSTT-5PU7GW | `header-and-layout` 6T94DY | Pulsante Carrello. |
| `testata` TSTT-8VJC9V | `header-and-layout` 7YBETJ | Controlli veri e da 44 px. |
| `testata` TSTT-27HF7V | `language-state` 8DN3DY | "I nuovi testi sono tradotti": testo transitorio, coperto dall'ambito di 8DN3DY. |
| `testata` TSTT-9WNNH7 | `header-and-layout` 6CV63V | Un solo pulsante di ritorno. |
| `testata` TSTT-5KTDDD | `header-and-layout` 9P8YU2 | Un solo titolo. |
| `testata` TSTT-4AK6BP | `header-and-layout` 35G6TP | Avviso sullo scopo del sito (C1). |

### B7. Resi, ordini e passi dell'acquisto (9)

| Id vecchio | Id nuovo | Motivo |
|---|---|---|
| `resi-e-recesso` RCSS-4AZRKU | `returns-info` 4P66VA, 8V5PAB, 6535FB | La pagina spiega le regole. |
| `resi-e-recesso` RCSS-4N49KU | `header-and-layout` 35G6TP, `returns-info` 9E45R4 | Link nel piè di pagina (C1). |
| `resi-e-recesso` RCSS-98NW3A | `payment-details` 3V9PV7 | Link nel pagamento. La parte "e nella conferma d'ordine con Richiedi un reso" contraddice C1: decade. |
| `resi-e-recesso` RCSS-2EQ783 | `return-request` 5TZWAX, `returns-info` 8V5PAB, `header-and-layout` 35G6TP | Un solo titolo e punti d'accesso. L'accesso dalla conferma d'ordine decade per C1. |
| `resi-e-recesso` RCSS-8BKJZ7 | `product-detail` 37BJAX, 3FFCKK | Reso gratuito sotto il prezzo (C2). |
| `resi-e-recesso` RCSS-8M69QQ | `return-request` 5TZWAX, 6UYDME, 4BW6SC | Passo 1: trovare l'ordine. |
| `ordini-e-resi` RESI-7XTUR7 | `return-lookup` 94TQNC, 33MYFQ | Il server trova l'ordine. Identico dopo il nuovo 94TQNC. |
| `passi-acquisto` PSS-ACQS-985JD4 | `payment-details` 9JRMPB, `cart-overview` 2GZUP8 | Passi dell'acquisto. Identico dopo l'aggiunta di "non solo dal colore" e del passo nel carrello. |
| `passi-acquisto` PSS-ACQS-9GX4Y7 | `payment-details` 38MER9 | Un passo finito è un link solo se si torna senza perdere dati. |

## C. In attesa di decisione di Gianluca (1)

| Id vecchio | Id nuovo | Motivo |
|---|---|---|
| `scheda_prodotto` PRDT-8SKTU5 | `product-detail` 3FFCKK, 69R8ZY | Informazioni in fondo, sotto Aggiungi. Identico dopo l'aggiunta in 3FFCKK di "su schermi stretti le informazioni stanno in fondo". **Non cancellare finché Gianluca non decide.** |

## D. Dettagli già portati nei nuovi (non cancellano niente)

`payment-details` 9JRMPB; `cart-state` 389BX9; `coupon-banner` 768NH5; `language-switcher` 7E2GJ5, 5QJX7X, 4DHX94; `theme-toggle` 8WQKUQ; `language-state` 8DN3DY; `look-scene` 5ZQZ7D; `product-detail` 69R8ZY, 3FFCKK, 9JTQCK, 37BJAX; `header-and-layout` 5WYKV4, 6CV63V, 9P8YU2; `favourites-state` 327QSG; `return-lookup` 94TQNC; `cart-overview` 2GZUP8.

## E. Trace da rimappare quando si cancella

| Dove | Oggi punta a | Nuovo |
|---|---|---|
| `return-lookup` 33MYFQ, 4K6BBP | `ordini-e-resi` 7XTUR7 | `return-lookup` 94TQNC |
| `return-request` 5TZWAX, 6GUDEJ, 6UYDME, 4BW6SC | `resi-e-recesso` 8M69QQ (4BW6SC anche 7XTUR7) | id nuovi RQST |
| `return-request` 97GJWS | `passi-acquisto` 985JD4 | `payment-details` 9JRMPB |
| `returns-info` 8V5PAB | `resi-e-recesso` 2EQ783 | id nuovi |
| `returns-info` 9E45R4 | `resi-e-recesso` 4N49KU | id nuovi |
| `payment-details` 6Q7RFD | `language-state` 9JBSY7 | `language-state` 8DN3DY |
| `favourites-overview` 37KPMZ (`5R2BYC` vecchio) | `preferiti` BSO-030 | `favourites-state` 6CYGXU |

## F. Fuori da questo elenco (non sono doppioni)

- Ancora aperte da confermare con Gianluca: validazione e messaggi per opzioni sconosciute della cornice, opzioni e foto nella riga d'ordine, trasporto e conservazione della foto, modello del reso lato server (codice oltre il 999°, arrotondamento dello sconto).
- Commenti `§REQ:` in `client/` e `server/`: nessuno cita un id da cancellare. Diversi citano id che sono stati riscritti (per esempio `37BJAX`, `8DN3DY`, `389BX9`). Il Composer ha l'elenco con i numeri di riga. `CHANGELOG.md` riga 36 contraddice C1 (la riga giusta è la 34).

Totale: 5 decisi da Gianluca (A), 120 identici (B1 17, B2 10, B3 15, B4 16, B5 26, B6 27, B7 9) e 1 in attesa (C). In tutto 126 scenari vecchi, più PEC-070 che è stato spostato.

Nota: tre righe sono "coperte" più che "identiche" (`testata` TSTT-27HF7V, `resi-e-recesso` RCSS-98NW3A e RCSS-2EQ783, perché una parte contraddice C1). Gianluca può toglierle dall'elenco se non è d'accordo.
