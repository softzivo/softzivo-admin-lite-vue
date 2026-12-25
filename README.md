# Softzivo Admin Lite for Vue

An admin panel for Vue 3.5, Vite 8 and Tailwind CSS 4: 15 pages, light and dark themes, charts without a chart library and no UI library. The sample company sells bicycle parts.

**[Live demo](https://demo.softzivo.com/admin-lite-vue/)** · [Product page](https://softzivo.com/products/admin-lite-vue)

[![The overview of the panel, with sales, orders and a chart](.github/screenshot.png)](https://demo.softzivo.com/admin-lite-vue/)

| Page | What it shows |
| --- | --- |
| `/` | Sales, orders and late orders for 7 days, 30 days or 12 months, categories, low stock, best customers, activity |
| `/orders` | Table with search, status filter, sorting and paging |
| `/orders/…` | One order with its lines, progress and customer |
| `/orders/new` | Form with error messages next to each field |
| `/products` | Parts as cards or as a list, with search and categories |
| `/customers` | Who buys what, and since when |
| `/invoices` | Totals by status and a table |
| `/invoices/…` | One invoice, ready to print or save as PDF |
| `/deliveries` | Month calendar and the next vans |
| `/reports` | A year of sales, orders and countries |
| `/components` | Buttons, labels, fields, messages, dialog, notice, tabs |
| `/settings` | Theme, profile and email alerts |
| `/login`, `/register`, `/forgot-password` | Account pages |

Press Ctrl K (or ⌘ K) on any page to search orders, parts and customers.

## Run it

You need Node.js 22.18 or newer.

```bash
npm install
npm run dev
```

Open http://localhost:5173.

## Make it yours

- **Colors:** `src/assets/main.css`. Light and dark each have one list of variables.
- **Name and menu:** `src/components/Shell.vue`. The name in the browser tab is in `index.html` and `src/router.ts`.
- **Data:** `src/lib/data.ts` holds all sample data. Replace it with calls to your API.
- **Pictures of parts:** `src/components/PartArt.vue`. Use photos instead if you have them.

## Put it online

```bash
npm run build
```

Upload the `dist` folder to your host. The pages are drawn in the browser, so tell the host to answer every unknown address with `index.html`.

## Before you go live

This is the front end only. The account forms accept anything and the pages are not protected. Add real authentication on your server first.

## Other versions

The same design is available for [Next.js](https://github.com/softzivo/softzivo-admin-lite), [Angular](https://github.com/softzivo/softzivo-admin-lite-angular) and [Bootstrap](https://github.com/softzivo/softzivo-admin-lite-bootstrap).

## License

MIT, see `LICENSE`. From npm: the Hanken Grotesk font (SIL Open Font License) and Lucide icons (ISC).

Made by [Softzivo](https://softzivo.com).
