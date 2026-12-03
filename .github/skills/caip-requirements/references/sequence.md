# Scenarios from a sequence diagram

A sequence diagram (a flow) tells one behaviour as messages between lifelines. Its
requirements and the flow stay linked both ways, by id.

## Names and addresses

- Name a flow by its id and a node by its C4 id: names clash.
- A step's address is `<flow id>#<step id>`. The step id alone is ambiguous (every flow has a
  `step-010`), and the number shown on the diagram (`4`, `4.1`, `1r`) is a reading that changes
  with folding and merging: never cite either.

## From flow to scenarios

1. The flow's anchors are the C4 nodes it belongs to: its scenarios go in the `.feature` of
   that node, created first when missing.
2. Compare the flow with the scenarios already there. Update those it contradicts or extends,
   add those it needs; never delete a scenario because the flow does not mention it.
3. Describe the behaviour, not the arrows: the user's goal, the outcome, one scenario per
   observable outcome. Fragments (`alt`, `opt`, `loop`, `par`) are branches: each failure or
   alternative branch is its own scenario. Protocol and endpoint stay on the flow, out of the
   steps.
4. Lifelines are C4 nodes. A lifeline bound to no node, or to a node the model lacks, is a
   model gap to propose, not a step to skip.

## Links

- Forward, on every scenario created or touched: `@sequence-ref(<flow id>)`, plus
  `@sequence-step(<flow id>#<step id>)` for each step the scenario covers. The scenario keeps
  its own `@id`.
- Back, on the flow: link the flow to each scenario, and record the scenario's `@id` on each
  step it covers, as its scenario and as its requirement. Add to the references already there;
  never replace them.

## Report

End with, per flow, the scenarios created, updated and unchanged, and the steps still covered
by no scenario.
