@c4-id:94d6dcb5-3ead-b352-1700-b2185272c021
Feature: Spedizione gratuita

  As a cliente del negozio
  I want usufruire della spedizione gratuita prevista per ordini a partire da 79 euro
  So that risparmiare sull'ordine totale

  # Spedizione 4,90 euro, gratuita da 79,00 euro di subtotale
  Background:
    Given tocco 'Vai al pagamento' e voglio acquistare dal negozio
    And il carrello è vuoto
