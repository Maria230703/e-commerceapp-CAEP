@c4-id:d4bcb709-c01c-8e5a-c618-d0532753b702 @c4-type:component @c4-level:3 @c4-ref:cart-lines
Feature: Cart page: lines

  As a customer with products in my cart
  I want each cart line to show its photo and let me save it to the favourites
  So that I recognise what I am buying and can keep products for later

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

  @id(PRFR-E-CRRL-4JQ6CN) @functional @c4-component @wiki(entity-7d40d91f-0bed-f5f3-4479-83b4d838c2ee)
  Scenario: Le cornici personalizzate non si salvano nei preferiti
    Given nel carrello c'è una cornice personalizzata
    When guardo la sua riga
    Then non c'è il pulsante "Salva nei preferiti"
