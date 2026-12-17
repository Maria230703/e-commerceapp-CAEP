@c4-id:a840c168-1a05-4dea-ab14-a2197ee5202f @c4-type:component @c4-level:3 @c4-ref:frame-configurator
Feature: Crea la tua cornice: frame configurator

  @id(RESI-E-RCSS-8WN4V9) @functional @c4-component @wiki(entity-3cefbedd-3090-8275-b84d-9096dd792b31)
  Scenario: Le cornici personalizzate sono segnalate come non rendibili
    Given sono nel configuratore della cornice o ho una cornice personalizzata nel carrello
    When guardo la pagina
    Then leggo "Le cornici personalizzate non sono rendibili"

  @id(PRSN-CRNC-TMM-010) @functional @c4-container @wiki(entity-d4ed3df2-88bc-7f7e-6fdd-a185fc8ff39b)
  Scenario: Aprire il configuratore dalla pagina Scopri
    Given sono sulla pagina Scopri
    When tocco "Crea la tua cornice"
    Then vedo la pagina "Crea la tua cornice" con l'anteprima
    And il titolo "Crea la tua cornice" compare una sola volta
    And vedo il pulsante "← Torna al catalogo"

  @id(PRSN-CRNC-TMM-020) @functional @c4-container @wiki(entity-d4ed3df2-88bc-7f7e-6fdd-a185fc8ff39b)
  Scenario: Il collegamento alla cornice appare una volta sotto Scopri
    Given il negozio ha 6 articoli
    When apro la pagina Scopri
    Then vedo una sola volta "Crea la tua cornice"
    And il collegamento appare sotto il titolo "Scopri", accanto alla categoria "Cornici"
    And il testo "Crea la tua cornice" si legge dentro il pulsante, chiaro sia in modalità giorno sia in modalità notte

  @id(PRSN-CRNC-TMM-030) @functional @c4-container @wiki(entity-d4ed3df2-88bc-7f7e-6fdd-a185fc8ff39b)
  Scenario: Selezione iniziale
    Given non ho ancora fatto nessuna scelta
    When apro il configuratore
    Then risultano scelti misura 13x18, profilo "Classico" e passe-partout "Bianco"
    And la cornice ha l'aspetto Noce standard senza una scelta di finitura
    And il prezzo è 30,90 euro

  @id(PRSN-CRNC-TMM-040) @functional @c4-container @wiki(entity-d4ed3df2-88bc-7f7e-6fdd-a185fc8ff39b)
  Scenario Outline: Cambiare la misura
    Given sto configurando una cornice con profilo "Classico" e passe-partout "Bianco"
    When scelgo la misura <misura>
    Then il prezzo è <prezzo> euro
    Examples:
    | misura | prezzo |
    | 10x15  | 26,90  |
    | 13x18  | 30,90  |
    | 15x20  | 35,90  |
    | 30x30  | 50,90  |
    | 50x70  | 90,90  |

  @id(PRSN-CRNC-TMM-050) @functional @c4-container @wiki(entity-d4ed3df2-88bc-7f7e-6fdd-a185fc8ff39b)
  Scenario Outline: Cambiare il profilo
    Given sto configurando una cornice 13x18 con passe-partout "Bianco"
    When scelgo il profilo "<profilo>"
    Then il prezzo è <prezzo> euro
    And l'anteprima mostra la cornice con profilo "<profilo>"
    Examples:
    | profilo       | prezzo |
    | Classico      | 30,90  |
    | Contemporaneo | 32,90  |

  @id(PRSN-CRNC-TMM-060) @functional @c4-container @wiki(entity-d4ed3df2-88bc-7f7e-6fdd-a185fc8ff39b)
  Scenario Outline: Cambiare il passe-partout
    Given sto configurando una cornice 13x18 con profilo "Classico"
    When scelgo il passe-partout "<passepartout>"
    Then il prezzo è <prezzo> euro
    And l'anteprima mostra il passe-partout "<passepartout>"
    Examples:
    | passepartout   | prezzo |
    | Nessuno        | 25,00  |
    | Bianco         | 30,90  |
    | Verde smeraldo | 30,90  |
    | Rosso carminio | 30,90  |

  @id(PRSN-CRNC-TMM-070) @functional @c4-container @wiki(entity-d4ed3df2-88bc-7f7e-6fdd-a185fc8ff39b)
  Scenario: Combinare più scelte
    Given sono nel configuratore della cornice
    When scelgo la misura 50x70, il profilo "Contemporaneo" e il passe-partout "Rosso carminio"
    Then il riepilogo indica "50x70 cm, Contemporaneo, passe-partout Rosso carminio"
    And il prezzo è 92,90 euro

  @id(CRRL-7NPEW3) @functional @c4-container @wiki(entity-32be3296-6b21-5964-8815-ef0bf817c0ab)
  Scenario: Il pulsante della cornice dice "Aggiungi al carrello" e poi "Aggiunto al carrello"
    Given sto configurando una cornice nella pagina "Crea la tua cornice"
    When guardo il pulsante sotto l'anteprima
    Then il pulsante mostra "Aggiungi al carrello"
    And dopo averlo toccato mostra "Aggiunto al carrello"
    And il testo per intero si legge dentro il pulsante, anche tradotto in inglese e spagnolo
