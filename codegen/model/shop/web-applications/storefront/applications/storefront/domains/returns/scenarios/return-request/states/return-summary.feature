@c4-id:bcf16795-7a95-4b4f-0ef8-98fdbb7c98d6 @c4-type:component @c4-level:3 @c4-ref:return-summary
Feature: Return request step 3: summary and confirmation

  As a customer asking for a return
  I want see a summary with the estimated refund before I confirm
  So that I know exactly what I am asking for

  @id(RESI-E-RCSS-55KASH) @functional @c4-component @wiki(entity-3cefbedd-3090-8275-b84d-9096dd792b31)
  Scenario: Passo 3: riepilogo e conferma del reso
    Given ho scelto articoli, quantità e motivo
    When guardo il riepilogo
    Then vedo articoli e quantità, il rimborso stimato con due decimali e la virgola, "Spedizione di reso: gratuita (etichetta simulata)" e l'avviso del prototipo
    And toccando "Conferma reso" il pulsante diventa "Invio in corso…" e si disattiva finché il server risponde
