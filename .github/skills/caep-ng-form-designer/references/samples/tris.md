# Sample: tic-tac-toe

Read when a page holds interactive state (a game, a wizard, a calculator) that several
elements display and change.

## What it shows

- The whole state is ONE `object` variable, `game`, replaced as a whole by the functions: every
  display binding refreshes on every move.
- Property scripts (`text`, `disabled`) read `$variables.game...` directly, so their `dependsOn`
  holds `game`; they never just call a function.
- Event scripts are one line calling a function with a literal argument (the cell index).

## Variables

| Name | Type | Initial value |
|---|---|---|
| `game` | object | `{"board":["","","","","","","","",""],"current":"X","winner":""}` |

## Functions

**`play(index)`** void

```ts
const g = $variables.game;
if (g.winner || g.board[index]) return;
const board = g.board.slice();
board[index] = g.current;
const lines = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
let winner = '';
if (lines.some(l => board[l[0]] && board[l[0]] === board[l[1]] && board[l[1]] === board[l[2]])) {
  winner = g.current;
} else if (board.every(c => !!c)) {
  winner = 'draw';
}
$variables.game = { board: board, current: g.current === 'X' ? 'O' : 'X', winner: winner };
```

**`resetGame()`** void

```ts
$variables.game = { board: ['','','','','','','','',''], current: 'X', winner: '' };
```

## Tree

- `caep-page`
  - **root** `caep-vertical-layout`
    - **title** `caep-text` (text: `Tic-tac-toe`)
    - **status** `caep-text` (text: script reading `$variables.game.current` / `.winner`)
    - **board** `caep-vertical-layout`
      - **row0** `caep-horizontal-layout`
        - **cell0** `caep-button`
          - text: `return $variables.game.board[0] || ' ';`
          - disabled: script reading `$variables.game.board` and `$variables.game.winner`
          - mode: script reading `$variables.game` to highlight the winning cells
          - clicked: `return $functions.play(0);`
        - **cell1**, **cell2**: same, index 1 and 2
      - **row1**, **row2**: same pattern, cells 3-8
    - **newGame** `caep-button` (text: `New game`; clicked: `return $functions.resetGame();`)
