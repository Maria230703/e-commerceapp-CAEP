# The simulated returns rules page of the shop, with the way to the return form.
# La pagina con le regole dei resi (simulati) e il pulsante per richiedere il reso.
@c4-id:f26cdd57-7702-27f0-4bbe-84be19eb550b @c4-related(9d3405d9-6091-b14e-dc36-d3c2f62c5199) @c4-related(9cbb6e9f-309b-cdc3-20b7-ebbcba81d58e)
Feature: Resi e recesso: information page

  As a customer
  I want read how returns and withdrawal work and reach the return form
  So that I buy knowing the 14-day term, the free return and what cannot be returned

  # The Resi e recesso page is a white rounded panel with the back button, the single title, the five rule sections in order and the prototype notice last.
  # Pannello bianco come le altre pagine: ritorno, titolo, le cinque sezioni e in fondo l'avviso del prototipo.
  @id(RTRN-INFO-4P66VA) @functional @c4-component @traces(LYT-HDR-AND-LYT-6CV63V) @traces(LYT-HDR-AND-LYT-9P8YU2) @wiki(entity-f26cdd57-7702-27f0-4bbe-84be19eb550b)
  Scenario: The page has a panel, one back button, one title and five sections
    Given I am on the page "Resi e recesso"
    When I look at the page
    Then I see a white rounded panel like the other pages of the site
    And at the top of the panel I see one back button in secondary (outlined) style, "← Torna al catalogo"
    And below it I see the single main title "Resi e recesso"
    And below it I see the sections, each with its own heading, in this order: "Termine per il reso", "Come richiedere il reso", "Cornici personalizzate", "Spese di restituzione", "Rimborso"
    And the notice "Prototipo di tirocinio: nessun reso reale" closes the panel in a beige box, marked as a note

  # "← Torna al catalogo" on the returns page opens the catalogue.
  # Il pulsante di ritorno porta al catalogo.
  @id(RTRN-INFO-9Z5N9X) @functional @c4-component @traces(LYT-HDR-AND-LYT-6CV63V) @wiki(entity-f26cdd57-7702-27f0-4bbe-84be19eb550b)
  Scenario: The back button returns to the catalogue
    Given I am on the page "Resi e recesso"
    When I tap "← Torna al catalogo"
    Then I am on the catalogue page ("Scopri")

  # The "Richiedi un reso" button under "Come richiedere il reso" opens the return form at its first step.
  # Il pulsante sotto "Come richiedere il reso" apre il modulo, al primo passo.
  @id(RTRN-INFO-8V5PAB) @functional @c4-component @traces(RESI-E-RCSS-2EQ783) @wiki(entity-f26cdd57-7702-27f0-4bbe-84be19eb550b)
  Scenario: The Richiedi un reso button opens the return form
    Given I am on the page "Resi e recesso"
    When I look at the section "Come richiedere il reso"
    Then below its paragraph I see "Richiedi un reso" in secondary (outlined) style
    And tapping it opens the page "Richiedi un reso" at the step "Trova l'ordine"

  # Under the panel the footer shows only "Resi e recesso": the request link is already in the page, and the purpose sentence is not shown.
  # In fondo solo il link "Resi e recesso": quello per richiedere il reso è già nella pagina.
  @id(RTRN-INFO-9E45R4) @functional @c4-component @traces(RESI-E-RCSS-4N49KU) @traces(LYT-HDR-AND-LYT-35G6TP) @wiki(entity-f26cdd57-7702-27f0-4bbe-84be19eb550b)
  Scenario: The footer of the page shows the Resi e recesso link
    Given I am on the page "Resi e recesso"
    When I look under the panel
    Then I see a thin line and below it the link "Resi e recesso"
    And the link "Richiedi un reso" is not in the footer, because the page already has its button
    And the purpose sentence of the home page is not shown

  # One h1, h2 sections in order, real buttons or links of at least 44 pixels, and the notice announced as a note.
  # Un solo h1, sezioni con h2, pulsanti veri da 44 pixel, avviso come nota.
  @id(RTRN-INFO-3XUEWW) @non-functional @c4-component @traces(LYT-HDR-AND-LYT-7YBETJ) @wiki(entity-f26cdd57-7702-27f0-4bbe-84be19eb550b)
  Scenario: The page is readable with a keyboard and a screen reader
    Given I am on the page "Resi e recesso"
    When I use a keyboard or a screen reader
    Then the page has exactly one level 1 heading and each section has a level 2 heading
    And "← Torna al catalogo" and "Richiedi un reso" are real buttons or links with their text as name
    And each of them has a touch area of at least 44 pixels high and wide and a visible focus
    And the prototype notice is exposed as a note

  # Headings, paragraphs, button and notice of the page follow the site language (Italian, English, Spanish).
  # Tutti i testi della pagina seguono la lingua scelta.
  @id(RTRN-INFO-6535FB) @functional @c4-component @traces(LNGG-STT-8DN3DY) @wiki(entity-f26cdd57-7702-27f0-4bbe-84be19eb550b)
  Scenario Outline: Every text of the page is translated
    Given the site is in English or Spanish
    When I open the page "Resi e recesso"
    Then "<italian>" reads "<english>" in English and "<spanish>" in Spanish
    And no fixed text of the page stays in Italian
    Examples:
    | italian | english | spanish |
    | Resi e recesso | Returns and withdrawal | Devoluciones y desistimiento |
    | Termine per il reso | Return period | Plazo de devolución |
    | Puoi richiedere il reso entro 14 giorni dalla data dell'ordine confermato. | You can request a return within 14 days of the confirmed order date. | Puedes solicitar la devolución en un plazo de 14 días desde la fecha del pedido confirmado. |
    | Nel prototipo la consegna è simulata, mentre per legge il termine conta dalla consegna. | In this prototype delivery is simulated, while by law the period runs from delivery. | En este prototipo la entrega es simulada, mientras que por ley el plazo cuenta desde la entrega. |
    | Come richiedere il reso | How to request a return | Cómo solicitar la devolución |
    | Compila il modulo con il numero d'ordine e l'email usata per l'acquisto, scegli gli articoli e il motivo, poi conferma. | Fill in the form with your order number and the email used for the purchase, choose the items and the reason, then confirm. | Rellena el formulario con el número de pedido y el correo electrónico usado en la compra, elige los artículos y el motivo y confirma. |
    | Richiedi un reso | Request a return | Solicitar una devolución |
    | Cornici personalizzate | Custom frames | Marcos personalizados |
    | Le cornici personalizzate non possono essere rese perché realizzate su misura (art. 59 del Codice del consumo). | Custom frames cannot be returned because they are made to measure (art. 59 of the Italian Consumer Code). | Los marcos personalizados no se pueden devolver porque se fabrican a medida (art. 59 del Código del Consumo italiano). |
    | Spese di restituzione | Return costs | Gastos de devolución |
    | Le spese di restituzione sono a carico del negozio: riceverai un'etichetta di reso gratuita (simulata). | Return costs are paid by the shop: you will get a free return label (simulated). | Los gastos de devolución corren a cargo de la tienda: recibirás una etiqueta de devolución gratuita (simulada). |
    | Rimborso | Refund | Reembolso |
    | Il rimborso avviene entro 14 giorni dalla comunicazione del reso (simulato). | The refund is made within 14 days of the return notice (simulated). | El reembolso se realiza en un plazo de 14 días desde la comunicación de la devolución (simulado). |
    | Prototipo di tirocinio: nessun reso reale | Internship prototype: no real returns | Prototipo de prácticas: ninguna devolución real |
