# HTTP surface of the Orders service behind the gateway at /orders/*.
# Le API degli ordini: risposte piccole e senza dati personali.
# Source: analysis-notes/source-requirements/model-extra/ordini-e-resi.feature (generic-error and no-personal-data principles).
@c4-id:5244153f-7d4f-60ed-81d7-a8302aba2c3e @c4-related(42843cd2-9eb4-4d4d-339f-d3c289831063)
Feature: Orders HTTP API

  As a storefront
  I want call quote, coupon and place-order endpoints
  So that the browser gets small, safe answers and clear errors

  # Quote and coupon info need no login and change nothing.
  # Preventivo e coupon: pubblici, non modificano niente.
  @id(ORDR-ORDR-API-23VS4U) @non-functional @c4-component @wiki(entity-5244153f-7d4f-60ed-81d7-a8302aba2c3e)
  Scenario: Quote and coupon info are public
    Given an anonymous client
    When it posts a quote request or reads the coupon info
    Then it gets the answer without authentication

  # The confirmation holds number, status, method, total and bank-transfer details only, never the address, phone or email.
  # La risposta non rimanda indietro indirizzo, telefono o email.
  @id(ORDR-ORDR-API-3P6TWM) @non-functional @c4-component @wiki(entity-5244153f-7d4f-60ed-81d7-a8302aba2c3e)
  Scenario: Placing an order answers without personal data
    Given a valid order request
    When the order is placed
    Then the answer contains number, status, payment method and total
    And it contains no address, phone or email

  # Validation, coupon and payment failures return a client-error status with the Italian message and field errors, never a server error.
  # Gli errori dell'utente sono errori 4xx col messaggio, non 500.
  @id(ORDR-ORDR-API-2X82YS) @functional @c4-component @wiki(entity-5244153f-7d4f-60ed-81d7-a8302aba2c3e)
  Scenario: Failures answer with a client error and a message
    Given an order request that fails validation, coupon or payment rules
    When the order is placed
    Then the status is a client error
    And the body carries the message and any field errors

  # A body that is not valid JSON of the expected shape is rejected with a client error before any rule runs.
  # Corpo malformato: respinto subito.
  @id(ORDR-ORDR-API-8HXSKC) @non-functional @c4-component @wiki(entity-5244153f-7d4f-60ed-81d7-a8302aba2c3e)
  Scenario: Oversized or malformed bodies are rejected
    Given a request body that is not an object
    When the order is placed
    Then the request is rejected with "Richiesta non valida"
    And no order is stored
