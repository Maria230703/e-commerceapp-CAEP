# Analisi dei requisiti (2026-12-17)

Fonte: lettura con gli strumenti CAIP di 44 documenti, circa 380 scenari. Alcuni documenti sono stati letti solo in parte (testo troncato): controlla il testo intero prima di cancellare uno scenario.

## 1. Due generazioni di requisiti

- **Vecchia:** 19 documenti in italiano, una funzione per documento.
- **Nuova:** 25 documenti in inglese, uno per nodo C4, con tabelle di esempi.

### Doppioni (vecchio ≈ nuovo)

| Vecchio | Nuovo |
|---|---|
| `carrello`, `spedizionegratuita` | `cart-overview`, `cart-state`, `order-rules` |
| `couponcode` | `coupon-banner`, `order-rules`, `payment-order-summary` |
| `pagamento`, `passi-acquisto` | `payment-details`, `order-confirmation`, `order-placement` |
| `preferiti`, `preferiti-e-carrello` | `favourites-overview`, `favourites-state`, `cart-overview` |
| `catalogo` | `browse-catalog` |
| `scheda_prodotto` | `product-detail` |
| `galleria_immagini` | `product-gallery` |
| `compra_il_look` | `look-scene` |
| `lingua` | `language-switcher`, `language-state` |
| `modalita-giorno-notte` | `theme-toggle`, `theme-state` |
| `testata` | `header-and-layout` |
| `resi-e-recesso`, `ordini-e-resi` | `returns-info`, `return-request`, `return-lookup` |

### Senza equivalente nuovo (da tenere o da spostare)

- `palette-e-font`, `configuratore_cornice`, `foto_cornice`.
- Passi 2–4 del reso: `RESI-E-RCSS-72DMB3`, `-55KASH`, `-847Q83`, `-9V365F`, `-4JZN3W`.
- Parte server del reso in `ordini-e-resi`: codice `RES-AAAAMMGG-NNN`, rimborso stimato, stati, termine di 14 giorni.
- `passi-acquisto`: i passi "Carrello → Dati e pagamento → Conferma" sono nuovi solo in `payment-details` (`9JRMPB`, `38MER9`). Non c'è uno scenario per la pagina del carrello. Decidi quale nodo li possiede.

## 2. Contraddizioni e incoerenze

| # | Punto | Conflitto | Stato |
|---|---|---|---|
| C1 | Link nel piè di pagina | Home, Preferiti, Richiedi: due link (`35G6TP`, `2TC9QW`, `7FR54D`). Resi e recesso e altre pagine: un link (`9E45R4`, `RESI-E-RCSS-4N49KU`, `TSTT-4AK6BP`). Il CHANGELOG dice due cose opposte. | **Deciso**: due link solo su home, Preferiti e Richiedi. Aggiorna `2TC9QW` e `7FR54D` se serve, e il CHANGELOG. |
| C2 | Link "Reso gratuito entro 14 giorni" | `CTLG-PRDC-DTL-37BJAX`: inattivo. `RESI-E-RCSS-8BKJZ7`: porta a "Resi e recesso". Ordine: `5WKGS6` (prezzo, Aggiungi) contro `3FFCKK` (prezzo, link, Aggiungi). | **Deciso**: attivo, ordine di `3FFCKK`. Riscrivi `37BJAX`. Cancella `5WKGS6`. |
| C3 | Miniatura selezionata | `galleria_immagini` 060: trasparenza 50%. `48FXTE`: bordo chiaro e `aria-pressed`. | Proposta: vince `48FXTE`. |
| C4 | Etichette del menu lingua | `lingua` `3Q3RDZ`: "Italiano", "Spagnolo" nel sito inglese. `language-switcher` `2Y7N9Z`: "Italian", "Spanish". | Proposta: vince `2Y7N9Z`. |
| C5 | Ambito della traduzione | `language-state` `9JBSY7`: Preferiti, pagamento, esito e reso "non ancora costruite", possono restare in italiano. `lingua` `6A3P6V`, `payment-details` `6Q7RFD`, `returns-info` `6535FB`, `return-request` `6UE26V`, `favourites-overview` `977XFQ`: richiedono la traduzione. | Proposta: cancella `9JBSY7`. |
| C6 | Cornice su misura e servizio Ordini | `order-placement` `9EM7GC` e `catalog-client` `79TMEX`: prodotto fuori dal Catalog → "Articolo non valido". La cornice su misura (30,90 €, foto da stampare) non è nel Catalog. Il CHANGELOG conferma il workaround `TEMPORARY-ORDERS`. Un carrello con una cornice non si può ordinare. | **Aperto**: scrivi requisiti nuovi (vedi Lacune). Decide Gianluca come modellare la cornice. |
| C7 | Coupon: titolo e testo | `couponcode` 070: titolo "superiore a 1", testo "più articoli". `order-rules` `6KMFSS`: un solo articolo sopra 50 € è accettato. | Proposta: correggi o cancella 070. |

### Incoerenze minori

- "Nessun verde" in `lingua` `9HRNHM` e `modalita-giorno-notte` `7QA35Y` non cita l'eccezione dei passe-partout di `palette-e-font`.
- `ordini-e-resi` `2XU4Y9`: "nel file degli ordini". L'ultimo commit è "migrazione SQL Server". Verifica nel codice.
- `couponcode` 030: "campo coupon nel carrello". Il campo è nella pagina del pagamento.
- Telefono: `12ab` e `12345` sono rifiutati. Quali prefissi sono validi non è scritto (`+33` sì, `+1` no, `order-rules` `43X38H`). Definisci la regola.
- `order-rules` `7CXUKA` fissa la data al 2026-12-03. Il test deve usare un orologio iniettabile.
- `PRFR-E-CRRL-5R2BYC` ha un tag `traces(PRFR-BSO-030)`. Verifica che l'id esista.

## 3. Lacune (requisiti da scrivere)

1. Servizio Ordini: righe di cornice su misura nel preventivo e nell'ordine, con foto da stampare (`pagamento` 070). Chiude C6 e permette di togliere `TEMPORARY-ORDERS`.
2. Reso, passi 2–4 e conferma con codice: requisiti sul nodo della pagina.
3. Reso, server: creare il reso, rimborso stimato, stato dell'ordine dopo il reso, salvataggio del reso. Una volta spostati da `ordini-e-resi`.
4. Passi dell'acquisto nella pagina del carrello (vedi sopra).
5. Regola del telefono e dei prefissi.

## 4. Bozza delle dipendenze

La frecce vanno dal predecessore al successore. Verifica ogni arco con i nodi C4.

- **L0 base:** `palette-e-font`, `theme-state`, `language-state`, `money-display`, `storefront`, `favourites-state`, `cart-state`, `catalog-service`, `order-rules`.
- **L1 servizi:** `catalog-service` → `catalog-client` → `order-placement` → `order-api`. `order-rules` → `order-placement`. `order-placement` → `return-lookup`.
- **L2 guscio:** `header-and-layout` → `theme-toggle`, `language-switcher`, `coupon-banner`. `order-rules` → `coupon-banner`.
- **L3 pagine:**
  - `catalog-service` → `browse-catalog` → `product-detail` → `product-gallery`.
  - `browse-catalog`, `product-detail` → `look-scene`.
  - `favourites-state`, `product-detail` → `favourites-overview`.
  - `cart-state`, `order-api` → `cart-overview` → `require-cart-items` → `payment-details` → `payment-order-summary` → `payment-order-submission` → `order-confirmation`.
- **L4 resi:** `returns-info` → `return-request` → passi 2–4 → server del reso. `return-lookup` → `return-request`.
- **L5 cornice:** `configuratore_cornice` → `foto_cornice` → riga cornice nel carrello → supporto nel servizio Ordini (C6). Il codice del configuratore esiste già (vedi `CHANGELOG.md`): queste task sono solo di requisiti e di migrazione.
- **Traversale:** una task di traduzione per pagina (`type:i18n`), dopo la pagina.
- **Riordino:** le task `req` di sezione 2 vengono prima di tutte le altre. Sono in serie.
