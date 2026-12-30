#!/usr/bin/env bash
# Crea etichette, 44 issue e le aggiunge al GitHub Project 1 (colonna Backlog).
# Prova senza eseguire niente:   DRY_RUN=1 bash scripts/create-tasks.sh
# Esecuzione vera:               bash scripts/create-tasks.sh
# Compatibile con bash 3.2 (quello di macOS): niente array associativi.
#
# Se un lancio precedente si è fermato a metà, lo script legge scripts/created-issues.partial.txt
# (righe "T01=#2" o "T01=2"), salta le issue già create e crea solo le altre.
#
# NON TESTATO: scritto senza poter eseguire `gh`. Lancia prima la modalità di prova.

set -u -o pipefail

REPO="Maria230703/e-commerceapp-CAEP"
OWNER="Maria230703"
PROJECT_NUMBER=1
PROJECT_ID="PVT_kwHOFIi_sM4BwOSt"
STATUS_NAME="Status"      # nome del campo colonna del Project
BACKLOG_NAME="Backlog"    # nome della colonna in cui mettere le issue

DRY_RUN="${DRY_RUN:-}"
PAUSE="${PAUSE:-6}"                         # secondi di pausa tra una creazione e l'altra (PAUSE=10 per andare più piano)
CHECK_EXISTING_BACKLOG="${CHECK_EXISTING_BACKLOG:-}"   # =1: ricontrolla Backlog anche per le issue già create
OUT_FILE="scripts/created-issues.txt"
PARTIAL_FILE="scripts/created-issues.partial.txt"
MAP_FILE="$(mktemp)"      # righe "T05=123": id provvisorio -> numero vero
AREAS_FILE="$(mktemp)"
trap 'rm -f "$MAP_FILE" "$AREAS_FILE"' EXIT

# Riparte da un lancio interrotto: carica le issue già create (accetta "T01=#2" e "T01=2").
if [ -f "$PARTIAL_FILE" ]; then
  grep -E '^T[0-9]+=#?[0-9]+' "$PARTIAL_FILE" | sed 's/=#/=/' >> "$MAP_FILE"
  echo "Issue già create, lette da $PARTIAL_FILE: $(wc -l < "$MAP_FILE" | tr -d ' ')"
fi

# ---------------------------------------------------------------------------
# Strumenti di base
# ---------------------------------------------------------------------------
# Esegue il comando, oppure (DRY_RUN=1) lo stampa soltanto.
run() {
  if [ -n "$DRY_RUN" ]; then
    printf '+'
    printf ' %q' "$@"
    printf '\n'
  else
    "$@"
  fi
}

fail() {
  echo "ERRORE: $*" >&2
  # Se qualche issue è già stata creata, salva l'elenco parziale per non perderlo.
  if [ -z "$DRY_RUN" ] && [ -s "$MAP_FILE" ]; then
    cp "$MAP_FILE" scripts/created-issues.partial.txt
    echo "Issue già create salvate in scripts/created-issues.partial.txt" >&2
  fi
  exit 1
}

lookup() {  # numero vero di un id provvisorio (T05 -> 123)
  # Se un id compare due volte, vale l'ultima riga.
  awk -F= -v k="$1" '$1==k {v=$2} END {if (v != "") print v}' "$MAP_FILE"
}

# Mette l'issue nel Project in Backlog. $1=id provvisorio, $2=numero issue, $3=url.
# Se la bacheca l'ha già aggiunta da sola ("Content already exists") non è un errore:
# si recupera l'elemento già presente e si imposta solo Status=Backlog.
add_to_backlog() {
  local id="$1" num="$2" url="$3" item out
  if [ -n "$DRY_RUN" ]; then
    run gh project item-add "$PROJECT_NUMBER" --owner "$OWNER" --url "$url" --format json --jq .id
    echo "  (se risponde \"Content already exists\": riprovo item-list fino a 5 volte, 5 secondi di pausa;"
    echo "   se non lo trovo stampo un avviso e vado avanti)"
    run gh project item-list "$PROJECT_NUMBER" --owner "$OWNER" --limit 500 --format json \
        --jq ".items[] | select(.content.number==$num) | .id"
    item="<ID_ELEMENTO_$id>"
  else
    if out="$(gh project item-add "$PROJECT_NUMBER" --owner "$OWNER" --url "$url" --format json --jq .id 2>&1)"; then
      item="$out"
    elif printf '%s' "$out" | grep -qi 'already exists'; then
      echo "  $id (#$num): già nel Project (aggiunta automatica della bacheca), cerco l'elemento"
      # L'elemento può non essere subito visibile: si riprova fino a 5 volte, 5 secondi tra una e l'altra.
      item=""
      tries=0
      while [ "$tries" -lt 5 ]; do
        tries=$((tries+1))
        item="$(gh project item-list "$PROJECT_NUMBER" --owner "$OWNER" --limit 500 --format json \
            --jq ".items[] | select(.content.number==$num and ((.content.repository // \"\") | endswith(\"$REPO\") or . == \"\")) | .id" | head -n 1)"
        [ -n "$item" ] && break
        if [ "$tries" -lt 5 ]; then
          echo "  tentativo $tries/5: elemento non ancora visibile, aspetto 5 secondi"
          sleep 5
        fi
      done
      if [ -z "$item" ]; then
        # Non è un errore: la bacheca mette già le nuove issue in Backlog. Si va avanti.
        echo "AVVISO: $id #$num già nel Project, stato da controllare sulla bacheca"
        return 0
      fi
    else
      fail "aggiunta di $id (#$num) al Project fallita: $out"
    fi
  fi
  run gh project item-edit --project-id "$PROJECT_ID" --id "$item" \
      --field-id "$STATUS_FIELD" --single-select-option-id "$BACKLOG_OPT" >/dev/null \
    || fail "impostazione di Backlog per $id (#$num) fallita"
}

# ---------------------------------------------------------------------------
# Elenco dei task: ID|tipo|aree (separate da +)|titolo|dipendenze (separate da ,)|manuale(1)
# ---------------------------------------------------------------------------
TASKS=$(cat <<'EOF'
T01|req|requirements|Chiudi il riordino: elimina 19 documenti vecchi vuoti e correggi 5 documenti||1
T02|req|requirements|Decisioni C6 residue e modello del reso (da confermare con Gianluca)|T01|1
T03|model|catalog-service+order-placement|[§REQ:5NFRYK, 9Q54DR, 47BSZ6] Modello C4: cornice su misura nel Catalog e in Orders|T02|
T04|model|return-lookup|[§REQ:256NR5] Modello C4: reso lato server (createReturn, Return, ReturnLine, DTO)|T03|
T05|code|storefront|[§REQ:storefront] Palette e font|T01|
T06|code|theme-state|[§REQ:theme-state] Stato giorno e notte|T01|
T07|code|language-state|[§REQ:language-state] Stato della lingua|T01|
T08|code|money-display|[§REQ:money-display] Visualizzazione degli importi|T01|
T09|code|favourites-state|[§REQ:favourites-state] Stato dei preferiti|T01|
T10|code|cart-state|[§REQ:cart-state] Stato del carrello|T01|
T11|code|catalog-service|[§REQ:5NFRYK, 6HRC86] Catalog: prezzo della cornice su misura e elenco|T03|
T12|code|order-rules|[§REQ:7SXFPH, 829XXP, 7CXUKA] Regole di Orders: telefono, prefissi, orologio iniettabile|T01|
T13|code|catalog-client|[§REQ:9Q54DR] Client del Catalog nel servizio Orders|T11,T03|
T14|code|order-placement|[§REQ:47BSZ6, PEC-070] Preventivo e ordine: cornice e foto. Toglie TEMPORARY-ORDERS|T13,T12|
T15|code|order-api|[§REQ:order-api] API HTTP di Orders|T14|
T16|code|return-lookup|[§REQ:94TQNC, 256NR5] Ricerca dell'ordine e creazione del reso|T14,T04|
T17|code|header-and-layout|[§REQ:header-and-layout] Testata, barra superiore e piè di pagina|T05|
T18|code|theme-toggle|[§REQ:theme-toggle] Pulsante giorno e notte|T17,T06|
T19|code|language-switcher|[§REQ:language-switcher] Menu della lingua|T17,T07|
T20|code|coupon-banner|[§REQ:coupon-banner] Messaggio del coupon nella barra superiore|T17,T12|
T21|code|browse-catalog|[§REQ:browse-catalog] Pagina Scopri. Toglie TEMPORARY-CATALOG|T11,T17|
T22|code|product-detail|[§REQ:37BJAX, 3FFCKK] Scheda prodotto con il link Reso gratuito attivo|T21,T32|
T23|code|product-gallery|[§REQ:product-gallery] Galleria della scheda prodotto|T22|
T24|code|look-scene|[§REQ:look-scene] Compra il look|T21,T22|
T25|code|favourites-overview|[§REQ:favourites-overview] Pagina Preferiti|T09,T22|
T26|code|cart-lines|[§REQ:cart-lines] Righe del carrello, anche cornice con foto|T10,T09,T38|
T27|code|cart-overview|[§REQ:2GZUP8, 66KAG2] Pagina del carrello e passi dell'acquisto|T10,T15,T26|
T28|code|require-cart-items|[§REQ:require-cart-items] Pagamento solo con il carrello pieno|T27|
T29|code|payment-details|[§REQ:3V9PV7, 2UA7HJ] Dati e pagamento, link Resi e recesso che apre la pagina|T28,T12,T32|
T30|code|payment-order-summary|[§REQ:payment-order-summary, payment-order-submission] Riepilogo e conferma dell'ordine|T29,T15|
T31|code|order-confirmation|[§REQ:order-confirmation] Esito dell'ordine|T30|
T32|code|returns-info|[§REQ:returns-info] Pagina Resi e recesso|T17|
T33|code|return-request|[§REQ:return-request] Richiedi un reso, passo 1|T32,T16|
T34|code|return-items|[§REQ:72DMB3, 9V365F] Reso, passo 2: articoli e motivo|T33|
T35|code|return-summary|[§REQ:55KASH] Reso, passo 3: riepilogo|T34|
T36|code|return-confirmed|[§REQ:847Q83] Reso, passo 4: codice del reso|T35|
T37|code|frame-configurator|[§REQ:72324C, 6M2R8S] Configuratore: prezzo dal Catalog ed errore con Riprova|T11,T03,T17|
T38|code|frame-photo|[§REQ:frame-photo] Foto da stampare sulla cornice|T37|
T39|code|transversal|Aggiorna i commenti §REQ: nel codice e la riga 36 del CHANGELOG (C1)|T01|
T40|i18n|favourites-overview|Traduzione della pagina Preferiti|T25|
T41|i18n|payment-details|Traduzione di pagamento ed esito|T31|
T42|i18n|return-request|Traduzione delle pagine del reso|T36|
T43|i18n|frame-configurator|Traduzione di configuratore e foto|T38|
T44|i18n|cart-overview|Traduzione del carrello|T27|
EOF
)

TASK_COUNT=$(printf '%s\n' "$TASKS" | grep -c '|')
[ "$TASK_COUNT" -eq 44 ] || fail "Mi aspettavo 44 task, ne ho trovati $TASK_COUNT"

# Testo dell'issue. $1=id, $2=tipo, $3=aree, $4=riga "Depends on ..."
make_body() {
  printf '%s\n\n' "$4"
  printf 'Task %s (tipo `%s`, area `%s`).\n\n' "$1" "$2" "$3"
  printf 'Requisiti: i documenti dell'"'"'area, da leggere con gli strumenti CAIP.\n'
  printf 'Segui il ciclo di lavoro di `.claude/CLAUDE.md` (requisito, modello, RED, codice, verde, osservazione).\n'
  printf 'Dipendenze e ordine: `planning/dependencies.md`.\n'
}

# ---------------------------------------------------------------------------
# Blocco 0: controlli iniziali
# ---------------------------------------------------------------------------
if [ -z "$DRY_RUN" ]; then
  [ -e "$OUT_FILE" ] && [ -z "${FORCE:-}" ] && \
    fail "$OUT_FILE esiste già: le issue sembrano create. Per rifare lo stesso (crea doppioni) usa FORCE=1."
  gh auth status >/dev/null 2>&1 || fail "gh non è autenticato (gh auth login)"
  gh auth status 2>&1 | grep -q 'project' || \
    fail "manca lo scope project: esegui 'gh auth refresh -s project'"
fi

# ---------------------------------------------------------------------------
# Blocco 1: etichette
# ---------------------------------------------------------------------------
echo "== Blocco 1: etichette"
for t in req model code i18n; do
  run gh label create "type:$t" --repo "$REPO" --color 1d76db --force
done
run gh label create "manuale" --repo "$REPO" --color d93f0b --description "Da fare a mano con Gianluca" --force

printf '%s\n' "$TASKS" | while IFS='|' read -r id type areas title deps manual; do
  printf '%s\n' "$areas" | tr '+' '\n'
done | sort -u > "$AREAS_FILE"
while read -r area; do
  [ -n "$area" ] && run gh label create "area:$area" --repo "$REPO" --color 5319e7 --force
done < "$AREAS_FILE"

# ---------------------------------------------------------------------------
# Blocco 2: campi del Project (colonna Backlog)
# ---------------------------------------------------------------------------
echo "== Blocco 2: campo Status del Project"
if [ -n "$DRY_RUN" ]; then
  run gh project field-list "$PROJECT_NUMBER" --owner "$OWNER" --format json
  STATUS_FIELD="<ID_CAMPO_STATUS>"
  BACKLOG_OPT="<ID_OPZIONE_BACKLOG>"
else
  STATUS_FIELD="$(gh project field-list "$PROJECT_NUMBER" --owner "$OWNER" --format json \
      --jq ".fields[] | select(.name==\"$STATUS_NAME\") | .id")" || fail "field-list fallito"
  BACKLOG_OPT="$(gh project field-list "$PROJECT_NUMBER" --owner "$OWNER" --format json \
      --jq ".fields[] | select(.name==\"$STATUS_NAME\") | .options[] | select(.name==\"$BACKLOG_NAME\") | .id")"
  [ -n "$STATUS_FIELD" ] || fail "campo '$STATUS_NAME' non trovato nel Project"
  [ -n "$BACKLOG_OPT" ] || fail "colonna '$BACKLOG_NAME' non trovata nel campo '$STATUS_NAME'"
fi

# ---------------------------------------------------------------------------
# Blocco 3: crea le issue e le aggiunge al Project in Backlog
#   (le dipendenze si scrivono dopo, nel blocco 4: alcune puntano a issue
#    con numero più alto, che qui non esistono ancora)
# ---------------------------------------------------------------------------
echo "== Blocco 3: creazione delle issue"
n=0
# Il ciclo legge dal canale 3, così nessun comando "gh" può mangiarsi le righe dell'elenco.
while IFS='|' read -r id type areas title deps manual <&3; do
  n=$((n+1))

  # Già creata in un lancio precedente (letta da created-issues.partial.txt): si salta del tutto,
  # senza chiamare GitHub. Solo con CHECK_EXISTING_BACKLOG=1 si ricontrolla la colonna Backlog.
  existing="$(lookup "$id")"
  if [ -n "$existing" ]; then
    num="$existing"
    url="https://github.com/$REPO/issues/$num"
    echo "$id già creata (#$num): salto"
    if [ -n "$CHECK_EXISTING_BACKLOG" ]; then
      add_to_backlog "$id" "$num" "$url"
    fi
    continue
  fi

  labels="type:$type"
  for a in $(printf '%s' "$areas" | tr '+' ' '); do labels="$labels,area:$a"; done
  [ "$manual" = "1" ] && labels="$labels,manuale"
  body="$(make_body "$id" "$type" "$areas" "Depends on: (viene impostato nel passo successivo)")"

  if [ -n "$DRY_RUN" ]; then
    run gh issue create --repo "$REPO" --title "$title" --body "$body" --label "$labels"
    num=$((1000+n))
    url="https://github.com/$REPO/issues/$num"
  else
    url="$(gh issue create --repo "$REPO" --title "$title" --body "$body" --label "$labels")" \
      || fail "creazione di $id fallita"
    num="${url##*/}"
    # Si annota subito, così se l'aggiunta al Project fallisce il numero non si perde.
    echo "$id=$num" >> "$MAP_FILE"
  fi
  [ -n "$DRY_RUN" ] && echo "$id=$num" >> "$MAP_FILE"

  add_to_backlog "$id" "$num" "$url"
  echo "$id -> #$num  $title"
  # Pausa per non superare i limiti di GitHub (creare tante issue di fila viene rallentato).
  if [ -n "$DRY_RUN" ]; then echo "+ sleep $PAUSE"; else sleep "$PAUSE"; fi
done 3<<< "$TASKS"

# ---------------------------------------------------------------------------
# Blocco 4: dipendenze (prima riga "Depends on #n" + dipendenze native se possibili)
# ---------------------------------------------------------------------------
echo "== Blocco 4: dipendenze"
while IFS='|' read -r id type areas title deps manual <&3; do
  num="$(lookup "$id")"
  if [ -z "$deps" ]; then
    line="Depends on: nessuna"
  else
    line="Depends on"
    sep=" "
    for d in $(printf '%s' "$deps" | tr ',' ' '); do
      dn="$(lookup "$d")"
      [ -n "$dn" ] || fail "dipendenza $d di $id non trovata"
      line="$line$sep#$dn"
      sep=", "
    done
  fi
  body="$(make_body "$id" "$type" "$areas" "$line")"
  run gh issue edit "$num" --repo "$REPO" --body "$body"

  # Dipendenze native ("blocked by"): se falliscono resta valida la riga "Depends on".
  for d in $(printf '%s' "$deps" | tr ',' ' '); do
    dn="$(lookup "$d")"
    if [ -n "$DRY_RUN" ]; then
      echo "+ (native) $id #$num bloccata da $d #$dn  -> gh api graphql addBlockedBy"
    else
      this_id="$(gh api "repos/$REPO/issues/$num" --jq .node_id)"
      dep_id="$(gh api "repos/$REPO/issues/$dn" --jq .node_id)"
      if ! gh api graphql \
            -f query='mutation($i:ID!,$b:ID!){addBlockedBy(input:{issueId:$i,blockingIssueId:$b}){clientMutationId}}' \
            -f i="$this_id" -f b="$dep_id" >/dev/null 2>&1; then
        echo "  (dipendenza nativa non riuscita per $id <- $d: resta la riga Depends on)"
      fi
    fi
  done
  echo "$id (#$num): dipendenze impostate"
  # Pausa breve anche qui: ogni task fa diverse chiamate a GitHub.
  if [ -n "$DRY_RUN" ]; then echo "+ sleep ${PAUSE_DEPS:-2}"; else sleep "${PAUSE_DEPS:-2}"; fi
done 3<<< "$TASKS"

# ---------------------------------------------------------------------------
# Blocco 5: salva l'elenco dei numeri
# ---------------------------------------------------------------------------
echo "== Blocco 5: elenco dei numeri"
if [ -n "$DRY_RUN" ]; then
  echo "(prova) elenco che verrebbe salvato in $OUT_FILE:"
  cat "$MAP_FILE"
else
  {
    echo "# id provvisorio = numero issue su $REPO (Project $PROJECT_NUMBER)"
    cat "$MAP_FILE"
  } > "$OUT_FILE"
  echo "Salvato in $OUT_FILE"
fi
echo "Fatto. Ora aggiorna planning/dependencies.md con i numeri veri."
