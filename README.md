# Deluxe Store

A full-stack furniture store: a React storefront backed by a Spring Boot API, in one repository.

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
./mvnw spring-boot:run
```

**Frontend** (port 4321; the dev server proxies `/api` to the backend):

```bash
cd frontend
cp .env.example .env.local
npm install
npm run dev
```

Open http://localhost:4321. The demo account is `user1` / `password1`.

## History

This repository merges two earlier repositories with `git subtree`, so their full commit
history is kept:

- `Deluxe-Store-Backend` → `backend/`
- `Deluxe-Store-Frontend` → `frontend/`

Use `git log -- backend/` or `git log -- frontend/` to see one app's history.

## Credits

The storefront UI started from John Smilga's React course. The API, the integration
and the fixes were written for this project.
