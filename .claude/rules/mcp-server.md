---
description: "Instructs AI to use @caep/mcp-ng-ui-kit MCP server tools (list_components, search_components, describe_component, get_usage_example) to get accurate component API, selectors, inputs, outputs, and usage examples from the live catalog."
paths:
  - "**/*.component.ts"
  - "**/*.component.html"
  - "**/*.state.ts"
  - "**/*.state.html"
---
# ng-ui-kit — MCP Server

When working with `@caep/ng-ui-kit` components, use the **`@caep/mcp-ng-ui-kit`** MCP server tools to get accurate, up-to-date information about components, inputs, outputs, and usage examples directly from the catalog.

**Always prefer MCP tools over guessing** component APIs, selectors, or input names.

---

## Available Tools

| Tool | Purpose |
|------|---------|
| `list_components` | List all available components, optionally filtered by category |
| `search_components` | Search by keyword across names, selectors, descriptions, and inputs |
| `describe_component` | Get full details: inputs, outputs, directives, events, slots for a specific component |
| `get_usage_example` | Get HTML usage snippets and story examples for a component |

---

## When to Use

- **Before using a component**: call `describe_component` to get the exact `@Input()` / `@Output()` names, types, and defaults
- **When looking for a component**: call `search_components` with a keyword (e.g. `"date"`, `"table"`, `"dialog"`)
- **When writing a template**: call `get_usage_example` to get a real HTML snippet from the storybook catalog
- **When listing options**: call `list_components` with a category (e.g. `"form"`, `"layout"`, `"feedback"`)

---

## Usage Examples

### Find a component by keyword
```
search_components(query: "date picker")
```

### Get component API
```
describe_component(name: "CaepDatePickerComponent")
// or by selector:
describe_component(selector: "caep-date-picker")
```

### Get usage snippet
```
get_usage_example(name: "CaepDatePickerComponent")
get_usage_example(selector: "caep-table", query: "pagination")
```

### List all form components
```
list_components(category: "form")
```

---

## Rules

- Use `describe_component` before assuming any `@Input()` exists — the catalog is the source of truth
- Selector prefix is always `caep-` (e.g. `caep-button`, `caep-dialog`, `caep-data-table`)
- If a component is not found in the catalog, do not invent its API — inform the user it may not exist in `@caep/ng-ui-kit`