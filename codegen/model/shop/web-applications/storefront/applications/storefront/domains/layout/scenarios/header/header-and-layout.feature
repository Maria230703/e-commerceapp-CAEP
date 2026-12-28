# Custom layout shared by every page (no CAEP shell): top bar, sticky header, back-button and title rules, footer notice. Language and day/night buttons are present now and become functional in later phases.
# La testata comune a tutte le pagine, senza la shell di CAEP.
# Source: model-extra/testata.feature. Mockup: landingpage1-3, nightshift_discount_languageshift.
@c4-id:17d5ff0e-0d76-63c8-7def-98b48df95bd4 @c4-related(9cbb6e9f-309b-cdc3-20b7-ebbcba81d58e)
Feature: Top bar, header and footer

  As a customer
  I want always find logo, search, favourites and cart in a tidy header
  So that I search and reach the main controls without losing them while scrolling

  # The first row is the top bar: coupon message centred, language and day/night buttons on the right, both working, bar always cream.
  # Prima riga: messaggio al centro, lingua e sole/luna a destra, ora funzionano; la barra resta panna.
  @id(LYT-HDR-AND-LYT-5UXHU7) @functional @c4-component @wiki(entity-17d5ff0e-0d76-63c8-7def-98b48df95bd4)
  Scenario: Top bar: message in the centre, language and theme buttons on the right
    Given I am on the home page
    When I look at the first row
    Then I see the top bar with the message "Primo acquisto: -10% con" and the code "FirstPurchase" centred
    And on the right I see the language button ("ITA", "ENG" or "ESP") and, after it, the sun or moon button for day and night
    And both buttons work as the language switcher and theme toggle requirements describe
    And the top bar is cream in day and in night mode

  # On scrolling the top bar leaves the screen and the second row stays fixed at the top.
  # Scorro: la barra sopra va via, la testata resta.
  @id(LYT-HDR-AND-LYT-6WEX7B) @functional @c4-component @wiki(entity-17d5ff0e-0d76-63c8-7def-98b48df95bd4)
  Scenario: The header stays on top and the top bar scrolls away
    Given I am on any page of the site
    When I scroll the page down
    Then the top bar with the discount message scrolls away
    And the second-row header stays fixed at the top

  # On the left the "E" logo with the small "SHOP" text leads home; the header layout is the same on every page.
  # Il logo E con SHOP piccolo a sinistra porta alla home, uguale ovunque.
  @id(LYT-HDR-AND-LYT-55U9UT) @functional @c4-component @wiki(entity-17d5ff0e-0d76-63c8-7def-98b48df95bd4)
  Scenario: The E Shop logo leads home
    Given I am on any page of the site
    When I look at the header
    Then on the left I see the logo "E" in a rounded square with the small text "SHOP" beside it
    And tapping it takes me to the home page
    And logo, search, favourites and cart have the same layout on every page, aligned to the content margins below

  # The search field fills the space between logo and right buttons with the hint "Es. lampada, vaso..."; Enter on inner pages leads to the catalogue.
  # Ricerca al centro con il suggerimento "Es. lampada, vaso..."; dalle pagine interne con Invio vado al catalogo.
  @id(LYT-HDR-AND-LYT-5WYKV4) @functional @c4-component @wiki(entity-17d5ff0e-0d76-63c8-7def-98b48df95bd4)
  Scenario: Search sits in the centre of the header
    Given I am on any page: Scopri, product page, frame configurator, cart, favourites or payment
    When I look at the header
    Then the search bar is in the centre and fills the space between the logo and the right buttons
    And while it is empty it shows the hint "Es. lampada, vaso..."
    And from inner pages typing a search and pressing Enter takes me to the catalogue with those results
    And on the home page the results update while I type

  # "Preferiti" is a round heart button that opens the favourites page; its number dot shows only above 0.
  # Preferiti: tondo col cuore, apre la pagina dei preferiti; il pallino solo se ce n'è almeno uno.
  @id(LYT-HDR-AND-LYT-6H562R) @functional @c4-component @wiki(entity-17d5ff0e-0d76-63c8-7def-98b48df95bd4)
  Scenario: Favourites is a round heart button with a count dot
    Given I am on any page of the site
    When I look at the right edge of the header
    Then I see "Preferiti" as a round button with a heart icon, named "Preferiti" for screen readers
    And the number dot appears only when I have more than 0 favourites, and no dot is shown with 0
    And the number follows the favourites immediately
    And tapping the button opens the Preferiti page

  # "Carrello" is a pill with cart icon, text and a dot with the article count; it opens the cart page.
  # Carrello: pillola con icona, testo e numero; apre la pagina del carrello.
  @id(LYT-HDR-AND-LYT-6T94DY) @functional @c4-component @wiki(entity-17d5ff0e-0d76-63c8-7def-98b48df95bd4)
  Scenario: Cart is a pill button with icon, text and count
    Given I am on any page of the site
    When I look at the right edge of the header
    Then I see "Carrello" as a pill button with a cart icon, the text and a dark round dot with the number of articles
    And the number is the total quantity of articles in the cart and follows it immediately
    And tapping the button opens the cart page

  # Each control of the top bar and header is a button or link with an accessible name and a touch area of at least 44 by 44 pixels, language and theme included.
  # Tutti i controlli sono veri pulsanti, con nome e area da 44 pixel.
  @id(LYT-HDR-AND-LYT-7YBETJ) @non-functional @c4-component @wiki(entity-17d5ff0e-0d76-63c8-7def-98b48df95bd4)
  Scenario: Every header control is a real button or link of at least 44 pixels
    Given I am on a page of the site
    When I look at the top bar and header controls
    Then each one is a button or a link with a name for screen readers
    And the touch area is at least 44 pixels high and wide, including language and theme

  # Inner pages show a single secondary back button above the title with its destination in the text, and the catalogue filter stays selected when returning.
  # Un solo pulsante di ritorno sopra il titolo, col nome della destinazione.
  @id(LYT-HDR-AND-LYT-6CV63V) @functional @c4-component @wiki(entity-17d5ff0e-0d76-63c8-7def-98b48df95bd4)
  Scenario: One back button above the title, saying where it goes
    Given I am on an inner page: product page, frame configurator, cart, favourites or payment
    When I look at the top of the page
    Then I see a single back button, secondary style, above the title and in the same position on all pages
    And its text is "← Torna al catalogo" on the product page, the frame configurator, cart and favourites, "← Torna ai preferiti" on a product page opened from the favourites, "← Torna al carrello" on the payment page
    And the payment page has no second back button
    And going back to the catalogue from a product page keeps the chosen filter

  # Each page has exactly one main title and the same text is not repeated in a second heading.
  # Un solo titolo principale per pagina.
  @id(LYT-HDR-AND-LYT-9P8YU2) @functional @c4-component @wiki(entity-17d5ff0e-0d76-63c8-7def-98b48df95bd4)
  Scenario: One main title per page
    Given I am on any page: product page, frame configurator, cart, payment or favourites
    When I look at the page title
    Then there is a single main title
    And the same text is not repeated in a second heading inside the page

  # The home page ends with the footer links "Resi e recesso" and "Richiedi un reso" and the educational purpose notice; other pages keep only "Resi e recesso".
  # In fondo alla home i due link dei resi e l'avviso sullo scopo formativo.
  @id(LYT-HDR-AND-LYT-35G6TP) @functional @c4-component @wiki(entity-17d5ff0e-0d76-63c8-7def-98b48df95bd4)
  Scenario: The purpose notice closes the home page
    Given I am on the home page
    When I scroll to the bottom
    Then I see the footer with the links "Resi e recesso" and "Richiedi un reso"
    And below them I read: "Il sito è stato realizzato a scopo formativo e di creazione di un portfolio personale. Ogni articolo è stato creato tramite generazione di immagini con Gemini. Nessun acquisto reale può essere effettuato."
    And the text uses the same font as the rest of the site
    And the same text, translated, appears in English and in Spanish when I choose those languages
    And the sentence does not appear on other pages, where the footer shows only the link "Resi e recesso", except the Preferiti page and the "Richiedi un reso" page, which also show "Richiedi un reso"
