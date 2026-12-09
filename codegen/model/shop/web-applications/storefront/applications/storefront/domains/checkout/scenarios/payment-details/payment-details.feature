# The payment page collects shipping data, the coupon and the payment method; field rules and coupon rules are the server's (Orders), the page shows their messages.
# La pagina di pagamento: dati di spedizione, coupon e metodo; le regole le applica il server.
# Source: features/pagamento.feature, couponcode.feature, model-extra/passi-acquisto.feature. Payment is simulated. Mockup: payment1, payment2.
@c4-id:0dc967e9-93e4-1643-8b96-8675b53fdd55 @c4-related(13d4d975-d0bd-b603-0054-235caf4c61f0) @c4-related(76e19cd0-c70a-6bb1-41ea-8de1761fdb21) @c4-related(cef0354c-df22-1d73-525c-997ad43614df)
Feature: Shipping data and payment choice

  As a customer
  I want enter shipping data, apply a coupon and choose how to pay
  So that I can complete my purchase

  # The page offers the shipping form and the methods "Carta di credito", "PayPal" and "Bonifico bancario", none selected.
  # Dati di spedizione e tre metodi di pagamento, nessuno già scelto.
  @id(CHCK-PYMN-DTLS-3FJT4M) @functional @c4-component @wiki(entity-0dc967e9-93e4-1643-8b96-8675b53fdd55)
  Scenario: Shipping data and payment methods
    Given the cart holds 1 "Vaso Duna" and the total is 38,90 euro
    When I am on the payment page
    Then I see the shipping data form
    And I see the methods "Carta di credito", "PayPal" and "Bonifico bancario"
    And no method is already selected

  # Choosing "Carta di credito" shows card number, expiry and CVV fields; other methods do not.
  # Scelgo la carta: compaiono numero, scadenza e CVV.
  @id(CHCK-PYMN-DTLS-5HEQMR) @functional @c4-component @wiki(entity-0dc967e9-93e4-1643-8b96-8675b53fdd55)
  Scenario: Card fields appear for card payments
    Given I am on the payment page
    When I choose "Carta di credito"
    Then I see the fields for card number, expiry and CVV

  # Leaving a required field blank and confirming shows its message and does not confirm the order.
  # Campo obbligatorio vuoto: messaggio e nessun ordine.
  @id(CHCK-PYMN-DTLS-7SGGEP) @functional @c4-component @wiki(entity-0dc967e9-93e4-1643-8b96-8675b53fdd55)
  Scenario Outline: Required shipping fields
    Given I am on the payment page
    And I fill in all the shipping data except "<field>"
    When I tap "Conferma ordine"
    Then I see the message "<message>"
    And the order is not confirmed
    Examples:
    | field | message |
    | Nome | Inserisci il nome |
    | Cognome | Inserisci il cognome |
    | Indirizzo | Inserisci l'indirizzo |
    | Città | Inserisci la città |
    | CAP | Inserisci il CAP |
    | Numero di telefono | Inserisci il numero di telefono |
    | Email | Inserisci l'email |

  # I can type the phone number and choose a European prefix such as +33.
  # Scelgo il prefisso europeo per il telefono.
  @id(CHCK-PYMN-DTLS-2UA7HJ) @functional @c4-component @wiki(entity-0dc967e9-93e4-1643-8b96-8675b53fdd55)
  Scenario: Phone with a European prefix
    Given I am on the payment page
    When I enter the phone number "3331234567"
    And I select the prefix "+33"
    Then the prefix "+33" is selected for the phone number

  # A postal code that is not 5 digits shows its message.
  # CAP sbagliato: messaggio.
  @id(CHCK-PYMN-DTLS-8M7U95) @functional @c4-component @wiki(entity-0dc967e9-93e4-1643-8b96-8675b53fdd55)
  Scenario: Invalid postal code
    Given I am on the payment page
    When I enter the postal code "123"
    Then I see the message "Il CAP deve avere 5 cifre"

  # An email without the right shape shows its message.
  # Email sbagliata: messaggio.
  @id(CHCK-PYMN-DTLS-6Q8USQ) @functional @c4-component @wiki(entity-0dc967e9-93e4-1643-8b96-8675b53fdd55)
  Scenario: Invalid email
    Given I am on the payment page
    When I enter the email "maria.esempio.it"
    Then I see the message "Inserisci un'email valida"

  # Confirming without a method shows its message and does not confirm.
  # Senza metodo scelto non si conferma.
  @id(CHCK-PYMN-DTLS-6Y9Y5T) @functional @c4-component @wiki(entity-0dc967e9-93e4-1643-8b96-8675b53fdd55)
  Scenario: No payment method chosen
    Given I filled in the shipping data correctly
    When I tap "Conferma ordine"
    Then I see the message "Scegli un metodo di pagamento"
    And the order is not confirmed

  # The summary shows each line, shipping and total from the server quote.
  # Il riepilogo: righe, spedizione e totale.
  @id(CHCK-PYMN-DTLS-3QTPN4) @functional @c4-component @wiki(entity-0dc967e9-93e4-1643-8b96-8675b53fdd55)
  Scenario: Order summary
    Given the cart holds 1 "Vaso Duna"
    When I am on the payment page
    Then I see the summary with "Vaso Duna" at 34,00 euro, shipping 4,90 euro and total 38,90 euro

  # Entering "FirstPurchase" in "Inserisci qui il tuo codice sconto" and applying it shows a discount of 10 percent of the subtotal and the new total.
  # Applico FirstPurchase: sconto del 10% e nuovo totale.
  @id(CHCK-PYMN-DTLS-8MEHPS) @functional @c4-component @wiki(entity-0dc967e9-93e4-1643-8b96-8675b53fdd55)
  Scenario: Apply the coupon
    Given I am on the payment page and the cart holds "Lampada Lume"
    When I enter "FirstPurchase" in "Inserisci qui il tuo codice sconto"
    And I apply the coupon
    Then I see a discount equal to 10 percent of the subtotal
    And the new total is shown in the order summary

  # With a subtotal not above 50,00 euro the coupon is not applied and the total is unchanged; Lampada Lume and Specchio Orbita qualify.
  # Con meno di 50,00 il coupon non si applica.
  @id(CHCK-PYMN-DTLS-5F39H4) @functional @c4-component @wiki(entity-0dc967e9-93e4-1643-8b96-8675b53fdd55)
  Scenario Outline: The coupon is available only above 50,00 euro
    Given the cart holds "<product>"
    When I open the payment page and apply "FirstPurchase"
    Then the coupon <availability> be applied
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
  @id(CHCK-PYMN-DTLS-9RV2CS) @functional @c4-component @wiki(entity-0dc967e9-93e4-1643-8b96-8675b53fdd55)
  Scenario Outline: Refused coupon codes show the server message
    Given I am on the payment page and the cart holds "Lampada Lume"
    When I apply the code "<code>"
    Then I see "<message>"
    And the total is unchanged
    Examples:
    | code | message |
    | SCONTO20 | Codice coupon non valido |
    | none | Inserisci un coupon |

  # Choosing "PayPal" and confirming opens a simulated PayPal approval screen.
  # PayPal: schermata finta di approvazione.
  @id(CHCK-PYMN-DTLS-54ZA23) @functional @c4-component @wiki(entity-0dc967e9-93e4-1643-8b96-8675b53fdd55)
  Scenario: PayPal shows the simulated screen
    Given I filled in the shipping data correctly and chose "PayPal"
    When I tap "Conferma ordine"
    Then I see the simulated PayPal screen

  # The steps "Carrello → Dati e pagamento → Conferma" show the current one in bold and marked as current for screen readers, not by colour alone.
  # I passi dell'acquisto: quello corrente in grassetto e annunciato.
  @id(CHCK-PYMN-DTLS-9JRMPB) @functional @c4-component @wiki(entity-0dc967e9-93e4-1643-8b96-8675b53fdd55)
  Scenario: Purchase steps show where I am
    Given I am on the cart page, the payment page or after the order confirmation
    When I look at the top of the page
    Then I see "Carrello → Dati e pagamento → Conferma"
    And the current step is bold and marked as current step for screen readers
    And the current step is "Carrello" in the cart, "Dati e pagamento" in the payment page and "Conferma" after confirmation

  # "Carrello" is a link while the form is untouched, stops being one as soon as I enter data or choose a method, and no step is a link after confirmation.
  # 'Carrello' è un link solo finché non ho scritto niente.
  @id(CHCK-PYMN-DTLS-38MER9) @functional @c4-component @wiki(entity-0dc967e9-93e4-1643-8b96-8675b53fdd55)
  Scenario: A finished step is a link only when going back loses nothing
    Given I am on the payment page
    When I have not entered any data or chosen a payment method
    Then the step "Carrello" is a link to the cart
    And as soon as I enter data or choose a method "Carrello" stops being a link
    And after the order is confirmed no step is a link
