# The Preferiti page lists the favourite products with image, price and "Aggiungi".
# La pagina Preferiti: i miei articoli salvati, con Aggiungi.
# Source: features/preferiti.feature, model-extra/preferiti-e-carrello.feature. Mockup: Favouritesoverview.
@c4-id:f64c4fdd-c25b-3ada-007d-14910b43a279 @c4-related(d94119ed-6b18-cd9c-8978-37ae43f12a59) @c4-related(cef0354c-df22-1d73-525c-997ad43614df)
Feature: Preferiti page

  As a customer
  I want see my saved products and move them to the cart
  So that I can buy what I liked quickly

  # Each favourite shows its image next to the name, the price and "Aggiungi", which becomes "Aggiunto" when it is in the cart.
  # L'elenco: foto accanto al nome, prezzo e Aggiungi.
  @id(FVRT-OVRV-3F4AEB) @functional @c4-component @wiki(entity-f64c4fdd-c25b-3ada-007d-14910b43a279)
  Scenario: See the favourites list
    Given I have "Vaso Duna" and "Cornice Atelier" among my favourites
    When I open the Preferiti page
    Then I see 2 products
    And I see "Vaso Duna" at 34 euro and "Cornice Atelier" at 29 euro
    And each product shows its image next to its name
    And each product has the "Aggiungi" button, which becomes "Aggiunto" when it is in the cart

  # Adding from here shows the confirmation "Aggiunto al carrello" with "Vedi carrello" for 3 seconds, keeps the product among the favourites and keeps me on the page.
  # Aggiungo dai preferiti: conferma e resto qui, l'articolo resta nei preferiti.
  @id(FVRT-OVRV-2D6AW4) @functional @c4-component @wiki(entity-f64c4fdd-c25b-3ada-007d-14910b43a279)
  Scenario: Add to cart from the favourites
    Given "Vaso Duna" is a favourite and is not in the cart
    When I tap "Aggiungi" on "Vaso Duna" in the Preferiti page
    Then the button becomes "Aggiunto"
    And for 3 seconds "Aggiunto al carrello" appears with the link "Vedi carrello"
    And "Vaso Duna" is still a favourite
    And I stay on the Preferiti page

  # "Aggiungi tutti al carrello" adds only the missing products and confirms how many.
  # Aggiungi tutti: solo quelli che mancano nel carrello.
  @id(FVRT-OVRV-27WDEA) @functional @c4-component @wiki(entity-f64c4fdd-c25b-3ada-007d-14910b43a279)
  Scenario: Add all favourites to the cart
    Given "Vaso Duna", "Lampada Lume" and "Cornice Atelier" are favourites and "Vaso Duna" is in the cart
    When I tap "Aggiungi tutti al carrello" above the list
    Then "Lampada Lume" and "Cornice Atelier" are added
    And for 3 seconds "2 articoli aggiunti al carrello" appears with the link "Vedi carrello"
    And the three products are still favourites

  # If every favourite is already in the cart the button "Aggiungi tutti al carrello" is not shown.
  # Se sono già tutti nel carrello il pulsante non c'è.
  @id(FVRT-OVRV-2KD263) @functional @c4-component @wiki(entity-f64c4fdd-c25b-3ada-007d-14910b43a279)
  Scenario: Add all is hidden when everything is in the cart
    Given every favourite is already in the cart
    When I open the Preferiti page
    Then the button "Aggiungi tutti al carrello" is not shown

  # Tapping a product opens its page.
  # Tocco un articolo e apro la sua scheda.
  @id(FVRT-OVRV-8HFCGK) @functional @c4-component @wiki(entity-f64c4fdd-c25b-3ada-007d-14910b43a279)
  Scenario: Open a product from the favourites
    Given "Vaso Duna" is a favourite
    When I tap "Vaso Duna" in the Preferiti page
    Then I see the page of "Vaso Duna"

  # A page opened from the favourites offers "← Torna ai preferiti".
  # Dalla scheda torno ai preferiti.
  @id(FVRT-OVRV-2GBJR9) @functional @c4-component @wiki(entity-f64c4fdd-c25b-3ada-007d-14910b43a279)
  Scenario: Back to the favourites from a product page
    Given I opened the page of "Vaso Duna" from the Preferiti page
    When I tap "← Torna ai preferiti"
    Then I am back on the Preferiti page

  # Tapping the black heart on the list makes it transparent and removes the product at once, without confirmation; the cart is unchanged.
  # Tocco il cuore e l'articolo sparisce subito, senza conferma.
  @id(FVRT-OVRV-37KPMZ) @functional @c4-component @wiki(entity-f64c4fdd-c25b-3ada-007d-14910b43a279)
  Scenario: Remove from the list with the heart
    Given "Vaso Duna" is a favourite and I am on the Preferiti page, where next to the name there is the black heart and beside it a single "Aggiungi" button
    When I tap the heart of "Vaso Duna"
    Then the heart becomes transparent
    And right after, "Vaso Duna" disappears from the list and from the favourites without asking confirmation
    And the header count updates and the cart does not change
    And if it was the last one the empty message appears

  # An empty list shows the invitation message.
  # Nessun preferito: messaggio di invito.
  @id(FVRT-OVRV-7WXJ7G) @functional @c4-component @wiki(entity-f64c4fdd-c25b-3ada-007d-14910b43a279)
  Scenario: No favourites
    Given I have no favourites
    When I open the Preferiti page
    Then I see the message "Tocca il cuore sugli oggetti che ti piacciono: li ritrovi tutti qui."

  # Each action button has a full accessible label such as "Aggiungi Vaso Duna al carrello".
  # I pulsanti hanno etichette complete per gli screen reader.
  @id(FVRT-OVRV-73GJ8E) @non-functional @c4-component @wiki(entity-f64c4fdd-c25b-3ada-007d-14910b43a279)
  Scenario: Buttons have complete labels
    Given I am on the Preferiti page with "Vaso Duna" among the favourites
    When a screen reader reads the add button
    Then its label is "Aggiungi Vaso Duna al carrello"

  # The page is a white rounded panel with shadow holding, top to bottom: the back button, the title "Preferiti", "Aggiungi tutti al carrello" and one card per favourite.
  # Pannello bianco: indietro, titolo, Aggiungi tutti, poi una riga per preferito.
  @id(FVRT-OVRV-3VVU3B) @functional @c4-component @wiki(entity-f64c4fdd-c25b-3ada-007d-14910b43a279)
  Scenario: Page structure of the Preferiti page
    Given I have "Vaso Duna" among my favourites
    When I open the Preferiti page
    Then I see a white rounded panel with a soft shadow below the header
    And inside it, from the top: the outlined button "← Torna al catalogo", the single title "Preferiti" and the outlined button "Aggiungi tutti al carrello"
    And below them one row card per favourite with its rounded image, its name in bold and its price, the black heart and the "Aggiungi" or "✓ Aggiunto" button on the right
    And tapping "← Torna al catalogo" opens the catalogue with the chosen filter still selected

  # A saved favourite whose product is no longer in the catalogue is not shown, not counted in the list and not added to the cart.
  # Un preferito che non esiste più nel catalogo viene saltato.
  @id(FVRT-OVRV-2XP7YN) @functional @c4-component @wiki(entity-f64c4fdd-c25b-3ada-007d-14910b43a279)
  Scenario: Favourites no longer in the catalogue are skipped
    Given my favourites hold "Vaso Duna" and a product that is no longer in the catalogue
    When I open the Preferiti page
    Then I see only "Vaso Duna"
    And "Aggiungi tutti al carrello" considers only "Vaso Duna"
    And if no favourite is left in the catalogue I see the "No favourites" message

  # While the products load a loading message is shown; if loading fails an error message with the "Riprova" button appears, as in the catalogue, and Riprova loads them again.
  # Caricamento ed errore come nel catalogo, con Riprova.
  @id(FVRT-OVRV-5XWQYM) @functional @c4-component @wiki(entity-f64c4fdd-c25b-3ada-007d-14910b43a279)
  Scenario: Loading and error of the products on the Preferiti page
    Given I have favourites and the products are still loading
    When I open the Preferiti page
    Then I see the loading message instead of the list
    And when loading fails I see the same error message and the "Riprova" button as in the catalogue, and neither the empty message nor "Aggiungi tutti al carrello"
    And tapping "Riprova" loads the products again and shows the list when it succeeds

  # The heart on each row is a button named "Rimuovi <name> dai preferiti" with aria-pressed true; with the add button, the back button and "Aggiungi tutti" it has a touch area of at least 44 by 44 pixels.
  # Cuore con nome completo, aria-pressed e area da 44 pixel.
  @id(FVRT-OVRV-977XFQ) @non-functional @c4-component @wiki(entity-f64c4fdd-c25b-3ada-007d-14910b43a279)
  Scenario: The heart on the list is accessible
    Given I am on the Preferiti page with "Vaso Duna" among the favourites
    When a screen reader reads the heart of "Vaso Duna"
    Then its label is "Rimuovi Vaso Duna dai preferiti" and it is announced as pressed
    And the heart, the add button, the back button and "Aggiungi tutti al carrello" are real buttons of at least 44 pixels in height and width
    And every text of the page, including the labels, is translated with the site language

  # Under the panel, after a thin line, the footer of the Preferiti page shows the links "Resi e recesso" and "Richiedi un reso", without the purpose sentence.
  # Sotto il pannello i due link dei resi, senza l'avviso sullo scopo.
  @id(FVRT-OVRV-2TC9QW) @functional @c4-component @traces(LYT-HDR-AND-LYT-35G6TP) @wiki(entity-f64c4fdd-c25b-3ada-007d-14910b43a279)
  Scenario: The Preferiti page footer shows both return links
    Given I am on the Preferiti page
    When I look under the panel
    Then I see a thin line and below it the links "Resi e recesso" and "Richiedi un reso" centred
    And the purpose sentence of the home page is not shown
