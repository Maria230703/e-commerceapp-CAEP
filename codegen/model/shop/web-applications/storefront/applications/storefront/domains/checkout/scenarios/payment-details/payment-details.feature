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
  @id(CHCK-PYMN-DTLS-2UA7HJ) @wiki(entity-0dc967e9-93e4-1643-8b96-8675b53fdd55) @functional @c4-component @traces(ORDR-ORDR-RLS-829XXP)
  Scenario: Phone with a European prefix
    Given I am on the payment page
    When I enter the phone number "3331234567"
    And I select the prefix "+33"
    Then the prefix "+33" is selected for the phone number
    And the prefix list offers only the European prefixes of the Orders phone rules, with "Italia (+39)" selected at first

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
    And the current step is bold and marked as current step for screen readers, not only by colour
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

  # The page sits in the white rounded panel of cart and favourites: back button, title, steps, then the summary, discount code, shipping and payment method cards, "Resi e recesso" and the full-width "Conferma ordine".
  # Il pagamento come nel prototipo: pannello bianco, passi, quattro riquadri, link resi e pulsante largo.
  @id(CHCK-PYMN-DTLS-8U9XCM) @functional @c4-component @traces(CHCK-PYMN-DTLS-3FJT4M) @traces(LYT-HDR-AND-LYT-6CV63V) @traces(LYT-HDR-AND-LYT-9P8YU2) @traces(CHCK-PYMN-DTLS-9JRMPB) @wiki(entity-0dc967e9-93e4-1643-8b96-8675b53fdd55)
  Scenario: The payment page layout follows the prototype
    Given I am on the payment page with 1 "Portavaso Trama" in the cart
    When I look at the panel from top to bottom
    Then I see "← Torna al carrello", the title "Pagamento" and the steps "Carrello → Dati e pagamento → Conferma"
    And I see the cards "Riepilogo dell'ordine", "Codice sconto" and "Dati di spedizione", then the group "Metodo di pagamento" titled by its legend
    And "Dati di spedizione" has the labelled fields "Nome", "Cognome", "Indirizzo", "Città", "CAP", "Numero di telefono" and "Email"
    And "Numero di telefono" has a prefix list showing "Italia (+39)" and a number field side by side
    And I see the link "Resi e recesso" and below it the full-width button "Conferma ordine"
    And no field is filled in, except the prefix, and no method is selected

  # On the payment page the only footer content is the link "Resi e recesso", inside the panel just above "Conferma ordine", with no purpose notice.
  # Nel pagamento il piede è solo il link Resi e recesso, dentro il pannello sopra il pulsante.
  @id(CHCK-PYMN-DTLS-3V9PV7) @functional @c4-component @traces(LYT-HDR-AND-LYT-35G6TP) @wiki(entity-0dc967e9-93e4-1643-8b96-8675b53fdd55)
  Scenario: The returns link sits above the confirmation button
    Given I am on the payment page
    When I look at the bottom of the panel
    Then I see the link "Resi e recesso" just above the button "Conferma ordine"
    And the page has no other footer link and no purpose notice
    And tapping the link opens the page "Resi e recesso"

  # A phone number that is not 6 to 15 digits shows its message as I type.
  # Telefono sbagliato: messaggio mentre scrivo.
  @id(CHCK-PYMN-DTLS-2HCARD) @wiki(entity-0dc967e9-93e4-1643-8b96-8675b53fdd55) @functional @c4-component @traces(CHCK-PYMN-DTLS-2UA7HJ) @traces(ORDR-ORDR-RLS-7SXFPH)
  Scenario Outline: Malformed phone number
    Given I am on the payment page
    When I enter the phone number "<number>"
    Then I see the message "<message>"
    And no message is shown for "3331234567"
    Examples:
    | number | message |
    | 12ab | Inserisci un numero di telefono valido |
    | 12345 | Inserisci un numero di telefono valido |

  # Every field has a visible label, the prefix list and the methods have accessible names, and every control is at least 44 pixels.
  # Campi con etichetta, nomi per gli screen reader e bersagli da almeno 44 pixel.
  @id(CHCK-PYMN-DTLS-8H4UFW) @non-functional @c4-component @traces(LYT-HDR-AND-LYT-7YBETJ) @wiki(entity-0dc967e9-93e4-1643-8b96-8675b53fdd55)
  Scenario: Fields and methods are labelled and easy to touch
    Given I am on the payment page
    When I use the page with a keyboard and a screen reader
    Then every field has its visible label linked to it, and the prefix list is named "Prefisso internazionale"
    And the methods are a group named "Metodo di pagamento" of radio buttons I can reach with the arrow keys
    And every button, link, field, list and radio button is at least 44 pixels high and wide to touch
    And the order of the focus follows the order of the page

  # In English or Spanish all fixed texts of the payment page, including placeholders, labels, screen reader names and messages from Orders, are translated; names, codes and amounts are not.
  # Pagamento tradotto in inglese e spagnolo, anche i messaggi del server.
  @id(CHCK-PYMN-DTLS-6Q7RFD) @non-functional @c4-component @traces(LNGG-STT-8DN3DY) @traces(LNGG-STT-9JBSY7) @wiki(entity-0dc967e9-93e4-1643-8b96-8675b53fdd55)
  Scenario Outline: Every text of the payment page is translated
    Given the site is in English or Spanish
    When I open the payment page and trigger its messages
    Then no fixed text, placeholder, label, aria-label or message stays in Italian
    And the messages sent by Orders in Italian are translated by the client dictionary keyed by the Italian text
    And the code "FirstPurchase", product names and amounts such as "49,90 €" stay unchanged
    And "<italian>" reads "<english>" in English and "<spanish>" in Spanish
    Examples:
    | italian | english | spanish |
    | Pagamento | Payment | Pago |
    | Torna al carrello | Back to cart | Volver al carrito |
    | Riepilogo dell'ordine | Order summary | Resumen del pedido |
    | Applica coupon | Apply coupon | Aplicar cupón |
    | Dati di spedizione | Shipping details | Datos de envío |
    | Conferma ordine | Confirm order | Confirmar pedido |
    | Inserisci il nome | Enter your first name | Introduce el nombre |
    | Codice coupon non valido | Invalid coupon code | Código de cupón no válido |
