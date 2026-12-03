# The Cart application service keeps the lines (product slug and quantity) in browser local storage and drives the Aggiungi/Aggiunto buttons and the confirmation message.
# Il carrello vive nel browser e comanda i pulsanti Aggiungi/Aggiunto.
# Source: features/carrello.feature (CRRL-040..120), spedizione notes. Custom-frame lines are phase 2.
@c4-id:d1ecc68f-016b-f280-4246-4793de1c614a
Feature: Cart state in the browser

  As a customer
  I want collect the products I want to buy
  So that I can see what I picked and buy it later

  # Adding a product from its page creates a cart line of quantity 1 and the cart icon shows 1.
  # Aggiungo dalla scheda: 1 riga e il carrello mostra 1.
  @id(CART-STT-3M5BW4) @functional @c4-component
  Scenario: Add a product from its page
    Given the cart is empty and I am on the page of "Vaso Duna"
    When I tap "Aggiungi"
    Then the cart holds 1 "Vaso Duna" at 34,00 euro
    And the cart icon shows 1

  # The cart keeps a single line and raises its quantity.
  # Due volte lo stesso: una sola riga, quantità 2.
  @id(CART-STT-9WNYMW) @functional @c4-component
  Scenario: Adding the same product twice
    Given the cart holds 1 "Vaso Duna"
    When I add "Vaso Duna" again from its page
    Then the cart has a single "Vaso Duna" line with quantity 2
    And the cart icon shows 2

  # The lines are written to local storage and read back when the page loads.
  # Ricarico e il carrello c'è ancora.
  @id(CART-STT-29SES6) @functional @c4-component
  Scenario: The cart survives a reload
    Given the cart holds 1 "Vaso Duna"
    When I reload the page
    Then the cart still holds 1 "Vaso Duna"

  # After adding, the button turns cream and reads "Aggiunto" in the same place; for 3 seconds "Aggiunto al carrello" with "Vedi carrello" appears near the cart, announced to screen readers and covering no control.
  # Il pulsante diventa 'Aggiunto' al suo posto e compare la conferma per 3 secondi.
  @id(CART-STT-389BX9) @functional @c4-component
  Scenario: The button becomes Aggiunto and confirms
    Given I am on the Scopri page and the cart is empty
    When I tap "Aggiungi" on "Lampada Lume"
    Then the button of "Lampada Lume" turns cream and reads "Aggiunto"
    And for 3 seconds "Aggiunto al carrello" appears near the cart with the link "Vedi carrello"
    And the message is announced to screen readers and covers no other control
    And the same confirmation appears when adding from the product page or the favourites
    And the button stays where it is
    And the other products keep "Aggiungi"

  # Tapping "Aggiunto" again takes the product out of the cart and the button reads "Aggiungi".
  # Secondo tocco: l'articolo esce dal carrello.
  @id(CART-STT-9SRGSD) @functional @c4-component
  Scenario: A second tap removes the product
    Given "Lampada Lume" is in the cart
    When I tap the button of "Lampada Lume" again
    Then "Lampada Lume" is no longer in the cart
    And the button reads "Aggiungi"

  # Removing a product in the cart page makes its buttons read "Aggiungi" everywhere.
  # Tolgo l'articolo dal carrello e il pulsante torna 'Aggiungi'.
  @id(CART-STT-7QPBXM) @functional @c4-component
  Scenario: The button resets when the product leaves the cart
    Given "Lampada Lume" is in the cart
    When I remove "Lampada Lume" from the cart
    Then the button of "Lampada Lume" reads "Aggiungi"
