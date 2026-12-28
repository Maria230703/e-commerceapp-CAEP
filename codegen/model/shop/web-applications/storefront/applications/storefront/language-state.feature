# The Language service: current language, persistence in the browser, html lang and the translation of every built text. Pages not built yet (Preferiti, Pagamento, order confirmation, Resi e recesso) are out of scope of this release.
# Il servizio lingua: lingua attuale, memoria nel browser e traduzione di tutti i testi già costruiti; le pagine non ancora fatte restano fuori.
@c4-id:67c9b951-d9c6-5f33-8af0-7a2ebcad70ad
Feature: Site language in the browser

  As a customer
  I want have the whole shop in Italian, English or Spanish and keep my choice
  So that I read every text in the language I understand, on every visit

  # With no stored choice the site is in Italian.
  # Prima volta: italiano.
  @id(LNGG-STT-2S5G8U) @functional @c4-component
  Scenario: The site starts in Italian
    Given nothing is stored for the language
    When I open the site
    Then the site is in Italian, the button shows "ITA" and the html lang is "it"

  # The choice lives in local storage under "e-commerce-language" (ita, eng, esp) and survives reloads and page changes.
  # La lingua scelta resta dopo il ricaricamento, nella chiave e-commerce-language.
  @id(LNGG-STT-7KKDCJ) @functional @c4-component
  Scenario: The chosen language is remembered
    Given I chose "Spagnolo"
    When I reload the page or open the cart or a product page
    Then the site stays in Spanish and the button shows "ESP"
    And the choice is stored in the browser local storage under the key "e-commerce-language" with the value "ita", "eng" or "esp"

  # A wrong value or blocked storage falls back to Italian without errors; choosing still works for the visit.
  # Valore sbagliato o memoria bloccata: italiano, senza errori.
  @id(LNGG-STT-597NRA) @functional @c4-component
  Scenario: An unreadable stored language is ignored
    Given the stored language is not "ita", "eng" or "esp", or the browser storage is not available
    When the page loads and when I choose a language
    Then the site is in Italian when nothing valid can be read
    And the page works normally and the language still changes for the visit

  # The html lang is it, en or es with the language, and the tab title is translated too.
  # Il lang della pagina e il titolo della scheda seguono la lingua.
  @id(LNGG-STT-9W3XHW) @functional @c4-component
  Scenario Outline: The page language and the title follow the site language
    Given the site is in <language>
    When I look at the html element and the browser tab title
    Then the html lang is "<lang>"
    And the tab title is translated into the same language
    Examples:
    | language | lang |
    | Italian | it |
    | English | en |
    | Spanish | es |

  # Every fixed text of the built pages, including attributes read by screen readers, follows the chosen language.
  # Tutti i testi fissi delle pagine fatte si traducono, anche quelli per lo screen reader.
  @id(LNGG-STT-8DN3DY) @functional @c4-component
  Scenario Outline: Every text of the built pages is translated
    Given the site is in English or Spanish
    When I open any page of the site: Scopri, the product page, the cart, Preferiti, the payment page, the order outcome, the frame configurator, Resi e recesso or Richiedi un reso
    Then no fixed word or sentence of header, top bar message and tooltip, scene, Scopri, product cards, cart, product page, Preferiti, payment, order outcome, frame configurator, returns pages, footer and notices stays in Italian
    And this includes placeholders, screen reader names (aria-label), image descriptions (alt) and title attributes
    And for example "<italian>" reads "<english>" in English and "<spanish>" in Spanish
    Examples:
    | italian | english | spanish |
    | Torna al catalogo | Back to catalog | Volver al catálogo |
    | Aggiungi | Add | Añadir |
    | Aggiunto | Added | Añadido |
    | Descrizione | Description | Descripción |
    | Provenienza | Origin | Procedencia |
    | Reso gratuito entro 14 giorni | Free returns within 14 days | Devolución gratuita en 14 días |
    | Primo acquisto: -10% con | First purchase: -10% with | Primera compra: -10% con |
    | Copia codice | Copy code | Copiar código |
    | Compra il look | Shop the look | Compra el look |
    | Passa alla modalità notte | Switch to night mode | Cambiar al modo noche |

  # Product names, the code and amounts never change; descriptions and information values are translated by a client dictionary keyed by the Italian text the Catalog sends.
  # Nomi, codice e importi restano uguali; descrizioni e valori si traducono con un dizionario nel client.
  @id(LNGG-STT-4GTG63) @functional @c4-component
  Scenario Outline: Names, codes and amounts do not change; descriptions do
    Given the site is in English or Spanish
    When I see a product, for example "Candela Vaniglia"
    Then the product name, the coupon code "FirstPurchase", "Made in Italy", numbers and amounts such as "22,00 €" stay unchanged
    And the description, materials, dimensions and colour that the Catalog sends in Italian are translated by a client dictionary keyed by the Italian text, not by the slug and not by the Catalog
    And "<italian>" reads "<english>" in English and "<spanish>" in Spanish
    Examples:
    | italian | english | spanish |
    | Cera vegetale in vasetto di vetro riutilizzabile. | Vegetable wax in a reusable glass jar. | Cera vegetal en un tarro de vidrio reutilizable. |
    | Paralume in lino e base in metallo. Luce calda e diffusa. | Linen lampshade and metal base. Warm, diffused light. | Pantalla de lino y base de metal. Luz cálida y difusa. |
    | bianco latte e arancione | milk white and orange | blanco leche y naranja |

  # Unknown text is shown as received instead of failing; nothing is translated by the Catalog.
  # Un testo che non conosciamo resta in italiano, senza rompere nulla.
  @id(LNGG-STT-3QZFSC) @functional @c4-component
  Scenario: A text without a translation stays in Italian
    Given the site is in English or Spanish
    When a text arrives that the dictionary does not know, for example a new description from the Catalog
    Then that text is shown as received, in Italian, and nothing breaks

  # Switching changes the page in place and also texts that show up later.
  # Cambio lingua al volo, senza ricaricare e senza perdere nulla.
  @id(LNGG-STT-84QFZY) @functional @c4-component
  Scenario: The switch is immediate and covers what appears later
    Given I am on the cart or a product page
    When I choose another language
    Then the texts already on the page change at once, without reloading and without losing the cart, the favourites, the chosen category or the photo shown
    And texts that appear afterwards, such as a product loaded later or a cart line added, appear in the chosen language

  # This release translates the built pages only; the favourites, payment and returns pages will be covered when they exist.
  # Preferiti, pagamento e resi non sono ancora tradotti: li faremo con le loro pagine.
  @id(LNGG-STT-9JBSY7) @functional @c4-component
  Scenario: Pages not built yet are out of scope for this release
    Given the site is in English or Spanish
    When I reach a page that is not built yet: Preferiti, payment, order outcome or the returns pages
    Then its texts are not part of this requirement and may stay in Italian until the page is built
    And the header, the footer and the buttons shown on those pages are still translated
