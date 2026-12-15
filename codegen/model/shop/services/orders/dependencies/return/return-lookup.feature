# The Orders lookup behind step 1 of the return form: POST in, a small ReturnLookup out. Creating the return itself is not covered here.
# La ricerca dell'ordine dietro il passo 1: solo la verifica, il reso vero e proprio non è qui.
@c4-id:a3a32dfe-1b53-befe-bebe-e309a58adc07 @c4-related(fc0b5149-33e9-327d-bd03-2a411d121c99) @c4-related(42843cd2-9eb4-4d4d-339f-d3c289831063)
Feature: Order lookup for a return

  As a storefront
  I want find an order by number and email and learn whether a return can be requested
  So that the return form shows only what it needs, and nobody can probe orders or read personal data

  # A found order answers with its number, status, whether a return can be requested and, if not, the reason; never address, name, phone or email.
  # Risposta minima: numero, stato, rendibile sì/no e motivo; nessun dato personale.
  @id(ORDR-RTRN-LKP-33MYFQ) @functional @c4-component @traces(SRVR-NGZ-ORDN-E-RESI-7XTUR7) @wiki(entity-a3a32dfe-1b53-befe-bebe-e309a58adc07)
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
  @id(ORDR-RTRN-LKP-4K6BBP) @non-functional @c4-component @traces(SRVR-NGZ-ORDN-E-RESI-7XTUR7) @traces(ORDR-ORDR-API-8HXSKC) @wiki(entity-a3a32dfe-1b53-befe-bebe-e309a58adc07)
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
