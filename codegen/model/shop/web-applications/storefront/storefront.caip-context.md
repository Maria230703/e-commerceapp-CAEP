---
c4Id: 08187148-a2fc-d37f-f2ea-005c29b1865d
name: Storefront
---

## Decision: custom layout, no CAEP shell

The Storefront must NOT use the CAEP shell (no CAEP menu, side navigation or shell chrome). The UI is a custom layout faithful to mockup/*.png:

- Top bar (scrolls away): centred message "Primo acquisto: -10% con <code>" (code is a copy button), language (ITA) and day/night buttons on the right.
- Sticky header: "E SHOP" logo (left, links home), search field filling the free space, round favourites heart button with count badge, pill cart button with count badge.
- Pages: Scopri (catalogue), product page with gallery, Preferiti, Carrello, Pagamento, Order outcome. Footer: "Resi e recesso" link; purpose notice on the home page only.
- Built with the CAEP UI kit (design system `caep`, theme cupertino) and Form Designer pages where possible (`visualDesign: true`, Nexus behind the gateway); the layout component wraps the generated scenario routes instead of the shell.

## Versions

Web application target `angular@21` (Angular ~21.2, CAEP packages ~3.17). Services target .NET 10 (`net10.0`).

## Client-side state

Cart and favourites live in browser local storage (application services Cart and Favourites, root scope). Product slugs, never prices, are stored. Shipping, coupon and totals always come from the Orders quote.

## Notes for the implementer

- Product images are static assets of the client (copy from the old app public/product-images); the Catalog returns image URLs.
- Cart/favourites key: product slug (stable), not the database id.
- Order confirmation data is passed in navigation state (no order lookup endpoint: it would expose personal data).
- Phase 2+: Compra il look, frame configurator and photo print, returns and withdrawal, language, day/night, palette and fonts.
