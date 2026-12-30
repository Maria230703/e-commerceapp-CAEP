# The photo gallery of the product page: main photo, round arrows and thumbnails, photos read from the Catalog.
# La galleria della scheda: foto grande, frecce tonde e miniature.
@c4-id:6a7e2a8e-1588-056c-8ca7-4a2943913f8c @c4-related(7fc46fb7-9952-0257-efac-d28eb6ee69c4)
Feature: Product page gallery

  As a customer
  I want look at a product's photos with arrows and thumbnails
  So that I can judge the product before deciding to buy it

  # From photo 1 the left arrow goes to the last photo, mirroring the right arrow's wrap.
  # Dalla prima foto, freccia a sinistra: si va all'ultima.
  @id(CTLG-PRDC-DTL-PRDC-GLLR-3TS3YU) @functional @c4-component
  Scenario Outline: Previous from the first photo wraps to the last
    Given I am looking at photo 1 of "<name>"
    When I tap the left arrow
    Then I see photo <last> of <last>
    Examples:
    | name | last |
    | Lampada Lume | 4 |
    | Specchio Orbita | 2 |
    | Candela Vaniglia | 3 |

  # The first photo is shown with arrows and one thumbnail per photo: 4 for Lampada Lume, 2 for Specchio Orbita and Cornice Atelier, 3 for the others.
  # Si apre sulla foto 1, con frecce e le miniature di tutte le foto.
  @id(CTLG-PRDC-DTL-4ABQNA) @functional @c4-component
  Scenario Outline: The gallery opens on the first photo
    Given I am on the page of "<name>"
    When I look at the gallery
    Then I see photo 1
    And I see the navigation arrows and <photos> thumbnails
    And I can read the product description, in the row "Descrizione:" of the product information
    Examples:
    | name | photos |
    | Lampada Lume | 4 |
    | Specchio Orbita | 2 |
    | Portavaso Trama | 3 |
    | Vaso Duna | 3 |
    | Candela Vaniglia | 3 |
    | Cornice Atelier | 2 |

  # The right arrow moves forward one photo.
  # Freccia a destra: foto successiva.
  @id(CTLG-PRDC-DTL-6ARR7K) @functional @c4-component
  Scenario Outline: Next photo
    Given I am looking at photo <from> of "<name>"
    When I tap the right arrow
    Then the carousel slides forward
    And photo <to> is shown
    Examples:
    | name | from | to |
    | Lampada Lume | 1 | 2 |
    | Specchio Orbita | 1 | 2 |
    | Portavaso Trama | 1 | 2 |
    | Vaso Duna | 1 | 2 |
    | Candela Vaniglia | 1 | 2 |
    | Cornice Atelier | 1 | 2 |
    | Lampada Lume | 2 | 3 |
    | Portavaso Trama | 2 | 3 |
    | Vaso Duna | 2 | 3 |
    | Candela Vaniglia | 2 | 3 |

  # From the last photo the right arrow returns to photo 1 and keeps the order.
  # Dopo l'ultima si riparte dalla prima.
  @id(CTLG-PRDC-DTL-7Q8ZWM) @functional @c4-component
  Scenario Outline: Wrap to the first photo after the last
    Given I am looking at photo <last> of <last> of "<name>"
    When I tap the right arrow
    Then I see photo 1 of <last>
    And the sliding goes on in the established order
    Examples:
    | name | last |
    | Lampada Lume | 4 |
    | Specchio Orbita | 2 |
    | Portavaso Trama | 3 |
    | Vaso Duna | 3 |
    | Candela Vaniglia | 3 |
    | Cornice Atelier | 2 |

  # The left arrow moves back one photo.
  # Freccia a sinistra: foto precedente.
  @id(CTLG-PRDC-DTL-9RHQCA) @functional @c4-component
  Scenario Outline: Previous photo
    Given I am looking at photo 2 of "<name>"
    When I tap the left arrow
    Then the carousel slides backwards
    And photo 1 is shown
    Examples:
    | name |
    | Lampada Lume |
    | Specchio Orbita |
    | Portavaso Trama |
    | Vaso Duna |
    | Candela Vaniglia |
    | Cornice Atelier |

  # Tapping a thumbnail shows that photo in the main frame; the selected thumbnail is framed by a light border, as in the prototype.
  # Tocco una miniatura e la foto va nel riquadro grande; quella scelta ha la cornice chiara.
  @id(CTLG-PRDC-DTL-48FXTE) @functional @c4-component
  Scenario: Pick a photo from the thumbnails
    Given I am looking at photo 2 of "Lampada Lume"
    When I tap the thumbnail of photo 1
    Then photo 1 appears in the main frame replacing photo 2
    And the thumbnail of photo 1 is the selected one, framed by a visible light border, and the other thumbnails have no frame
    And the selected thumbnail also shows through aria-pressed that it is selected

  # Arrows are black, each inside a cream circle at 50 percent transparency, and are real buttons with an accessible name.
  # Frecce nere in cerchi panna al 50%, con un nome per chi non vede.
  @id(CTLG-PRDC-DTL-8DNBUA) @non-functional @c4-component
  Scenario: Arrows are black in cream circles
    Given I am looking at a photo of any product
    When I look at the navigation arrows
    Then the arrows are black
    And each arrow is inside a cream circle with 50 percent transparency
    And each arrow is a button with an accessible name
