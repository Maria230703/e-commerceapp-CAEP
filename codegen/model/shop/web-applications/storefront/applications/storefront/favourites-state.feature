# The Favourites application service keeps the favourite product slugs in browser local storage and shares them across pages.
# I preferiti stanno nel browser e restano dopo il ricarico.
# Source: features/preferiti.feature, model-extra/preferiti-e-carrello.feature (PRFR-E-CRRL-62BSED).
@c4-id:225696a6-0d35-f323-56b2-7024da37c3ad
Feature: Favourites state in the browser

  As a customer
  I want save products I like and find them again
  So that I can return to them later, even after reloading

  # Toggling a product that is not a favourite makes it one, from the catalogue or from the product page.
  # Tocco il cuore: l'articolo va nei preferiti.
  @id(FVRT-STT-84FR7Y) @functional @c4-component
  Scenario: Add a product to favourites
    Given I have no favourites
    When I tap the heart of "Vaso Duna" on the Scopri page or on its product page
    Then "Vaso Duna" is a favourite
    And its heart is active, pitch black without a tick

  # Tapping the heart of a favourite removes it.
  # Tocco di nuovo il cuore: sparisce dai preferiti.
  @id(FVRT-STT-6CYGXU) @functional @c4-component
  Scenario: Remove a product from favourites
    Given "Vaso Duna" is a favourite
    When I tap the heart of "Vaso Duna" again
    Then the heart is no longer active
    And "Vaso Duna" is not in the favourites

  # The favourites are written to local storage and read back when the page loads.
  # Ricarico la pagina e i preferiti ci sono ancora.
  @id(FVRT-STT-7FP4XZ) @functional @c4-component
  Scenario: Favourites survive a reload
    Given "Vaso Duna" is a favourite
    When I reload the page
    Then the heart of "Vaso Duna" is still active

  # Heart and "Salva nei preferiti" change the same list and the header badge updates at once, announced to screen readers.
  # Cuore e 'Salva nei preferiti' toccano la stessa lista; il pallino si aggiorna subito.
  @id(FVRT-STT-327QSG) @functional @c4-component
  Scenario: The header count follows favourites immediately
    Given I am on any page
    When I tap the heart of a product or "Salva nei preferiti" on a cart line
    Then the favourites change in the same way
    And the count in the header changes immediately
    And the change is announced to screen readers
    And the buttons have complete labels, for example "Aggiungi Vaso Duna al carrello"

  # If the stored value cannot be read the favourites start empty and the page still works.
  # Se i dati salvati sono rovinati si riparte da zero senza errori.
  @id(FVRT-STT-6Y78PQ) @non-functional @c4-component
  Scenario: Unreadable stored favourites are ignored
    Given the stored favourites are not valid
    When the page loads
    Then I have no favourites
    And the page works normally
