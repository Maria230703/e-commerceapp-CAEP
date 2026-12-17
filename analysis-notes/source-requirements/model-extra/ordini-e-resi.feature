@c4-id:50faddec-e1ab-6f69-4ca9-df027e199ed9
Feature: Ordini e resi nel server

  As a negozio
  I want registrare i resi sugli ordini e ripetere sul server tutte le verifiche
  So that che il reso sia corretto anche se il browser viene aggirato

  @id(SRVR-NGZ-ORDN-E-RESI-7XTUR7) @functional @c4-component @wiki(entity-50faddec-e1ab-6f69-4ca9-df027e199ed9)
  Scenario: Il server trova l'ordine con numero ed email
    Given esiste un ordine con numero ed email
    When il server riceve la ricerca in una richiesta POST
    Then confronta l'email senza distinguere maiuscole e spazi
    And se numero o email non corrispondono risponde sempre con lo stesso errore generico
    And non restituisce l'indirizzo di spedizione né altri dati personali
