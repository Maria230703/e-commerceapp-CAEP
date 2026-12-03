# The route guard blocks the payment route when the cart has no lines.
# Senza articoli non si arriva al pagamento.
# Source: features/pagamento.feature PGMN-DATI-DI-SPDZ-ICN-020.
@c4-id:76e19cd0-c70a-6bb1-41ea-8de1761fdb21
Feature: Payment needs a non-empty cart

  As a customer
  I want reach the payment page only with something in the cart
  So that I never pay for an empty order

  # After emptying the cart the cart page has no "Vai al pagamento".
  # Svuoto il carrello: niente Vai al pagamento.
  @id(CHCK-PYMN-DTLS-RQR-CART-ITMS-5VTKKV) @functional @c4-component
  Scenario: Payment is not offered with an empty cart
    Given the cart holds 1 "Vaso Duna"
    When I empty the cart and open it
    Then I do not see the button "Vai al pagamento"

  # Entering the payment route directly with no lines redirects to the cart page.
  # Se scrivo l'indirizzo del pagamento a mano con il carrello vuoto torno al carrello.
  @id(CHCK-PYMN-DTLS-RQR-CART-ITMS-9CABUE) @functional @c4-component
  Scenario: Opening the payment address with an empty cart
    Given the cart is empty
    When I open the payment page address directly
    Then I am taken to the cart page
    And I see the message "Il carrello è vuoto"
