# The outcome page and messages after "Conferma ordine": confirmed order, refused or expired card, PayPal approval, bank-transfer instructions.
# L'esito dell'ordine: confermato, carta rifiutata o scaduta, PayPal, bonifico.
# Source: features/pagamento.feature PGMN-EST-ORDN-PEC-010..060. Payment is simulated.
@c4-id:dda68ea8-1b8d-bab5-b1da-3abc1ba97889 @c4-related(13d4d975-d0bd-b603-0054-235caf4c61f0)
Feature: Order outcome

  As a customer
  I want see whether my order and payment succeeded
  So that I know what happens next

  # A valid test card confirms the order with its number and empties the cart.
  # Carta buona: 'Ordine confermato', numero d'ordine, carrello vuoto.
  @id(CHCK-ORDR-CNFR-9WHU7R) @functional @c4-component @wiki(entity-dda68ea8-1b8d-bab5-b1da-3abc1ba97889)
  Scenario: Card payment succeeds
    Given I filled in the shipping data correctly and chose "Carta di credito"
    When I enter the test number "4242 4242 4242 4242", expiry "12/30" and CVV "123"
    And I tap "Conferma ordine"
    Then I see "Ordine confermato" with an order number
    And the total paid is 38,90 euro
    And the cart is empty

  # A refused card shows the message, confirms nothing and keeps the cart.
  # Carta rifiutata: messaggio, carrello intatto.
  @id(CHCK-ORDR-CNFR-8JY279) @functional @c4-component @wiki(entity-dda68ea8-1b8d-bab5-b1da-3abc1ba97889)
  Scenario: Card refused
    Given I filled in the shipping data correctly and chose "Carta di credito"
    When I enter the test number "4000 0000 0000 0002", expiry "12/30" and CVV "123"
    And I tap "Conferma ordine"
    Then I see the message "Pagamento rifiutato. Prova con un'altra carta."
    And the order is not confirmed
    And the cart still holds 1 "Vaso Duna"

  # An expired card shows its message and confirms nothing.
  # Carta scaduta: messaggio.
  @id(CHCK-ORDR-CNFR-326WV9) @functional @c4-component @wiki(entity-dda68ea8-1b8d-bab5-b1da-3abc1ba97889)
  Scenario: Expired card
    Given I filled in the shipping data correctly and chose "Carta di credito"
    When I enter the test number "4242 4242 4242 4242", expiry "01/20" and CVV "123"
    And I tap "Conferma ordine"
    Then I see the message "La carta è scaduta"
    And the order is not confirmed

  # After approving on the simulated PayPal screen I see "Ordine confermato" with an order number.
  # Approvo su PayPal finto e l'ordine è confermato.
  @id(CHCK-ORDR-CNFR-49T39B) @functional @c4-component @wiki(entity-dda68ea8-1b8d-bab5-b1da-3abc1ba97889)
  Scenario: PayPal approval confirms the order
    Given I chose "PayPal" and see the simulated PayPal screen
    When I approve the payment
    Then I see "Ordine confermato" with an order number

  # With "Bonifico bancario" I see the test IBAN and a reference with the order number, and the status "In attesa di pagamento".
  # Bonifico: IBAN di prova, causale col numero e stato 'In attesa di pagamento'.
  @id(CHCK-ORDR-CNFR-2VQTNA) @functional @c4-component @wiki(entity-dda68ea8-1b8d-bab5-b1da-3abc1ba97889)
  Scenario: Bank transfer shows the test IBAN
    Given I filled in the shipping data correctly and chose "Bonifico bancario"
    When I tap "Conferma ordine"
    Then I see the test IBAN and the reference with the order number
    And the order status is "In attesa di pagamento"

  # Reopening the payment page shows empty card fields.
  # I dati della carta non restano.
  @id(CHCK-ORDR-CNFR-9K7T9S) @non-functional @c4-component @wiki(entity-dda68ea8-1b8d-bab5-b1da-3abc1ba97889)
  Scenario: Card data is not kept
    Given I paid by card
    When I open the payment page again
    Then the card fields are empty
