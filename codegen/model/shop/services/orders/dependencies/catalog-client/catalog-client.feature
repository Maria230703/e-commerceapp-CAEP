# Infrastructure client that asks the Catalog service for a product over HTTP.
# Il client che chiede il prodotto al catalogo.
# Source: modelling decision, no source feature.
@c4-id:68de33ed-af4b-3054-3c96-8f9145a94d7c
Feature: Catalog client of the Orders service

  As a order service
  I want read authoritative product name and price from Catalog
  So that quotes and orders never depend on prices sent by the browser

  # The client returns the line with Catalog's name and unit price and the requested quantity.
  # Prodotto noto: nome e prezzo del catalogo.
  @id(ORDR-CTLG-CLNT-93A8J3) @functional @c4-component @wiki(entity-68de33ed-af4b-3054-3c96-8f9145a94d7c)
  Scenario: A known product is priced from Catalog
    Given the Catalog holds "vaso-duna" at 3400 cents
    When the Orders service prices 2 "vaso-duna"
    Then the line has name "Vaso Duna", unit price 3400 and quantity 2

  # If Catalog answers not found, the line is refused as an invalid article.
  # Il catalogo non lo conosce: 'Articolo non valido'.
  @id(ORDR-CTLG-CLNT-79TMEX) @functional @c4-component @wiki(entity-68de33ed-af4b-3054-3c96-8f9145a94d7c)
  Scenario: An unknown product is refused
    Given the Catalog does not hold "divano-che-non-esiste"
    When the Orders service prices that product
    Then the line is refused with "Articolo non valido"

  # When Catalog cannot be reached, quotes and orders fail with a service-unavailable error and store nothing.
  # Catalogo irraggiungibile: niente ordine, errore chiaro.
  @id(ORDR-CTLG-CLNT-7GKPK2) @non-functional @c4-component @wiki(entity-68de33ed-af4b-3054-3c96-8f9145a94d7c)
  Scenario: Catalog unavailable
    Given the Catalog service does not answer
    When an order is placed
    Then the request fails with a service-unavailable error
    And no order is stored

  # Orders asks the Catalog, with the frame options, for the price of each custom frame line.
  # Orders chiede al Catalog, con le opzioni, il prezzo di ogni riga cornice.
  @id(ORDR-CTLG-CLNT-9Q54DR) @functional @c4-component @traces(ORDR-CTLG-CLNT-93A8J3)
  Scenario: A custom frame line is priced by the Catalog from its options
    Given the Catalog prices a custom frame of size 13x18, profile "Classico" and mat "Bianco" at 3090 cents
    When the Orders service prices 2 of those custom frames
    Then the line has unit price 3090 and quantity 2, as the Catalog answered
    And the price is never taken from the request
