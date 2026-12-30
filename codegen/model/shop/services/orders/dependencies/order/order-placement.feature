# Application use cases of the Orders service: quote a cart, read the coupon, place and persist an order.
# Il server prezza, valida e salva l'ordine: del browser non si fida.
# Source: analysis-notes/source-requirements (pagamento, couponcode) and old server orders.js. Payment is simulated.
@c4-id:293ee5c7-88da-9556-bb12-1387715017d0 @c4-related(bd8b0f49-1381-2a56-1e15-aadef25c01b8) @c4-related(f0118b27-76d8-e840-8c1c-77a2ea9759e5) @c4-related(42843cd2-9eb4-4d4d-339f-d3c289831063) @c4-related(51b6c419-6afe-bbb6-86ff-32db48eec2c0)
Feature: Order placement and quote

  As a storefront
  I want quote a cart and place an order with a simulated payment
  So that orders are priced, validated and stored by the server, never trusted from the browser

  # Quoting prices each line from the Catalog and returns subtotal, shipping, discount and total, changing nothing.
  # Il preventivo del carrello: prezzi dal catalogo, nulla viene salvato.
  @id(ORDR-ORDR-PLCM-2KVNBN) @functional @c4-component @wiki(entity-293ee5c7-88da-9556-bb12-1387715017d0)
  Scenario: Quote a cart
    Given the cart holds 1 "vaso-duna"
    When the cart is quoted
    Then the quote has subtotal 3400, shipping 490 and total 3890 cents
    And no order is stored

  # The browser sends only product slugs and quantities; amounts are recomputed from the Catalog prices.
  # I prezzi li dà il catalogo, non il browser.
  @id(ORDR-ORDR-PLCM-7R8S7C) @non-functional @c4-component @wiki(entity-293ee5c7-88da-9556-bb12-1387715017d0)
  Scenario: Prices always come from the Catalog
    Given a request for 2 "vaso-duna" that also claims a unit price of 1 cent
    When the order is placed
    Then the order line has unit price 3400 cents from the Catalog
    And the subtotal is 6800 cents

  # A valid card creates a confirmed order with a number ORD-YYYYMMDD- plus 8 uppercase hexadecimal characters.
  # Carta buona: ordine confermato con il suo numero.
  @id(ORDR-ORDR-PLCM-9CE5TN) @functional @c4-component @wiki(entity-293ee5c7-88da-9556-bb12-1387715017d0)
  Scenario: Card payment confirms the order
    Given a valid cart of 1 "vaso-duna", valid shipping data and the method Card
    When the order is placed with card "4242 4242 4242 4242", expiry "12/30" and code "123"
    Then the order is stored with status Confirmed
    And the confirmation has an order number like "ORD-20261203-1A2B3C4D"
    And the total is 3890 cents

  # With PayPal the order is confirmed straight away: the PayPal approval screen is a simulation in the storefront.
  # PayPal: ordine confermato; la schermata PayPal è finta, sta nel browser.
  @id(ORDR-ORDR-PLCM-73V9MC) @functional @c4-component @wiki(entity-293ee5c7-88da-9556-bb12-1387715017d0)
  Scenario: PayPal payment confirms the order
    Given a valid cart, valid shipping data and the method Paypal
    When the order is placed
    Then the order is stored with status Confirmed
    And the confirmation has an order number

  # A bank transfer order is stored as AwaitingPayment and the confirmation carries the test IBAN and a reference with the order number.
  # Bonifico: 'In attesa di pagamento', con IBAN di prova e causale col numero.
  @id(ORDR-ORDR-PLCM-55FS6U) @functional @c4-component @wiki(entity-293ee5c7-88da-9556-bb12-1387715017d0)
  Scenario: Bank transfer leaves the order awaiting payment
    Given a valid cart, valid shipping data and the method BankTransfer
    When the order is placed
    Then the order is stored with status AwaitingPayment
    And the confirmation shows the test IBAN "IT00 X000 0000 0000 0000 0000 000"
    And the payment reference contains the order number

  # When the simulated authorization refuses the card the request fails with its message and nothing is stored.
  # Carta rifiutata: nessun ordine.
  @id(ORDR-ORDR-PLCM-64XR96) @functional @c4-component @wiki(entity-293ee5c7-88da-9556-bb12-1387715017d0)
  Scenario: A refused card creates no order
    Given a valid cart and valid shipping data
    When the order is placed with card "4000 0000 0000 0002", expiry "12/30" and code "123"
    Then the request is rejected with "Pagamento rifiutato. Prova con un'altra carta."
    And no order is stored

  # Card number, expiry and code are used only to authorize and are not persisted or written to logs.
  # I dati della carta non si salvano e non finiscono nei log.
  @id(ORDR-ORDR-PLCM-65WG6S) @non-functional @c4-component @wiki(entity-293ee5c7-88da-9556-bb12-1387715017d0)
  Scenario: Card data is never stored or logged
    Given an order paid with card "4242 4242 4242 4242"
    When the stored order and the service logs are inspected
    Then no card number, expiry or code appears in them

  # Placing an order without lines fails with the empty-cart message.
  # Senza articoli non si ordina.
  @id(ORDR-ORDR-PLCM-4WBMB8) @functional @c4-component @wiki(entity-293ee5c7-88da-9556-bb12-1387715017d0)
  Scenario: An empty cart is refused
    Given a request with no lines
    When the order is placed
    Then the request is rejected with "Il carrello è vuoto"
    And no order is stored

  # Each line must name a catalogue product and a quantity from 1 to 100.
  # Prodotto inesistente o quantità fuori da 1-100: rifiutato.
  @id(ORDR-ORDR-PLCM-9EM7GC) @functional @c4-component @wiki(entity-293ee5c7-88da-9556-bb12-1387715017d0)
  Scenario Outline: Unknown product or quantity out of range
    Given a line for "<slug>" with quantity <quantity>
    When the order is placed
    Then the request is rejected with "Articolo non valido"
    Examples:
    | slug | quantity |
    | divano-che-non-esiste | 1 |
    | vaso-duna | 0 |
    | vaso-duna | 101 |
    | vaso-duna | -2 |

  # Shipping data failing the validation rules rejects the order with the field errors.
  # Dati di spedizione sbagliati: ordine rifiutato.
  @id(ORDR-ORDR-PLCM-6RN768) @functional @c4-component @wiki(entity-293ee5c7-88da-9556-bb12-1387715017d0)
  Scenario: Invalid shipping data is refused
    Given a valid cart and shipping data with postal code "123"
    When the order is placed
    Then the request is rejected with "Dati di spedizione non validi"
    And the field error "Il CAP deve avere 5 cifre" is reported for postalCode
    And no order is stored

  # A missing method is refused; the method Card without card details is refused.
  # Metodo mancante o carta senza dati: no.
  @id(ORDR-ORDR-PLCM-7PUQJY) @functional @c4-component @wiki(entity-293ee5c7-88da-9556-bb12-1387715017d0)
  Scenario Outline: Payment method must be valid and a card needs its details
    Given a valid cart and valid shipping data
    When the order is placed with payment method "<method>" and card details "<card>"
    Then the request is rejected with "<message>"
    Examples:
    | method | card | message |
    | none | none | Metodo di pagamento non valido |
    | Cheque | none | Metodo di pagamento non valido |
    | Card | none | Inserisci il numero della carta |

  # A valid coupon lowers the total and is stored with its code and discount; an invalid one refuses the order.
  # Con il coupon l'ordine costa meno e lo ricorda; coupon sbagliato, ordine rifiutato.
  @id(ORDR-ORDR-PLCM-2CAZQM) @functional @c4-component @wiki(entity-293ee5c7-88da-9556-bb12-1387715017d0)
  Scenario Outline: A coupon is stored with the order
    Given a cart of 1 "lampada-lume" and valid shipping data and method Paypal
    When the order is placed with coupon "<code>"
    Then <outcome>
    Examples:
    | code | outcome |
    | FirstPurchase | the order is stored with discount 890 cents and total 8010 cents |
    | SCONTO20 | the request is rejected with "Codice coupon non valido" and no order is stored |

  # Each stored line keeps product slug, name and unit price at the time of purchase.
  # La riga ordine ricorda nome e prezzo di quando hai comprato.
  @id(ORDR-ORDR-PLCM-8BW39H) @functional @c4-component @wiki(entity-293ee5c7-88da-9556-bb12-1387715017d0)
  Scenario: Order lines keep the purchase-time price
    Given an order of 1 "vaso-duna" placed when its price is 3400 cents
    When the Catalog price changes later
    Then the stored order line still shows unit price 3400 cents

  @id(PGMN-EST-ORDN-PEC-070) @functional @c4-component @foto @wiki(entity-293ee5c7-88da-9556-bb12-1387715017d0)
  Scenario: La foto da stampare arriva al negozio
    Given nel carrello c'è una cornice con la foto "mare.jpg"
    And ho pagato con successo
    When guardo l'ordine
    Then l'ordine riporta la foto "mare.jpg" da stampare su carta fotografica

  # As for catalogue products, the price of a custom frame always comes from the Catalog, never from the browser.
  # Anche per la cornice il prezzo viene sempre dal Catalog, mai dal browser.
  @id(ORDR-ORDR-PLCM-47BSZ6) @functional @c4-component @traces(ORDR-ORDR-PLCM-7R8S7C) @traces(ORDR-CTLG-CLNT-93A8J3)
  Scenario: A price sent by the browser for a custom frame is ignored
    Given a request for 2 custom frames of size 13x18, profile "Classico" and mat "Bianco" that also claims a unit price of 1 cent
    When the cart is quoted or the order is placed
    Then the line has unit price 3090 cents, calculated by the Catalog from the options
    And the subtotal is 6180 cents
