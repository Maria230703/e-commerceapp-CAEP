# The Scopri page lists the catalogue products as cards, filtered by category or search; products come from the Catalog service.
# La pagina Scopri: le card dei prodotti, con filtro per categoria e ricerca.
# Source: features/catalogo.feature, preferiti.feature (PRFR-BSO-010), model-extra/testata.feature (search). Mockup: landingpage1-3, productoverview.
@c4-id:fc64e2c7-19aa-903e-9861-c5e37709d392 @c4-related(831f7d5d-9f04-c42e-5f0a-237621ae3741) @c4-related(5b4fd28e-bd71-0b5a-c16e-81b3eca978ee) @c4-related(cef0354c-df22-1d73-525c-997ad43614df)
Feature: Scopri: browse the catalogue

  As a customer
  I want see the products and narrow them by category or search
  So that I find what interests me faster

  # The Scopri page shows one card per catalogue product with image, name, price, "Aggiungi" and a heart.
  # Scopri mostra tutti i 6 articoli, ognuno con foto, prezzo, Aggiungi e cuore.
  @id(CTLG-BRWS-CTLG-8EWAEE) @functional @c4-component @wiki(entity-fc64e2c7-19aa-903e-9861-c5e37709d392)
  Scenario: See all products
    Given the shop has 6 products
    When I open the Scopri page
    Then I see 6 products
    And each card shows its image, name, price in euro, the button "Aggiungi" and a heart

  # Choosing a category shows only its products and "Tutti" shows them all again.
  # Scelgo la categoria: Cornici ne mostra 1.
  @id(CTLG-BRWS-CTLG-46UA9Y) @functional @c4-component @wiki(entity-fc64e2c7-19aa-903e-9861-c5e37709d392)
  Scenario Outline: Filter by category
    Given the shop has 6 products and I am on the Scopri page
    When I choose the category "<category>"
    Then I see <count> products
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

  # Tapping the heart of a card makes it active, black without a tick, and adds the product to favourites.
  # Tocco il cuore sulla card: diventa attivo, nero pece senza spunta.
  @id(CTLG-BRWS-CTLG-7TQ9AK) @functional @c4-component @wiki(entity-fc64e2c7-19aa-903e-9861-c5e37709d392)
  Scenario: Heart on a card
    Given I am on the Scopri page and have no favourites
    When I tap the heart of "Vaso Duna"
    Then the heart of "Vaso Duna" is active
    And the heart is pitch black without a tick

  # "Aggiungi" on a card puts the product in the cart and the card then shows "Aggiunto".
  # Aggiungi sulla card mette nel carrello e diventa Aggiunto.
  @id(CTLG-BRWS-CTLG-3FB7KA) @functional @c4-component @wiki(entity-fc64e2c7-19aa-903e-9861-c5e37709d392)
  Scenario: Add to cart from a card
    Given I am on the Scopri page and the cart is empty
    When I tap "Aggiungi" on "Lampada Lume"
    Then the cart holds 1 "Lampada Lume"
    And the button of "Lampada Lume" shows "Aggiunto"
    And the other cards keep "Aggiungi"

  # If the Catalog service does not answer, the page shows an error message instead of an empty grid and lets me retry.
  # Se il catalogo non risponde vedo un errore e posso riprovare.
  @id(CTLG-BRWS-CTLG-9X3JGH) @non-functional @c4-component @wiki(entity-fc64e2c7-19aa-903e-9861-c5e37709d392)
  Scenario: The catalogue cannot be loaded
    Given the Catalog service does not answer
    When I open the Scopri page
    Then I see an error message instead of products
    And I can retry loading
