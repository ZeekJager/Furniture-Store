# Deluxe Store storefront

The React storefront for Deluxe Store: browse and filter furniture, pick a colour, keep a cart,
sign in, check out and see your order history. Part of the
[Deluxe Store monorepo](../README.md). It talks to the [Spring Boot API](../backend/README.md).

**Stack:** React 18, Vite 6, React Router 6 (loaders, actions, lazy routes), TanStack Query,
Redux Toolkit, axios, Tailwind CSS with DaisyUI, Vitest and Testing Library.

## Design

- **Themes:** `deluxe` (forest green on warm cream) and `deluxe-dark`, defined as DaisyUI themes in
  `tailwind.config.js`. The moon/sun button switches them and the choice is saved.
- **Type:** Anton for headings (`.display`), Inter for text and JetBrains Mono for small labels
  and prices (`.eyebrow`), loaded from Google Fonts in `index.html`.
- **Motion:** `components/Reveal.jsx` fades and slides sections in as they scroll into view, and
  `<Lines>` slides headings up line by line. The hero cycles through rooms, the room band
  scrolls, the "Made to be lived in" photo moves with a slight parallax and each page fades in on
  navigation. All of it is plain CSS and `IntersectionObserver`, with no animation library, and
  it switches off when the system asks for reduced motion.

## Run it

Start the API first (see the backend README), then:

```bash
cp .env.example .env.local
npm install
npm run dev
```

Open http://localhost:4321 and use **try the demo account** to sign in as `user1`.

The dev server runs on port 4321 because Windows reserves a range around Vite's default 5173 on
some machines. It proxies `/api` and `/images` to `BACKEND_URL`, so in development the browser
sees one origin and the auth cookie needs no CORS setup.

| Script | What it does |
| --- | --- |
| `npm run dev` | Dev server with hot reload (React Query Devtools: the flower button, bottom left) |
| `npm test` / `npm run test:watch` | Unit tests once, or on every change |
| `npm run lint` | ESLint (CI requires 0 problems) |
| `npm run build` / `npm run preview` | Production build, and a local server for it |

## How it works

```
src/api/         the only code that knows the API: axios client, CSRF handling, and
                 adapters that turn Spring DTOs into the shapes components use
src/pages/       one file per route; data loads in React Router loaders, forms post to actions
src/components/  UI pieces (filters, product grid, cart, checkout form, navbar)
src/features/    Redux slices: the cart (saved in localStorage) and the signed-in user and theme
```

- **Data fetching.** Route loaders call TanStack Query, which caches products by their exact filter
  parameters, so going back to a page is instant.
- **Adapter layer.** Components never see backend field names. `src/api/adapters.js` maps
  `productName` to `title`, `specialPrice` to `price`, 0-based pages to 1-based, and so on, so an
  API change touches one file.
- **Cart.** It lives in the browser while shopping, so it works signed out and survives a reload.
  At checkout it's synced to the server in one request, then the order is placed.
- **Auth.** Signing in sets an HttpOnly cookie that JavaScript can't read. The app only stores the
  user's id, name and roles.
- **CSRF.** `src/api/client.js` fetches a token from `GET /api/auth/csrf` once, sends it on every
  POST, PUT and DELETE, and retries once with a fresh token if it's rejected.
- **Code splitting.** About, Contact, Login, Register, Checkout and Orders load on demand.

## Configuration

| Variable | Used by | Value |
| --- | --- | --- |
| `BACKEND_URL` | dev server proxy | where the API runs locally, default `http://localhost:8080` |
| `VITE_API_URL` | production build | full API URL, e.g. `https://<your-api>.onrender.com/api`. Leave it empty locally. |

## Credits

The storefront UI started from John Smilga's React course project. The Spring Boot integration,
the adapter layer, cookie auth, CSRF handling, tests and the fixes were written for this project.
