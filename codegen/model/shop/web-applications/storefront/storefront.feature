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

  @id(PLTT-E-FONT-3AQKRP) @functional @c4-container @wiki(entity-c01292a7-a13a-2c8a-5335-9de968150c57)
  Scenario: Nel sito non c'è nessun verde
    Given il sito è in qualunque pagina e modalità
    When guardo i fogli di stile e i file JavaScript
    Then non ci sono tonalità di verde, tranne le opzioni del configuratore e le illustrazioni dei prodotti

  @id(PLTT-E-FONT-92CH3F) @functional @c4-container @wiki(entity-c01292a7-a13a-2c8a-5335-9de968150c57)
  Scenario: La palette è definita in un solo punto
    Given il sito usa i colori panna
    When guardo il foglio di stile
    Then panna, bordo del panna, panna in hover, testo su panna, pallino dei conteggi, bordo dei pulsanti e contorno del focus sono variabili definite in un solo punto

  @id(PLTT-E-FONT-73QEB8) @functional @c4-container @wiki(entity-c01292a7-a13a-2c8a-5335-9de968150c57)
  Scenario: Il panna è usato dove previsto
    Given sono sulla pagina iniziale
    When guardo barra superiore, logo, pulsante carrello, filtro categoria attivo e pulsante "Aggiunto"
    Then tutti usano il panna con il testo scuro su panna
    And i pallini dei conteggi hanno sfondo scuro e testo panna

  @id(PLTT-E-FONT-2JDECG) @functional @c4-container @wiki(entity-c01292a7-a13a-2c8a-5335-9de968150c57)
  Scenario: Il pulsante di acquisto è trasparente con bordo e "Aggiunto" è riconoscibile dal testo
    Given vedo un articolo nel catalogo
    When guardo il pulsante "Aggiungi" normale
    Then ha sfondo trasparente, bordo da 1,5 pixel e testo scuro
    And dopo averlo toccato diventa "Aggiunto", con sfondo panna e cambio di testo oltre che di colore

  @id(PLTT-E-FONT-8N7D2D) @functional @c4-container @wiki(entity-c01292a7-a13a-2c8a-5335-9de968150c57)
  Scenario: Il focus da tastiera ha un contorno scuro
    Given navigo con la tastiera
    When un controllo riceve il focus
    Then ha un contorno scuro di 2 pixel a 2 pixel di distanza

  @id(PLTT-E-FONT-3VRGUJ) @functional @c4-container @wiki(entity-c01292a7-a13a-2c8a-5335-9de968150c57)
  Scenario: Le opzioni del configuratore e le illustrazioni non cambiano colore
    Given sono nel configuratore della cornice
    When guardo i passe-partout, per esempio "Verde smeraldo"
    Then i loro colori sono quelli di prima, come le illustrazioni dei prodotti

  @id(PLTT-E-FONT-5C5H2A) @functional @c4-container @wiki(entity-c01292a7-a13a-2c8a-5335-9de968150c57)
  Scenario: Tutto il sito usa un solo font
    Given sono su una pagina del sito
    When guardo testi, campi, segnaposto, pulsanti ed etichette
    Then usano tutti lo stesso font, definito da una sola variabile, Cambria, Caladea, Georgia, serif

  @id(PLTT-E-FONT-7XFJRW) @functional @c4-container @wiki(entity-c01292a7-a13a-2c8a-5335-9de968150c57)
  Scenario: Il font ha solo due pesi
    Given sono su una pagina del sito
    When guardo i testi
    Then i testi sono a peso 400
    And titoli, nomi degli articoli, prezzi e pulsanti principali sono a peso 700, senza altri pesi

  @id(PLTT-E-FONT-6RQYMU) @functional @c4-container @wiki(entity-c01292a7-a13a-2c8a-5335-9de968150c57)
  Scenario: Si carica solo Caladea in due pesi
    Given la pagina si apre
    When il browser carica i font
    Then carica Caladea nei pesi 400 e 700 e nessun altro font
