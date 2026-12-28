# The Catalog service owns the product data and serves it read-only.
# Il catalogo è la fonte unica dei 6 prodotti, in sola lettura.
# Source: analysis-notes/source-requirements (catalogo, scheda_prodotto, galleria_immagini).
@c4-id:b137290f-5344-d1c4-33e8-00889978ecd0 @c4-related(671964e8-225c-50d2-eab6-0e571c356dfa) @c4-related(62e36307-84cd-243f-9e82-5ddc15507f87) @c4-related(00d44ded-1d04-42c4-9069-26e57e64c79d) @c4-related(9e46642f-38bf-26f7-3303-749ad6e07398) @c4-related(ce081eeb-a5cf-0872-1a9a-1a58f4ada5c9)
Feature: Catalog service

  As a storefront or order service
  I want read the six catalogue products with their details and images
  So that the shop shows and prices products from one authoritative source

  # The product list returns the six products in featured order with category and price in cents.
  # Sei prodotti, nell'ordine di vetrina, con categoria e prezzo.
  @id(CTLG-SRVC-43SHQF) @functional @c4-container @wiki(entity-b137290f-5344-d1c4-33e8-00889978ecd0)
  Scenario Outline: The catalogue holds the six products in featured order
    Given the catalogue is seeded
    When a client reads the product list without filters
    Then it returns 6 products in featured order
    And the product "<name>" has slug "<slug>", category "<category>" and price <priceCents> cents
    Examples:
    | slug | name | category | priceCents |
    | lampada-lume | Lampada Lume | Arredo | 8900 |
    | specchio-orbita | Specchio Orbita | Arredo | 11900 |
    | portavaso-trama | Portavaso Trama | Arredo | 4500 |
    | vaso-duna | Vaso Duna | Oggettistica | 3400 |
    | candela-vaniglia | Candela Vaniglia | Oggettistica | 2200 |
    | cornice-atelier | Cornice Atelier | Cornici | 2900 |

  # Reading the list with a category returns only that category's products.
  # Filtro per categoria: Cornici ne dà 1, Arredo 3, Oggettistica 2.
  @id(CTLG-SRVC-8B5GES) @functional @c4-container @wiki(entity-b137290f-5344-d1c4-33e8-00889978ecd0)
  Scenario Outline: Filter the list by category
    Given the catalogue is seeded
    When a client reads the product list with category "<category>"
    Then it returns <count> products
    Examples:
    | category | count |
    | Arredo | 3 |
    | Oggettistica | 2 |
    | Cornici | 1 |

  # The optional search text matches name or description, ignoring case.
  # La ricerca guarda nome e descrizione, senza badare alle maiuscole.
  @id(CTLG-SRVC-6U5BVS) @functional @c4-container @wiki(entity-b137290f-5344-d1c4-33e8-00889978ecd0)
  Scenario Outline: Search products by text
    Given the catalogue is seeded
    When a client reads the product list with search "<search>"
    Then it returns exactly: <names>
    Examples:
    | search | names |
    | lume | Lampada Lume |
    | CERAMICA | Vaso Duna |
    | rattan | Portavaso Trama |
    | zzz | nothing |

  # Each product carries description, dimensions, materials, origin and, where it exists, colour.
  # Ogni prodotto ha descrizione, dimensioni, materiali, provenienza e a volte il colore.
  @id(CTLG-SRVC-5HUGDG) @functional @c4-container @wiki(entity-b137290f-5344-d1c4-33e8-00889978ecd0)
  Scenario Outline: Product information fields
    Given the catalogue is seeded
    When a client reads the product "<slug>"
    Then description is "<description>", dimensions "<dimensions>", materials "<materials>", color "<color>" and origin "Made in Italy"
    Examples:
    | slug | description | dimensions | materials | color |
    | lampada-lume | Paralume in lino e base in metallo. Luce calda e diffusa. | altezza 45 cm, diametro paralume 28 cm, diametro base 16 cm | lino, metallo, porta lampadina in acciaio inox | none |
    | specchio-orbita | Specchio tondo con bordo sottile in metallo. | diametro 100 cm | metallo, vetro, retro in truciolato | none |
    | portavaso-trama | Intreccio in rattan naturale con fondo impermeabile. | diametro esterno 34 cm, diametro interno 27 cm, altezza 33 cm | rattan naturale, fondo impermeabile | none |
    | vaso-duna | Ceramica smaltata a mano con finitura opaca. | altezza 30 cm, diametro pancia 22 cm, imboccatura 13 cm, base 11 cm | ceramica smaltata | bianco latte e arancione |
    | candela-vaniglia | Cera vegetale in vasetto di vetro riutilizzabile. | altezza 10 cm, diametro 8,5 cm, peso della cera 275 g | cera vegetale, vasetto in vetro | none |
    | cornice-atelier | Profilo in plastica con vetro antiriflesso. | 40 x 60 cm | plastica, vetro antiriflesso, retro in sughero, ganci in acciaio | none |

  # A product lists its gallery photos in order as JPEG URLs "/assets/product-images/<slug>-<n>.jpg", n from 1.
  # Le foto della galleria sono JPEG in /assets/product-images, numerate da 1.
  @id(CTLG-SRVC-6MKQSC) @functional @c4-container @wiki(entity-b137290f-5344-d1c4-33e8-00889978ecd0)
  Scenario Outline: Product gallery photos
    Given the catalogue is seeded
    When a client reads the product "<slug>"
    Then it lists <photos> image URLs in gallery order
    And the URLs are "/assets/product-images/<slug>-1.jpg", "/assets/product-images/<slug>-2.jpg" and so on, numbered from 1 up to <photos>
    Examples:
    | slug | photos |
    | lampada-lume | 4 |
    | specchio-orbita | 2 |
    | portavaso-trama | 3 |
    | vaso-duna | 3 |
    | candela-vaniglia | 3 |
    | cornice-atelier | 2 |

  # Reading a slug that does not exist answers not found and no data.
  # Uno slug che non esiste dà 'non trovato'.
  @id(CTLG-SRVC-7TNSEP) @functional @c4-container @wiki(entity-b137290f-5344-d1c4-33e8-00889978ecd0)
  Scenario: Unknown product slug
    Given the catalogue is seeded
    When a client reads the product "divano-che-non-esiste"
    Then the answer is not found
    And no product data is returned

  # Starting the service again leaves exactly six products.
  # Se riavvio il servizio i prodotti restano 6, non si raddoppiano.
  @id(CTLG-SRVC-8PVAFR) @functional @c4-container @wiki(entity-b137290f-5344-d1c4-33e8-00889978ecd0)
  Scenario: Seeding does not duplicate products
    Given the catalogue was already seeded
    When the Catalog service starts again
    Then the catalogue still holds exactly 6 products

  # The Catalog API exposes no operation that creates, changes or deletes products and needs no login.
  # Il catalogo si legge e basta: nessuna scrittura, nessun login.
  @id(CTLG-SRVC-6X8SRB) @non-functional @c4-container @wiki(entity-b137290f-5344-d1c4-33e8-00889978ecd0)
  Scenario: The catalogue is read-only and public
    Given any anonymous client
    When it calls the Catalog API
    Then it can only read products
    And no create, update or delete operation exists

  # Each product carries its badge, returned both in the list and in the single-product read.
  # Ogni prodotto ha il suo badge, sia nella lista sia nella lettura del singolo.
  @id(CTLG-SRVC-9ESTH5) @functional @c4-container @wiki(entity-b137290f-5344-d1c4-33e8-00889978ecd0)
  Scenario Outline: Product badges
    Given the catalogue is seeded
    When a client reads the product list and the product "<slug>"
    Then the product has the badge "<badge>" in both answers
    Examples:
    | slug | badge |
    | lampada-lume | Design |
    | specchio-orbita | Novità |
    | portavaso-trama | Artigianale |
    | vaso-duna | Naturale |
    | candela-vaniglia | Profumata |
    | cornice-atelier | Elegante |

  # The Catalog holds the price table of the custom frame and computes the price from size, profile and mat.
  # Il prezzo della cornice su misura lo calcola il Catalog dalla tabella: misura, profilo e passe-partout.
  @id(CTLG-SRVC-5NFRYK) @functional @c4-container @traces(PRSN-CRNC-TMM-040) @traces(PRSN-CRNC-TMM-050) @traces(PRSN-CRNC-TMM-060)
  Scenario Outline: The price of a custom frame is calculated from its options
    Given the catalogue is seeded
    When a client asks the price of a custom frame with size "<size>", profile "<profile>" and mat "<mat>"
    Then the Catalog answers <priceCents> cents, from its own price table: a base price per size, plus a supplement for the profile and a reduction for no mat
    Examples:
    | size | profile | mat | priceCents |
    | 13x18 | Classico | Bianco | 3090 |
    | 10x15 | Classico | Bianco | 2690 |
    | 50x70 | Contemporaneo | Rosso carminio | 9290 |
    | 13x18 | Classico | Nessuno | 2500 |
    | 13x18 | Contemporaneo | Nessuno | 2700 |

  # The custom frame never appears in the catalogue list, so the counts of Scopri stay 6 and 1.
  # La cornice su misura non è nell'elenco: si arriva solo dal configuratore, i conteggi restano 6 e 1.
  @id(CTLG-SRVC-6HRC86) @functional @c4-container @traces(CTLG-SRVC-43SHQF) @traces(CTLG-SRVC-8B5GES) @traces(CTLG-SRVC-5NFRYK)
  Scenario: The custom frame is not in the product list
    Given the catalogue is seeded and prices custom frames
    When a client reads the product list, without filters or with category "Cornici"
    Then it returns 6 products, or 1 for "Cornici", and none of them is the custom frame
    And the custom frame is reached only from the frame configurator
