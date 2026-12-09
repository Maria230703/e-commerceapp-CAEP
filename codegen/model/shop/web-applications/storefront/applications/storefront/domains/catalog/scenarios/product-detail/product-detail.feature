# The product page shows a photo gallery on the left and title, price, "Aggiungi", heart and information on the right.
# La scheda prodotto: galleria a sinistra, titolo, prezzo, Aggiungi, cuore e info a destra.
# Source: features/scheda_prodotto.feature, galleria_immagini.feature. Mockup: productdispaly.
@c4-id:7fc46fb7-9952-0257-efac-d28eb6ee69c4 @c4-related(831f7d5d-9f04-c42e-5f0a-237621ae3741) @c4-related(cef0354c-df22-1d73-525c-997ad43614df)
Feature: Product page with image gallery

  As a customer
  I want read a product's details and look at its photos
  So that I can decide whether to buy it

  # The page shows the product name, price and description from the Catalog.
  # Apro un articolo e vedo nome, prezzo e descrizione.
  @id(CTLG-PRDC-DTL-9S33AH) @functional @c4-component @wiki(entity-7fc46fb7-9952-0257-efac-d28eb6ee69c4)
  Scenario Outline: Open a product page
    Given I am on the Scopri page
    When I tap the product "<name>"
    Then I see the page with name "<name>", price <price> euro and description "<description>"
    And the name appears once, as the only title, at the top of the right column
    Examples:
    | name | price | description |
    | Lampada Lume | 89 | Paralume in lino e base in metallo. Luce calda e diffusa. |
    | Specchio Orbita | 119 | Specchio tondo con bordo sottile in metallo. |
    | Portavaso Trama | 45 | Intreccio in rattan naturale con fondo impermeabile. |
    | Vaso Duna | 34 | Ceramica smaltata a mano con finitura opaca. |
    | Candela Vaniglia | 22 | Cera vegetale in vasetto di vetro riutilizzabile. |
    | Cornice Atelier | 29 | Profilo in plastica con vetro antiriflesso. |

  # The information block lists Dimensioni, Materiali, Provenienza and, where it exists, Colore.
  # Le informazioni: Dimensioni, Materiali, Provenienza e a volte Colore.
  @id(CTLG-PRDC-DTL-69R8ZY) @functional @c4-component @wiki(entity-7fc46fb7-9952-0257-efac-d28eb6ee69c4)
  Scenario Outline: Read the product information
    Given I am on the page of "<name>"
    When I read the product information
    Then I see "Dimensioni": "<dimensions>"
    And I see "Materiali": "<materials>"
    And I see "Provenienza": "Made in Italy"
    Examples:
    | name | dimensions | materials |
    | Lampada Lume | altezza 45 cm, diametro paralume 28 cm, diametro base 16 cm | lino, metallo, porta lampadina in acciaio inox |
    | Vaso Duna | altezza 30 cm, diametro pancia 22 cm, imboccatura 13 cm, base 11 cm | ceramica smaltata |
    | Cornice Atelier | 40 x 60 cm | plastica, vetro antiriflesso, retro in sughero, ganci in acciaio |

  # "← Torna al catalogo" returns to the Scopri page.
  # Torno al catalogo.
  @id(CTLG-PRDC-DTL-5NH7E7) @functional @c4-component @wiki(entity-7fc46fb7-9952-0257-efac-d28eb6ee69c4)
  Scenario: Back to the catalogue
    Given I am on the page of "Lampada Lume"
    When I tap "← Torna al catalogo"
    Then I am on the Scopri page

  # Going back keeps the category I had chosen.
  # Tornando al catalogo il filtro resta.
  @id(CTLG-PRDC-DTL-6MNHRZ) @functional @c4-component @wiki(entity-7fc46fb7-9952-0257-efac-d28eb6ee69c4)
  Scenario: Back to the catalogue keeps the filter
    Given I chose the category "Cornici"
    And I am on the page of "Cornice Atelier"
    When I tap "← Torna al catalogo"
    Then I see the Scopri page with the category "Cornici" selected and 1 product

  # From 900 pixels wide the gallery takes about 55 percent on the left and the details the right; narrower windows use one column.
  # Schermo largo: galleria a sinistra (55%), dettagli a destra; stretto: una colonna.
  @id(CTLG-PRDC-DTL-38EEGF) @functional @c4-component @wiki(entity-7fc46fb7-9952-0257-efac-d28eb6ee69c4)
  Scenario: Two columns on wide screens
    Given I am on the page of "Lampada Lume" with a window at least 900 pixels wide
    When I look at the page
    Then the gallery with large image, arrows and thumbnails takes about 55 percent of the width on the left
    And the details are on the right
    And a narrower window shows one column with large image and thumbnails centred

  # Below the title come the price, then "Aggiungi" (or "Aggiunto") with the heart, and the information last.
  # Titolo, prezzo, Aggiungi col cuore, e poi le informazioni.
  @id(CTLG-PRDC-DTL-3FFCKK) @functional @c4-component @wiki(entity-7fc46fb7-9952-0257-efac-d28eb6ee69c4)
  Scenario: Order of the details
    Given I am on the page of "Vaso Duna"
    When I look at the page
    Then the price is prominent right below the title
    And right below the price are "Aggiungi" and the heart
    And the product information comes after them at the bottom of the right column

  # At 1440 by 900 pixels title, price and "Aggiungi" fit on screen.
  # Titolo, prezzo e Aggiungi si vedono senza scorrere.
  @id(CTLG-PRDC-DTL-88UNEJ) @functional @c4-component @wiki(entity-7fc46fb7-9952-0257-efac-d28eb6ee69c4)
  Scenario: Title, price and Aggiungi are visible without scrolling
    Given the browser window is 1440 by 900 pixels
    When I open a product page
    Then I see the title, the price and "Aggiungi" without scrolling

  # A page for a slug the Catalog does not know shows a not-found message with a way back to the catalogue.
  # Un articolo che non esiste: messaggio e link al catalogo.
  @id(CTLG-PRDC-DTL-4GKM3W) @functional @c4-component @wiki(entity-7fc46fb7-9952-0257-efac-d28eb6ee69c4)
  Scenario: Unknown product
    Given the Catalog does not know the product "divano-che-non-esiste"
    When I open its page
    Then I see a message that the product was not found
    And I can go back to the catalogue

  # The first photo is shown with arrows and one thumbnail per photo: 4 for Lampada Lume, 2 for Specchio Orbita and Cornice Atelier, 3 for the others.
  # Si apre sulla foto 1, con frecce e le miniature di tutte le foto.
  @id(CTLG-PRDC-DTL-4ABQNA) @functional @c4-component @wiki(entity-7fc46fb7-9952-0257-efac-d28eb6ee69c4)
  Scenario Outline: The gallery opens on the first photo
    Given I am on the page of "<name>"
    When I look at the gallery
    Then I see photo 1
    And I see the navigation arrows and <photos> thumbnails
    Examples:
    | name | photos |
    | Lampada Lume | 4 |
    | Specchio Orbita | 2 |
    | Portavaso Trama | 3 |
    | Vaso Duna | 3 |
    | Candela Vaniglia | 3 |
    | Cornice Atelier | 2 |

  # The right arrow moves forward one photo.
  # Freccia a destra: foto successiva.
  @id(CTLG-PRDC-DTL-6ARR7K) @functional @c4-component @wiki(entity-7fc46fb7-9952-0257-efac-d28eb6ee69c4)
  Scenario Outline: Next photo
    Given I am looking at photo <from> of "<name>"
    When I tap the right arrow
    Then the carousel slides forward
    And photo <to> is shown
    Examples:
    | name | from | to |
    | Lampada Lume | 1 | 2 |
    | Lampada Lume | 2 | 3 |
    | Vaso Duna | 2 | 3 |
    | Cornice Atelier | 1 | 2 |

  # From the last photo the right arrow returns to photo 1 and keeps the order.
  # Dopo l'ultima si riparte dalla prima.
  @id(CTLG-PRDC-DTL-7Q8ZWM) @functional @c4-component @wiki(entity-7fc46fb7-9952-0257-efac-d28eb6ee69c4)
  Scenario Outline: Wrap to the first photo after the last
    Given I am looking at photo <last> of <last> of "<name>"
    When I tap the right arrow
    Then I see photo 1 of <last>
    Examples:
    | name | last |
    | Lampada Lume | 4 |
    | Specchio Orbita | 2 |
    | Portavaso Trama | 3 |
    | Cornice Atelier | 2 |

  # The left arrow moves back one photo.
  # Freccia a sinistra: foto precedente.
  @id(CTLG-PRDC-DTL-9RHQCA) @functional @c4-component @wiki(entity-7fc46fb7-9952-0257-efac-d28eb6ee69c4)
  Scenario Outline: Previous photo
    Given I am looking at photo 2 of "<name>"
    When I tap the left arrow
    Then the carousel slides backwards
    And photo 1 is shown
    Examples:
    | name |
    | Lampada Lume |
    | Specchio Orbita |
    | Cornice Atelier |

  # Tapping a thumbnail shows that photo in the main frame; the selected thumbnail is at 50 percent transparency.
  # Tocco una miniatura e la foto va nel riquadro grande.
  @id(CTLG-PRDC-DTL-48FXTE) @functional @c4-component @wiki(entity-7fc46fb7-9952-0257-efac-d28eb6ee69c4)
  Scenario: Pick a photo from the thumbnails
    Given I am looking at photo 2 of "Lampada Lume"
    When I tap the thumbnail of photo 1
    Then photo 1 appears in the main frame replacing photo 2
    And the thumbnail of photo 1 is selected with 50 percent transparency

  # Arrows are black, each inside a cream circle at 50 percent transparency, and are real buttons with an accessible name.
  # Frecce nere in cerchi panna al 50%, con un nome per chi non vede.
  @id(CTLG-PRDC-DTL-8DNBUA) @non-functional @c4-component @wiki(entity-7fc46fb7-9952-0257-efac-d28eb6ee69c4)
  Scenario: Arrows are black in cream circles
    Given I am looking at a photo of any product
    When I look at the navigation arrows
    Then the arrows are black
    And each arrow is inside a cream circle with 50 percent transparency
    And each arrow is a button with an accessible name
