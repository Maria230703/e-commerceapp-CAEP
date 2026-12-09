---
name: caep-ng-ui-kit-panels
description: "Usage of UI Kit panel components: Card, Tabs, Stepper, Accordion, Section, Popover and Carousel. Use when grouping page content into containers, steps, tabs or collapsible areas, or when choosing the right panel component."
---

Use Panels components to group, organize, and present complex content. These containers provide visual and functional meaning to content groups.

Do not use Panels only for alignment. For structure, spacing, and alignment use Vertical Layout, Horizontal Layout, or Grid Layout.

## Components

- **Card** (`caep-card`): Modular container with header, title, subtitle, content, and footer.

Inputs: `title`, `subtitle`, `fullSize`.
Content projections: `header`, `footer`, `subtitle`, `title`.

```html
<caep-card title="User profile" subtitle="Personal information">
  <ng-container header>
    <caep-icon icon="user" />
  </ng-container>

  <caep-v-layout [spacing]="2">
    <caep-field label="Name">
      <caep-text-input [(ngModel)]="user.name" />
    </caep-field>
    <caep-field label="Email">
      <caep-text-input type="email" [(ngModel)]="user.email" />
    </caep-field>
  </caep-v-layout>

  <ng-container footer>
    <caep-h-layout grow="0,1,0">
      <ng-container end>
        <caep-button text="Save" mode="primary" fillMode="solid" (clicked)="save()" />
      </ng-container>
    </caep-h-layout>
  </ng-container>
</caep-card>
```


- **Tabs** (`caep-tabs`): Tabbed navigation container.

Inputs: `activeIndex` (two-way model), `scrollable`, `titleCollapsed`.
Tabs are defined using the `caepPanelTemplate` directive.

```html
<caep-tabs [(activeIndex)]="selectedTab">
  <ng-template caepPanelTemplate title="General" headerIcon="info-circle">
    <caep-v-layout [spacing]="2">
      <!-- tab 1 content -->
    </caep-v-layout>
  </ng-template>
  <ng-template caepPanelTemplate title="Settings" headerIcon="cog">
    <caep-v-layout [spacing]="2">
      <!-- tab 2 content -->
    </caep-v-layout>
  </ng-template>
</caep-tabs>
```


- **Stepper** (`caep-stepper`): Step-by-step wizard.

Inputs: `value` (two-way model), `linear`, `onlyIcon`, `iconPosition`, `size`, `orientation`.
Steps are defined using the `caepPanelTemplate` directive.

```html
<caep-stepper [(value)]="currentStep" [linear]="true">
  <ng-template caepPanelTemplate title="Personal data">
    <caep-grid-layout>
      <caep-row [gutter]="3">
        <caep-column [size]="6">
          <caep-field label="First name">
            <caep-text-input [(ngModel)]="user.firstName" />
          </caep-field>
        </caep-column>
        <caep-column [size]="6">
          <caep-field label="Last name">
            <caep-text-input [(ngModel)]="user.lastName" />
          </caep-field>
        </caep-column>
      </caep-row>
    </caep-grid-layout>
  </ng-template>
  <ng-template caepPanelTemplate title="Account">
    <!-- step 2 -->
  </ng-template>
  <ng-template caepPanelTemplate title="Confirm">
    <!-- step 3 -->
  </ng-template>
</caep-stepper>
```


- **Accordion** (`caep-accordion`): Expandable/collapsible panels.

Inputs: `activeIndex`, `multiple`, `expandIcon`, `collapseIcon`.
Panels are defined using the `caepAccordionPanel` directive.
Output: `toggleChanged`.

```html
<caep-accordion [multiple]="true">
  <ng-template caepAccordionPanel="profile" title="Profile data">
    <caep-v-layout [spacing]="2">
      <caep-field label="Name">
        <caep-text-input [(ngModel)]="user.name" />
      </caep-field>
    </caep-v-layout>
  </ng-template>
  <ng-template caepAccordionPanel="contacts" title="Contacts">
    <caep-v-layout [spacing]="2">
      <caep-field label="Email">
        <caep-text-input [(ngModel)]="user.email" />
      </caep-field>
    </caep-v-layout>
  </ng-template>
</caep-accordion>
```


- **Section** (`caep-section`): Collapsible panel (Optimus UI Panel).

Inputs: `allowClose`, `closed`, `fullSize`, `header`, `icon`, `iconPos`, `openIcon`, `closeIcon`.
Output: `toggleChanged`.

```html
<caep-section header="Advanced details" icon="cog" [allowClose]="true" [closed]="true">
  <caep-v-layout [spacing]="2">
    <caep-field label="Timeout (ms)">
      <caep-number-input [(ngModel)]="config.timeout" />
    </caep-field>
  </caep-v-layout>
</caep-section>
```


- **Carousel** (`caep-carousel`): Scrolling content container.

Useful for galleries, featured products, and scrolling cards.

```html
<caep-carousel [items]="products" [numVisible]="3" [numScroll]="1">
  <ng-template let-product>
    <caep-card [title]="product.name">
      <img [src]="product.image" [alt]="product.name" />
      <caep-text>{{ product.description }}</caep-text>
    </caep-card>
  </ng-template>
</caep-carousel>
```


## Guidelines

- Use **Card** for scoped information blocks (KPI, profiles, short forms).
- Use **Tabs** when sections are alternatives and users switch between views.
- Use **Stepper** for sequential guided flows (wizard, onboarding).
- Use **Accordion** when there are many sections and users should focus on one at a time.
- Use **Section** for optional details that can be hidden.
- Do not use Card as the main container for the whole page, **except** in full-screen/demo pages where the standard pattern is: one `caep-card [fullSize]="true"` with banner in `#header` and all content in the card body (see `samples-index.page.html`).
- Do not create an empty Card only to project a `#header` banner without body content: page content must stay INSIDE the same card.
- Do not use Accordion for tab-like navigation (use Tabs).
- Do not use Tabs for sequential flows (use Stepper).
