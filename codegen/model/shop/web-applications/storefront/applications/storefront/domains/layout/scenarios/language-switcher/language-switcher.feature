# The ITA/ENG/ESP button of the top bar and its menu of the other two languages; what a language does to the site is in the Language service requirements.
# Il pulsante ITA/ENG/ESP in alto e il suo menu con le altre due lingue.
@c4-id:4dc026ed-b582-bbd1-cfac-167b7b6b6c6b @c4-related(67c9b951-d9c6-5f33-8af0-7a2ebcad70ad) @c4-related(17d5ff0e-0d76-63c8-7def-98b48df95bd4) @c4-related(9cbb6e9f-309b-cdc3-20b7-ebbcba81d58e)
Feature: Language button and menu in the top bar

  As a customer
  I want choose the site language from a button in the top bar
  So that I read the shop in the language I understand best

  # The language button shows ITA, ENG or ESP for the current language, to the right of the top bar next to the theme button.
  # Il pulsante dice la lingua di adesso: ITA, ENG o ESP.
  @id(LYT-LNGG-SWTC-9PJUER) @functional @c4-component @wiki(entity-4dc026ed-b582-bbd1-cfac-167b7b6b6c6b)
  Scenario Outline: The button shows the code of the current language
    Given the site is in <language>
    When I look at the top bar
    Then on the right, before the day and night button, I see the button "<code>"
    And the button has a touch area of at least 44 pixels high and wide
    Examples:
    | language | code |
    | Italian | ITA |
    | English | ENG |
    | Spanish | ESP |

  # Tapping the button opens a menu with the two other languages, named in the language the site is in now.
  # Il menu mostra le altre due lingue, col nome nella lingua attuale.
  @id(LYT-LNGG-SWTC-2Y7N9Z) @functional @c4-component @wiki(entity-4dc026ed-b582-bbd1-cfac-167b7b6b6c6b)
  Scenario Outline: The menu offers the other two languages, named in the current language
    Given the site is in <language>
    When I tap the language button
    Then a menu opens right below the button, with the same look as the "Ordina per" menu
    And it lists exactly two options, in this order: "<first>" and "<second>"
    And the current language is not listed
    Examples:
    | language | first | second |
    | Italian | Inglese | Spagnolo |
    | English | Italian | Spanish |
    | Spanish | Italiano | Inglés |

  # Choosing an option switches the site language, updates the button code, closes the menu and returns focus to the button.
  # Scelgo Inglese: il sito passa in inglese, il pulsante dice ENG, il menu si chiude.
  @id(LYT-LNGG-SWTC-7E2GJ5) @functional @c4-component @wiki(entity-4dc026ed-b582-bbd1-cfac-167b7b6b6c6b)
  Scenario Outline: Choosing a language switches the site
    Given the site is in <current> and the language menu is open
    When I choose "<choice>"
    Then the button shows "<code>" and the menu closes
    And every visible text of the built pages is in <language>, as the Language service requirements say
    And focus goes back to the language button
    Examples:
    | current | choice | code | language |
    | Italian | Inglese | ENG | English |
    | Italian | Spagnolo | ESP | Spanish |
    | English | Italian | ITA | Italian |

  # Esc, a tap outside or a second tap on the button closes the menu and leaves the language as it was.
  # Esc, tocco fuori o secondo tocco sul pulsante: il menu si chiude e la lingua resta.
  @id(LYT-LNGG-SWTC-6RVSAB) @functional @c4-component @wiki(entity-4dc026ed-b582-bbd1-cfac-167b7b6b6c6b)
  Scenario Outline: The menu closes without changing anything
    Given the site is in Italian and the language menu is open
    When I <action>
    Then the menu closes
    And the site stays in Italian and the button still shows "ITA"
    Examples:
    | action |
    | press Esc |
    | tap anywhere outside the button and the menu |
    | tap the language button again |

  # The language control is fully keyboard operable and announced: named button with open state, named menu, Esc to close.
  # Tutto con la tastiera: Tab, Invio, Spazio, Esc; nomi e stato letti dallo screen reader.
  @id(LYT-LNGG-SWTC-3YU7UY) @non-functional @c4-component @wiki(entity-4dc026ed-b582-bbd1-cfac-167b7b6b6c6b)
  Scenario: The button and the menu work with the keyboard and screen readers
    Given I use only the keyboard
    When I reach the language button with Tab and press Enter or Space
    Then the menu opens and its options are reachable with Tab
    And pressing Enter or Space on an option chooses it, and Esc closes the menu returning focus to the button
    And the button is named "Lingua del sito" (in the current language), tells whether the menu is open, and the menu is named "Scegli la lingua" (in the current language)
    And the focus outline is the dark 2-pixel one used everywhere

  # Each menu option is a real button of at least 44 pixels high (the button itself is covered by the header controls requirement).
  # Ogni voce del menu è un pulsante da almeno 44 pixel.
  @id(LYT-LNGG-SWTC-5XEZFV) @non-functional @c4-component @wiki(entity-4dc026ed-b582-bbd1-cfac-167b7b6b6c6b)
  Scenario: The menu options are at least 44 pixels
    Given the language menu is open
    When I look at its options
    Then each option is a button with a touch area of at least 44 pixels high and as wide as the menu

  # The button stays on the cream top bar in both modes; the menu card follows the day or night panel colours.
  # Il pulsante resta panna anche di notte; il menu prende i colori del giorno o della notte.
  @id(LYT-LNGG-SWTC-4DHX94) @wiki(entity-4dc026ed-b582-bbd1-cfac-167b7b6b6c6b) @functional @c4-component @traces(PLTT-E-FONT-3AQKRP)
  Scenario: The button and the menu use the cream palette in both modes
    Given I am on any page, in day or in night mode
    When I look at the language button and its menu
    Then the button has a transparent background with border and text in the dark ink of the cream top bar, as in the prototype
    And the menu is a rounded card with a thin border, light text on the panel colour of the current mode (dark panel in night mode)
    And there is no green in the button or in the menu: the only greens of the site are the mat options of the frame configurator (for example "Verde smeraldo") and the product illustrations

  # The button is in the same place on every built page and always shows the chosen language.
  # Il pulsante c'è su ogni pagina, sempre nello stesso posto.
  @id(LYT-LNGG-SWTC-5QJX7X) @functional @c4-component @wiki(entity-4dc026ed-b582-bbd1-cfac-167b7b6b6c6b)
  Scenario: The language button is on every page
    Given I am on the Scopri page, the cart, Preferiti or a product page
    When I look at the top bar
    Then the language button is in the same place, right of the top bar, beside the day and night button
    And it shows the code of the language chosen, whichever page I came from
