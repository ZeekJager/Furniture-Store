# Deluxe Store API

The REST API behind the Deluxe Store storefront: products, categories, carts, addresses, orders
and authentication. Part of the [Deluxe Store monorepo](../README.md).

**Stack:** Java 17, Spring Boot 3.2, Spring Security, Spring Data JPA (Hibernate), PostgreSQL in
production and H2 locally, JJWT, springdoc-openapi, ModelMapper, JUnit 5 and MockMvc.

## Run it

```bash
./mvnw spring-boot:run -Dspring-boot.run.profiles=dev
```

The API starts on http://localhost:8080 with an in-memory H2 database and a seeded catalog of 21
products. If port 8080 is taken, add `-Dspring-boot.run.arguments=--server.port=8090` and point the
frontend's `BACKEND_URL` at the new port.

- Swagger UI: http://localhost:8080/swagger-ui/index.html
- H2 console (dev profile only): http://localhost:8080/h2-console

### Profiles

| | Default (production) | `dev` |
| --- | --- | --- |
| Accounts created | `user1` / `password1` (demo shopper) | also `seller1` / `password2` and `admin` / `adminPass` |
| H2 console | off | on |
| Logging | INFO | DEBUG for the app, Spring Security and SQL |

## How it works

```
controller/    REST endpoints (thin: validate input, call a service)
service/       business rules: cart sync, stock checks, order totals, address ownership
repositories/  Spring Data JPA repositories; product filters use JPA Specifications
model/         JPA entities
payload/       DTOs returned to the client; entities never leave the API
security/      JWT cookie auth, CSRF, role rules (WebSecurityConfig)
config/        constants (shipping fee, VAT), ModelMapper, the demo catalog seeder
```

**Authentication.** `POST /api/auth/signin` sets an HttpOnly JWT cookie. `AuthTokenFilter` reads
it on every request (or a `Bearer` header, for Swagger and Postman). JavaScript in the browser can
never read the token.

**CSRF.** State-changing requests need an `X-XSRF-TOKEN` header that matches the `XSRF-TOKEN`
cookie. A frontend on another domain can't read that cookie, so it gets the value from
`GET /api/auth/csrf`. Sign-in and sign-up are exempt.

**Roles.** `/api/admin/**` and the store-wide listings need `ROLE_ADMIN`. Every other non-public
endpoint needs a signed-in user, and customers can only reach their own addresses, cart and orders.

**Checkout.** The browser keeps the cart while shopping. At checkout, `PUT /api/carts/sync`
replaces the server cart in one transaction (merging colour variants and checking stock). Then the
order is placed with a total of items + 500 ETB shipping + 15% VAT, and stock goes down.

## Endpoints

All paths start with `/api`. 🔓 public · 👤 signed in · 🛡 admin.

| | Method and path | Purpose |
| --- | --- | --- |
| 🔓 | `POST /auth/signin`, `POST /auth/signup` | Sign in (username or email) and register |
| 🔓 | `GET /auth/csrf` | CSRF token for state-changing requests |
| 👤 | `GET /auth/user`, `POST /auth/signout` | Current user, sign out |
| 🔓 | `GET /public/products` | Products, filtered by `keyword`, `category`, `brand`, `maxPrice`, `freeShipping`, `featured`, paged and sorted |
| 🔓 | `GET /public/products/{id}`, `GET /public/products/brands` | One product, all brands |
| 🔓 | `GET /public/categories` | Categories |
| 👤 | `PUT /carts/sync`, `GET /carts/users/cart` | Replace and read the shopper's cart |
| 👤 | `POST /addresses`, `GET /users/addresses`, `GET/PUT/DELETE /addresses/{id}` | The shopper's own addresses |
| 👤 | `POST /order/users/payments/{method}`, `GET /orders/user` | Place an order, order history |
| 🛡 | `POST/PUT/DELETE /admin/categories…`, `POST /admin/categories/{id}/product`, `PUT/DELETE /admin/products/{id}`, `PUT /products/{id}/image` | Manage the catalog |
| 🛡 | `GET /orders`, `GET /carts`, `GET /addresses` | Store-wide listings |

Swagger UI lists every endpoint with its request and response schemas.

## Configuration

Every setting has a local default, so nothing is required to run it locally.

| Variable | Default | Production |
| --- | --- | --- |
| `SPRING_DATASOURCE_URL` | in-memory H2 | Postgres JDBC URL, e.g. from Neon |
| `SPRING_DATASOURCE_USERNAME` / `SPRING_DATASOURCE_PASSWORD` | `sa` / placeholder | database credentials |
| `SPRING_DATASOURCE_DRIVER_CLASS_NAME` | `org.h2.Driver` | `org.postgresql.Driver` |
| `JWT_SECRET` | empty: a random key per start (sessions end on restart) | **required**: 32+ random bytes, base64 (`openssl rand -base64 32`) |
| `JWT_COOKIE_SECURE` | `false` | `true` |
| `JWT_COOKIE_SAMESITE` | `Lax` | `None` when the frontend is on another domain |
| `FRONTEND_URL` | `http://localhost:4321` | the deployed storefront URL (CORS) |
| `IMAGE_BASE_URL` | `http://localhost:8080/images` | `https://<api-host>/images` |
| `PORT` | `8080` | set by the host |
| `SPRING_H2_CONSOLE_ENABLED` | `false` | `false` |
| `SEED_PRODUCTS` | `true` | `true` for a demo store |
| `SEED_STAFF_ACCOUNTS` | `false` | `false` |

## Tests

```bash
./mvnw test
```

24 tests: admin-only endpoints, address ownership, CSRF (including a regression test with a real
login cookie), cart sync and checkout, and a query-count test that keeps a page of products at a
few SQL statements.
