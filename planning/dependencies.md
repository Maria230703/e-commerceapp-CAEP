# Mappa delle dipendenze tra task

Le issue esistono (#2–#46, tranne la #5). I nodi si chiamano `T<numero-issue>`: `T16` è la issue #16 su `Maria230703/e-commerceapp-CAEP`, nel Project 1. La #5 è un doppione del task "reso lato server" e è chiusa: vale la #6.
La mappa nasce da `planning/requirements-audit.md`, aggiornata dopo il riordino dei requisiti e verificata contro il modello C4 (vedi "Cosa è cambiato rispetto alla bozza").

Le frecce vanno dal predecessore al successore. Le stesse dipendenze sono nella prima riga `Depends on #n` di ogni issue, e come "blocked by" se GitHub le ha accettate.

## Stato dei task

| Stato | Icona | Classe | Aspetto |
|---|---|---|---|
| To-do | ⬜ | `todo` | grigio, bordo sottile |
| In-progress | 🛠️ | `wip` | giallo, bordo tratteggiato e spesso |
| Done | ✅ | `done` | verde, bordo pieno e spesso |

Ogni nodo ha UNA sola classe. Per cambiare stato si cambia la classe nel nodo (`:::todo` → `:::wip` → `:::done`) e l'icona davanti all'etichetta. Non si cancellano mai nodi o frecce: servono per leggere la sequenza.

```mermaid
flowchart LR
  subgraph S0["0. Riordino e modello"]
    T2["⬜&nbsp;&nbsp;&nbsp;#2 REQ (manuale)<br/>Chiudi il riordino: 19 documenti vuoti, 5 documenti da correggere"]:::todo
    T3["⬜&nbsp;&nbsp;&nbsp;#3 REQ (manuale)<br/>Decisioni C6 residue e modello del reso"]:::todo
    T4["⬜&nbsp;&nbsp;&nbsp;#4 MODEL<br/>Modello C4: cornice su misura in Catalog e Orders"]:::todo
    T6["⬜&nbsp;&nbsp;&nbsp;#6 MODEL<br/>Modello C4: reso lato server"]:::todo
  end
  subgraph S1["1. Base"]
    T7["⬜&nbsp;&nbsp;&nbsp;#7 storefront"]:::todo
    T8["⬜&nbsp;&nbsp;&nbsp;#8 theme-state"]:::todo
    T9["⬜&nbsp;&nbsp;&nbsp;#9 language-state"]:::todo
    T10["⬜&nbsp;&nbsp;&nbsp;#10 money-display"]:::todo
    T11["⬜&nbsp;&nbsp;&nbsp;#11 favourites-state"]:::todo
    T12["⬜&nbsp;&nbsp;&nbsp;#12 cart-state"]:::todo
    T13["⬜&nbsp;&nbsp;&nbsp;#13 catalog-service"]:::todo
    T14["⬜&nbsp;&nbsp;&nbsp;#14 order-rules"]:::todo
  end
  subgraph S2["2. Servizi"]
    T15["⬜&nbsp;&nbsp;&nbsp;#15 catalog-client"]:::todo
    T16["⬜&nbsp;&nbsp;&nbsp;#16 order-placement"]:::todo
    T17["⬜&nbsp;&nbsp;&nbsp;#17 order-api"]:::todo
    T18["⬜&nbsp;&nbsp;&nbsp;#18 return-lookup (ricerca e creazione del reso)"]:::todo
  end
  subgraph S3["3. Guscio"]
    T19["⬜&nbsp;&nbsp;&nbsp;#19 header-and-layout"]:::todo
    T20["⬜&nbsp;&nbsp;&nbsp;#20 theme-toggle"]:::todo
    T21["⬜&nbsp;&nbsp;&nbsp;#21 language-switcher"]:::todo
    T22["⬜&nbsp;&nbsp;&nbsp;#22 coupon-banner"]:::todo
  end
  subgraph S4["4. Pagine"]
    T23["⬜&nbsp;&nbsp;&nbsp;#23 browse-catalog"]:::todo
    T24["⬜&nbsp;&nbsp;&nbsp;#24 product-detail"]:::todo
    T25["⬜&nbsp;&nbsp;&nbsp;#25 product-gallery"]:::todo
    T26["⬜&nbsp;&nbsp;&nbsp;#26 look-scene"]:::todo
    T27["⬜&nbsp;&nbsp;&nbsp;#27 favourites-overview"]:::todo
    T28["⬜&nbsp;&nbsp;&nbsp;#28 cart-lines"]:::todo
    T29["⬜&nbsp;&nbsp;&nbsp;#29 cart-overview"]:::todo
    T30["⬜&nbsp;&nbsp;&nbsp;#30 require-cart-items"]:::todo
    T31["⬜&nbsp;&nbsp;&nbsp;#31 payment-details"]:::todo
    T32["⬜&nbsp;&nbsp;&nbsp;#32 payment-order (riepilogo e conferma)"]:::todo
    T33["⬜&nbsp;&nbsp;&nbsp;#33 order-confirmation"]:::todo
  end
  subgraph S5["5. Resi"]
    T34["⬜&nbsp;&nbsp;&nbsp;#34 returns-info"]:::todo
    T35["⬜&nbsp;&nbsp;&nbsp;#35 return-request (passo 1)"]:::todo
    T36["⬜&nbsp;&nbsp;&nbsp;#36 return-items (passo 2)"]:::todo
    T37["⬜&nbsp;&nbsp;&nbsp;#37 return-summary (passo 3)"]:::todo
    T38["⬜&nbsp;&nbsp;&nbsp;#38 return-confirmed (passo 4)"]:::todo
  end
  subgraph S6["6. Cornice personalizzata"]
    T39["⬜&nbsp;&nbsp;&nbsp;#39 frame-configurator"]:::todo
    T40["⬜&nbsp;&nbsp;&nbsp;#40 frame-photo"]:::todo
  end
  subgraph S7["7. Trasversali e traduzioni"]
    T41["⬜&nbsp;&nbsp;&nbsp;#41 Commenti §REQ: e CHANGELOG (C1)"]:::todo
    T42["⬜&nbsp;&nbsp;&nbsp;#42 i18n Preferiti"]:::todo
    T43["⬜&nbsp;&nbsp;&nbsp;#43 i18n pagamento ed esito"]:::todo
    T44["⬜&nbsp;&nbsp;&nbsp;#44 i18n reso"]:::todo
    T45["⬜&nbsp;&nbsp;&nbsp;#45 i18n cornice"]:::todo
    T46["⬜&nbsp;&nbsp;&nbsp;#46 i18n carrello"]:::todo
  end

  T2 --> T3 --> T4 --> T6
  T2 --> T7 & T8 & T9 & T10 & T11 & T12 & T14
  T4 --> T13

  T13 --> T15
  T4 --> T15
  T15 --> T16
  T14 --> T16
  T16 --> T17
  T16 --> T18
  T6 --> T18

  T7 --> T19
  T19 --> T20
  T8 --> T20
  T19 --> T21
  T9 --> T21
  T19 --> T22
  T14 --> T22

  T13 --> T23
  T19 --> T23
  T23 --> T24
  T34 --> T24
  T24 --> T25
  T23 --> T26
  T24 --> T26
  T11 --> T27
  T24 --> T27
  T12 --> T28
  T11 --> T28
  T40 --> T28
  T12 --> T29
  T17 --> T29
  T28 --> T29
  T29 --> T30 --> T31 --> T32 --> T33
  T14 --> T31
  T34 --> T31
  T17 --> T32

  T19 --> T34
  T34 --> T35
  T18 --> T35
  T35 --> T36 --> T37 --> T38

  T13 --> T39
  T4 --> T39
  T19 --> T39
  T39 --> T40

  T2 --> T41
  T27 --> T42
  T33 --> T43
  T38 --> T44
  T40 --> T45
  T29 --> T46

  classDef todo fill:#f3f4f6,stroke:#6b7280,stroke-width:1px,color:#111827
  classDef wip fill:#fef3c7,stroke:#d97706,stroke-width:4px,stroke-dasharray:8 5,color:#78350f
  classDef done fill:#dcfce7,stroke:#15803d,stroke-width:4px,color:#14532d
```

## Task in corso

Un task in corso ha la classe `wip` e l'icona 🛠️ (Mermaid non permette di farlo lampeggiare).

1. Quando `/next-task` mette un task `In progress`, cambia il suo nodo: `:::todo` → `:::wip`, `⬜` → `🛠️`. Il cambio sta nel primo commit del ramo del task.
2. Quando il task è chiuso, cambia il nodo: `:::wip` → `:::done`, `🛠️` → `✅`. Il cambio sta nella PR che chiude il task.
3. Lo stato delle issue su GitHub prevale sul diagramma. Se sono diversi, correggi il diagramma.

## Cosa è cambiato rispetto alla bozza

Le dipendenze della bozza sono rimaste, con i nodi mappati sulle issue. Cambiano questi punti, tutti dovuti al riordino dei requisiti (documenti spostati o uniti):

| Bozza | Ora | Perché |
|---|---|---|
| `palette-e-font` | `T7` (`storefront`) | Gli scenari della palette sono stati spostati in `storefront`. |
| `configuratore_cornice`, `foto_cornice` | `T39`, `T40` (`frame-configurator`, `frame-photo`) | Nuovi documenti con gli scenari spostati. |
| "return-request passi 2-4 (nuovo)" | `T36`, `T37`, `T38` | Tre documenti: `return-items`, `return-summary`, `return-confirmed`. |
| "Server del reso (nuovo)" | dentro `T18` (`return-lookup`) | La creazione del reso è nel documento di `return-lookup`. Il modello arriva da `T6`. |
| "Riga cornice nel carrello" | `T28` (`cart-lines`) | Ora è un documento della pagina del carrello. |
| "Cornice nel servizio Ordini (nuovo)" | `T4`, `T13`, `T15`, `T16` | Requisiti in `catalog-service`, `catalog-client` e `order-placement`. |
| `payment-order-summary`, `payment-order-submission` | `T32` | Stesso nodo C4: una sola task. |
| "Riordino" e "Requisiti mancanti" | `T2`, `T3` | Il riordino è quasi chiuso; restano le decisioni da confermare con Gianluca. |

Archi cambiati:
- `reqGaps → Base` diventa `T2 → T7…T12, T14`: la base dipende solo dalla chiusura del riordino (`T2`), non dalle decisioni C6 (`T3`).
- Il collegamento tra pagina del carrello e riga cornice si inverte: era `cart-overview → riga cornice`, ora `T28 (cart-lines) → T29 (cart-overview)`, perché `cart-lines` è parte della pagina.
- `riga cornice → cornice in Ordini` non c'è più: la cornice in Ordini non aspetta il carrello. Il prezzo lo calcola il Catalog (`T4`, `T13`, `T15`).
- `return-lookup → server del reso` non c'è più come arco: ricerca e creazione stanno nello stesso task, `T18`. `T6 → T18` porta il modello.
- Nuovi archi: `T13 → T39` e `T4 → T39` (il configuratore legge il prezzo dal Catalog), `T34 → T24` e `T34 → T31` (le pagine che linkano "Resi e recesso" aspettano la pagina), `T14 → T31` (regole del telefono).

Verifica con il C4: il modello conferma `catalog-client → catalog-service` (`T13 → T15`) e `order-api` che chiama `order-placement` (`T16 → T17`). Gli archi tra pagine e stati sono dipendenze logiche, non collegamenti C4. L'arco `T16 → T18` (il reso legge gli ordini) non ha un collegamento C4: tutti i nodi di Orders puntano a `OrderContracts`.

## Task chiusi finora

Nessuno. La #5 è chiusa come doppione della #6, non come lavoro fatto.
