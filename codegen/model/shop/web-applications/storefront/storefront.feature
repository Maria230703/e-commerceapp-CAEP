# Cross-cutting rules of the storefront: custom layout instead of the CAEP shell, public access, Italian UI.
# Regole generali della vetrina: layout nostro, nessun login, interfaccia in italiano.
# Source: user decisions for the re-engineering; mockup/*.png.
@c4-id:08187148-a2fc-d37f-f2ea-005c29b1865d @c4-related(5b4fd28e-bd71-0b5a-c16e-81b3eca978ee) @c4-related(eae309a5-28b6-9daf-c534-25d2b91bfa0d) @c4-related(d94119ed-6b18-cd9c-8978-37ae43f12a59) @c4-related(13d4d975-d0bd-b603-0054-235caf4c61f0)
Feature: Storefront web application

  As a customer
  I want use the shop in the browser with its own look
  So that the pages look like the E SHOP design and need no login

  # The app starts on the Scopri page inside the custom E SHOP layout; none of the CAEP shell navigation is shown.
  # Si apre su Scopri con il nostro layout, senza la shell di CAEP.
  @id(STRF-2J88RH) @functional @c4-container @wiki(entity-08187148-a2fc-d37f-f2ea-005c29b1865d)
  Scenario: The storefront opens on Scopri with its own layout
    Given I open the storefront address
    When the first page loads
    Then I see the Scopri page inside the E SHOP layout with top bar and header
    And no CAEP shell menu or navigation is shown

  # Browsing, cart, favourites and checkout need no login.
  # Nessun login per comprare.
  @id(STRF-5NFH47) @non-functional @c4-container @wiki(entity-08187148-a2fc-d37f-f2ea-005c29b1865d)
  Scenario: The storefront is public
    Given I am an anonymous visitor
    When I browse, fill the cart and pay
    Then I am never asked to log in

  # UI texts follow the chosen language (Italian by default) and amounts stay in euro, Italian format; the details are in the Language service requirements.
  # Testi nella lingua scelta (italiano di default), importi sempre in euro.
  @id(STRF-38EZAM) @non-functional @c4-container @wiki(entity-08187148-a2fc-d37f-f2ea-005c29b1865d)
  Scenario: Texts follow the chosen language and amounts are in euro
    Given I use the storefront
    When I read any label, message or amount on a built page
    Then it is in the language I chose among Italian, English and Spanish, Italian being the default
    And amounts are always in euro in the Italian format, whatever the language
