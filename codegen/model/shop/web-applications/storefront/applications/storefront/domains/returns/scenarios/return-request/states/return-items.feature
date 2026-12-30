@c4-id:73548d12-849e-6300-aabb-fc1ba6a7d57d @c4-type:component @c4-level:3 @c4-ref:return-items
Feature: Return request step 2: choose items and reason

  As a customer who has found my order
  I want choose which items to return, with the quantity and the reason
  So that I return only what I want and the shop knows why

  @id(RESI-E-RCSS-72DMB3) @functional @c4-component @wiki(entity-3cefbedd-3090-8275-b84d-9096dd792b31)
  Scenario: Passo 2: scegliere gli articoli e il motivo
    Given ho trovato il mio ordine
    When guardo le righe dell'ordine
    Then ogni riga mostra la quantità acquistata e, se rendibile, una casella di selezione e la quantità da 1 alla residua
    And le righe non rendibili restano visibili e disattivate con il motivo "Cornice personalizzata: non rendibile" oppure "Già reso"
    And devo scegliere un motivo tra "Non corrisponde a ciò che mi aspettavo", "Difettoso o danneggiato", "Ho cambiato idea" e "Altro"
    And posso scrivere una nota facoltativa di massimo 300 caratteri

  @id(RESI-E-RCSS-9V365F) @functional @c4-component @wiki(entity-3cefbedd-3090-8275-b84d-9096dd792b31)
  Scenario: Gli errori sono collegati ai campi e annunciati
    Given compilo il modulo in modo sbagliato
    When invio
    Then leggo "Seleziona almeno un articolo.", "Scegli un motivo.", "Il termine di 14 giorni per il reso è scaduto." oppure "Questo ordine non risulta ancora pagato: non è possibile richiedere un reso."
    And ogni errore è collegato al suo campo con aria-describedby e annunciato con role="alert"
