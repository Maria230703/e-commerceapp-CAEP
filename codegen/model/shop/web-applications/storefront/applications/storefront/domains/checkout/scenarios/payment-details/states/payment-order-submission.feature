# What "Conferma ordine" does on the payment page: validation, order creation, failure and landing.
# Cosa succede quando tocco Conferma ordine.
@c4-id:9145cfb6-b851-7c1a-28ec-da3e0ebec510 @c4-related(5244153f-7d4f-60ed-81d7-a8302aba2c3e) @c4-related(dda68ea8-1b8d-bab5-b1da-3abc1ba97889) @c4-related(56ffd8d1-a4f5-abf2-ab1e-df544aa1d0d2) @c4-related(d1ecc68f-016b-f280-4246-4793de1c614a)
Feature: Confirming the order from the payment page

  As a customer
  I want confirm my order with my shipping data and chosen payment method
  So that the order is placed once, or I know exactly what to fix

  # Confirming an incomplete page shows all its messages at once, marks the fields, announces the errors and moves the focus to the first field to fix.
  # Conferma con errori: tutti i messaggi, focus sul primo campo da correggere.
  @id(CHCK-PYMN-DTLS-PYMN-ORDR-SBMS-7YG77J) @non-functional @c4-component @traces(CHCK-PYMN-DTLS-7SGGEP) @traces(CHCK-PYMN-DTLS-6Y9Y5T)
  Scenario: Confirming with errors shows every message and focuses the first field to fix
    Given I am on the payment page and I have not entered anything
    When I tap "Conferma ordine"
    Then I see "Inserisci il nome", "Inserisci il cognome", "Inserisci l'indirizzo", "Inserisci la città", "Inserisci il CAP", "Inserisci il numero di telefono", "Inserisci l'email" and "Scegli un metodo di pagamento"
    And each message is announced to screen readers and is linked to its field, which is marked as invalid
    And the focus is on the field "Nome"
    And the order is not confirmed

  # When only the payment method is missing the message is announced and the focus goes to the methods.
  # Manca solo il metodo: messaggio e focus sui metodi.
  @id(CHCK-PYMN-DTLS-PYMN-ORDR-SBMS-7YPH36) @non-functional @c4-component @traces(CHCK-PYMN-DTLS-6Y9Y5T)
  Scenario: Only the payment method is missing
    Given I filled in the shipping data correctly and chose no method
    When I tap "Conferma ordine"
    Then I see "Scegli un metodo di pagamento" announced to screen readers
    And the focus is on the first method of "Metodo di pagamento"
    And the order is not confirmed

  # A valid confirmation places the order on the Orders service once, empties the cart and lands on the order outcome page.
  # Ordine valido: creato una volta, carrello vuoto, vado alla pagina dell'esito.
  @id(CHCK-PYMN-DTLS-PYMN-ORDR-SBMS-8CKZBH) @functional @c4-component @traces(CHCK-ORDR-CNFR-2VQTNA) @traces(CHCK-ORDR-CNFR-9WHU7R)
  Scenario: A confirmed order empties the cart and opens the order outcome
    Given the cart holds 1 "Vaso Duna", I filled in the shipping data correctly and chose "Bonifico bancario"
    When I tap "Conferma ordine" twice in a row
    Then the Orders service receives one order with the cart lines, my shipping data, the method and the coupon if any
    And while it is sent the button "Conferma ordine" is disabled
    And the cart is empty
    And I am on the order outcome page, not on the payment page, and I see the order number

  # If Orders refuses or does not answer the page shows the reason, keeps my data and the cart, and lets me retry.
  # Se l'ordine non parte vedo il motivo, i dati restano e posso riprovare.
  @id(CHCK-PYMN-DTLS-PYMN-ORDR-SBMS-3YU6FH) @functional @c4-component @traces(CHCK-ORDR-CNFR-8JY279)
  Scenario Outline: The order cannot be placed
    Given the cart holds 1 "Vaso Duna" and I filled in the shipping data correctly and chose "Bonifico bancario"
    When I tap "Conferma ordine" and Orders <answer>
    Then I see "<message>" announced to screen readers
    And my data, the chosen method and the cart are unchanged
    And I can tap "Conferma ordine" again
    Examples:
    | answer | message |
    | refuses with "Codice coupon non valido" | Codice coupon non valido |
    | refuses without a message | Non è stato possibile salvare l'ordine. Riprova. |
    | does not answer | Non è stato possibile contattare il server. Riprova. |
