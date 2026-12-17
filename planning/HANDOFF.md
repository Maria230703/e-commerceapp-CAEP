# Passaggio di consegne: riordino dei requisiti e piano di lavoro

Per: Maria. Da: Gianluca (sessione del 2026-12-17).
Leggi questo file per primo. Il dettaglio dell'analisi è in `planning/requirements-audit.md`.

## Obiettivo

1. Riordinare i requisiti Gherkin: togliere i doppioni e risolvere le contraddizioni.
2. Calcolare le dipendenze tra i requisiti.
3. Creare le task nel GitHub Project, con predecessori e successori.
4. Creare il comando `/next-task`, che sceglie ed esegue la prossima task.

Stato: l'analisi è finita. I punti 1–4 NON sono iniziati.

## Decisioni già prese da Gianluca

| Tema | Decisione |
|---|---|
| Documenti vecchi (19, in italiano) | **Sposta e chiudi.** Sposta gli scenari unici sui nodi nuovi. Poi cancella i doppioni. Prima di cancellare, mostra l'elenco a Gianluca e aspetta l'approvazione. |
| C1 Piè di pagina | "Resi e recesso" e "Richiedi un reso" **solo su home, Preferiti e Richiedi un reso**. Le altre pagine mostrano solo "Resi e recesso". Il Pagamento ha il link sopra "Conferma ordine" e nessun altro link. |
| C2 Link "Reso gratuito entro 14 giorni" | **Attivo**: apre "Resi e recesso". Ordine dei blocchi: prezzo, link, Aggiungi (`3FFCKK`). |
| GitHub Project | Lo ha creato Maria sotto il repository `Maria230703/e-commerceapp-CAEP`. |

## Decisioni proposte, NON ancora confermate

Chiedi conferma a Maria prima di applicarle.

- C3, C4, C5: vince la versione nuova (come nel codice).
- C5: cancellare `language-state` `9JBSY7`.
- C7: correggere o cancellare `couponcode` 070.

## Prima di iniziare: accesso a GitHub

Esegui nella tua sessione, con il tuo account:

```
gh auth refresh -s project
gh project list --owner Maria230703
```

Annota il numero del Project qui: `PROJECT_NUMBER = 1`
`PROJECT_ID = PVT_kwHOFIi_sM4BwOSt` (id GraphQL del Project, fornito da Maria il 2026-12-17).

## Regole del repository (da `.claude/CLAUDE.md`)

- Requisiti e modello C4 si leggono e si cambiano solo con gli strumenti CAIP. Mai i file in `codegen/model/`.
- Ogni cambio di requisiti o di modello passa dall'agente **CAIP Composer**. Il Composer fa anche la generazione del codice.
- Non indebolire, saltare o cancellare un test per farlo passare. Un test cambia solo dopo il suo requisito. Decide l'utente.
- Ogni cambio visibile all'utente ha una riga in `CHANGELOG.md`, sotto `## [Unreleased]`, con il suo `§REQ:<id>`.

## Passi da fare, in ordine

1. **Conferma le decisioni proposte** con Maria.
2. **Riordino dei requisiti** (task di tipo `req`, una alla volta, perché toccano il modello):
   - Applica C1–C7 (vedi `requirements-audit.md`).
   - Sposta gli scenari unici dei documenti vecchi sui nodi nuovi (`caipGherkinMoveScenariosToDocument`).
   - Mostra a Gianluca l'elenco dei doppioni. Dopo l'approvazione cancellali (`caipGherkinDeleteScenario`).
   - Scrivi i requisiti mancanti (sezione "Lacune" in `requirements-audit.md`).
   - Aggiorna i commenti `§REQ:` nel codice che citano id cancellati o rimintati.
3. **Calcola le dipendenze.** Parti dalla bozza per livelli in `requirements-audit.md`. Controlla ogni arco con i nodi C4 (`caipGherkinReadC4Links`).
4. **Crea le task.** Una issue per task, nel repository, aggiunta al Project. Etichette: `area:<nodo-C4>`, `type:req|model|code|i18n`. Titolo con gli id `§REQ`. Predecessori e successori: dipendenze native di GitHub Issues ("blocked by" / "blocking"). Se non sono disponibili, scrivi `Depends on #n` nella prima riga del testo.
   Alla creazione delle issue, aggiorna `planning/dependencies.md` (vedi "Mappa grafica delle dipendenze").
5. **Crea `.claude/commands/next-task.md`.** Il comando deve:
   1. Elencare le issue `Todo` del Project con tutti i predecessori chiusi.
   2. Scartare le issue con la stessa `area:` di una issue `In progress` di un'altra persona.
   3. Prendere la prima, assegnarla a chi lancia il comando, spostarla in `In progress`.
   4. Creare il ramo `task/<n>-<slug>`.
   5. Eseguire il ciclo di lavoro di `.claude/CLAUDE.md` (Composer, RED, codice, verde, osservazione).
   6. Nel primo commit del ramo, mettere il nodo della task in `wip` in `planning/dependencies.md` (`:::wip`, icona 🛠️).
   7. Aprire la PR con `Closes #n`. Non mettere la task `Done` a mano: la chiude la PR. Nella stessa PR mettere il nodo in `done` (`:::done`, icona ✅) e aggiornare "Task chiusi finora".
   8. Se nessuna task è libera, dire quali predecessori mancano e fermarsi.
   9. Se la task è di un'altra persona, mostrare task e assegnatario e chiedere conferma prima di cambiare lo stato.
   10. Prima di scegliere, fare `git switch main && git pull`. Se ci sono modifiche non salvate, non cambiare ramo e chiedere come procedere.

## Mappa grafica delle dipendenze

La mappa è in `planning/dependencies.md`: un diagramma Mermaid `flowchart`, un sottografo per livello, una freccia per ogni dipendenza (dal predecessore al successore). Oggi è una bozza con i documenti nuovi come nodi, tutti `todo`.

Stati dei nodi: ⬜ `todo` (grigio), 🛠️ `wip` (giallo, bordo tratteggiato), ✅ `done` (verde). Ogni nodo ha una sola classe.

Cosa fare:
1. Dopo aver calcolato le dipendenze (passo 3), correggi nodi e archi della bozza.
2. Dopo aver creato le issue (passo 4), sostituisci ogni nodo con `T<numero-issue>` e metti nell'etichetta il titolo breve. Controlla che ogni freccia sia anche una dipendenza "blocked by" su GitHub.
3. Se una task nuova non ha un posto, aggiungi un nodo nel livello giusto. Non cancellare mai nodi o frecce.
4. Lo stato su GitHub prevale sul diagramma. Prima di ogni PR di una task controlla che il diagramma dica la stessa cosa.
5. Controlla che il diagramma si veda: apri `planning/dependencies.md` in anteprima su GitHub o in VS Code.

## Regole per evitare i conflitti

- Una task = uno o pochi requisiti = un nodo C4. Un ramo corto e una PR per task.
- Le task `model` (cambi al modello C4) sono sempre in serie. Il Composer scrive in `codegen/model/`.
- File caldi: `CHANGELOG.md`, il dizionario di traduzione, `app.routes.ts`. Per `CHANGELOG.md` e `planning/dependencies.md` aggiungi `CHANGELOG.md merge=union` e `planning/dependencies.md merge=union` in `.gitattributes`. Fai `git pull --rebase` prima di ogni PR.
- Nessuna task parte se un'altra, con la stessa `area:`, è `In progress`.

## Stato del codice da conoscere

- Soluzioni temporanee, da rimuovere: `TEMPORARY-ORDERS` (`temporary-orders.ts`) e `TEMPORARY-CATALOG` (`temporary-catalog.ts`). Vedi `CHANGELOG.md`.
- Il CHANGELOG cita id di requisiti vecchi e nuovi. Dopo lo spostamento degli scenari gli id possono cambiare: controlla le citazioni.
- L'ultimo commit è "migrazione SQL Server". Verifica nel codice se il testo "file degli ordini" in `ordini-e-resi` è scaduto.
