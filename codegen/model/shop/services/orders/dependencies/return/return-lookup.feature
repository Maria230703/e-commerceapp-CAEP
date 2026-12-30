# The Orders lookup behind step 1 of the return form: POST in, a small ReturnLookup out. Creating the return itself is not covered here.
# La ricerca dell'ordine dietro il passo 1: solo la verifica, il reso vero e proprio non è qui.
@c4-id:a3a32dfe-1b53-befe-bebe-e309a58adc07 @c4-related(fc0b5149-33e9-327d-bd03-2a411d121c99) @c4-related(42843cd2-9eb4-4d4d-339f-d3c289831063)
Feature: Order lookup for a return

  As a storefront
  I want find an order by number and email and learn whether a return can be requested
  So that the return form shows only what it needs, and nobody can probe orders or read personal data

  # A found order answers with its number, status, whether a return can be requested and, if not, the reason; never address, name, phone or email.
  # Risposta minima: numero, stato, rendibile sì/no e motivo; nessun dato personale.
  @id(ORDR-RTRN-LKP-33MYFQ) @wiki(entity-a3a32dfe-1b53-befe-bebe-e309a58adc07) @functional @c4-component @traces(ORDR-RTRN-LKP-94TQNC)
  Scenario: The answer holds only what the form needs
    Given an order that matches the number and the email
    When the lookup answers
    Then the answer holds the order number, its status, whether a return can be requested and, when not, the reason "expired" or "unpaid"
    And it holds no shipping address, name, phone number or email

  # A bank-transfer order still awaiting payment is not eligible with the reason "unpaid", which wins over "expired".
  # Ordine in attesa di pagamento: non rendibile, motivo "unpaid", anche se è scaduto.
  @id(ORDR-RTRN-LKP-33GRBG) @functional @c4-component @traces(SRVR-NGZ-ORDN-E-RESI-599GUW) @traces(SRVR-NGZ-ORDN-E-RESI-6QV4E2) @wiki(entity-a3a32dfe-1b53-befe-bebe-e309a58adc07)
  Scenario Outline: An order awaiting payment cannot be returned, even beyond the term
    Given an order with status awaiting payment, placed <age> days ago
    When the lookup answers
    Then a return cannot be requested and the reason is "unpaid"
    Examples:
    | age |
    | 3 |
    | 30 |

  # The lookup accepts POST only, never the address; a missing or non-text field gets the same generic error as a wrong pair; oversized or malformed bodies are rejected.
  # Solo POST col corpo; campo mancante o non testo: stesso errore generico; corpo enorme o rotto: rifiutato.
  @id(ORDR-RTRN-LKP-4K6BBP) @wiki(entity-a3a32dfe-1b53-befe-bebe-e309a58adc07) @non-functional @c4-component @traces(ORDR-RTRN-LKP-94TQNC) @traces(ORDR-ORDR-API-8HXSKC)
  Scenario Outline: Number and email are read only from the POST body
    Given the lookup operation of the Orders service
    When a request arrives with <input>
    Then the answer is <answer>
    And the number and the email never appear in an address, a log line or an error message
    Examples:
    | input | answer |
    | a GET carrying the number and the email in the address | a method-not-allowed refusal and no lookup |
    | a POST body without the email, or with a number that is not text | the same generic "not found" client error as a wrong pair |
    | an oversized or malformed body | a client error refusing the body and no lookup |

  # If the lookup fails for an internal reason the client gets a generic server error, with no stack, file or order data, so it can show "Riprova".
  # Errore interno: risposta generica, nessun dettaglio tecnico né dati dell'ordine.
  @id(ORDR-RTRN-LKP-2CAK6W) @non-functional @c4-component @wiki(entity-a3a32dfe-1b53-befe-bebe-e309a58adc07)
  Scenario: An unexpected failure answers without internal details
    Given the orders store cannot be read
    When a lookup arrives
    Then the answer is a server error with a short generic message
    And it holds no stack trace, file path or order data

  @id(SRVR-NGZ-ORDN-E-RESI-6QV4E2) @functional @c4-component @wiki(entity-50faddec-e1ab-6f69-4ca9-df027e199ed9)
  Scenario: Il termine di 14 giorni dalla data dell'ordine
    Given la data corrente è passata come parametro alla verifica
    When controllo un ordine confermato
    Then il reso è possibile fino a 14 giorni dalla data dell'ordine, estremi compresi
    And dopo 14 giorni il server risponde "Il termine di 14 giorni per il reso è scaduto."

  @id(SRVR-NGZ-ORDN-E-RESI-968VR3) @functional @c4-component @wiki(entity-50faddec-e1ab-6f69-4ca9-df027e199ed9)
  Scenario: Righe rendibili e non rendibili
    Given un ordine con articoli del catalogo e una cornice personalizzata
    When il server valuta le righe
    Then gli articoli del catalogo sono rendibili fino alla quantità residua
    And la cornice personalizzata non è rendibile
    And una riga già resa per intero risulta "Già reso"

  @id(SRVR-NGZ-ORDN-E-RESI-9Y7VH8) @functional @c4-component @wiki(entity-50faddec-e1ab-6f69-4ca9-df027e199ed9)
  Scenario: Quantità residua
    Given una riga acquistata in 3 pezzi di cui 2 già inclusi in un reso
    When chiedo il reso di 2 pezzi
    Then il server rifiuta la richiesta oltre la quantità residua di 1

  @id(SRVR-NGZ-ORDN-E-RESI-8KEDKK) @functional @c4-component @wiki(entity-50faddec-e1ab-6f69-4ca9-df027e199ed9)
  Scenario: Rimborso stimato in centesimi
    Given un ordine con sconto coupon e spedizione pagata
    When calcolo il rimborso di alcune righe
    Then è la somma dei prezzi pagati per gli articoli resi, al netto della quota di sconto in proporzione al loro valore
    And la spedizione si rimborsa solo se tutte le righe dell'ordine vengono rese
    And il calcolo è in centesimi

  @id(SRVR-NGZ-ORDN-E-RESI-3GB9Q7) @functional @c4-component @wiki(entity-50faddec-e1ab-6f69-4ca9-df027e199ed9)
  Scenario: Stato dell'ordine dopo il reso
    Given un ordine con righe rendibili
    When il reso richiede per intero tutte le righe rendibili
    Then lo stato dell'ordine diventa "Reso richiesto"
    And se resta qualcosa da rendere lo stato diventa "Reso parziale richiesto"
    And gli altri stati restano com'erano

  @id(SRVR-NGZ-ORDN-E-RESI-9JB59N) @functional @c4-component @wiki(entity-50faddec-e1ab-6f69-4ca9-df027e199ed9)
  Scenario: Codice del reso
    Given il server accetta un reso
    When genera il codice
    Then ha il formato RES-AAAAMMGG-NNN, con la data del giorno e un numero progressivo di tre cifre
    And lo stato del reso è "Richiesto"

  @id(SRVR-NGZ-ORDN-E-RESI-2XU4Y9) @functional @c4-component @wiki(entity-50faddec-e1ab-6f69-4ca9-df027e199ed9)
  Scenario: Il reso viene salvato nell'ordine, senza dati personali in più
    Given il server accetta un reso
    When salva
    Then nel database degli ordini (OrdersDb) l'ordine contiene l'elenco dei resi con codice, data, righe e quantità, motivo, nota, rimborso stimato e stato
    And non vengono aggiunti dati personali rispetto a quelli già presenti

  @id(SRVR-NGZ-ORDN-E-RESI-599GUW) @functional @c4-component @wiki(entity-50faddec-e1ab-6f69-4ca9-df027e199ed9)
  Scenario: Le verifiche si ripetono lato server
    Given una richiesta di reso che aggira il browser
    When arriva al server
    Then il server verifica termine, idoneità delle righe, quantità, motivo, nota di massimo 300 caratteri e stato di pagamento
    And un ordine con bonifico in attesa risponde "Questo ordine non risulta ancora pagato: non è possibile richiedere un reso."

  # The server creates the return from a valid request and answers with code, status and estimated refund.
  # Il server crea il reso da una richiesta valida e risponde con codice, stato e rimborso stimato.
  @id(ORDR-RTRN-LKP-256NR5) @functional @c4-component @traces(SRVR-NGZ-ORDN-E-RESI-9JB59N) @traces(SRVR-NGZ-ORDN-E-RESI-8KEDKK) @traces(SRVR-NGZ-ORDN-E-RESI-3GB9Q7) @traces(SRVR-NGZ-ORDN-E-RESI-2XU4Y9) @traces(SRVR-NGZ-ORDN-E-RESI-599GUW)
  Scenario: A valid return request is accepted and stored
    Given an order found by its number and email, confirmed 3 days ago, with 3 "vaso-duna" and no earlier return
    When the server receives, in a POST body, the number, the email, 2 pieces of "vaso-duna", the reason "Ho cambiato idea" and an optional note
    Then the server creates the return and answers with its code in the format RES-AAAAMMGG-NNN, its status "Richiesto" and the estimated refund in cents
    And the order status becomes "Reso parziale richiesto" because 1 piece is still returnable
    And the return is stored with the order, so a later lookup sees 1 piece left
    And the answer holds no shipping address, name, phone number or email

  # The lookup compares the email ignoring case and spaces; any mismatch gives the same generic answer.
  # Il server confronta l'email senza maiuscole e spazi; se qualcosa non torna risponde sempre con lo stesso errore generico.
  @id(ORDR-RTRN-LKP-94TQNC) @functional @c4-component @traces(ORDR-RTRN-LKP-33MYFQ)
  Scenario Outline: The email is matched without case and spaces, and a mismatch gives one generic answer
    Given an order "ORD-20261208-EF56GH78" placed with the email "Maria.Esempio@example.it"
    When the lookup receives the number "<number>" and the email "<email>" in a POST body, never in the address
    Then the answer is <answer>
    And a refusal never says whether the number or the email is the wrong one, and it holds no order data
    Examples:
    | number | email | answer |
    | ORD-20261208-EF56GH78 | Maria.Esempio@example.it | the order found |
    | ORD-20261208-EF56GH78 |   maria.esempio@EXAMPLE.IT   | the order found |
    | ORD-20261208-EF56GH78 | altra.persona@example.it | the generic "not found" client error |
    | ORD-20261208-ZZ99ZZ99 | Maria.Esempio@example.it | the same generic "not found" client error |
