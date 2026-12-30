# The top bar message "Primo acquisto: -10% con <code>" with a code button that copies the code; the code comes from the Orders coupon info.
# Il messaggio dello sconto in alto, con il codice da copiare.
# Source: features/couponcode.feature (CPN-DI-SCNT-QAD-020..040, CPNC-*). Mockup: nightshift_discount_languageshift.
@c4-id:b3aacce7-2f5b-c49d-213c-ba1f9a77823f @c4-related(9cbb6e9f-309b-cdc3-20b7-ebbcba81d58e)
Feature: Coupon message in the top bar

  As a customer
  I want see and copy the first-purchase coupon code
  So that I can paste it at payment and save 10 percent

  # The top bar shows "Primo acquisto: -10% con" followed by the code "FirstPurchase", whatever the cart.
  # Il messaggio con FirstPurchase sta al centro, con qualunque carrello.
  @id(LYT-CPN-BNNR-768NH5) @functional @c4-component @wiki(entity-b3aacce7-2f5b-c49d-213c-ba1f9a77823f)
  Scenario: Show the coupon message in the top bar
    Given I am on the home page
    When I look at the top bar
    Then I see in the centre the message "Primo acquisto: -10% con" followed by the coupon code "FirstPurchase"
    And the message is there whatever the cart subtotal, in place of the former button "Coupon per te disponibile", which is no longer shown

  # The code is read from the Orders coupon info, so it is the same one the payment field accepts.
  # Il codice in alto è quello che accetta il pagamento.
  @id(LYT-CPN-BNNR-6P3GWZ) @functional @c4-component @wiki(entity-b3aacce7-2f5b-c49d-213c-ba1f9a77823f)
  Scenario: The code shown is the one the checkout accepts
    Given the site knows a single coupon code
    When I look at the code in the top bar
    Then it is the same code the field "Inserisci qui il tuo codice sconto" accepts at payment

  # The code is a button underlined with a dashed line and there is no other "Copia codice" button on the page.
  # Il codice è un pulsante sottolineato a tratti.
  @id(LYT-CPN-BNNR-9AQAGJ) @functional @c4-component @wiki(entity-b3aacce7-2f5b-c49d-213c-ba1f9a77823f)
  Scenario: The code is a dashed-underlined button
    Given I am on the home page
    When I look at the code in the top bar
    Then the code is a button underlined with a dashed line
    And there is no other "Copia codice" button on the page

  # Hovering or focusing the code shows a tip "Copia codice" below it, dark background, white 12-pixel text, arrow pointing up.
  # Passo il mouse o uso la tastiera: appare 'Copia codice'.
  @id(LYT-CPN-BNNR-8B2X28) @functional @c4-component @wiki(entity-b3aacce7-2f5b-c49d-213c-ba1f9a77823f)
  Scenario: The Copia codice tip appears on hover and focus
    Given I am on the home page
    When I move the mouse over the code or reach it with the keyboard
    Then below the code a tip appears with the text "Copia codice"
    And the tip has a dark background, white 12-pixel text and an arrow pointing up

  # Tapping the code copies it to the clipboard, the tip shows a tick and "Copiato", and an announcement says "Codice copiato".
  # Tocco il codice: copiato, con spunta e annuncio.
  @id(LYT-CPN-BNNR-8AFABW) @functional @c4-component @wiki(entity-b3aacce7-2f5b-c49d-213c-ba1f9a77823f)
  Scenario: Copy the code
    Given I am on the home page
    When I tap the code in the top bar
    Then the code is copied to the clipboard
    And the tip below the code shows a tick and "Copiato"
    And an announcement for people who cannot see says "Codice copiato"

  # With focus on the code, Enter, Space, click or touch copy it, using an alternative method when the clipboard is not available.
  # Invio, Spazio, clic o tocco: copia, anche senza appunti.
  @id(LYT-CPN-BNNR-4BJ9PS) @functional @c4-component @wiki(entity-b3aacce7-2f5b-c49d-213c-ba1f9a77823f)
  Scenario: Copy with Enter, Space, click or touch
    Given the code in the top bar has focus
    When I press Enter or Space, or click or touch it
    Then the code is copied to the clipboard, with an alternative method if the clipboard is not available

  # If the clipboard refuses and the alternative fails the tip says "Copia non riuscita" and the code does not change.
  # Copia non riuscita: lo dice e il codice resta.
  @id(LYT-CPN-BNNR-59CTKZ) @functional @c4-component @wiki(entity-b3aacce7-2f5b-c49d-213c-ba1f9a77823f)
  Scenario: Copy failed
    Given the clipboard refuses the copy and the alternative method does not work
    When I tap the code in the top bar
    Then the tip below the code shows "Copia non riuscita"
    And the site code does not change
