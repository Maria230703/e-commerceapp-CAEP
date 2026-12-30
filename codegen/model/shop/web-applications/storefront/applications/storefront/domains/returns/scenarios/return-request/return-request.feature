# Stepped simulated return form; this feature covers the first step, "Trova l'ordine", and the hand-off to the second. Items, summary and confirmation are still in the older document resi-e-recesso.
# Il modulo di reso a passi: qui solo il primo passo, trovare l'ordine, e il passaggio al secondo.
@c4-id:13cba259-fb5d-4e8c-472e-cbf3bc4936db @c4-related(9d3405d9-6091-b14e-dc36-d3c2f62c5199) @c4-related(9cbb6e9f-309b-cdc3-20b7-ebbcba81d58e) @c4-related(fc0b5149-33e9-327d-bd03-2a411d121c99)
Feature: Richiedi un reso: step 1, find the order

  As a customer
  I want find my order with its number and the email used for the purchase
  So that I start a return on the right order, or I learn at once why it cannot be returned

  # The form opens at "Trova l'ordine": back button, one title, steps, the two labelled fields in a narrower column and the full-width "Cerca ordine" button.
  # Si apre su "Trova l'ordine": ritorno, titolo, passi, due campi con etichetta e "Cerca ordine" a tutta larghezza.
  @id(RTRN-RTRN-RQST-5TZWAX) @wiki(entity-13cba259-fb5d-4e8c-472e-cbf3bc4936db) @functional @c4-component @traces(LYT-HDR-AND-LYT-6CV63V) @traces(LYT-HDR-AND-LYT-9P8YU2)
  Scenario: Step 1 shows the title, the steps, the two fields and the search button
    Given I open the page "Richiedi un reso"
    When I look at the page
    Then I see a white rounded panel with the secondary (outlined) button "← Torna al catalogo" at the top
    And below it the single main title "Richiedi un reso"
    And below it the steps "Trova l'ordine → Scegli gli articoli → Riepilogo → Conferma"
    And below them the heading "Trova l'ordine" and the fields "Numero d'ordine" and "Email", each with its label above it, both empty
    And the fields and the button "Cerca ordine" share one column, narrower than the panel, with the button as wide as the fields in secondary (outlined) style

  # At step 1 only "Trova l'ordine" is bold and marked as the current step; the other three are muted and are not links.
  # Al passo 1 solo "Trova l'ordine" è in grassetto e segnato come corrente; gli altri sono spenti e senza link.
  @id(RTRN-RTRN-RQST-97GJWS) @wiki(entity-13cba259-fb5d-4e8c-472e-cbf3bc4936db) @functional @c4-component @traces(RESI-E-RCSS-4JZN3W) @traces(CHCK-PYMN-DTLS-9JRMPB)
  Scenario: The steps show the current step in bold and the others muted
    Given I am at the step "Trova l'ordine"
    When I look at the steps
    Then they are a list named "Passi del reso" for screen readers, with the four steps in order and an arrow between them
    And "Trova l'ordine" is bold and marked as the current step, not only by colour
    And "Scegli gli articoli", "Riepilogo" and "Conferma" are muted and are not links

  # Under the panel, after a thin line, the footer shows "Resi e recesso" and "Richiedi un reso", without the purpose sentence.
  # Sotto il pannello i due link dei resi, senza l'avviso sullo scopo.
  @id(RTRN-RTRN-RQST-7FR54D) @functional @c4-component @traces(LYT-HDR-AND-LYT-35G6TP) @traces(FVRT-OVRV-2TC9QW) @wiki(entity-13cba259-fb5d-4e8c-472e-cbf3bc4936db)
  Scenario: The footer of the request page shows both return links
    Given I am on the page "Richiedi un reso"
    When I look under the panel
    Then I see a thin line and below it the links "Resi e recesso" and "Richiedi un reso" centred
    And the purpose sentence of the home page is not shown
    And "Resi e recesso" opens the information page, and "Richiedi un reso" keeps me on step 1

  # "← Torna al catalogo" on step 1 opens the catalogue and nothing typed is kept.
  # Il ritorno porta al catalogo.
  @id(RTRN-RTRN-RQST-7PV4Z4) @functional @c4-component @traces(LYT-HDR-AND-LYT-6CV63V) @wiki(entity-13cba259-fb5d-4e8c-472e-cbf3bc4936db)
  Scenario: The back button returns to the catalogue
    Given I am at the step "Trova l'ordine"
    When I tap "← Torna al catalogo"
    Then I am on the catalogue page ("Scopri")

  # Searching with an empty field shows a message under that field, sends nothing and moves the focus to the first wrong field.
  # Cerco con un campo vuoto: messaggio sotto il campo, niente richiesta, focus sul primo errore.
  @id(RTRN-RTRN-RQST-5RU7EQ) @functional @c4-component @traces(RESI-E-RCSS-9V365F) @wiki(entity-13cba259-fb5d-4e8c-472e-cbf3bc4936db)
  Scenario Outline: Empty fields are refused before any search
    Given I am at the step "Trova l'ordine" and the field <field> is empty or only spaces
    When I tap "Cerca ordine"
    Then I read "<message>" under that field
    And no search is sent to the server
    And the field is marked invalid and linked to its message, which is announced to screen readers as an alert
    And the focus goes to the first field with an error
    Examples:
    | field | message |
    | Numero d'ordine | Inserisci il numero d'ordine. |
    | Email | Inserisci l'email. |

  # An email without a valid shape shows "Inserisci un'email valida." and sends nothing.
  # Email scritta male: messaggio e niente ricerca.
  @id(RTRN-RTRN-RQST-7TRPUE) @functional @c4-component @traces(RESI-E-RCSS-9V365F) @wiki(entity-13cba259-fb5d-4e8c-472e-cbf3bc4936db)
  Scenario: A malformed email is refused before any search
    Given I am at the step "Trova l'ordine" and I typed "mario.rossi" in "Email"
    When I tap "Cerca ordine"
    Then I read "Inserisci un'email valida." under the field "Email"
    And no search is sent to the server
    And the focus goes to the field "Email"

  # A valid search sends number and email, trimmed, in a POST body; while it runs the button is disabled and reads "Ricerca in corso…".
  # Ricerca valida: dati ripuliti nel corpo di una POST; intanto il pulsante è spento e dice "Ricerca in corso…".
  @id(RTRN-RTRN-RQST-6GUDEJ) @wiki(entity-13cba259-fb5d-4e8c-472e-cbf3bc4936db) @functional @c4-component @traces(ORDR-RTRN-LKP-4K6BBP)
  Scenario: The search goes out once and the button shows it is working
    Given I typed an order number and an email, with spaces around them
    When I tap "Cerca ordine"
    Then the number and the email, without the surrounding spaces, are sent to the server in a POST request body, never in the address
    And until the server answers the button reads "Ricerca in corso…", is disabled and the form is marked as busy
    And tapping the button again meanwhile sends nothing more

  # When the order is found and can be returned I read its number and status and a "Continua" button takes me to "Scegli gli articoli".
  # Ordine trovato e rendibile: vedo numero e stato e "Continua" porta al passo 2.
  @id(RTRN-RTRN-RQST-6UYDME) @wiki(entity-13cba259-fb5d-4e8c-472e-cbf3bc4936db) @functional @c4-component @traces(RESI-E-RCSS-72DMB3)
  Scenario: An order found for a return shows its status and lets me continue
    Given I typed the order number and the email, the email perhaps in capitals or with spaces around it, and the server found my order and a return can be requested
    When I tap "Cerca ordine" and the answer arrives
    Then the number and the email travel in the body of a POST request and never in the address
    And the email counts also when written in capitals or with spaces around it
    And I read "Ordine N° <number> · Stato: <status>" with the current status, announced to screen readers as a status
    And I see the button "Continua" and no error
    And tapping "Continua" opens the step "Scegli gli articoli", where "Scegli gli articoli" becomes the current step
    And the found order is kept for the next steps

  # If no order matches I read "Non troviamo un ordine con questi dati." without learning which of the two is wrong; the fields keep what I typed.
  # Nessuna corrispondenza: messaggio generico, non si capisce quale dato è sbagliato; i campi restano compilati.
  @id(RTRN-RTRN-RQST-4BW6SC) @wiki(entity-13cba259-fb5d-4e8c-472e-cbf3bc4936db) @functional @c4-component @traces(ORDR-RTRN-LKP-94TQNC)
  Scenario: A wrong number or email gives one generic message
    Given I typed an order number and an email that do not belong to the same order
    When I tap "Cerca ordine"
    Then I read "Non troviamo un ordine con questi dati." once, under the two fields, without knowing which of the two is wrong
    And both fields are marked invalid and linked to that message, announced as an alert
    And the focus goes to the field "Numero d'ordine" and both fields keep what I typed
    And I see no status line and no "Continua" button

  # Found but expired or awaiting payment: I read the status line and the reason, and there is no "Continua".
  # Trovato ma scaduto o non pagato: vedo lo stato e il motivo, niente "Continua".
  @id(RTRN-RTRN-RQST-42NKA3) @functional @c4-component @traces(SRVR-NGZ-ORDN-E-RESI-6QV4E2) @traces(SRVR-NGZ-ORDN-E-RESI-599GUW) @wiki(entity-13cba259-fb5d-4e8c-472e-cbf3bc4936db)
  Scenario Outline: An order that cannot be returned says why and stops here
    Given the server found my order <number> with status <status> and answered that a return cannot be requested because <reason>
    When the answer arrives
    Then I read "Ordine N° <number> · Stato: <status>"
    And I read "<message>" under the fields, announced to screen readers as an alert
    And I do not see the button "Continua"
    Examples:
    | number | status | reason | message |
    | ORD-20261101-AB12CD34 | Confermato | the 14 days from the order date have passed | Il termine di 14 giorni per il reso è scaduto. |
    | ORD-20261208-EF56GH78 | In attesa di pagamento | the order is awaiting payment | Questo ordine non risulta ancora pagato: non è possibile richiedere un reso. |

  # If the server cannot be reached or fails, I read "Non è stato possibile contattare il server. Riprova.", keep what I typed and can search again.
  # Server non raggiungibile o in errore: messaggio, dati intatti, posso riprovare.
  @id(RTRN-RTRN-RQST-7NJWSG) @functional @c4-component @wiki(entity-13cba259-fb5d-4e8c-472e-cbf3bc4936db)
  Scenario: A server error can be retried
    Given I typed a valid order number and email
    When the server cannot be reached or answers with a server error
    Then I read "Non è stato possibile contattare il server. Riprova." under the fields, announced as an alert
    And both fields keep what I typed and the button "Cerca ordine" is enabled again
    And tapping "Cerca ordine" again sends the search again

  # Labels tied to the fields, Enter submits, every control at least 44 pixels with a visible focus, the right input types.
  # Etichette legate ai campi, Invio invia, controlli da 44 pixel con focus visibile.
  @id(RTRN-RTRN-RQST-5W3PGH) @non-functional @c4-component @traces(LYT-HDR-AND-LYT-7YBETJ) @wiki(entity-13cba259-fb5d-4e8c-472e-cbf3bc4936db)
  Scenario: The form works with a keyboard and a screen reader
    Given I am at the step "Trova l'ordine"
    When I use a keyboard or a screen reader
    Then "Numero d'ordine" and "Email" are labelled by their visible label, and the email field asks for an email keyboard and offers autocomplete
    And pressing Enter in either field does the same as tapping "Cerca ordine"
    And the fields, "Cerca ordine", "← Torna al catalogo" and the footer links have a touch area of at least 44 pixels high and wide and a visible focus
    And the focus order follows the visual order and an error message is never shown only in red

  # Title, steps, labels, buttons and every message of step 1 follow the site language, also when the language changes with a message on screen.
  # Tutti i testi del passo 1 seguono la lingua, anche con un messaggio già visibile.
  @id(RTRN-RTRN-RQST-6UE26V) @functional @c4-component @traces(LNGG-STT-8DN3DY) @wiki(entity-13cba259-fb5d-4e8c-472e-cbf3bc4936db)
  Scenario Outline: Every text of step 1 is translated
    Given the site is in English or Spanish
    When I open step 1 or change the language while a message is shown
    Then "<italian>" reads "<english>" in English and "<spanish>" in Spanish
    And what I typed in the fields is kept
    Examples:
    | italian | english | spanish |
    | Richiedi un reso | Request a return | Solicitar una devolución |
    | Passi del reso | Return steps | Pasos de la devolución |
    | Trova l'ordine | Find your order | Encuentra el pedido |
    | Scegli gli articoli | Choose the items | Elige los artículos |
    | Riepilogo | Summary | Resumen |
    | Numero d'ordine | Order number | Número de pedido |
    | Email | Email | Correo electrónico |
    | Cerca ordine | Find order | Buscar pedido |
    | Ricerca in corso… | Searching… | Buscando… |
    | Continua | Continue | Continuar |
    | Inserisci il numero d'ordine. | Enter the order number. | Introduce el número de pedido. |
    | Inserisci l'email. | Enter the email. | Introduce el correo electrónico. |
    | Inserisci un'email valida. | Enter a valid email. | Introduce un correo electrónico válido. |
    | Non troviamo un ordine con questi dati. | We can't find an order with these details. | No encontramos un pedido con estos datos. |
    | Il termine di 14 giorni per il reso è scaduto. | The 14-day return period has expired. | El plazo de 14 días para la devolución ha vencido. |
    | Questo ordine non risulta ancora pagato: non è possibile richiedere un reso. | This order is not yet paid: a return cannot be requested. | Este pedido aún no figura como pagado: no se puede solicitar una devolución. |
    | Non è stato possibile contattare il server. Riprova. | The server could not be reached. Try again. | No se ha podido contactar con el servidor. Inténtalo de nuevo. |

  @id(RESI-E-RCSS-4JZN3W) @functional @c4-component @wiki(entity-3cefbedd-3090-8275-b84d-9096dd792b31)
  Scenario: L'indicatore dei passi dice a che punto sono e il focus segue
    Given sono nel modulo di reso
    When cambio passo
    Then l'indicatore mostra il passo corrente in grassetto con aria-current="step"
    And il focus va al titolo del nuovo passo
