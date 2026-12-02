# Deluxe Store

[![Backend CI](https://github.com/ZeekJager/Furniture-Store/actions/workflows/backend.yml/badge.svg)](https://github.com/ZeekJager/Furniture-Store/actions/workflows/backend.yml)
[![Frontend CI](https://github.com/ZeekJager/Furniture-Store/actions/workflows/frontend.yml/badge.svg)](https://github.com/ZeekJager/Furniture-Store/actions/workflows/frontend.yml)

A full-stack furniture store: a React storefront backed by a Spring Boot API, in one repository.

![Deluxe Store home page: a full-width living-room photo behind the headline "Quiet comfort, made to last"](docs/screenshots/home.webp)

## Screenshots

<table>
  <tr>
    <td width="50%"><img src="docs/screenshots/home-featured.webp" alt="Featured products: a beige sectional, a king platform bed and a tufted queen bed"><br><sub><b>Featured pieces</b> with discount badges and hover motion</sub></td>
    <td width="50%"><img src="docs/screenshots/home-showcase.webp" alt="Full-width room photo with the heading Made to be lived in"><br><sub><b>"Made to be lived in"</b>, a parallax room photo</sub></td>
  </tr>
  <tr>
    <td><img src="docs/screenshots/shop.webp" alt="Shop page with search, category, company, sort, price and free-shipping filters"><br><sub><b>Shop</b>: search, filter, sort, grid or list</sub></td>
    <td><img src="docs/screenshots/product.webp" alt="Product page for a green velvet three-seat sofa with colour and amount pickers"><br><sub><b>Product page</b>: colours, stock and add to cart</sub></td>
  </tr>
  <tr>
    <td><img src="docs/screenshots/cart.webp" alt="Cart with two items and an order summary showing shipping and 15% VAT"><br><sub><b>Cart</b> with shipping and 15% VAT</sub></td>
    <td><img src="docs/screenshots/login.webp" alt="Split-screen login page with a room photo and a demo account button"><br><sub><b>Login</b> with a one-click demo account</sub></td>
  </tr>
  <tr>
    <td colspan="2"><img src="docs/screenshots/shop-dark.webp" alt="Shop page in the dark green theme"><br><sub><b>Dark theme</b>, saved per visitor</sub></td>
  </tr>
</table>

<p>
  <img src="docs/screenshots/mobile-home.webp" alt="Home page on a phone showing featured pieces" width="260">
  &nbsp;
  <img src="docs/screenshots/mobile-product.webp" alt="Product page on a phone for a cream accent chair" width="260">
</p>

Product photos are from [Pexels](https://www.pexels.com/license/) and are free to use.
Screenshots are of the local production build.

## Repository layout

| Folder      | What it is                                          | Stack                                         |
| ----------- | --------------------------------------------------- | --------------------------------------------- |
| `backend/`  | REST API: products, cart, orders, auth              | Java 17, Spring Boot 3, Spring Security, JPA  |
| `frontend/` | Storefront UI                                       | React, Vite, Redux Toolkit, React Query, Tailwind |
| `docs/`     | Test plans and recorded test results                |                                               |

The two apps are independent builds that live side by side. The frontend talks to the
backend only over HTTP (`/api`), so each one can be built, tested and deployed on its own.

## Run locally

Start the API first, then the storefront, in two terminals.

**Backend** (port 8080):

```bash
cd backend
./mvnw spring-boot:run -Dspring-boot.run.profiles=dev
```

The `dev` profile turns on the H2 console (`/h2-console`), DEBUG logging, and the staff demo
accounts `seller1` and `admin`. Without it the API runs with production defaults: INFO logging,
no H2 console, and only the demo shopper account.

**Frontend** (port 4321; the dev server proxies `/api` to the backend):

```bash
cd frontend
cp .env.example .env.local
npm install
npm run dev
```

Open http://localhost:4321. The demo account is `user1` / `password1`.

## Deploy

The API runs on Render (Docker, from `render.yaml`), the database on Neon, and the storefront on
Vercel, which forwards `/api` to Render so cookies stay first-party. Step by step:
[docs/deploy.md](docs/deploy.md).

## Tests and CI

| | Command | What it covers |
| --- | --- | --- |
| Backend | `cd backend && ./mvnw test` | Admin-only endpoints, address ownership, CSRF, cart sync and checkout (JUnit, MockMvc) |
| Frontend | `cd frontend && npm test` | Cart reducer, API adapters, URL-to-API params, form inputs, scroll reveal (Vitest, Testing Library) |
| Frontend | `cd frontend && npm run lint` | ESLint, must report 0 problems |

GitHub Actions runs each app's workflow only when that app's folder changes: `backend.yml` runs
`./mvnw verify`, and `frontend.yml` runs lint, tests and the production build.

## Performance

Measured on the production build (`npm run build`) and with Hibernate statistics:

| | Before | After |
| --- | --- | --- |
| Hero images (4) | 726 kB | 176 kB (re-cropped to 880×1100 for the split hero) |
| Logo | 36 kB (a PNG wrapped in an SVG) | none: the wordmark is text in the display font |
| Main JavaScript bundle (gzip) | 118.9 kB | 117.0 kB; About, Contact, Login, Register, Checkout and Orders load on demand |
| SQL statements for one page of 9 products | 22 | 4 |

Most of the main bundle is React, React Router, axios, React Query and Redux. The app's own code
is about 9 kB gzipped.

## History

This repository merges two earlier repositories with `git subtree`, so their full commit
history is kept:

- `Deluxe-Store-Backend` → `backend/`
- `Deluxe-Store-Frontend` → `frontend/`

The imported commits recorded their files at the old repository's root, so
`git log -- backend/` only shows commits made after the merge. To see an app's
earlier history, follow the second parent of its import commit:

```bash
git log --oneline "$(git log --format=%H -1 --grep='into backend/')^2"
git log --oneline "$(git log --format=%H -1 --grep='into frontend/')^2"
```

## Credits

The storefront UI started from John Smilga's React course. The API, the integration
and the fixes were written for this project.
