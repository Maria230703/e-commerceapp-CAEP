@c4-id:c803742d-000f-a4d8-085d-ac6031b8dea7 @c4-type:component @c4-level:3 @c4-ref:return-confirmed
Feature: Return request step 4: return code

  As a customer who has confirmed a return
  I want see the return code and what to do next
  So that I can follow the return and send the items back

  @id(RESI-E-RCSS-847Q83) @functional @c4-component @wiki(entity-3cefbedd-3090-8275-b84d-9096dd792b31)
  Scenario: Passo 4: conferma con il codice del reso
    Given il server ha accettato il reso
    When vedo la conferma
    Then leggo il codice del reso generato dal server nel formato RES-AAAAMMGG-NNN e lo stato "Richiesto"
    And leggo le istruzioni simulate "Imballa gli articoli, applica l'etichetta e consegna il pacco"
    And leggo "Nel prototipo non viene inviata nessuna email: conserva il codice"
    And trovo il pulsante "Torna al catalogo"
