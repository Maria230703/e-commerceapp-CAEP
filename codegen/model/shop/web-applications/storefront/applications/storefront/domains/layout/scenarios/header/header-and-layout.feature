# Custom layout shared by every page (no CAEP shell): top bar, sticky header, back-button and title rules, footer notice. Language and day/night buttons are present now and become functional in later phases.
# La testata comune a tutte le pagine, senza la shell di CAEP.
# Source: model-extra/testata.feature. Mockup: landingpage1-3, nightshift_discount_languageshift.
@c4-id:17d5ff0e-0d76-63c8-7def-98b48df95bd4 @c4-related(9cbb6e9f-309b-cdc3-20b7-ebbcba81d58e)
Feature: Top bar, header and footer

  As a customer
  I want always find logo, search, favourites and cart in a tidy header
  So that I search and reach the main controls without losing them while scrolling

  # The first row is the top bar with the coupon message centred and the language and day/night buttons on the right.
  # Prima riga: messaggio al centro, lingua e giorno/notte a destra.
  @id(LYT-HDR-AND-LYT-5UXHU7) @functional @c4-component @wiki(entity-17d5ff0e-0d76-63c8-7def-98b48df95bd4)
  Scenario: Top bar: message in the centre, language and theme on the right
    Given I am on the home page
    When I look at the first row
    Then I see the top bar with the message "Primo acquisto: -10% con" and the code centred
    And on the right I see the language button and the day/night button

  # On scrolling the top bar leaves the screen and the second row stays fixed at the top.
  # Scorro: la barra sopra va via, la testata resta.
  @id(LYT-HDR-AND-LYT-6WEX7B) @functional @c4-component @wiki(entity-17d5ff0e-0d76-63c8-7def-98b48df95bd4)
  Scenario: The header stays on top and the top bar scrolls away
    Given I am on any page of the site
    When I scroll the page down
    Then the top bar with the discount message scrolls away
    And the second-row header stays fixed at the top

  # On the left the logo "E" with "Shop" leads to the home page; logo, search, favourites and cart are laid out the same on every page.
  # Il logo a sinistra porta alla home, uguale in ogni pagina.
  @id(LYT-HDR-AND-LYT-55U9UT) @functional @c4-component @wiki(entity-17d5ff0e-0d76-63c8-7def-98b48df95bd4)
  Scenario: The E Shop logo leads home
    Given I am on any page of the site
    When I look at the header
    Then on the left I see the logo "E" with the text "Shop"
    And tapping it takes me to the home page
    And logo, search, favourites and cart have the same layout on every page, aligned to the content margins below

  # The search field fills the free space between the logo and the right buttons; from inner pages Enter leads to the catalogue with the results.
  # La ricerca al centro; dalle pagine interne con Invio vado al catalogo.
  @id(LYT-HDR-AND-LYT-5WYKV4) @functional @c4-component @wiki(entity-17d5ff0e-0d76-63c8-7def-98b48df95bd4)
  Scenario: Search sits in the centre of the header
    Given I am on any page: Scopri, product page, cart, favourites or payment
    When I look at the header
    Then the search bar is in the centre and fills the space between the logo and the right buttons
    And from inner pages typing a search and pressing Enter takes me to the catalogue with those results
    And on the home page the results update while I type

  # "Preferiti" is a round button with a heart icon; the number dot shows only when there are favourites.
  # Preferiti: bottone tondo col cuore; il pallino compare solo se ce ne sono.
  @id(LYT-HDR-AND-LYT-6H562R) @functional @c4-component @wiki(entity-17d5ff0e-0d76-63c8-7def-98b48df95bd4)
  Scenario: Favourites is a round heart button with a count dot
    Given I am on any page of the site
    When I look at the right edge of the header
    Then I see "Preferiti" as a round button with a heart icon
    And the number dot appears only when I have more than 0 favourites

  # "Carrello" is a pill button with an icon, the text and a dot with the number of articles.
  # Carrello: pulsante a pillola con icona, testo e numero.
  @id(LYT-HDR-AND-LYT-6T94DY) @functional @c4-component @wiki(entity-17d5ff0e-0d76-63c8-7def-98b48df95bd4)
  Scenario: Cart is a pill button with icon, text and count
    Given I am on any page of the site
    When I look at the right edge of the header
    Then I see "Carrello" as a pill button with an icon, the text and a dot with the number of articles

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
    Given I am on an inner page: product page, cart, favourites or payment
    When I look at the top of the page
    Then I see a single back button, secondary style, above the title and in the same position on all pages
    And its text is "← Torna al catalogo" on the product page, cart and favourites, "← Torna ai preferiti" on a product page opened from the favourites, "← Torna al carrello" on the payment page
    And the payment page has no second back button
    And going back to the catalogue from a product page keeps the chosen filter

  # Each page has exactly one main title and the same text is not repeated in a second heading.
  # Un solo titolo principale per pagina.
  @id(LYT-HDR-AND-LYT-9P8YU2) @functional @c4-component @wiki(entity-17d5ff0e-0d76-63c8-7def-98b48df95bd4)
  Scenario: One main title per page
    Given I am on any page: product page, cart, payment or favourites
    When I look at the page title
    Then there is a single main title
    And the same text is not repeated in a second heading inside the page

  # At the bottom of the home page the notice about the educational purpose of the site is shown; other pages show only the link "Resi e recesso" in the footer.
  # In fondo alla home l'avviso sullo scopo formativo del sito.
  @id(LYT-HDR-AND-LYT-35G6TP) @functional @c4-component @wiki(entity-17d5ff0e-0d76-63c8-7def-98b48df95bd4)
  Scenario: The purpose notice closes the home page
    Given I am on the home page
    When I scroll to the bottom
    Then I read: "Il sito è stato realizzato a scopo formativo e di creazione di un portfolio personale. Ogni articolo è stato creato tramite generazione di immagini con Gemini. Nessun acquisto reale può essere effettuato."
    And the text uses the same font as the rest of the site
    And the sentence does not appear on other pages, where the footer shows only the link "Resi e recesso"
