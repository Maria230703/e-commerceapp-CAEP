# Mappa delle dipendenze tra task

Questa è una BOZZA. I nodi sono i documenti di requisiti nuovi e i requisiti da scrivere (vedi `planning/requirements-audit.md`). Nessuna issue esiste ancora.
Quando Maria crea le issue (passo 4 di `planning/HANDOFF.md`), sostituisce ogni nodo con `T<numero-issue>` e corregge gli archi.

Le frecce vanno dal predecessore al successore.

## Stato dei task

| Stato | Icona | Classe | Aspetto |
|---|---|---|---|
| To-do | ⬜ | `todo` | grigio, bordo sottile |
| In-progress | 🛠️ | `wip` | giallo, bordo tratteggiato e spesso |
| Done | ✅ | `done` | verde, bordo pieno e spesso |

Ogni nodo ha UNA sola classe. Per cambiare stato si cambia la classe nel nodo (`:::todo` → `:::wip` → `:::done`) e l'icona davanti all'etichetta. Non si cancellano mai nodi o frecce: servono per leggere la sequenza.

```mermaid
flowchart LR
  subgraph S0["0. Riordino dei requisiti"]
    reqCleanup["⬜&nbsp;&nbsp;&nbsp;REQ<br/>Riordino: C1-C7, spostamento e chiusura dei doppioni"]:::todo
    reqGaps["⬜&nbsp;&nbsp;&nbsp;REQ<br/>Requisiti mancanti: reso passi 2-4, server del reso, cornice in Ordini, telefono"]:::todo
  end
  subgraph S1["1. Base"]
    palette["⬜&nbsp;&nbsp;&nbsp;palette-e-font"]:::todo
    themeState["⬜&nbsp;&nbsp;&nbsp;theme-state"]:::todo
    langState["⬜&nbsp;&nbsp;&nbsp;language-state"]:::todo
    money["⬜&nbsp;&nbsp;&nbsp;money-display"]:::todo
    storefront["⬜&nbsp;&nbsp;&nbsp;storefront"]:::todo
    favState["⬜&nbsp;&nbsp;&nbsp;favourites-state"]:::todo
    cartState["⬜&nbsp;&nbsp;&nbsp;cart-state"]:::todo
    catSvc["⬜&nbsp;&nbsp;&nbsp;catalog-service"]:::todo
    orderRules["⬜&nbsp;&nbsp;&nbsp;order-rules"]:::todo
  end
  subgraph S2["2. Servizi"]
    catClient["⬜&nbsp;&nbsp;&nbsp;catalog-client"]:::todo
    orderPlacement["⬜&nbsp;&nbsp;&nbsp;order-placement"]:::todo
    orderApi["⬜&nbsp;&nbsp;&nbsp;order-api"]:::todo
    returnLookup["⬜&nbsp;&nbsp;&nbsp;return-lookup"]:::todo
  end
  subgraph S3["3. Guscio"]
    header["⬜&nbsp;&nbsp;&nbsp;header-and-layout"]:::todo
    themeToggle["⬜&nbsp;&nbsp;&nbsp;theme-toggle"]:::todo
    langSwitch["⬜&nbsp;&nbsp;&nbsp;language-switcher"]:::todo
    couponBanner["⬜&nbsp;&nbsp;&nbsp;coupon-banner"]:::todo
  end
  subgraph S4["4. Pagine"]
    browse["⬜&nbsp;&nbsp;&nbsp;browse-catalog"]:::todo
    productDetail["⬜&nbsp;&nbsp;&nbsp;product-detail"]:::todo
    productGallery["⬜&nbsp;&nbsp;&nbsp;product-gallery"]:::todo
    lookScene["⬜&nbsp;&nbsp;&nbsp;look-scene"]:::todo
    favOverview["⬜&nbsp;&nbsp;&nbsp;favourites-overview"]:::todo
    cartOverview["⬜&nbsp;&nbsp;&nbsp;cart-overview"]:::todo
    requireCart["⬜&nbsp;&nbsp;&nbsp;require-cart-items"]:::todo
    payDetails["⬜&nbsp;&nbsp;&nbsp;payment-details"]:::todo
    paySummary["⬜&nbsp;&nbsp;&nbsp;payment-order-summary"]:::todo
    paySubmit["⬜&nbsp;&nbsp;&nbsp;payment-order-submission"]:::todo
    orderConfirm["⬜&nbsp;&nbsp;&nbsp;order-confirmation"]:::todo
  end
  subgraph S5["5. Resi"]
    returnsInfo["⬜&nbsp;&nbsp;&nbsp;returns-info"]:::todo
    returnRequest["⬜&nbsp;&nbsp;&nbsp;return-request (passo 1)"]:::todo
    returnSteps["⬜&nbsp;&nbsp;&nbsp;return-request passi 2-4 (nuovo)"]:::todo
    returnServer["⬜&nbsp;&nbsp;&nbsp;Server del reso (nuovo)"]:::todo
  end
  subgraph S6["6. Cornice personalizzata"]
    configurator["⬜&nbsp;&nbsp;&nbsp;configuratore_cornice"]:::todo
    photoFrame["⬜&nbsp;&nbsp;&nbsp;foto_cornice"]:::todo
    cartFrameLine["⬜&nbsp;&nbsp;&nbsp;Riga cornice nel carrello"]:::todo
    ordersFrame["⬜&nbsp;&nbsp;&nbsp;Cornice nel servizio Ordini (nuovo)"]:::todo
  end

  reqCleanup --> reqGaps
  reqGaps --> S1

  catSvc --> catClient --> orderPlacement
  orderRules --> orderPlacement
  orderPlacement --> orderApi
  orderPlacement --> returnLookup

  header --> themeToggle
  header --> langSwitch
  themeState --> themeToggle
  langState --> langSwitch
  orderRules --> couponBanner
  header --> couponBanner

  catSvc --> browse --> productDetail --> productGallery
  browse --> lookScene
  productDetail --> lookScene
  favState --> favOverview
  productDetail --> favOverview
  cartState --> cartOverview
  orderApi --> cartOverview
  cartOverview --> requireCart --> payDetails --> paySummary --> paySubmit --> orderConfirm
  orderApi --> paySummary

  header --> returnsInfo
  returnsInfo --> returnRequest
  returnLookup --> returnRequest
  returnRequest --> returnSteps --> returnServer
  returnLookup --> returnServer

  configurator --> photoFrame --> cartFrameLine
  cartOverview --> cartFrameLine
  cartFrameLine --> ordersFrame
  orderPlacement --> ordersFrame

  classDef todo fill:#f3f4f6,stroke:#6b7280,stroke-width:1px,color:#111827
  classDef wip fill:#fef3c7,stroke:#d97706,stroke-width:4px,stroke-dasharray:8 5,color:#78350f
  classDef done fill:#dcfce7,stroke:#15803d,stroke-width:4px,color:#14532d
```

## Task in corso

Un task in corso ha la classe `wip` e l'icona 🛠️ (Mermaid non permette di farlo lampeggiare).

1. Quando `/next-task` mette un task `In progress`, cambia il suo nodo: `:::todo` → `:::wip`, `⬜` → `🛠️`. Il cambio sta nel primo commit del ramo del task.
2. Quando il task è chiuso, cambia il nodo: `:::wip` → `:::done`, `🛠️` → `✅`. Il cambio sta nella PR che chiude il task.
3. Lo stato delle issue su GitHub prevale sul diagramma. Se sono diversi, correggi il diagramma.

## Task chiusi finora

Nessuno.
