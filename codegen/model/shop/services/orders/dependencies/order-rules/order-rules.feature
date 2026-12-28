# Domain rules of the Orders service: shipping, free-shipping progress, coupon, shipping-address validation and simulated card authorization.
# Le regole di spedizione, coupon, indirizzo e carta finta stanno solo qui.
# Source: analysis-notes/source-requirements (carrello, spedizionegratuita, couponcode, pagamento). Money in euro cents.
@c4-id:51b6c419-6afe-bbb6-86ff-32db48eec2c0 @c4-related(42843cd2-9eb4-4d4d-339f-d3c289831063)
Feature: Pricing, coupon and payment rules

  As a order service
  I want apply shipping, coupon, address and simulated-card rules in one place
  So that the same rules decide every quote and every order, whatever the browser sends

  # Shipping is 490 cents when the subtotal is below 7900 and 0 from 7900 upwards; an empty cart has no shipping.
  # Spedizione 4,90 sotto i 79,00, gratis da 79,00 in su.
  @id(ORDR-ORDR-RLS-2P3MWS) @functional @c4-component @wiki(entity-51b6c419-6afe-bbb6-86ff-32db48eec2c0)
  Scenario Outline: Shipping costs 4.90 euro below 79.00 and is free from 79.00
    Given a cart with subtotal <subtotalCents> cents
    When the quote is calculated
    Then shipping is <shippingCents> cents
    And the total is <totalCents> cents
    Examples:
    | subtotalCents | shippingCents | totalCents |
    | 3400 | 490 | 3890 |
    | 7890 | 490 | 8380 |
    | 7900 | 0 | 7900 |
    | 12300 | 0 | 12300 |
    | 0 | 0 | 0 |

  # The quote says how many cents are missing for free shipping, or that it is unlocked.
  # Quanto manca per la spedizione gratuita, oppure 'sbloccata'.
  @id(ORDR-ORDR-RLS-2KDT4R) @functional @c4-component @wiki(entity-51b6c419-6afe-bbb6-86ff-32db48eec2c0)
  Scenario Outline: Free-shipping progress
    Given a cart with subtotal <subtotalCents> cents
    When the quote is calculated
    Then the cents missing for free shipping are <missingCents>
    Examples:
    | subtotalCents | missingCents |
    | 3400 | 4500 |
    | 7899 | 1 |
    | 7900 | 0 |
    | 8900 | 0 |

  # The coupon is accepted only when the subtotal is strictly greater than 5000 cents.
  # Il coupon vale solo sopra i 50,00: Lampada e Specchio sì, gli altri no.
  @id(ORDR-ORDR-RLS-6KMFSS) @functional @c4-component @wiki(entity-51b6c419-6afe-bbb6-86ff-32db48eec2c0)
  Scenario Outline: Coupon FirstPurchase is available only above 50.00 euro
    Given a cart holding only "<product>" at subtotal <subtotalCents> cents
    When the coupon "FirstPurchase" is validated
    Then the coupon is <outcome>
    Examples:
    | product | subtotalCents | outcome |
    | Lampada Lume | 8900 | accepted |
    | Specchio Orbita | 11900 | accepted |
    | Portavaso Trama | 4500 | refused |
    | Vaso Duna | 3400 | refused |
    | Candela Vaniglia | 2200 | refused |
    | Cornice Atelier | 2900 | refused |

  # The 50.00 euro limit is exclusive: 5000 refused, 5001 accepted.
  # Esattamente 50,00 non basta, serve di più.
  @id(ORDR-ORDR-RLS-6WZD4V) @functional @c4-component @wiki(entity-51b6c419-6afe-bbb6-86ff-32db48eec2c0)
  Scenario Outline: A subtotal of exactly 50.00 euro does not get the coupon
    Given a cart with subtotal <subtotalCents> cents
    When the coupon "FirstPurchase" is validated
    Then the coupon is <outcome>
    And a refusal says "Il coupon è disponibile per acquisti superiori a 50,00 €"
    Examples:
    | subtotalCents | outcome |
    | 5000 | refused |
    | 5001 | accepted |

  # The discount is 10% of the subtotal rounded to the cent; shipping is still decided on the undiscounted subtotal.
  # Sconto del 10% sul subtotale; la spedizione si calcola sul subtotale pieno.
  @id(ORDR-ORDR-RLS-4Z4NAD) @functional @c4-component @wiki(entity-51b6c419-6afe-bbb6-86ff-32db48eec2c0)
  Scenario Outline: The coupon takes 10 percent off the subtotal, not off shipping
    Given a cart with subtotal <subtotalCents> cents and the valid coupon "FirstPurchase"
    When the quote is calculated
    Then the discount is <discountCents> cents
    And shipping is <shippingCents> cents
    And the total is <totalCents> cents
    Examples:
    | subtotalCents | discountCents | shippingCents | totalCents |
    | 5500 | 550 | 490 | 5440 |
    | 8900 | 890 | 0 | 8010 |
    | 11900 | 1190 | 0 | 10710 |

  # A code other than FirstPurchase, ignoring case and spaces around it, is refused; a blank code asks for one.
  # Codice sbagliato o vuoto: rifiutato. 'firstpurchase' in minuscolo va bene.
  @id(ORDR-ORDR-RLS-34JRC5) @functional @c4-component @wiki(entity-51b6c419-6afe-bbb6-86ff-32db48eec2c0)
  Scenario Outline: Unknown or empty coupon code
    Given a cart with subtotal 8900 cents
    When the coupon "<code>" is validated
    Then the coupon is <outcome>
    And the message is "<message>"
    Examples:
    | code | outcome | message |
    | SCONTO20 | refused | Codice coupon non valido |
    |     | refused | Inserisci un coupon |
    | firstpurchase | accepted | none |
    |   FirstPurchase  | accepted | none |

  # The advertised coupon is FirstPurchase, 10 percent, minimum subtotal 5000 cents exclusive; it is the same code the checkout accepts.
  # Un solo coupon: FirstPurchase, 10%, sopra 50,00.
  @id(ORDR-ORDR-RLS-544P9V) @functional @c4-component @wiki(entity-51b6c419-6afe-bbb6-86ff-32db48eec2c0)
  Scenario: The site knows a single coupon
    Given the Orders service is running
    When the coupon info is read
    Then the code is "FirstPurchase", the discount 10 percent and the minimum subtotal 5000 cents

  # Only the test card 4242 4242 4242 4242 is approved; expired, malformed or other cards are refused with their message.
  # Passa solo la 4242...; scaduta o con dati sbagliati no.
  @id(ORDR-ORDR-RLS-7CXUKA) @functional @c4-component @wiki(entity-51b6c419-6afe-bbb6-86ff-32db48eec2c0)
  Scenario Outline: Simulated card authorization
    Given the current date is 2026-12-03
    When the card "<number>" with expiry "<expiry>" and code "<code>" is authorized
    Then the payment is <outcome>
    And the message is "<message>"
    Examples:
    | number | expiry | code | outcome | message |
    | 4242 4242 4242 4242 | 12/30 | 123 | approved | none |
    | 4000 0000 0000 0002 | 12/30 | 123 | refused | Pagamento rifiutato. Prova con un'altra carta. |
    | 5555 5555 5555 4444 | 12/30 | 123 | refused | Pagamento rifiutato. Prova con un'altra carta. |
    | 4242 4242 4242 4242 | 01/20 | 123 | refused | La carta è scaduta |
    | 4242 4242 4242 42 | 12/30 | 123 | refused | Inserisci un numero di carta valido |
    |  | 12/30 | 123 | refused | Inserisci il numero della carta |
    | 4242 4242 4242 4242 | 13/30 | 123 | refused | Inserisci una scadenza valida (MM/AA) |
    | 4242 4242 4242 4242 | 12/30 | 12 | refused | Inserisci un CVV valido |

  # A missing required field is reported with its message and the data is not valid.
  # Ogni campo obbligatorio vuoto ha il suo messaggio.
  @id(ORDR-ORDR-RLS-2Y7PV9) @functional @c4-component @wiki(entity-51b6c419-6afe-bbb6-86ff-32db48eec2c0)
  Scenario Outline: Required shipping data
    Given complete valid shipping data except "<field>" which is blank
    When the shipping data is validated
    Then the error for "<field>" is "<message>"
    Examples:
    | field | message |
    | name | Inserisci il nome |
    | surname | Inserisci il cognome |
    | address | Inserisci l'indirizzo |
    | city | Inserisci la città |
    | postalCode | Inserisci il CAP |
    | phone | Inserisci il numero di telefono |
    | email | Inserisci l'email |

  # Postal code must have 5 digits, the phone 6 to 15 digits after removing separators, the email a valid shape and the prefix a European one.
  # CAP a 5 cifre, telefono di 6-15 cifre, email valida, prefisso europeo.
  @id(ORDR-ORDR-RLS-43X38H) @functional @c4-component @wiki(entity-51b6c419-6afe-bbb6-86ff-32db48eec2c0)
  Scenario Outline: Malformed shipping data
    Given complete valid shipping data except "<field>" set to "<value>"
    When the shipping data is validated
    Then the error for "<field>" is "<message>"
    Examples:
    | field | value | message |
    | postalCode | 123 | Il CAP deve avere 5 cifre |
    | postalCode | 12a45 | Il CAP deve avere 5 cifre |
    | phone | 12ab | Inserisci un numero di telefono valido |
    | email | maria.esempio.it | Inserisci un'email valida |
    | phonePrefix | +1 | Seleziona un prefisso internazionale valido |

  # The phone number needs 6 to 15 digits; spaces, dots, brackets and hyphens are ignored. The cases "12ab" and "+1" are in the malformed shipping data scenario.
  # Il telefono vale se ha da 6 a 15 cifre, ignorando spazi, punti, parentesi e trattini.
  @id(ORDR-ORDR-RLS-7SXFPH) @functional @c4-component @traces(ORDR-ORDR-RLS-43X38H)
  Scenario Outline: A phone number has 6 to 15 digits, with separators allowed
    Given complete valid shipping data except the phone "<phone>" with the prefix "+39"
    When the shipping data is validated
    Then the error for "phone" is "<message>"
    Examples:
    | phone | message |
    | 123456 | none |
    | 333 123-4567 | none |
    | (333) 123.4567 | none |
    | 123456789012345 | none |
    | 12345 | Inserisci un numero di telefono valido |
    | 1234567890123456 | Inserisci un numero di telefono valido |
    | 333abc4567 | Inserisci un numero di telefono valido |

  # Only the prefixes of the list (the one the payment page offers, Italia +39 first) are accepted.
  # Sono validi solo i prefissi europei della lista, quella che offre la pagina del pagamento.
  @id(ORDR-ORDR-RLS-829XXP) @functional @c4-component @traces(ORDR-ORDR-RLS-43X38H)
  Scenario Outline: Only the European phone prefixes are accepted
    Given complete valid shipping data except the phone prefix "<prefix>" of <country>
    When the shipping data is validated
    Then there is no error for "phonePrefix"
    And any other prefix, for example "+1" or "+999", gives the error "Seleziona un prefisso internazionale valido"
    Examples:
    | country | prefix |
    | Albania | +355 |
    | Andorra | +376 |
    | Armenia | +374 |
    | Austria | +43 |
    | Azerbaigian | +994 |
    | Belgio | +32 |
    | Bielorussia | +375 |
    | Bosnia ed Erzegovina | +387 |
    | Bulgaria | +359 |
    | Cipro | +357 |
    | Croazia | +385 |
    | Danimarca | +45 |
    | Estonia | +372 |
    | Finlandia | +358 |
    | Francia | +33 |
    | Georgia | +995 |
    | Germania | +49 |
    | Grecia | +30 |
    | Irlanda | +353 |
    | Islanda | +354 |
    | Italia | +39 |
    | Kosovo | +383 |
    | Lettonia | +371 |
    | Liechtenstein | +423 |
    | Lituania | +370 |
    | Lussemburgo | +352 |
    | Macedonia del Nord | +389 |
    | Malta | +356 |
    | Moldavia | +373 |
    | Monaco | +377 |
    | Montenegro | +382 |
    | Norvegia | +47 |
    | Paesi Bassi | +31 |
    | Polonia | +48 |
    | Portogallo | +351 |
    | Regno Unito | +44 |
    | Repubblica Ceca | +420 |
    | Romania | +40 |
    | Russia | +7 |
    | San Marino | +378 |
    | Serbia | +381 |
    | Slovacchia | +421 |
    | Slovenia | +386 |
    | Spagna | +34 |
    | Svezia | +46 |
    | Svizzera | +41 |
    | Turchia | +90 |
    | Ucraina | +380 |
    | Ungheria | +36 |
