# The cart page lists lines with quantity buttons, the quote from the Orders service (shipping, total, free-shipping bar) and leads to payment.
# La pagina del carrello: righe, quantità, spedizione, totale e Vai al pagamento.
# Source: features/carrello.feature, spedizionegratuita.feature, model-extra/preferiti-e-carrello.feature. Mockup: yourkart. Custom-frame lines are phase 2.
@c4-id:ddeb8a31-22d7-3618-42e6-7fd6170ad86b @c4-related(eae309a5-28b6-9daf-c534-25d2b91bfa0d) @c4-related(cef0354c-df22-1d73-525c-997ad43614df)
Feature: Cart page

  As a customer
  I want review my cart, change quantities and see the total with shipping
  So that I decide what to buy

  # With nothing added the cart page says it is empty and offers no way to pay.
  # Carrello vuoto: messaggio e niente 'Vai al pagamento'.
  @id(CART-OVRV-4MHMRA) @functional @c4-component @wiki(entity-ddeb8a31-22d7-3618-42e6-7fd6170ad86b)
  Scenario: Empty cart
    Given I have added nothing
    When I open the cart
    Then I see the message "Il carrello è vuoto"
    And I do not see the button "Vai al pagamento"

  # The cart summary appears only after tapping the cart button; the button stays visible in the header.
  # Su Scopri non c'è il riepilogo, solo il pulsante Carrello.
  @id(CART-OVRV-7AJTE5) @functional @c4-component @wiki(entity-ddeb8a31-22d7-3618-42e6-7fd6170ad86b)
  Scenario: The summary is not on the Scopri page
    Given I am on the Scopri page
    When I have not tapped the cart button
    Then I do not see the cart summary
    And the cart button stays visible in the header

  # The cart button opens the cart page with the summary, the total and "← Torna al catalogo".
  # Dal pulsante Carrello apro la pagina del carrello.
  @id(CART-OVRV-65FQ5E) @functional @c4-component @wiki(entity-ddeb8a31-22d7-3618-42e6-7fd6170ad86b)
  Scenario: Open the cart from the button
    Given I am on the Scopri page
    When I tap the cart button
    Then the cart page opens
    And I can see the summary and the total
    And I see the button "← Torna al catalogo"

  # Raising a quantity updates the line amount.
  # Aumento la quantità e la riga si aggiorna.
  @id(CART-OVRV-7VMC2M) @functional @c4-component @wiki(entity-ddeb8a31-22d7-3618-42e6-7fd6170ad86b)
  Scenario: Increase the quantity
    Given the cart holds 1 "Vaso Duna"
    When I raise the quantity of "Vaso Duna" to 3
    Then the line "Vaso Duna" shows 102,00 euro

  # Decreasing from 1 removes the product and shows the empty message.
  # Diminuisco da 1: l'articolo esce.
  @id(CART-OVRV-9VN4JS) @functional @c4-component @wiki(entity-ddeb8a31-22d7-3618-42e6-7fd6170ad86b)
  Scenario: Lowering the quantity to zero removes the line
    Given the cart holds 1 "Vaso Duna"
    When I decrease the quantity of "Vaso Duna"
    Then "Vaso Duna" is no longer in the cart
    And I see the message "Il carrello è vuoto"

  # "+" sits above "-" on each line.
  # Il + sta sopra il -.
  @id(CART-OVRV-5KRDPK) @functional @c4-component @wiki(entity-ddeb8a31-22d7-3618-42e6-7fd6170ad86b)
  Scenario: Quantity buttons are stacked
    Given the cart holds 1 "Vaso Duna"
    When I open the cart
    Then the button "+" appears above the button "-"

  # The page shows the shipping and total returned by the Orders quote, never computed in the browser.
  # Spedizione e totale li calcola il server.
  @id(CART-OVRV-4KMT42) @functional @c4-component @wiki(entity-ddeb8a31-22d7-3618-42e6-7fd6170ad86b)
  Scenario Outline: Shipping and total come from the server quote
    Given the cart subtotal is <subtotal> euro
    When I look at the cart summary
    Then shipping costs <shipping> euro
    And the total is <total> euro
    Examples:
    | subtotal | shipping | total |
    | 34,00 | 4,90 | 38,90 |
    | 78,90 | 4,90 | 83,80 |
    | 79,00 | 0,00 | 79,00 |
    | 123,00 | 0,00 | 123,00 |

  # Below 79,00 euro the summary shows how much is missing; from 79,00 it says free shipping is unlocked.
  # Barra: 'Ti mancano 45,00 euro' oppure 'sbloccata'.
  @id(CART-OVRV-77VZC9) @functional @c4-component @wiki(entity-ddeb8a31-22d7-3618-42e6-7fd6170ad86b)
  Scenario Outline: Free-shipping bar
    Given the cart holds 1 "<product>"
    When I look at the cart summary
    Then I see "<message>"
    Examples:
    | product | message |
    | Vaso Duna | Ti mancano 45,00 euro per la spedizione gratuita |
    | Lampada Lume | Spedizione gratuita sbloccata |

  # "Vai al pagamento" opens the payment page when the cart has lines.
  # Con articoli nel carrello, Vai al pagamento apre il pagamento.
  @id(CART-OVRV-6H2TA2) @functional @c4-component @wiki(entity-ddeb8a31-22d7-3618-42e6-7fd6170ad86b)
  Scenario: Go to payment
    Given the cart holds 1 "Vaso Duna" and the total is 38,90 euro
    When I tap "Vai al pagamento"
    Then I see the page with shipping data and the choice of payment method

  # If the Orders service does not answer the page says the total cannot be calculated and does not offer payment.
  # Se il server non risponde non posso pagare e lo dice.
  @id(CART-OVRV-2XKDDH) @non-functional @c4-component @wiki(entity-ddeb8a31-22d7-3618-42e6-7fd6170ad86b)
  Scenario: The quote cannot be loaded
    Given the cart holds 1 "Vaso Duna" and the Orders service does not answer
    When I open the cart
    Then I see a message that the total cannot be calculated
    And I do not see the button "Vai al pagamento"

  # "Salva nei preferiti" moves the line out of the cart into the favourites and offers "Annulla" for 5 seconds; header counts update at once.
  # Salvo nei preferiti: la riga lascia il carrello, 5 secondi per annullare.
  @id(CART-OVRV-5FS6DD) @functional @c4-component @wiki(entity-ddeb8a31-22d7-3618-42e6-7fd6170ad86b)
  Scenario: Save a cart line to the favourites
    Given the cart holds "Vaso Duna" twice and it is not a favourite
    When I tap "Salva nei preferiti" on its line
    Then the line disappears from the cart and "Vaso Duna" is a favourite
    And for 5 seconds "Spostato nei preferiti" appears with the button "Annulla"
    And the header counts update immediately

  # Tapping "Annulla" within 5 seconds restores the line with its quantity.
  # Annulla entro 5 secondi: la riga torna con la sua quantità.
  @id(CART-OVRV-63W3MV) @functional @c4-component @wiki(entity-ddeb8a31-22d7-3618-42e6-7fd6170ad86b)
  Scenario: Undo the move to favourites
    Given I just moved the line "Vaso Duna" with quantity 2 to the favourites
    When within 5 seconds I tap "Annulla"
    Then the line "Vaso Duna" is back in the cart with quantity 2
    And "Vaso Duna" is no longer a favourite added by that action

  # The line button reads "Già nei preferiti" and is disabled; "Rimuovi" is unchanged.
  # Se è già nei preferiti il pulsante è spento.
  @id(CART-OVRV-8EA7NN) @functional @c4-component @wiki(entity-ddeb8a31-22d7-3618-42e6-7fd6170ad86b)
  Scenario: A product already among the favourites
    Given the cart holds "Vaso Duna" and it is already a favourite
    When I look at its line
    Then the button reads "Già nei preferiti" and is disabled
    And "Rimuovi" stays as it is

  # Each catalogue product line shows the first photo of the product as a 72x72 px rounded thumbnail left of the name, with the product name as alt text.
  # Ogni riga con un prodotto del catalogo ha la sua foto principale piccola, a sinistra del nome.
  @id(CART-OVRV-5GDXUH) @functional @c4-component @wiki(entity-ddeb8a31-22d7-3618-42e6-7fd6170ad86b)
  Scenario: Product line shows the main photo of the product
    Given the cart holds 1 "Vaso Duna"
    When I open the cart
    Then the line "Vaso Duna" shows the first photo of the product, left of the name
    And the photo is a square of 72 by 72 px with rounded corners of 8 px and the image covers it without distortion
    And the alternative text of the photo is "Vaso Duna", so the name is announced once in the line

  # A "Cornice su misura" line shows the small copy of the uploaded photo, or a neutral cream square with no text and an empty alt when none was uploaded.
  # La cornice su misura mostra la foto caricata; senza foto, un quadrato color panna neutro.
  @id(CART-OVRV-6R5RKH) @functional @c4-component @wiki(entity-ddeb8a31-22d7-3618-42e6-7fd6170ad86b)
  Scenario: Custom frame line shows the customer's photo
    Given the cart holds a "Cornice su misura" line
    When I open the cart
    Then the line shows the small copy of the photo I uploaded, left of the name
    But when no photo was uploaded the line shows a neutral cream square with no text
    And that square is decorative, with an empty alternative text

  # If a line's picture is missing or fails to load, the line shows the same neutral cream square and stays fully usable.
  # Se la foto manca o non si carica: quadrato panna e la riga funziona come sempre.
  @id(CART-OVRV-5WGTZG) @non-functional @c4-component @wiki(entity-ddeb8a31-22d7-3618-42e6-7fd6170ad86b)
  Scenario: A missing or broken picture falls back to a neutral square
    Given the cart holds a line whose picture is missing or fails to load
    When I open the cart
    Then the line shows a neutral cream square with no text in place of the picture
    And I can still change the quantity, save it to the favourites and remove the line

  # Below 600 px the picture stays beside the name and the line buttons stay inside the card.
  # Sotto i 600px la foto resta accanto al nome e i pulsanti non escono dalla scheda.
  @id(CART-OVRV-4MC5XY) @non-functional @c4-component @wiki(entity-ddeb8a31-22d7-3618-42e6-7fd6170ad86b)
  Scenario: On narrow screens the picture stays beside the name
    Given the cart holds 1 "Vaso Duna" and the screen is narrower than 600 px
    When I open the cart
    Then the photo stays beside the name of the line
    And no button of the line is pushed outside the card
