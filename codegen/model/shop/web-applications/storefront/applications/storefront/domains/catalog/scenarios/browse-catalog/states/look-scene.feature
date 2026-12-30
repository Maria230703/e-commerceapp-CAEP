# The Scopri page opens with a shoppable room scene; its points show a product name and lead to the product page.
# La scena sopra Scopri: tocchi un punto, vedi il nome, tocchi il nome e vai alla scheda.
@c4-id:90f61fac-1e1f-aab4-a5ac-0b64014d8311 @c4-related(fc64e2c7-19aa-903e-9861-c5e37709d392) @c4-related(7fc46fb7-9952-0257-efac-d28eb6ee69c4)
Feature: Compra il look: shoppable room scene on Scopri

  As a shop customer
  I want to see the products arranged in a room and reach the ones I like
  So that I find inspiration and get to the product pages from the picture

  # The Scopri page shows the scene above the product list, with its four points.
  # Prima la scena con i 4 punti, poi l'elenco.
  @id(CTLG-BRWS-CTLG-LOOK-SCN-245W3Z) @functional @c4-component
  Scenario: The scene comes before the catalogue
    Given the shop has 6 products
    When I open the Scopri page
    Then I see the scene "Compra il look" with the label "Angolo soggiorno" and a room photo with 4 clickable points
    And a hint below the photo reads "Tocca i punti per scoprire gli oggetti della scena."
    And the scene appears above the list of products

  # "Scopri" is shown below the scene and before "Ordina per"; search lives only in the fixed header.
  # Il titolo Scopri sta sotto la scena; la ricerca resta nella testata.
  @id(CTLG-BRWS-CTLG-LOOK-SCN-2ZKGQC) @functional @c4-component
  Scenario: The title sits below the scene and before the sort field
    Given the shop has 6 products
    When I open the Scopri page
    Then I see "Scopri" below the scene "Compra il look"
    And I see "Scopri" before the field "Ordina per"
    And the search is in the fixed header at the top, not under the title

  # Tapping a point shows a pill with the product name and "›"; nothing opens yet and hover alone does nothing.
  # Primo tocco: compare il nome, la scheda non si apre.
  @id(CTLG-BRWS-CTLG-LOOK-SCN-8KTQT8) @functional @c4-component
  Scenario Outline: A tap on a point shows the product name
    Given I am on the Scopri page
    When I tap, click, or press Enter or Space on the point of "<name>" in the scene
    Then next to the point a pill button appears with the name "<name>" and the arrow "›", and the point turns from "+" to "×"
    And the product page has not opened yet, and hovering alone opens nothing
    Examples:
    | name |
    | Cornice Atelier |
    | Lampada Lume |
    | Vaso Duna |
    | Portavaso Trama |

  # The second step: tapping the pill opens the product page of that product.
  # Secondo tocco, sul nome: si apre la scheda.
  @id(CTLG-BRWS-CTLG-LOOK-SCN-4K2RWB) @functional @c4-component @traces(CTLG-PRDC-DTL-9S33AH)
  Scenario Outline: Tapping the name opens the product page
    Given the name of "<name>" is open on the scene
    When I tap the pill with the name
    Then I see the product page with name "<name>" and price <price> euro
    Examples:
    | name | price |
    | Cornice Atelier | 29 |
    | Lampada Lume | 89 |
    | Vaso Duna | 34 |
    | Portavaso Trama | 45 |

  # Going back from a product opened from the scene lands on Scopri with the scene visible.
  # Torno indietro e ritrovo la scena.
  @id(CTLG-BRWS-CTLG-LOOK-SCN-3HV2PN) @functional @c4-component
  Scenario: Back from the product page to the scene
    Given I opened the product page of "Lampada Lume" from the scene
    When I go back
    Then I am on the Scopri page with the scene visible

  # The scene adds no products to the list below it.
  # La scena non tocca il catalogo.
  @id(CTLG-BRWS-CTLG-LOOK-SCN-467F43) @functional @c4-component
  Scenario: The scene does not change the catalogue
    Given the shop has 6 products
    When I open the Scopri page
    Then below the scene I still see 6 products

  # Tapping the open point again closes its pill and the point returns to "+".
  # Secondo tocco sullo stesso punto: si chiude.
  @id(CTLG-BRWS-CTLG-LOOK-SCN-7GCNM7) @functional @c4-component
  Scenario: A second tap on the same point closes the name
    Given the name of "Lampada Lume" is open on the scene
    When I tap the point of "Lampada Lume" again
    Then the name closes and the point returns to "+"

  # Only one name is open at a time.
  # Un nome alla volta.
  @id(CTLG-BRWS-CTLG-LOOK-SCN-5KQ3FG) @functional @c4-component
  Scenario: Opening another point closes the previous name
    Given the name of "Lampada Lume" is open on the scene
    When I tap the point of "Vaso Duna"
    Then the name of "Vaso Duna" opens and the name of "Lampada Lume" closes
    And only one name is open at a time

  # A tap anywhere outside the points and the pill closes the open name.
  # Tocco fuori e il nome si chiude.
  @id(CTLG-BRWS-CTLG-LOOK-SCN-377B7K) @functional @c4-component
  Scenario: Tapping outside the points closes the name
    Given the name of "Cornice Atelier" is open on the scene
    When I tap outside the points and the name
    Then the name closes

  # Keyboard users close the pill with Esc and keep their place on the point.
  # Esc chiude il nome e il focus torna sul punto.
  @id(CTLG-BRWS-CTLG-LOOK-SCN-5JB8M5) @non-functional @c4-component
  Scenario: Esc closes the name and focus returns to the point
    Given the name of "Portavaso Trama" is open on the scene
    When I press Esc
    Then the name closes
    And the focus returns to the point of "Portavaso Trama"

  # The pill goes on the roomier side, stays inside the image and off other points, with a light shadow and a 150 ms fade (none with reduced motion).
  # Il nome sta dal lato con più spazio, dentro l'immagine.
  @id(CTLG-BRWS-CTLG-LOOK-SCN-87NSG4) @non-functional @c4-component
  Scenario: The name appears on the side with more room without covering anything
    Given the name of a product is open on the scene
    When I look at where it appears
    Then it appears on the side of the point with more room
    And it does not leave the image and does not cover the other points
    And it has a light shadow to stay readable on light and dark parts of the photo
    And it appears in 150 milliseconds, and without animation when the reduced-motion preference is on

  # Each point is a labelled button that reports open/closed; Tab reaches the pill; the open state is not colour-only; names come from product data.
  # Ogni punto è un pulsante con etichetta; Tab arriva al nome.
  @id(CTLG-BRWS-CTLG-LOOK-SCN-5ZQZ7D) @non-functional @c4-component
  Scenario: Points are accessible buttons and the name is reachable with Tab
    Given I am on the scene
    When I inspect the points with a screen reader or the keyboard
    Then each point is a button whose label includes the product name, for example "Mostra Lampada Lume", and it states whether it is open
    And pressing Tab after the open point reaches the pill button with the name
    And the open state is recognisable by the symbol "×", not only by colour
    And the names come from the product data and are translated like the rest of the site
