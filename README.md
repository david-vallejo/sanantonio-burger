# San Antonio Burgers, by Terrific Websites

Restaurant site for San Antonio Burgers (Hamburguesería) inside Cali Eatery, Riverview, FL.
Built with [Astro](https://astro.build) on the Terrific Websites template pattern.

## Run it

```sh
npm install
npm run dev       # http://localhost:4321
npm run build     # static site in dist/
```

Uses Astro 5 (works on Node 22.17).

## Edit it

| What | Where |
| --- | --- |
| Name, phone, WhatsApp, email, address, hours, Toast order link, socials | `src/data/site.js` |
| Burgers, street plates, add-ons, sauces and prices | `src/data/menu.js` |
| Colors and fonts | top of `src/styles/global.css` |
| Logo | `public/images/sa-logo.png` and `public/favicon.png` |
| Photos | `public/images/` (`name-700.webp`, `name-1200.webp`, `name.jpg`, served by `src/components/Pic.astro`) |

Shared pieces (header, footer, menu section, price, visit band…) live in `src/components/`,
the same way the dotcom sites use `.cfm` includes.

## Pages

`/` · `/menu/` · `404`

## Before launch

- Confirm hours in `site.js` (currently "call or check online ordering").
- Confirm the email and social handles (read off the trailer wrap).
- Set `sibling.href` to the Om! Rotisserie Chicken domain once it's live.
