# The sun/moon button of the top bar: icon, accessible name and toggle; the palette and its persistence are in the Theme service requirements.
# Il pulsante sole/luna in alto: icona, nome per lo screen reader e cambio di modalità.
@c4-id:75101dd6-c4d3-a753-ec5f-1ca3a2aa4626 @c4-related(dae8c412-d165-ac89-b962-8223d4468a96) @c4-related(17d5ff0e-0d76-63c8-7def-98b48df95bd4) @c4-related(9cbb6e9f-309b-cdc3-20b7-ebbcba81d58e)
Feature: Day and night button in the top bar

  As a customer
  I want switch between day and night mode with a button in the top bar
  So that I read the shop with the colours that tire my eyes less

  # Sun in day mode, crescent moon in night mode, drawn in dark ink on the cream bar as in the prototype.
  # Sole di giorno, luna di notte, scuri sulla barra panna.
  @id(LYT-THM-TGGL-6FA3ZW) @functional @c4-component @wiki(entity-75101dd6-c4d3-a753-ec5f-1ca3a2aa4626)
  Scenario Outline: The icon is a sun in day mode and a moon in night mode
    Given the site is in <mode> mode
    When I look at the top bar
    Then to the right of the language button I see <icon> in the dark ink colour, clearly visible on the cream bar
    Examples:
    | mode | icon |
    | day | a stylised sun, a circle with eight rays |
    | night | a stylised crescent moon |

  # One tap goes from day to night and back; the icon and all colours change immediately.
  # Un tocco e passo da giorno a notte e viceversa, subito.
  @id(LYT-THM-TGGL-82GVHT) @functional @c4-component @wiki(entity-75101dd6-c4d3-a753-ec5f-1ca3a2aa4626)
  Scenario Outline: Tapping the button switches mode
    Given the site is in <from> mode
    When I tap the day and night button
    Then the site switches to <to> mode and the icon changes to <icon>
    And the palette of every page changes at once, without reloading
    And in night mode the site becomes dark with light texts that are still readable, as "Text stays readable in both modes" requires
    And back in day mode the site returns to the light colours
    Examples:
    | from | to | icon |
    | day | night | the moon |
    | night | day | the sun |

  # The accessible name says what a tap will do and is translated with the site language.
  # Il nome dice cosa succede al tocco e segue la lingua.
  @id(LYT-THM-TGGL-9NK3ZT) @non-functional @c4-component @wiki(entity-75101dd6-c4d3-a753-ec5f-1ca3a2aa4626)
  Scenario Outline: The button name states the action, in the current language
    Given the site is in <mode> mode and in <language>
    When a screen reader reads the day and night button
    Then its name is "<name>"
    Examples:
    | mode | language | name |
    | day | Italian | Passa alla modalità notte |
    | night | Italian | Passa alla modalità giorno |
    | day | English | Switch to night mode |
    | night | English | Switch to day mode |
    | day | Spanish | Cambiar al modo noche |
    | night | Spanish | Cambiar al modo día |

  # Tab, Enter and Space operate the button and focus stays on it.
  # Si usa anche da tastiera, col focus che resta lì.
  @id(LYT-THM-TGGL-4B22BM) @non-functional @c4-component @wiki(entity-75101dd6-c4d3-a753-ec5f-1ca3a2aa4626)
  Scenario: The button works with the keyboard
    Given I use only the keyboard
    When I reach the day and night button with Tab and press Enter or Space
    Then the mode switches and focus stays on the button
    And the focus outline is the dark 2-pixel one used everywhere

  # Same look and place on every page: transparent, cream palette, to the right of the language button.
  # Sempre uguale e nello stesso posto, a destra del pulsante lingua.
  @id(LYT-THM-TGGL-8WQKUQ) @wiki(entity-75101dd6-c4d3-a753-ec5f-1ca3a2aa4626) @functional @c4-component @traces(PLTT-E-FONT-3AQKRP)
  Scenario: The button uses the cream palette and is on every page
    Given I am on the Scopri page, the cart or a product page, in day or night mode
    When I look at the day and night button
    Then it has a transparent background with border and icon in the colours of the cream top bar, with no green
    And the only greens of the site are the mat options of the frame configurator (for example "Verde smeraldo") and the product illustrations, never this button
    And it is in the same place on every page, to the right of the language button, with a touch area of at least 44 by 44 pixels
