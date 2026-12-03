# The pure view transformer formats euro cents for display.
# Gli importi in centesimi diventano '34,00 €'.
# Source: old catalog-logic.js formatCurrencyCents (it-IT, EUR).
@c4-id:cef0354c-df22-1d73-525c-997ad43614df
Feature: Money display

  As a customer
  I want read prices and totals in the Italian euro format
  So that amounts look the same on every page

  # Cents become euros with a decimal comma and the euro sign.
  # Centesimi in euro con la virgola.
  @id(MNY-DSPL-2YYSSE) @functional @c4-component
  Scenario Outline: Euro cents are shown in Italian format
    Given an amount of <cents> cents
    When it is displayed
    Then it reads "<text>"
    Examples:
    | cents | text |
    | 3400 | 34,00 € |
    | 11900 | 119,00 € |
    | 490 | 4,90 € |
    | 0 | 0,00 € |
    | 5440 | 54,40 € |
