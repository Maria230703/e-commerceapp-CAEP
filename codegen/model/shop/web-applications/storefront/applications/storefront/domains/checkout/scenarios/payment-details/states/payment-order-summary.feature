# The summary card, its quote states and the discount code card of the payment page.
# Il riepilogo, i suoi stati di caricamento ed errore e il codice sconto.
@c4-id:9145cfb6-b851-7c1a-28ec-da3e0ebec510 @c4-related(cef0354c-df22-1d73-525c-997ad43614df) @c4-related(5244153f-7d4f-60ed-81d7-a8302aba2c3e)
Feature: Order summary and discount code on the payment page

  As a customer
  I want see what I will pay and apply my discount code on the payment page
  So that I know the exact total before I confirm

  # While the Orders quote loads the summary says so and the order cannot be confirmed yet.
  # Finché il totale non arriva lo dico e non si può confermare.
  @id(CHCK-PYMN-DTLS-PYMN-ORDR-SMMR-6D9TQ9) @non-functional @c4-component @traces(CHCK-PYMN-DTLS-3QTPN4)
  Scenario: The summary waits for the quote
    Given the cart holds 1 "Portavaso Trama" and the Orders quote has not answered yet
    When I open the payment page
    Then "Riepilogo dell'ordine" shows the message "Calcolo del totale…" announced to screen readers
    And the button "Conferma ordine" is disabled
    And when the quote arrives I see "Totale" 49,90 euro and the button is enabled

  # If Orders does not answer the summary says the total cannot be calculated, offers "Riprova" and blocks the confirmation.
  # Se il server non risponde lo dico, c'è Riprova e non si conferma.
  @id(CHCK-PYMN-DTLS-PYMN-ORDR-SMMR-4XAT2D) @non-functional @c4-component @traces(CHCK-PYMN-DTLS-3QTPN4)
  Scenario: The quote cannot be loaded
    Given the cart holds 1 "Portavaso Trama" and the Orders service does not answer
    When I open the payment page
    Then "Riepilogo dell'ordine" shows the message "Non è stato possibile calcolare il totale" announced to screen readers
    And I see the button "Riprova"
    And the button "Conferma ordine" is disabled

  # "Riprova" asks Orders for the quote again and, when it answers, shows the summary and enables the confirmation.
  # Riprova ricarica il totale e riabilita la conferma.
  @id(CHCK-PYMN-DTLS-PYMN-ORDR-SMMR-7YH9SE) @non-functional @c4-component @traces(CHCK-PYMN-DTLS-3QTPN4)
  Scenario: Retrying the quote
    Given the quote could not be loaded and I see "Riprova"
    And the Orders service answers again
    When I tap "Riprova"
    Then I see the summary with "Totale" 49,90 euro
    And the message and the button "Riprova" are gone
    And the button "Conferma ordine" is enabled

  # After a valid coupon the summary has a "Sconto coupon" row and the card says the coupon is applied.
  # Coupon applicato: riga sconto e messaggio.
  @id(CHCK-PYMN-DTLS-PYMN-ORDR-SMMR-7JW5NV) @functional @c4-component @traces(CHCK-PYMN-DTLS-8MEHPS)
  Scenario: An applied coupon shows its discount row
    Given I am on the payment page and the cart holds "Lampada Lume" at 89,00 euro
    When I apply "FirstPurchase"
    Then "Riepilogo dell'ordine" has the row "Sconto coupon" of −8,90 euro
    And I see the message "Coupon FirstPurchase applicato" announced to screen readers
    And the button reads "Aggiorna coupon" instead of "Applica coupon"
    And I see the button "Rimuovi coupon"

  # "Rimuovi coupon" drops the discount row, empties the field and brings back the total without discount.
  # Rimuovi coupon: via lo sconto, torna il totale di prima.
  @id(CHCK-PYMN-DTLS-PYMN-ORDR-SMMR-2PZNKD) @functional @c4-component @traces(CHCK-PYMN-DTLS-8MEHPS)
  Scenario: Removing the coupon restores the total
    Given I applied "FirstPurchase" on the payment page with "Lampada Lume" in the cart
    When I tap "Rimuovi coupon"
    Then the row "Sconto coupon" disappears
    And the total is the one without discount
    And the field "Inserisci qui il tuo codice sconto" is empty
    And the button reads "Applica coupon"

  # If Orders does not answer when applying a coupon the card says so and the total stays as it was.
  # Se il server non risponde sul coupon lo dico e il totale non cambia.
  @id(CHCK-PYMN-DTLS-PYMN-ORDR-SMMR-99XYA7) @non-functional @c4-component @traces(CHCK-PYMN-DTLS-9RV2CS)
  Scenario: The coupon cannot be checked
    Given I am on the payment page, the cart holds "Lampada Lume" and the Orders service does not answer
    When I apply "FirstPurchase"
    Then I see "Non è stato possibile verificare il coupon. Riprova." announced to screen readers
    And the total is unchanged

  # The summary shows each line, shipping and total from the server quote.
  # Il riepilogo: righe, spedizione e totale.
  @id(CHCK-PYMN-DTLS-3QTPN4) @functional @c4-component
  Scenario: Order summary
    Given the cart holds 1 "Vaso Duna"
    When I am on the payment page
    Then "Riepilogo dell'ordine" shows the line "Vaso Duna × 1" at 34,00 euro
    And it shows "Subtotale" 34,00 euro, "Spedizione" 4,90 euro and "Totale" 38,90 euro, as the Orders quote says
    And amounts are written like "34,00 €" and a thin line separates "Totale" from the rows above

  # Entering "FirstPurchase" in "Inserisci qui il tuo codice sconto" and applying it shows a discount of 10 percent of the subtotal and the new total.
  # Applico FirstPurchase: sconto del 10% e nuovo totale.
  @id(CHCK-PYMN-DTLS-8MEHPS) @functional @c4-component
  Scenario: Apply the coupon
    Given I am on the payment page and the cart holds "Lampada Lume"
    When I enter "FirstPurchase" in "Inserisci qui il tuo codice sconto"
    And I apply the coupon
    Then I see a discount equal to 10 percent of the subtotal
    And the new total is shown in the order summary

  # With a subtotal not above 50,00 euro the coupon is not applied and the total is unchanged; Lampada Lume and Specchio Orbita qualify.
  # Con meno di 50,00 il coupon non si applica.
  @id(CHCK-PYMN-DTLS-5F39H4) @functional @c4-component
  Scenario Outline: The coupon is available only above 50,00 euro
    Given the cart holds "<product>"
    When I open the payment page and apply "FirstPurchase"
    Then the coupon <availability> be applied
    And when it cannot, I see "Il coupon è disponibile per acquisti superiori a 50,00 €" and the total is unchanged
    Examples:
    | product | availability |
    | Lampada Lume | can |
    | Specchio Orbita | can |
    | Portavaso Trama | cannot |
    | Vaso Duna | cannot |
    | Candela Vaniglia | cannot |
    | Cornice Atelier | cannot |

  # An unknown or blank code shows the message from the server and leaves the total unchanged.
  # Codice sbagliato: messaggio e totale invariato.
  @id(CHCK-PYMN-DTLS-9RV2CS) @functional @c4-component
  Scenario Outline: Refused coupon codes show the server message
    Given I am on the payment page and the cart holds "Lampada Lume"
    When I apply the code "<code>"
    Then I see "<message>"
    And the total is unchanged
    Examples:
    | code | message |
    | SCONTO20 | Codice coupon non valido |
    | none | Inserisci un coupon |
