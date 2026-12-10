# The Theme service: current mode, persistence, application before the first paint and the night palette of every built page.
# Il servizio tema: modalità attuale, memoria nel browser, applicata prima del primo disegno, e la tavolozza notte.
@c4-id:dae8c412-d165-ac89-b962-8223d4468a96 @c4-related(75101dd6-c4d3-a753-ec5f-1ca3a2aa4626)
Feature: Day and night palette in the browser

  As a customer
  I want read the shop in a light or a dark palette and keep my choice
  So that the shop is comfortable to read at any hour, on every visit

  # With no stored choice the site is in day mode.
  # Prima volta: modalità giorno.
  @id(THM-STT-9UGP28) @functional @c4-component
  Scenario: The site starts in day mode
    Given nothing is stored for the mode
    When I open the site
    Then the site is in day mode and the button shows the sun

  # The mode lives in local storage under "e-commerce-theme" (light, dark) and survives reloads and page changes.
  # La modalità resta dopo il ricaricamento, nella chiave e-commerce-theme.
  @id(THM-STT-56VW2P) @functional @c4-component
  Scenario: The chosen mode is remembered
    Given I chose night mode
    When I reload the page or open the cart or a product page
    Then the site stays in night mode and the button shows the moon
    And the choice is stored in the browser local storage under the key "e-commerce-theme" with the value "light" or "dark"

  # A wrong value or blocked storage falls back to day mode without errors.
  # Valore sbagliato o memoria bloccata: giorno, senza errori.
  @id(THM-STT-5FB49E) @functional @c4-component
  Scenario: An unreadable stored mode is ignored
    Given the stored mode is not "light" or "dark", or the browser storage is not available
    When the page loads and when I tap the button
    Then the site is in day mode when nothing valid can be read
    And the page works normally and the mode still changes for the visit

  # The stored mode is set on the html element from the page head, before the app renders, so there is no light flash.
  # La modalità notte c'è già al primo disegno, senza lampo chiaro.
  @id(THM-STT-4AY49C) @non-functional @c4-component
  Scenario: Night mode is applied before the first paint
    Given I chose night mode
    When I reload any page
    Then the page is dark from the very first frame, with no flash of the day palette
    And this is done by a small script in the page head that reads "e-commerce-theme" and sets the mode on the html element before the application starts

  # Night mode key colours: page #141310, panels #1D1B17, text #ECEAE3, muted #A9A89F, borders #3A362E and the others in the table.
  # I colori della notte: sfondo #141310, pannelli #1D1B17, testo #ECEAE3 e gli altri in tabella.
  @id(THM-STT-3D3BDD) @functional @c4-component
  Scenario Outline: The night palette
    Given the site is in night mode
    When I look at any built page
    Then the <element> is <colour>
    Examples:
    | element | colour |
    | page background | #141310 |
    | panels and cards | #1D1B17 |
    | alternative panels | #2B2823 |
    | text | #ECEAE3 |
    | muted text | #A9A89F |
    | borders | #3A362E |
    | button text | #ECEAE3 |
    | button borders | #A99E86 |
    | focus outline | #ECEAE3 |
    | heart buttons | round with background #ECEAE3 and heart #1F1E1B |
    | free-shipping bar text | #CDBBA7 |
    | error messages | #FF9B91 |

  # All built pages, cart and product page included, take the night colours; day mode keeps the day ones.
  # Tutte le pagine fatte, carrello e scheda inclusi, seguono la notte.
  @id(THM-STT-9AVWJ8) @functional @c4-component
  Scenario: Every built page follows the palette
    Given the site is in night mode
    When I look at the Scopri page and the scene, the product cards, the cart, the product page, the search field, the menus and the footer
    Then every background, text, border, input and button uses the night colours
    And no light panel or dark-on-dark text is left behind
    And day mode shows the day colours: page #F3F1EC, panels #FFFFFF, text #1F1E1B, muted text #6B675F, borders #E2DED6

  # Contrast of at least 4.5:1 for all texts in both modes; photos are not recoloured.
  # Si legge bene in entrambe le modalità: contrasto almeno 4,5 a 1.
  @id(THM-STT-953A2R) @non-functional @c4-component
  Scenario: Text stays readable in both modes
    Given the site is in day or night mode
    When I compare each text colour with the background behind it
    Then normal text has a contrast ratio of at least 4.5 to 1, muted text included
    And product photos and illustrations keep their own colours

  # Cream elements are the same in both modes: top bar, logo, cart pill, count dots, Aggiunto.
  # La barra in alto, logo e pillola carrello restano panna anche di notte.
  @id(THM-STT-3MSPHT) @functional @c4-component
  Scenario: The top bar stays cream in both modes
    Given the site is in night mode
    When I look at the top bar and the cream elements of the header
    Then the top bar keeps the cream background #EFE6D2 with its border #D8CBAE and the dark ink #2A2620 for its texts and buttons
    And the logo, the Carrello pill, the count dots and the Aggiunto button keep their cream palette with dark text
    And only the page below the top bar turns dark

  # The coupon tip keeps its dark background, white text and up arrow in night mode and stands out from the dark page.
  # Di notte la nuvoletta Copia codice si vede ancora bene sul fondo scuro.
  @id(THM-STT-4NK7KE) @functional @c4-component @c4-related(b3aacce7-2f5b-c49d-213c-ba1f9a77823f)
  Scenario: The Copia codice tip is readable in night mode
    Given the site is in night mode
    When I hover or focus the coupon code in the top bar
    Then below the code a tip "Copia codice" appears with an arrow pointing up, a dark background and white 12-pixel text
    And the tip stays distinguishable from the dark page it overlaps, and the same holds for "Copiato" and "Copia non riuscita"
