# Index, landing and page header

## Index vs Landing

Every level (application, domain, scenario) has both:

| | Index (`BaseIndexComponent`) | Landing (`BaseLandingComponent`) |
|---|---|---|
| Role | layout shell with the `<router-outlet>` of the level | default content when no child route is active |
| Wired as | the component of the level's own route | `{ path: '', component: ...LandingComponent }` in the level's `*.routes.ts` |
| Application level | the app frame: `caep-shell`, side menu, breadcrumb, selectors | the home page |
| Domain, scenario level | a passthrough with only the outlet | the level's default page |

## Page header

When the application has `components/page-header/` (NoOverwrite), its component is
projected into the `toolbar` slot of `caep-shell` in `<app>.index.html`. It is the page's
only title: every state, hand-built or form-designer, sets its title, subtitle and actions
with `PageHeaderService.setHeaderConfig(...)` every time it
activates, because the service resets on every `NavigationEnd`; a form-designer state does it
in its own state code, never with a banner in the form. Set no `background`, `graphics`,
`color` or `overlay`: the Cupertino theme paints the header. When nothing is configured the
index collapses the toolbar through the component's empty host class; keep that class and the
`toolbar` projection.

