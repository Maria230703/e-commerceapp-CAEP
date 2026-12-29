@c4-id:869e658e-7414-041e-26df-67616d557dec @c4-type:component @c4-level:3 @c4-ref:frame-photo
Feature: Crea la tua cornice: photo to print

  As a customer configuring a custom frame
  I want upload my own photo to be printed in the frame
  So that the frame I order shows my picture

  @id(STMP-DLL-PRPR-FOTO-JUL-010) @functional @c4-container @wiki(entity-dc487e23-0a3f-05ad-a17e-92db88a7daab)
  Scenario: Anteprima prima del caricamento
    Given apro il configuratore della cornice e non ho caricato nessuna foto
    When guardo l'anteprima
    Then l'anteprima mostra il segnaposto "La tua foto"
    And vedo il pulsante "Carica la tua foto"
    And vedo la frase "Stampa su carta fotografica inclusa nel prezzo"

  @id(STMP-DLL-PRPR-FOTO-JUL-020) @functional @c4-container @wiki(entity-dc487e23-0a3f-05ad-a17e-92db88a7daab)
  Scenario Outline: Caricare una foto valida
    Given sto configurando una cornice e non ho caricato nessuna foto
    When carico il file "<file>"
    Then l'anteprima mostra la mia foto dentro la cornice
    And il segnaposto "La tua foto" non è più visibile
    And vedo il nome del file "<file>"
    Examples:
    | file      |
    | mare.jpg  |
    | mare.png  |
    | mare.webp |

  @id(STMP-DLL-PRPR-FOTO-JUL-030) @functional @c4-container @wiki(entity-dc487e23-0a3f-05ad-a17e-92db88a7daab)
  Scenario: File di formato non accettato
    Given sto configurando una cornice e non ho caricato nessuna foto
    When carico il file "documento.pdf"
    Then vedo il messaggio "Formato non supportato. Carica un'immagine JPG, PNG o WebP."
    And l'anteprima mostra ancora il segnaposto "La tua foto"

  @id(STMP-DLL-PRPR-FOTO-JUL-040) @functional @c4-container @wiki(entity-dc487e23-0a3f-05ad-a17e-92db88a7daab)
  Scenario: Foto troppo pesante
    Given sto configurando una cornice e non ho caricato nessuna foto
    When carico il file "panorama.jpg" da 12 MB
    Then vedo il messaggio "La foto supera i 10 MB. Scegline una più leggera."
    And l'anteprima mostra ancora il segnaposto "La tua foto"

  @id(STMP-DLL-PRPR-FOTO-JUL-050) @functional @c4-container @wiki(entity-dc487e23-0a3f-05ad-a17e-92db88a7daab)
  Scenario: La stampa è un omaggio e non cambia il prezzo
    Given ho aperto il configuratore della cornice e non ho fatto nessuna scelta
    When carico il file "mare.jpg"
    Then il riepilogo mostra "Stampa foto su carta fotografica: omaggio"
    And il prezzo è 30,90 euro

  @id(STMP-DLL-PRPR-FOTO-JUL-060) @functional @c4-container @wiki(entity-dc487e23-0a3f-05ad-a17e-92db88a7daab)
  Scenario: La carta fotografica è l'unico tipo di stampa
    Given ho caricato il file "mare.jpg"
    When guardo il tipo di stampa
    Then vedo "Carta fotografica" come tipo di stampa
    And non vedo nessuna scelta del tipo di carta

  @id(STMP-DLL-PRPR-FOTO-JUL-070) @functional @c4-container @wiki(entity-dc487e23-0a3f-05ad-a17e-92db88a7daab)
  Scenario: Senza foto non c'è la stampa
    Given sto configurando una cornice e non ho caricato nessuna foto
    When guardo il riepilogo
    Then il riepilogo non mostra la voce di stampa

  @id(STMP-DLL-PRPR-FOTO-JUL-080) @functional @c4-container @wiki(entity-dc487e23-0a3f-05ad-a17e-92db88a7daab)
  Scenario: La foto resta cambiando le scelte
    Given ho caricato il file "mare.jpg"
    When scelgo il profilo "Contemporaneo" e il passe-partout "Rosso carminio"
    Then l'anteprima mostra ancora la mia foto, con il nuovo profilo e il nuovo passe-partout
    And il prezzo è 32,90 euro

  @id(STMP-DLL-PRPR-FOTO-JUL-090) @functional @c4-container @wiki(entity-dc487e23-0a3f-05ad-a17e-92db88a7daab)
  Scenario: Sostituire la foto
    Given ho caricato il file "mare.jpg"
    When carico il file "montagna.jpg"
    Then l'anteprima mostra la nuova foto
    And vedo il nome del file "montagna.jpg"

  @id(STMP-DLL-PRPR-FOTO-JUL-100) @functional @c4-container @wiki(entity-dc487e23-0a3f-05ad-a17e-92db88a7daab)
  Scenario: Togliere la foto
    Given ho caricato il file "mare.jpg"
    When tocco "Rimuovi foto"
    Then l'anteprima mostra di nuovo il segnaposto "La tua foto"
    And il riepilogo non mostra la voce di stampa
