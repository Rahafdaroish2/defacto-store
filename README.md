# DeFacto Inspired Fashion Store

[![CI](https://github.com/Rahafdaroish2/defacto-store/actions/workflows/ci.yml/badge.svg)](https://github.com/Rahafdaroish2/defacto-store/actions/workflows/ci.yml)

A responsive fashion store in English and Arabic, built with React and TypeScript. It covers the whole shopping flow, from browsing to the order page.

**[Open the live demo](https://rahafdaroish2.github.io/defacto-store/)**

> This is a learning project with demo data. It is not affiliated with the DeFacto company, and nothing is sold or delivered.

![Home page](docs/screenshots/home.jpg)

| Product list with filters                                   | Arabic on a phone                                                |
| ----------------------------------------------------------- | ---------------------------------------------------------------- |
| ![Product list with filters](docs/screenshots/products.jpg) | ![Jackets in Arabic on a phone](docs/screenshots/jackets-ar.jpg) |

## Features

- **Products:** departments (women, men, kids, accessories, perfumes), categories, filters that adapt to the department, sorting and pages, all kept in the URL so a link can be shared
- **Search:** English and Arabic words, including different spellings and the article "ال"
- **Product page:** ratings, and the stock for each color, size or volume
- **Cart and wishlist:** saved in the browser, and limited to the available stock
- **Accounts:** register, log in, and protected pages (simulated)
- **Checkout:** guest or signed in, with validation, shipping cost and cash on delivery
- **Orders:** an order history for each account, and an order page that only its owner can open
- **English and Arabic:** right-to-left layout, Arabic plurals, and a saved language
- **Accessibility:** keyboard use, screen reader messages, and 40px touch targets

## Tech stack

| Purpose       | Tool                                      |
| ------------- | ----------------------------------------- |
| UI            | React 19, TypeScript, Tailwind CSS 4      |
| Build         | Vite                                      |
| Pages         | React Router                              |
| Server data   | TanStack Query                            |
| Browser state | Zustand                                   |
| Forms         | React Hook Form, Zod                      |
| Languages     | i18next                                   |
| Tests         | Vitest, React Testing Library, Playwright |
| Code quality  | Oxlint, Prettier, GitHub Actions          |

## Getting started

You need Node.js 24 or 26. The end-to-end tests also need Google Chrome.

```bash
git clone https://github.com/Rahafdaroish2/defacto-store.git
cd defacto-store
npm ci
npm run dev
```

Then open http://localhost:5173.

| Command            | What it does                                     |
| ------------------ | ------------------------------------------------ |
| `npm run dev`      | Starts the development server                    |
| `npm run build`    | Checks the types and builds the site into `dist` |
| `npm run preview`  | Serves the built site                            |
| `npm test`         | Runs the unit and component tests                |
| `npm run test:e2e` | Builds the site and tests it in Chrome           |
| `npm run lint`     | Looks for code problems                          |
| `npm run format`   | Formats the code                                 |

## Project structure

```text
src/
  app/          Router, languages and data provider
  components/   Shared layout and UI parts
  features/     auth, cart, checkout, products, wishlist
  hooks/        Shared hooks
  locales/      English and Arabic texts
  pages/        One component for each page
  services/     mockRequest, which stands in for the network
  test/         Test setup and helpers
e2e/            End-to-end tests
```

Each kind of data has one home:

| Data                              | Where it lives                   |
| --------------------------------- | -------------------------------- |
| Products and orders               | TanStack Query                   |
| Cart, wishlist and session        | Zustand, saved in `localStorage` |
| Unsent checkout form              | Zustand, in memory only          |
| Filters, sorting, page and search | The URL                          |

## Connecting a real API

There is no backend yet. Pages never read the demo data directly: they call these services, which already return promises.

- `src/features/products/services/productService.ts`
- `src/features/auth/services/authService.ts`
- `src/features/checkout/services/orderService.ts`

To connect an API, replace `mockRequest` in these files with real requests and keep the same return types. Two parts need more than that:

- **Accounts:** passwords and sessions must be handled by the server. The current accounts exist only in the browser and are not secure.
- **Orders:** the server must check prices, stock and ownership again, because anyone can edit data in their own browser.

To see the error screens during development, run this in the browser console and reload:

```js
localStorage.setItem('defacto-api-error', '1')
```

Remove it with `localStorage.removeItem('defacto-api-error')`.

## Deployment

GitHub Actions publishes the `main` branch to GitHub Pages after every check passes.

The site lives under `/defacto-store/`, so the workflow builds it with that base path. It also copies `index.html` to `404.html`, so links such as `/products` open the right page after a refresh.

On a host that serves the site from the root, run `npm run build` and send unknown paths to `index.html`.

## Known limitations

- Accounts, orders and carts stay in one browser
- The information pages in the footer don't exist yet
- Tested in Chrome only, and not on a real phone

## Credits

Photos come from [Unsplash](https://unsplash.com) and icons from [Lucide](https://lucide.dev). The DeFacto name belongs to its owner and is used here only for learning.
