# The Scopri page lists the catalogue products as cards, filtered by category or search; products come from the Catalog service.
# La pagina Scopri: le card dei prodotti, con filtro per categoria e ricerca.
# Source: features/catalogo.feature, preferiti.feature (PRFR-BSO-010), model-extra/testata.feature (search). Mockup: landingpage1-3, productoverview.
@c4-id:fc64e2c7-19aa-903e-9861-c5e37709d392 @c4-related(831f7d5d-9f04-c42e-5f0a-237621ae3741) @c4-related(5b4fd28e-bd71-0b5a-c16e-81b3eca978ee) @c4-related(cef0354c-df22-1d73-525c-997ad43614df)
Feature: Scopri: browse the catalogue

  As a customer
  I want see the products and narrow them by category or search
  So that I find what interests me faster

  # Scopri shows the title and one card per catalogue product, in the Catalog featured order.
  # Scopri mostra il titolo e i 6 articoli nell'ordine del catalogo.
  @id(CTLG-BRWS-CTLG-8EWAEE) @functional @c4-component @wiki(entity-fc64e2c7-19aa-903e-9861-c5e37709d392)
  Scenario: See all products in the catalogue order
    Given the shop has 6 products
    When I open the Scopri page
    Then I see the title "Scopri" above the products
    And I see 6 product cards in the Catalog order: "Lampada Lume", "Specchio Orbita", "Portavaso Trama", "Vaso Duna", "Candela Vaniglia", "Cornice Atelier"
    And the filter "Tutti" is selected

  # Four chips Tutti, Arredo, Oggettistica, Cornici; the chosen one is bold and only its products show.
  # Quattro chip; quello scelto è in grassetto e mostra solo i suoi articoli.
  @id(CTLG-BRWS-CTLG-46UA9Y) @functional @c4-component @wiki(entity-fc64e2c7-19aa-903e-9861-c5e37709d392)
  Scenario Outline: Filter by category
    Given the shop has 6 products and I am on the Scopri page
    When I choose the filter "<category>"
    Then the chip "<category>" is selected and shown in bold, the others are not
    And I see <count> products
    Examples:
    | category | count |
    | Tutti | 6 |
    | Arredo | 3 |
    | Oggettistica | 2 |
    | Cornici | 1 |

  # On the Scopri page the visible products follow the search text as I type, matching name or description.
  # Nella pagina iniziale i risultati cambiano mentre scrivo.
  @id(CTLG-BRWS-CTLG-8NZVCV) @functional @c4-component @wiki(entity-fc64e2c7-19aa-903e-9861-c5e37709d392)
  Scenario: Search updates the results while typing
    Given I am on the Scopri page
    When I type "lume" in the search field
    Then I see only "Lampada Lume"

  # The heart on a card toggles the product in the favourites and the header count follows (cites FVRT-STT-84FR7Y, FVRT-STT-6CYGXU).
  # Il cuore sulla card aggiunge o toglie dai preferiti e il numero in testata si aggiorna.
  @id(CTLG-BRWS-CTLG-7TQ9AK) @wiki(entity-fc64e2c7-19aa-903e-9861-c5e37709d392) @functional @c4-component @traces(FVRT-STT-84FR7Y) @traces(FVRT-STT-6CYGXU)
  Scenario: Heart on a card
    Given I am on the Scopri page and have no favourites
    When I tap the heart of "Vaso Duna"
    Then "Vaso Duna" is added to the favourites
    And the heart of "Vaso Duna" is active, pitch black without a tick
    And the count dot in the header shows 1
    And tapping the heart again removes it from the favourites and the heart is no longer active

  # "Aggiungi" on a card puts the product in the browser cart and the button becomes the cream "Aggiunto" with a check (the "Aggiunto al carrello / Vedi carrello" confirmation is CART-STT-389BX9).
  # Aggiungi mette nel carrello e diventa Aggiunto crema con la spunta; la conferma è già in CART-STT-389BX9.
  @id(CTLG-BRWS-CTLG-3FB7KA) @wiki(entity-fc64e2c7-19aa-903e-9861-c5e37709d392) @functional @c4-component @traces(CART-STT-389BX9) @traces(CART-STT-3M5BW4)
  Scenario: Add to cart from a card
    Given I am on the Scopri page and the cart is empty
    When I tap "Aggiungi" on "Lampada Lume"
    Then the cart holds 1 "Lampada Lume" at 89,00 euro, kept in the browser cart
    And the button of "Lampada Lume" turns cream and reads "Aggiunto" with a check
    And the cart count in the header shows 1
    And the other cards keep "Aggiungi"

  # If the Catalog service does not answer, the page shows an error message instead of an empty grid and lets me retry.
  # Se il catalogo non risponde vedo un errore e posso riprovare.
  @id(CTLG-BRWS-CTLG-9X3JGH) @non-functional @c4-component @wiki(entity-fc64e2c7-19aa-903e-9861-c5e37709d392)
  Scenario: The catalogue cannot be loaded
    Given the Catalog service does not answer
    When I open the Scopri page
    Then I see an error message instead of products
    And I can retry loading

  # Every card shows the product image, its badge, name, description and price formatted like "34,00 €", then "Aggiungi" and a heart.
  # Ogni card: foto, badge, nome, descrizione, prezzo tipo "34,00 €", Aggiungi e cuore.
  @id(CTLG-BRWS-CTLG-7QYPVD) @functional @c4-component @wiki(entity-fc64e2c7-19aa-903e-9861-c5e37709d392)
  Scenario Outline: Each card shows image, badge, name, description and price
    Given I am on the Scopri page
    When I look at the card of "<name>"
    Then it shows the first image of the product, the badge "<badge>", the name, the description "<description>" and the price "<price>"
    And it shows the button "Aggiungi" and a heart button
    Examples:
    | name | badge | description | price |
    | Lampada Lume | Design | Paralume in lino e base in metallo. Luce calda e diffusa. | 89,00 € |
    | Specchio Orbita | Novità | Specchio tondo con bordo sottile in metallo. | 119,00 € |
    | Portavaso Trama | Artigianale | Intreccio in rattan naturale con fondo impermeabile. | 45,00 € |
    | Vaso Duna | Naturale | Ceramica smaltata a mano con finitura opaca. | 34,00 € |
    | Candela Vaniglia | Profumata | Cera vegetale in vasetto di vetro riutilizzabile. | 22,00 € |
    | Cornice Atelier | Elegante | Profilo in plastica con vetro antiriflesso. | 29,00 € |

  # The "Ordina per" select offers In evidenza, Prezzo: basso - alto, Prezzo: alto - basso and Nome, and reorders the visible products.
  # Il menu "Ordina per" riordina gli articoli visibili.
  @id(CTLG-BRWS-CTLG-956ETM) @functional @c4-component @wiki(entity-fc64e2c7-19aa-903e-9861-c5e37709d392)
  Scenario Outline: Sort the products with Ordina per
    Given I am on the Scopri page with the filter "Tutti" and the select "Ordina per" offers "In evidenza", "Prezzo: basso - alto", "Prezzo: alto - basso" and "Nome", with "In evidenza" selected at first
    When I choose "<sort>"
    Then I see the products in this order: <order>
    And a chosen filter still limits the products shown
    Examples:
    | sort | order |
    | In evidenza | Lampada Lume, Specchio Orbita, Portavaso Trama, Vaso Duna, Candela Vaniglia, Cornice Atelier |
    | Prezzo: basso - alto | Candela Vaniglia, Cornice Atelier, Vaso Duna, Portavaso Trama, Lampada Lume, Specchio Orbita |
    | Prezzo: alto - basso | Specchio Orbita, Lampada Lume, Portavaso Trama, Vaso Duna, Cornice Atelier, Candela Vaniglia |
    | Nome | Candela Vaniglia, Cornice Atelier, Lampada Lume, Portavaso Trama, Specchio Orbita, Vaso Duna |

  # Tapping the cream "Aggiunto" button of a card again takes the product out of the cart and restores "Aggiungi" (cites CART-STT-9SRGSD).
  # Secondo tocco su Aggiunto: lo tolgo dal carrello e torna Aggiungi.
  @id(CTLG-BRWS-CTLG-5EWA87) @functional @c4-component @traces(CART-STT-9SRGSD) @wiki(entity-fc64e2c7-19aa-903e-9861-c5e37709d392)
  Scenario: A second tap on Aggiunto removes the product
    Given I am on the Scopri page and "Lampada Lume" is in the cart
    When I tap "Aggiunto" on "Lampada Lume"
    Then "Lampada Lume" is no longer in the cart
    And its button reads "Aggiungi" again
    And the cart count in the header goes down by its quantity
