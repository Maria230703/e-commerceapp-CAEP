@c4-id:bd43ab9c-56da-6742-9ed3-b1f2db1b2019
Feature: Pagamento

  As a cliente del negozio
  I want inserire i dati di spedizione e scegliere come pagare
  So that completare il mio acquisto

  # Il pagamento è simulato: nessun addebito reale e nessun dato di carta salvato
  # Metodi disponibili: carta di credito, PayPal, bonifico bancario
  Background:
    Given nel carrello c'è 1 articolo "Vaso Duna"
    And il totale è 38,90 euro
