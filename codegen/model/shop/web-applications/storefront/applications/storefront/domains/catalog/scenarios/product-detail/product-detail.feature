# The product page shows a photo gallery on the left and title, price, "Aggiungi", heart and information on the right.
# La scheda prodotto: galleria a sinistra, titolo, prezzo, Aggiungi, cuore e info a destra.
# Source: features/scheda_prodotto.feature, galleria_immagini.feature. Mockup: productdispaly.
@c4-id:7fc46fb7-9952-0257-efac-d28eb6ee69c4 @c4-related(831f7d5d-9f04-c42e-5f0a-237621ae3741) @c4-related(cef0354c-df22-1d73-525c-997ad43614df)
Feature: Product page with image gallery

  As a customer
  I want read a product's details and look at its photos
  So that I can decide whether to buy it

  # The page shows the product name, price and description read from the Catalog by slug; the price is in the Italian euro format.
  # Apro un articolo e vedo nome, prezzo (22,00 €) e descrizione, presi dal catalogo.
  @id(CTLG-PRDC-DTL-9S33AH) @functional @c4-component @wiki(entity-7fc46fb7-9952-0257-efac-d28eb6ee69c4)
  Scenario Outline: Open a product page
    Given I am on the Scopri page
    When I tap the product "<name>"
    Then the page is read from the Catalog by the product slug and I see the name "<name>", the price <price> euro in the Italian format (for example 22,00 €) and the description "<description>"
    And the name appears once, as the only title, at the top of the right column
    Examples:
    | name | price | description |
    | Lampada Lume | 89 | Paralume in lino e base in metallo. Luce calda e diffusa. |
    | Specchio Orbita | 119 | Specchio tondo con bordo sottile in metallo. |
    | Portavaso Trama | 45 | Intreccio in rattan naturale con fondo impermeabile. |
    | Vaso Duna | 34 | Ceramica smaltata a mano con finitura opaca. |
    | Candela Vaniglia | 22 | Cera vegetale in vasetto di vetro riutilizzabile. |
    | Cornice Atelier | 29 | Profilo in plastica con vetro antiriflesso. |

  # The information rows are Descrizione, Materiali, Dimensioni and Provenienza: bold label, muted value, values from the Catalog.
  # Le informazioni: etichetta in grassetto e valore in grigio, nell'ordine del prototipo.
  @id(CTLG-PRDC-DTL-69R8ZY) @functional @c4-component @wiki(entity-7fc46fb7-9952-0257-efac-d28eb6ee69c4)
  Scenario Outline: Read the product information
    Given I am on the page of "<name>"
    When I read the product information
    Then I see, in this order, the rows "Descrizione:", "Materiali:", "Dimensioni:" and "Provenienza:", with the row "Colore:" between "Dimensioni:" and "Provenienza:" only for a product that has a colour
    And each row is its label in bold followed by its value in muted text
    And Descrizione is "<description>", Materiali "<materials>", Dimensioni "<dimensions>" and Provenienza "Made in Italy"
    And Colore is "<colour>" when the product has one, and when the column reads "none" there is no "Colore:" row, as the colour row requirement says
    And the rows are at the bottom of the right column, below "Aggiungi" and the heart
    Examples:
    | name | description | materials | dimensions | colour |
    | Lampada Lume | Paralume in lino e base in metallo. Luce calda e diffusa. | lino, metallo, porta lampadina in acciaio inox | altezza 45 cm, diametro paralume 28 cm, diametro base 16 cm | none |
    | Vaso Duna | Ceramica smaltata a mano con finitura opaca. | ceramica smaltata | altezza 30 cm, diametro pancia 22 cm, imboccatura 13 cm, base 11 cm | bianco latte e arancione |
    | Cornice Atelier | Profilo in plastica con vetro antiriflesso. | plastica, vetro antiriflesso, retro in sughero, ganci in acciaio | 40 x 60 cm | none |
    | Candela Vaniglia | Cera vegetale in vasetto di vetro riutilizzabile. | cera vegetale, vasetto in vetro | altezza 10 cm, diametro 8,5 cm, peso della cera 275 g | none |
    | Specchio Orbita | Specchio tondo con bordo sottile in metallo. | metallo, vetro, retro in truciolato | diametro 100 cm | none |
    | Portavaso Trama | Intreccio in rattan naturale con fondo impermeabile. | rattan naturale, fondo impermeabile | diametro esterno 34 cm, diametro interno 27 cm, altezza 33 cm | none |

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

  # Below the title come the price, the free-returns link, then "Aggiungi" (or "Aggiunto") with the heart, and the information last.
  # Titolo, prezzo, link del reso, Aggiungi col cuore, e poi le informazioni.
  @id(CTLG-PRDC-DTL-3FFCKK) @functional @c4-component @wiki(entity-7fc46fb7-9952-0257-efac-d28eb6ee69c4)
  Scenario: Order of the details
    Given I am on the page of "Vaso Duna"
    When I look at the page
    Then the price is prominent right below the title
    And right below the price is the link "Reso gratuito entro 14 giorni"
    And right below the link are "Aggiungi" and the heart
    And the product information comes after them at the bottom of the right column
    And on narrow screens, with a single column, the product information is at the bottom of the page, below "Aggiungi" and the heart

  # At 1440 by 900 pixels title, price and "Aggiungi" fit on screen.
  # Titolo, prezzo e Aggiungi si vedono senza scorrere.
  @id(CTLG-PRDC-DTL-88UNEJ) @functional @c4-component @wiki(entity-7fc46fb7-9952-0257-efac-d28eb6ee69c4)
  Scenario: Title, price and Aggiungi are visible without scrolling
    Given the browser window is 1440 by 900 pixels
    When I open a product page
    Then I see the title, the price and "Aggiungi" without scrolling

  # A slug the Catalog does not know shows "Articolo non trovato" and the back button, nothing else of the product.
  # Articolo che non esiste: messaggio "Articolo non trovato" e il pulsante per tornare al catalogo.
  @id(CTLG-PRDC-DTL-4GKM3W) @functional @c4-component @wiki(entity-7fc46fb7-9952-0257-efac-d28eb6ee69c4)
  Scenario: Unknown product
    Given the Catalog does not know the product "divano-che-non-esiste"
    When I open the address of its page
    Then the page shows the message "Articolo non trovato" in place of the product, without gallery, price, "Aggiungi", heart or information rows
    And the button "← Torna al catalogo" is still there and takes me to the Scopri page
    And the header, top bar and footer are shown as on every page

  # The free-returns link under the price is active and opens the page "Resi e recesso".
  # Il link "Reso gratuito entro 14 giorni" sotto il prezzo funziona: porta alla pagina Resi e recesso.
  @id(CTLG-PRDC-DTL-37BJAX) @functional @c4-component @wiki(entity-7fc46fb7-9952-0257-efac-d28eb6ee69c4)
  Scenario: The free-returns link under the price opens Resi e recesso
    Given I am on the page of "Candela Vaniglia"
    When I look right below the price
    Then I read "Reso gratuito entro 14 giorni" as an underlined link in the text colour
    And tapping it opens the page "Resi e recesso"
    And the link sits between the price and the button "Aggiungi", as the order of the details requires

  # The product page button adds to and removes from the cart and always shows the cart's state; the cart rules are in the cart state requirements.
  # Aggiungi/Aggiunto sulla scheda segue il carrello, come altrove.
  @id(CTLG-PRDC-DTL-34MZ43) @functional @c4-component @traces(CART-STT-389BX9) @traces(CART-STT-9SRGSD) @wiki(entity-7fc46fb7-9952-0257-efac-d28eb6ee69c4)
  Scenario: Aggiungi and Aggiunto follow the cart
    Given I am on the page of "Candela Vaniglia" and it is not in the cart
    When I tap "Aggiungi"
    Then the product is added to the cart and the button shows a tick and "Aggiunto"
    And the cart count in the header grows by 1
    And when I tap "Aggiunto" the product leaves the cart and the button reads "Aggiungi" again
    And opening the page of a product that is already in the cart shows "Aggiunto"

  # The heart on the product page saves and removes the product from the favourites and reflects their state; the rules are in the favourites state requirements.
  # Il cuore della scheda salva e toglie dai preferiti, come altrove.
  @id(CTLG-PRDC-DTL-2ZGCPP) @functional @c4-component @traces(FVRT-STT-84FR7Y) @traces(FVRT-STT-6CYGXU) @wiki(entity-7fc46fb7-9952-0257-efac-d28eb6ee69c4)
  Scenario: The heart follows the favourites
    Given I am on the page of "Candela Vaniglia" and it is not a favourite
    When I tap the heart next to "Aggiungi"
    Then the product is a favourite and the heart is active
    And the favourites count in the header changes immediately
    And when I tap the heart again the product is no longer a favourite
    And opening the page of a favourite product shows the active heart

  # "Colore:" is shown only when the Catalog gives the product a colour (only Vaso Duna).
  # Il Colore compare solo se l'articolo ce l'ha: per ora solo il Vaso Duna.
  @id(CTLG-PRDC-DTL-9GYCWP) @functional @c4-component @wiki(entity-7fc46fb7-9952-0257-efac-d28eb6ee69c4)
  Scenario: The colour row appears only for products that have a colour
    Given I am on the page of "Vaso Duna"
    When I read the product information
    Then I see the row "Colore:" with "bianco latte e arancione", between "Dimensioni:" and "Provenienza:"
    And on the page of "Candela Vaniglia", which has no colour, there is no "Colore:" row

  # The product page has a single secondary back button above its two columns, placed like on the other pages.
  # Nella scheda il pulsante "← Torna al catalogo" sta sopra le due colonne ed è l'unico di ritorno.
  @id(CTLG-PRDC-DTL-9JTQCK) @functional @c4-component @traces(LYT-HDR-AND-LYT-6CV63V)
  Scenario: The back button sits above the two columns and is the only one
    Given I am on the page of "Vaso Duna"
    When I look at the page
    Then I see the button "← Torna al catalogo" above the two columns, in the same position as on the other pages
    And it is the only back button of the page, in secondary style
