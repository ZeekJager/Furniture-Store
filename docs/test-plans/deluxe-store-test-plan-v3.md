# Deluxe Store Detailed Test Plan and Test Review

**Project:** Deluxe Store ecommerce / furniture store system  
**Test Plan Identifier:** TP-DELUXE-STORE-001  
**Version:** 3.0  
**Date:** May 20, 2026  
**Prepared for:** Software Quality Assurance and Testing project  
**Prepared by:** Student tester / project reviewer  
**Document type:** Test plan, test case design, execution review, limitations report

## Document Control

| Field | Value |
|---|---|
| Application under test | Deluxe Store |
| Application type | Full-stack ecommerce / furniture store application |
| Frontend project | `Deluxe-Store-Frontend` |
| Backend project | `Deluxe-Store-Backend` |
| Frontend technology | React 18, Vite, Redux Toolkit, React Router, React Query, Axios, Tailwind CSS, DaisyUI |
| Backend technology | Spring Boot 3.2.5, Java 17, Spring Security, JWT, Spring Data JPA, H2, PostgreSQL driver |
| Test approach | Standard IEEE 829-style planning flow: analyze product, define strategy, objectives, scope, resources, schedule, deliverables, and test cases |
| Local operating system | Windows |
| Current test date | May 20, 2026 |
| Current test result baseline | Backend automated test passed; frontend build passed; frontend lint failed |
| Major limitation | The frontend is connected to an external Strapi API, while this repository also contains a Spring Boot API with different endpoints and response structures |

## Revision History

| Version | Date | Description |
|---|---|---|
| 1.0 | May 15, 2026 | Initial project test plan draft |
| 2.0 | May 19, 2026 | Expanded test plan, requirements, test items, and limitation review |
| 3.0 | May 20, 2026 | Updated current test evidence, removed named slide references, expanded objectives, requirements, risks, limitations, smoke results, and test cases |

## 1. Introduction

Deluxe Store is a web-based ecommerce and furniture store system. The application is intended to let users browse furniture or store products, view product information, register, log in, manage a shopping cart, proceed to checkout, place orders, and review previous orders. The repository contains two separate project folders: a React/Vite frontend and a Spring Boot backend.

The frontend provides the user interface, route-based pages, product browsing screens, forms, cart state, user state, and API calls. It currently sends API requests to `https://strapi-store-server.onrender.com/api`, which is a hosted Strapi API. The backend provides local REST APIs for authentication, categories, products, carts, addresses, orders, file/image access, security, and persistence. The backend currently uses an H2 in-memory database by default and includes a PostgreSQL driver for deployment-style configuration.

This test plan defines the testing objectives, scope, test items, functional and non-functional features, strategy, resources, schedule, risks, test deliverables, test case design, and current test review. It is written as a detailed guide that can be used to execute manual tests, add future automated tests, and report the current quality status of the Deluxe Store project.

### 1.1 Product Summary

The product behaves like an ecommerce store with furniture inventory content. A guest user should be able to open the store, browse product listings, filter or search products, view product details, and add products to the cart. A registered user should be able to log in, go to checkout, submit shipping information, place an order, and view order history. The backend supports additional server-side features such as user registration, JWT authentication, product and category APIs, cart APIs, order APIs, address APIs, database models, and protected endpoints.

### 1.2 Architecture Summary

| Layer | Component | Purpose | Main Test Concern |
|---|---|---|---|
| Frontend UI | React pages and components | Display screens and forms | Routing, rendering, user workflows, validation messages |
| Frontend state | Redux Toolkit slices | Store cart, user, and theme state | Local storage persistence, totals, login/logout behavior |
| Frontend data fetching | Axios and React Query | Call APIs and cache route data | API base URL, request parameters, error handling |
| Frontend styling | Tailwind CSS and DaisyUI | Layout, responsiveness, theme | Usability, responsive behavior, build warnings |
| Backend API | Spring Boot controllers | Expose REST endpoints | Correct status codes, payloads, security, business behavior |
| Backend services | Service classes | Apply business rules | Cart rules, order rules, product/category rules |
| Backend security | Spring Security and JWT | Authenticate and protect endpoints | Anonymous access, role access, token/cookie handling |
| Backend data | H2 and JPA repositories | Store users, products, carts, orders, addresses | Data setup, persistence, validation, empty database behavior |

### 1.3 High-Level Functions

- User registration and duplicate account prevention.
- User login, logout, session persistence, and protected route behavior.
- Product listing with filters, sorting, price range, shipping flag, and pagination on the frontend.
- Product detail view with image, title, company, price, description, colors, quantity selection, and add-to-cart action.
- Cart management with add, remove, update quantity, subtotal, shipping, tax, and order total.
- Checkout protection for unauthenticated users and empty-cart conditions.
- Order submission and order history viewing.
- Backend authentication, product, category, cart, address, order, image, and security endpoints.
- Error handling and validation for invalid input, missing resources, unauthorized requests, and empty data.

## 2. Test Plan Identifier

| Field | Value |
|---|---|
| Test plan ID | TP-DELUXE-STORE-001 |
| Project name | Deluxe Store |
| Version | 3.0 |
| Test cycle | Local academic project test cycle |
| Test date | May 20, 2026 |
| Backend command used | `.\mvnw.cmd test` |
| Frontend build command used | `npm run build` |
| Frontend lint command used | `npm run lint` |
| Backend smoke target | `http://localhost:8080` |
| Frontend development target | `http://localhost:5173` |
| Test evidence basis | Source inspection, local command execution, backend smoke checks, provided document template structure, and standard test planning guidance |

All test cases, issues, evidence notes, and summary records should reference `TP-DELUXE-STORE-001` so that test objectives, executed checks, and defects remain traceable.

## 3. Objectives and Tasks

### 3.1 Objectives

The main objective is to determine whether Deluxe Store is ready for a course-level demonstration as an ecommerce/furniture store project, and to clearly document what works, what is untested, what is limited, and what needs improvement before the project can be considered reliable.

| Objective ID | Objective | Importance |
|---|---|---|
| OBJ-001 | Verify that the backend project compiles and automated tests run successfully | Confirms backend baseline health |
| OBJ-002 | Verify that the frontend builds successfully for production | Confirms frontend deployability baseline |
| OBJ-003 | Verify and report lint/static quality status | Shows maintainability and code quality risks |
| OBJ-004 | Verify user registration with valid data, duplicate usernames, duplicate emails, weak passwords, and invalid emails | Authentication is a core feature |
| OBJ-005 | Verify login with valid credentials, wrong password, unknown user, blank fields, and logout | Controls protected user flows |
| OBJ-006 | Verify guest browsing of products and product details | Product browsing is the main store workflow |
| OBJ-007 | Verify search, filtering, sorting, price range, shipping filter, and pagination behavior | Users must be able to find products |
| OBJ-008 | Verify cart add, update, remove, clear, total, tax, shipping, and local storage behavior | Cart correctness affects checkout |
| OBJ-009 | Verify checkout route protection, empty-cart handling, shipping form submission, and error handling | Checkout must handle valid and invalid states |
| OBJ-010 | Verify order creation and order history for logged-in users | Order flow completes the purchase journey |
| OBJ-011 | Verify backend public product and category APIs | Catalog data must be available to guests |
| OBJ-012 | Verify backend protected cart, order, address, and user APIs reject anonymous requests | Prevents unauthorized access |
| OBJ-013 | Verify backend admin/product/category restrictions | Admin-style functions must be protected correctly |
| OBJ-014 | Verify address create, read, update, and delete behavior | Addresses support order placement |
| OBJ-015 | Verify backend validation and error response consistency | Invalid requests should fail clearly |
| OBJ-016 | Verify frontend/backend integration decision and compatibility | Current API mismatch is the largest system limitation |
| OBJ-017 | Verify basic usability, responsiveness, and compatibility in modern browsers | Supports real user interaction |
| OBJ-018 | Verify documentation accuracy against the actual code | Prevents misleading project reporting |
| OBJ-019 | Identify missing automation and coverage gaps | Shows what the current tests do not prove |
| OBJ-020 | Produce a final test review with limitations, defects, and recommendations | Supports final reporting and improvement planning |

### 3.2 Testing Tasks

| Task ID | Task | Expected Output |
|---|---|---|
| TSK-001 | Review the required test plan template headings | Completed test plan structure |
| TSK-002 | Analyze frontend and backend architecture | List of modules and test items |
| TSK-003 | Inspect frontend routes, loaders, actions, API calls, and state slices | Frontend feature map |
| TSK-004 | Inspect backend controllers, services, security, DTOs, and configuration | Backend API and requirement map |
| TSK-005 | Identify functional requirements to test | Functional requirement list |
| TSK-006 | Identify non-functional requirements to test | Non-functional requirement list |
| TSK-007 | Run backend automated tests | Backend pass/fail result |
| TSK-008 | Run frontend production build | Frontend build result |
| TSK-009 | Run frontend lint | Static quality result and issue summary |
| TSK-010 | Smoke test local backend APIs | Basic live API evidence |
| TSK-011 | Check external frontend API availability | Confirm hosted API can respond |
| TSK-012 | Compare frontend API paths to backend API paths | Integration limitation report |
| TSK-013 | Design positive functional test cases | Manual test case table |
| TSK-014 | Design negative and boundary test cases | Manual test case table |
| TSK-015 | Design security/access-control tests | Security test case table |
| TSK-016 | Design non-functional tests | Usability, compatibility, performance, reliability checks |
| TSK-017 | Define entry and exit criteria | Test control criteria |
| TSK-018 | Define environment and resource needs | Tools, people, hardware, software, data |
| TSK-019 | Define schedule and deliverables | Execution timeline and artifacts |
| TSK-020 | Prepare test summary and recommendations | Final review section |

## 4. Scope

### 4.1 In Scope

| Scope Area | Included Testing |
|---|---|
| Frontend pages | Home, products, single product, cart, checkout, orders, login, register, about, contact, error page |
| Frontend navigation | Navbar, links, protected links, cart badge, route changes, error navigation |
| Frontend forms | Register form, login form, checkout form, filters, search, price range, checkbox, selects |
| Frontend data | Product data loading, metadata loading, order data loading, API failures |
| Frontend state | Cart state, user state, theme state, local storage persistence |
| Frontend cart | Add item, update amount, remove item, clear cart after checkout, subtotal, tax, shipping, order total |
| Frontend checkout | Login protection, empty cart handling, order submission, redirect behavior |
| Frontend order history | Login protection, pagination, empty order message, API error handling |
| Backend auth APIs | Signup, signin, signout, current username, current user |
| Backend product APIs | Add product, list products, products by category, keyword search, update product, delete product, update product image |
| Backend category APIs | List categories, create category, update category, delete category |
| Backend cart APIs | Add product to cart, get all carts, get current user's cart, update quantity, remove item |
| Backend order APIs | Place order, list all orders, list current user's orders |
| Backend address APIs | Create, list, get by ID, get logged-in user addresses, update, delete |
| Backend security | Public endpoints, protected endpoints, JWT filter, seeded users and roles |
| Database behavior | H2 local test database, empty database behavior, PostgreSQL deployment expectation |
| Quality checks | Maven tests, frontend build, frontend lint, dependency/config warnings |
| Reporting | Test cases, current execution results, limitations, defects, recommendations |

### 4.2 Out of Scope

| Out-of-Scope Item | Reason |
|---|---|
| Real payment gateway processing | No real payment provider or payment credentials are configured |
| Production deployment certification | Current testing is local, not a production release validation |
| Full performance/load testing with many virtual users | Requires dedicated tools and production-like infrastructure |
| Third-party Strapi server internals | The hosted Strapi service is external to this repository |
| Real notification testing | No email/SMS notification module was found |
| Physical mobile device lab testing | Only responsive/manual viewport checks are planned |
| Accessibility audit to WCAG completion level | Basic usability/accessibility checks are included, but full audit is out of scope |
| Penetration testing | Security testing is limited to basic authentication and authorization checks |
| Fixing the code | This document reports issues and recommendations; code fixes are a separate task |

### 4.3 Scope Notes

The most important scope boundary is that frontend testing and backend testing must be recorded separately unless the frontend API base URL is changed and the backend response format is adapted. A frontend test that passes against the external Strapi server does not prove that the local Spring Boot backend works with the React frontend.

## 5. Test Items

### 5.1 Frontend Test Items

| Item ID | Test Item | Description | Priority |
|---|---|---|---|
| FE-001 | `App.jsx` router | Routes, nested layout, loaders, actions, error elements | High |
| FE-002 | Landing page | Featured products and store entry point | Medium |
| FE-003 | Products page | Product listing, filters, query params, pagination | High |
| FE-004 | Single product page | Product details, colors, amount selector, add to cart | High |
| FE-005 | Cart page | Cart item list, totals, checkout navigation | High |
| FE-006 | Checkout page | Login guard, empty cart state, checkout form | High |
| FE-007 | Orders page | Login guard, order list, empty orders, pagination | High |
| FE-008 | Login page | Credential login and guest login | High |
| FE-009 | Register page | Account creation and error handling | High |
| FE-010 | Navigation components | Header, navbar, nav links, cart badge, protected links | Medium |
| FE-011 | Product components | Product grid, product list, featured products, filters | High |
| FE-012 | Cart components | Cart item, item list, totals, quantity editing | High |
| FE-013 | Form components | Input, select, range, checkbox, submit button | Medium |
| FE-014 | Redux cart slice | Add, remove, edit, clear, totals, local storage | High |
| FE-015 | Redux user slice | Login, logout, theme, local storage | High |
| FE-016 | Utility functions | Axios client, `formatPrice`, amount options | Medium |
| FE-017 | Build/lint config | Vite, ESLint, Tailwind/DaisyUI config | High |

### 5.2 Backend Test Items

| Item ID | Test Item | Description | Priority |
|---|---|---|---|
| BE-001 | AuthController | Signup, signin, username, current user, signout | High |
| BE-002 | ProductController | Create, read list, search, update, delete, image update | High |
| BE-003 | CategoryController | List, create, update, delete categories | High |
| BE-004 | CartController | Add product, retrieve cart, update quantity, remove product | High |
| BE-005 | OrderController | Place order, list all orders, list user orders | High |
| BE-006 | AddressController | Create, list, get, update, delete addresses | High |
| BE-007 | Services | Business rules for products, categories, carts, orders, addresses | High |
| BE-008 | Repositories | JPA persistence and custom query behavior | Medium |
| BE-009 | DTOs and models | Validation, fields, mapping, response structure | High |
| BE-010 | WebSecurityConfig | Public/private paths, JWT filter, password encoder, seeded users | High |
| BE-011 | WebConfig | CORS allowed origins and methods | Medium |
| BE-012 | Global exception handler | Validation, not found, API exception responses | High |
| BE-013 | Application properties | H2/PostgreSQL settings, JWT secret, logging, image paths | Medium |
| BE-014 | Backend test suite | Existing `contextLoads` test and future test classes | High |

### 5.3 Database and Configuration Test Items

| Item ID | Test Item | Description | Priority |
|---|---|---|---|
| DB-001 | H2 in-memory database | Local default test/development database | High |
| DB-002 | PostgreSQL configuration | Deployment database expected by README | Medium |
| DB-003 | Seeded users and roles | `user1`, `seller1`, `admin`, and roles | High |
| DB-004 | Empty catalog behavior | No categories/products on fresh H2 run | High |
| CFG-001 | API base URL | Frontend Strapi URL versus local backend URL | High |
| CFG-002 | CORS | Local frontend origins allowed by backend | Medium |
| CFG-003 | JWT secret | Secret is hard-coded in properties | High |
| CFG-004 | Logging | Debug logging enabled for Spring, Hibernate, Security | Medium |

## 6. Functional and Non-Functional Features To Be Tested

### 6.1 Functional Requirements

| Req ID | Functional Requirement | Test Priority |
|---|---|---|
| FR-001 | The frontend shall load the home/landing page without crashing | High |
| FR-002 | The frontend shall display featured products from the configured API | High |
| FR-003 | The products page shall display product cards with image, title, and price | High |
| FR-004 | The products page shall support search text filtering | Medium |
| FR-005 | The products page shall support category filtering | Medium |
| FR-006 | The products page shall support company filtering | Medium |
| FR-007 | The products page shall support sort order selection | Medium |
| FR-008 | The products page shall support price range filtering | Medium |
| FR-009 | The products page shall support free shipping filtering | Medium |
| FR-010 | The products page shall support pagination | Medium |
| FR-011 | The single product page shall display product image, title, company, price, description, colors, and amount | High |
| FR-012 | The user shall be able to select color and quantity before adding a product to the cart | High |
| FR-013 | The cart shall add a new item with selected product ID, color, amount, price, company, image, and title | High |
| FR-014 | The cart shall increase quantity when the same product/color combination is added again | High |
| FR-015 | The cart shall treat different color choices as different cart entries | Medium |
| FR-016 | The cart shall allow item removal | High |
| FR-017 | The cart shall allow quantity editing | High |
| FR-018 | The cart shall calculate subtotal, shipping, tax, and order total | High |
| FR-019 | The cart shall persist in local storage after page refresh | High |
| FR-020 | The checkout page shall redirect unauthenticated users to login | High |
| FR-021 | The checkout page shall display empty-cart message when cart total is zero | High |
| FR-022 | The checkout form shall collect name and address | High |
| FR-023 | The checkout action shall submit the order to the configured API | High |
| FR-024 | The cart shall clear after successful checkout | High |
| FR-025 | The orders page shall redirect unauthenticated users to login | High |
| FR-026 | The orders page shall display order rows and pagination for logged-in users | High |
| FR-027 | The login page shall authenticate valid users through the configured API | High |
| FR-028 | The login page shall reject invalid credentials and show an error | High |
| FR-029 | The guest login button shall authenticate the test user when the external API is available | Medium |
| FR-030 | The register page shall create a valid new account through the configured API | High |
| FR-031 | The register page shall reject invalid or duplicate registration data | High |
| FR-032 | The backend shall register users at `/api/auth/signup` | High |
| FR-033 | The backend shall prevent duplicate username and duplicate email registration | High |
| FR-034 | The backend shall authenticate valid users at `/api/auth/signin` | High |
| FR-035 | The backend shall reject invalid login credentials | High |
| FR-036 | The backend shall return current username and user details for authenticated users | Medium |
| FR-037 | The backend shall list products at `/api/public/products` | High |
| FR-038 | The backend shall search products by keyword | Medium |
| FR-039 | The backend shall list products by category | Medium |
| FR-040 | The backend shall create, update, delete, and upload images for products where authorized | High |
| FR-041 | The backend shall list categories at `/api/public/categories` | High |
| FR-042 | The backend shall create, update, and delete categories where authorized | High |
| FR-043 | The backend shall add products to the logged-in user's cart | High |
| FR-044 | The backend shall prevent adding duplicate cart items | High |
| FR-045 | The backend shall prevent cart quantity greater than available stock | High |
| FR-046 | The backend shall update product quantity in cart | High |
| FR-047 | The backend shall remove a product from cart | High |
| FR-048 | The backend shall create and manage user addresses | High |
| FR-049 | The backend shall place an order from the user's cart and selected address | High |
| FR-050 | The backend shall reject order placement when the cart is empty | High |
| FR-051 | The backend shall reduce product stock after order placement | High |
| FR-052 | The backend shall return only the logged-in user's orders from `/api/orders/user` | High |
| FR-053 | The backend shall reject protected endpoints without valid authentication | High |
| FR-054 | Admin-style endpoints shall require correct administrative authorization | High |
| FR-055 | Frontend and backend endpoints shall be aligned before a full integrated system test is claimed | High |

### 6.2 Non-Functional Requirements

| Req ID | Non-Functional Requirement | Test Priority |
|---|---|---|
| NFR-001 | The frontend production build shall complete without build failure | High |
| NFR-002 | The backend automated test command shall complete without build failure | High |
| NFR-003 | The frontend lint command shall pass before final release readiness | High |
| NFR-004 | The UI shall be usable on desktop and common mobile widths | Medium |
| NFR-005 | The application shall provide clear feedback for success and error states | High |
| NFR-006 | Protected pages shall not expose private order or cart data to anonymous users | High |
| NFR-007 | Backend protected endpoints shall return 401/403 as appropriate | High |
| NFR-008 | Admin endpoints shall not be available to normal users | High |
| NFR-009 | API error responses shall be consistent and understandable | Medium |
| NFR-010 | Frontend cart totals shall remain stable after refresh | High |
| NFR-011 | The app shall not depend on a case-insensitive file system for deployment | High |
| NFR-012 | Secrets shall not be hard-coded in source-controlled properties for production | High |
| NFR-013 | Debug logging shall not expose excessive details in production | Medium |
| NFR-014 | The backend shall respond to normal catalog requests within acceptable local response time | Medium |
| NFR-015 | The system shall include enough automated tests to detect core regressions | High |
| NFR-016 | The README and test report shall match actual project behavior | Medium |
| NFR-017 | Browser compatibility shall be checked in at least Chrome/Edge and one additional modern browser where available | Low |
| NFR-018 | The external API dependency shall be documented as a reliability risk | High |

## 7. Testing Strategy

The strategy separates testing into frontend testing, backend API testing, integration testing, system testing, acceptance testing, non-functional testing, and reporting. Because the frontend and backend currently do not share the same API contract, the plan must avoid claiming complete full-stack integration until the API mismatch is fixed.

### 7.1 Unit Testing

**Definition:** Unit testing verifies small units of code in isolation. For this project, unit testing should focus on frontend utility/reducer behavior and backend service/controller logic.

**Participants:** Student tester, frontend developer, backend developer, instructor/reviewer.

**Frontend unit test targets:**

- `cartSlice.addItem` adds new items and increases quantity for duplicates.
- `cartSlice.removeItem` removes the correct item and updates totals.
- `cartSlice.editItem` changes quantity and recalculates totals.
- `cartSlice.clearCart` resets cart state and local storage.
- `userSlice.loginUser` stores user and token.
- `userSlice.logoutUser` clears user state and local storage.
- `formatPrice` formats expected ETB output.
- `generateAmountOptions` creates the correct number of options.

**Backend unit test targets:**

- Auth registration validation and duplicate checks.
- Product service rules for creation, update, delete, keyword search, and category filtering.
- Category service rules for empty category list and duplicate or invalid data.
- Cart service rules for duplicate item, unavailable product, quantity greater than stock, update quantity, and delete item.
- Order service rules for empty cart, invalid address, stock reduction, payment details, and cart clearing.
- Address service rules for create, update, get by ID, get by user, and delete.
- Global exception handler responses.

**Current state:** Backend has only one automated test: `SbEcomApplicationTests.contextLoads`. No frontend test framework or test script is configured in `package.json`. Unit testing is therefore planned but not currently adequate.

### 7.2 System and Integration Testing

**Definition:** Integration testing verifies that modules work together. System testing verifies complete user workflows across the application.

**Participants:** Student tester, developer, reviewer/instructor, optional peer tester.

**Integration testing areas:**

- Frontend route loaders with configured API responses.
- Login/register form actions with authentication API.
- Checkout action with order API and authorization header.
- Orders loader with order history API.
- Backend controllers with services and H2 database.
- Backend security filter with protected endpoints.
- Backend CORS from `http://localhost:5173`.

**System testing workflows:**

1. Guest opens application.
2. Guest browses products.
3. Guest filters and searches products.
4. Guest opens product details.
5. Guest selects color/quantity and adds item to cart.
6. Guest views and edits cart.
7. Guest attempts checkout and is redirected to login.
8. User registers or logs in.
9. User returns to checkout and places order.
10. User views order history.
11. User logs out and protected pages become unavailable.

**Current integration limitation:** The frontend uses Strapi endpoints such as `/products`, `/products/{id}`, `/auth/local`, `/auth/local/register`, and `/orders`. The backend uses Spring Boot endpoints such as `/api/public/products`, `/api/auth/signin`, `/api/auth/signup`, `/api/order/users/payments/{paymentMethod}`, and `/api/orders/user`. A true local frontend-to-backend system test is blocked until those contracts are aligned.

### 7.3 Performance and Stress Testing

**Definition:** Performance testing checks response time and behavior under expected load. Stress testing checks behavior beyond normal capacity.

**Participants:** Student tester, developer, optional reviewer.

**Planned approach:**

- Basic local response checks for public product/category APIs.
- Browser observation for page load, filter use, cart interaction, and checkout.
- Manual repeated requests with Postman or PowerShell for simple backend endpoints.
- Future automated load tests using JMeter, k6, or similar tools after stable test data exists.

**Performance scenarios:**

- Load product listing with 50 products.
- Search/filter products repeatedly.
- Add multiple items to cart.
- Place several orders with seeded users.
- Verify backend returns protected endpoint errors quickly.

**Current state:** Full performance/stress testing is not completed. It is limited by missing realistic test data, no load script, and no production-like environment.

### 7.4 User Acceptance Testing

**Definition:** User acceptance testing confirms that the system is acceptable from the user's point of view.

**Participants:** Student tester as customer representative, instructor/reviewer, optional peer acting as end user.

**Acceptance criteria:**

- A user can understand the store navigation.
- A user can browse products and product details.
- A user can register or log in.
- A user can add products to cart and understand totals.
- A user cannot checkout without login.
- A logged-in user can place an order.
- A logged-in user can view orders.
- The final report accurately describes limitations and does not overclaim full integration.

### 7.5 Manual Testing Methodology

Manual testing should use the test case table in Section 15. For each case, the tester records:

- Test case ID.
- Description.
- Preconditions.
- Scenario.
- Steps.
- Expected result.
- Actual result.
- Successful/Failed status.
- Environment number if failed.
- Log number or defect ID if failed.

### 7.6 Automation Testing Methodology

Current automation is minimal. Recommended automation additions:

- Backend JUnit and Spring MockMvc tests for all controllers.
- Backend service tests with mocked repositories.
- Backend integration tests with H2 and seeded data.
- Frontend Vitest tests for reducers and utility functions.
- React Testing Library tests for core forms and protected routing.
- Playwright or Cypress E2E tests for product browsing, cart, login, checkout, and orders after the API contract is aligned.
- ESLint and build checks in CI.

### 7.7 Test Design Techniques

| Technique | How It Applies To Deluxe Store |
|---|---|
| Equivalence partitioning | Separate valid and invalid classes for registration, login, product IDs, address IDs, quantities, payment method, and protected requests |
| Boundary value analysis | Test minimum/maximum username length, password length, category name length, address field lengths, quantity values, and price range filter limits |
| Decision table testing | Checkout decisions depend on login state and cart state; order viewing depends on login state and API success |
| State transition testing | Guest becomes logged-in user, logged-in user logs out, empty cart becomes populated cart, populated cart becomes cleared cart after successful checkout |
| Use case testing | A shopper browses products, filters/searches, views a product, adds to cart, logs in, checks out, and reviews orders |
| Negative testing | Wrong password, duplicate account, invalid email, missing token, empty cart order, unavailable product, invalid IDs, unavailable API |
| API contract testing | Compare frontend request paths and payloads to backend controller paths and DTOs |
| Security testing | Confirm protected routes and APIs reject anonymous access; confirm admin actions require admin privileges |
| Regression testing | Rerun backend tests, frontend build, frontend lint, and high-priority manual cases after every fix |
| Exploratory testing | Use the browser to look for broken navigation, confusing messages, layout issues, and unexpected states not covered by scripted cases |

### 7.8 Requirement Traceability Approach

Every major requirement should trace to at least one test case. High-priority features should trace to both positive and negative tests. For example, registration should include valid registration, duplicate registration, invalid email, and short password cases. Checkout should include logged-out checkout, empty cart checkout, valid checkout, API failure, and order history verification.

Traceability should use this chain:

`Requirement ID -> Feature Area -> Test Case ID -> Execution Result -> Defect or Evidence ID`

## 8. Entry Criteria

| Entry ID | Entry Criteria | Current Status |
|---|---|---|
| EC-001 | Source code is available locally | Met |
| EC-002 | Backend dependencies can be resolved by Maven wrapper | Met |
| EC-003 | Frontend dependencies are installed and npm scripts are available | Met |
| EC-004 | Backend can run with H2 local database | Met |
| EC-005 | Frontend production build can be executed | Met |
| EC-006 | Test template sections are known | Met |
| EC-007 | Test environment is Windows local machine | Met |
| EC-008 | Basic test data exists or can be created | Partially met |
| EC-009 | Frontend/backend API contract is known | Met, but mismatched |
| EC-010 | Test cases are reviewed before execution | Pending for full manual run |

## 9. Exit Criteria

| Exit ID | Exit Criteria | Current Status |
|---|---|---|
| XC-001 | All planned high-priority test cases are executed | Not met |
| XC-002 | Backend automated tests pass | Met, but coverage is minimal |
| XC-003 | Frontend build passes | Met |
| XC-004 | Frontend lint passes | Not met |
| XC-005 | All critical security/access defects are fixed or documented | Documented, not fixed |
| XC-006 | Frontend/backend integration decision is recorded | Documented, not resolved |
| XC-007 | All failed tests have defect IDs or limitation notes | Partially met |
| XC-008 | Final test summary and recommendations are completed | Met in this report |
| XC-009 | Test deliverables are saved in the project docs folder | Met for this Markdown report |
| XC-010 | Project is ready for final demonstration | Partially met; frontend demo can work with external API, but local full-stack integration is not proven |

## 10. Resource and Environment Needs

### 10.1 Testing Tools

| Tool | Purpose | Required |
|---|---|---|
| Windows PowerShell | Run local commands and smoke checks | Yes |
| Java 17 | Run Spring Boot backend | Yes |
| Maven Wrapper | Build and test backend | Yes |
| Node.js and npm | Build/lint frontend | Yes |
| Vite | Frontend development/build server | Yes |
| ESLint | Static analysis for frontend | Yes |
| Browser | Manual UI testing | Yes |
| Postman or Swagger UI | Backend API testing | Recommended |
| H2 Console | Inspect local test database | Optional |
| Git | Version control and evidence tracking | Recommended |
| Spreadsheet or issue tracker | Defect tracking | Recommended |
| JUnit/MockMvc | Backend automated testing | Recommended |
| Vitest/React Testing Library | Frontend unit/component testing | Recommended |
| Playwright/Cypress | Future E2E testing | Recommended |
| JMeter/k6 | Future performance testing | Optional |

### 10.2 Test Environment

| Environment ID | Environment | Details |
|---|---|---|
| ENV-001 | Local backend test environment | Windows, Java 17, Spring Boot, H2 in-memory database, port 8080 |
| ENV-002 | Local frontend build environment | Windows, Node/npm, React/Vite project |
| ENV-003 | Frontend browser environment | Browser opening Vite app, normally `http://localhost:5173` |
| ENV-004 | External API environment | `https://strapi-store-server.onrender.com/api` |
| ENV-005 | Future integrated local environment | React frontend configured to call local Spring Boot backend |

### 10.3 Minimum Hardware

| Resource | Minimum Need |
|---|---|
| CPU | Dual-core processor or better |
| RAM | 8 GB recommended |
| Disk | At least 2 GB free for dependencies/build outputs |
| Network | Required for external Strapi API and dependency downloads |
| Browser | Modern Chrome/Edge/Firefox |

### 10.4 Test Data Needs

| Data Type | Example |
|---|---|
| Valid normal user | `qauser`, `qauser@example.com`, `password1` |
| Existing seeded user | `user1`, `password1` |
| Existing seeded seller | `seller1`, `password2` |
| Existing seeded admin | `admin`, `adminPass` |
| Invalid email | `bad-email` |
| Weak password | `123` |
| Duplicate account | Same username/email as existing account |
| Product data | Category, product name, description, price, quantity, discount, image |
| Address data | Street, building, city, state, country, pincode |
| Payment data | Payment method, payment gateway name, payment ID, status, response message |

### 10.5 People and Responsibilities

| Role | Responsibility |
|---|---|
| Test planner | Prepare the test plan, scope, objectives, schedule, entry criteria, exit criteria, and deliverables |
| Manual tester | Execute UI and API test cases, record actual results, attach evidence, and mark pass/fail/block status |
| Frontend tester | Run `npm run build`, run `npm run lint`, test browser pages, verify cart/user state, and report UI issues |
| Backend tester | Run `.\mvnw.cmd test`, execute API tests, verify security behavior, and review database/API limitations |
| Developer | Fix defects, clarify expected behavior, add missing tests, and align API contracts |
| Reviewer/instructor | Review test plan completeness, evidence quality, and whether conclusions match the actual results |

### 10.6 Test Data Preparation Plan

| Data Setup ID | Test Data Task | Purpose | Status |
|---|---|---|---|
| DATA-001 | Confirm seeded roles: user, seller, admin | Required for role/security tests | Backend creates roles on startup |
| DATA-002 | Confirm seeded users: `user1`, `seller1`, `admin` | Required for login and authorization tests | Backend creates users on startup |
| DATA-003 | Create at least three categories | Required for category list, product creation, product filtering | Needed |
| DATA-004 | Create at least six products across categories | Required for product list, search, cart, order tests | Needed |
| DATA-005 | Create products with different prices and stock quantities | Required for price, quantity, and stock boundary tests | Needed |
| DATA-006 | Create a product with zero stock | Required for unavailable product cart test | Needed |
| DATA-007 | Create valid address for normal user | Required for order placement | Needed |
| DATA-008 | Create duplicate registration account | Required for duplicate user/email tests | Can be created during test |
| DATA-009 | Create cart with at least one item | Required for cart update, delete, checkout, order tests | Needed |
| DATA-010 | Create completed order | Required for order history and order access tests | Needed |

Without DATA-003 through DATA-010, several backend cart and order tests remain blocked or only partially testable.

## 11. Schedule

| Phase | Activity | Estimated Duration | Output |
|---|---|---|---|
| Phase 1 | Review product, template, architecture, and codebase | 0.5 day | Product analysis and test items |
| Phase 2 | Define objectives, scope, requirements, risks, and strategy | 0.5 day | Test plan sections |
| Phase 3 | Run current verification commands | 0.25 day | Backend test, frontend build, lint results |
| Phase 4 | Execute backend smoke checks | 0.25 day | API smoke evidence |
| Phase 5 | Design manual test cases | 1 day | Functional, negative, security, non-functional cases |
| Phase 6 | Execute manual UI and API tests | 1 to 2 days | Actual results and defect records |
| Phase 7 | Fix or document defects | 1 to 3 days depending on scope | Updated defect log |
| Phase 8 | Retest failed high-priority cases | 0.5 to 1 day | Retest evidence |
| Phase 9 | Complete final review and submission document | 0.5 day | Final report |

## 12. Test Completeness

Testing will be considered complete when the following criteria are met:

| Completeness ID | Criteria |
|---|---|
| TCMP-001 | 100 percent of high-priority planned manual test cases are executed |
| TCMP-002 | All backend automated tests pass |
| TCMP-003 | Frontend production build passes |
| TCMP-004 | Frontend lint passes or all lint failures are documented as accepted limitations |
| TCMP-005 | All critical and high-severity defects are fixed or documented with a justified contingency |
| TCMP-006 | All blocked tests have a stated blocker and recommended resolution |
| TCMP-007 | Frontend/backend integration mismatch is either fixed or explicitly listed as not fully integrated |
| TCMP-008 | Test execution summary includes pass/fail/block counts |
| TCMP-009 | Test deliverables are saved and ready for review |

**Current completeness review:** Testing is not complete for release readiness. It is complete enough for a planning and current-quality review because build, backend automated test, lint, source inspection, and selected backend smoke checks were completed and documented.

## 13. Risks and Contingencies

| Risk ID | Risk | Impact | Likelihood | Contingency |
|---|---|---|---|---|
| RSK-001 | Frontend uses external Strapi API instead of local Spring Boot backend | Full-stack integration cannot be proven | High | Decide one backend source and align endpoints/response shapes |
| RSK-002 | Backend has only one context-load test | Bugs can pass undetected | High | Add controller, service, repository, and security tests |
| RSK-003 | No frontend test framework is configured | UI regressions are not automatically caught | High | Add Vitest and React Testing Library |
| RSK-004 | Frontend lint fails with 36 errors and 8 warnings | Maintainability and release quality risk | High | Fix lint issues and make lint a required CI check |
| RSK-005 | Fresh H2 database has no categories/products | Manual catalog/cart/order API tests are blocked | High | Add seed data or test fixtures |
| RSK-006 | Public category create/update endpoints are under `/api/public/**` | Unauthorized users may create or update categories | High | Move write endpoints under admin path and enforce roles |
| RSK-007 | Admin endpoints require authentication but not clear admin role enforcement | Normal users may perform admin actions | High | Enable method security or configure role matchers |
| RSK-008 | `/api/orders` returns all orders to any authenticated user | Privacy/security issue | High | Restrict to admin or remove public all-order endpoint |
| RSK-009 | Frontend imports use lowercase `pages` while folder is `Pages` | Deployment may fail on case-sensitive systems | Medium | Normalize folder/import casing |
| RSK-010 | Checkout/orders error condition uses `status === 401 || 403` | Redirect logic is always truthy on errors | Medium | Use `status === 401 || status === 403` |
| RSK-011 | JWT secret is hard-coded in properties | Security risk | High | Move secrets to environment variables |
| RSK-012 | Debug logging is enabled broadly | Logs may expose details and reduce performance | Medium | Use profile-specific logging |
| RSK-013 | README describes inventory management while code is ecommerce/cart/order | Documentation mismatch | Medium | Update README to match actual behavior |
| RSK-014 | Tailwind config uses ESM export in `.cjs` file | Lint/build warning and config risk | Medium | Use CommonJS syntax or rename to `.js/.mjs` appropriately |
| RSK-015 | External Strapi API can be unavailable or slow | Frontend demo may fail without code changes | Medium | Provide local mock data or connect local backend |

## 14. Test Deliverables

| Deliverable ID | Deliverable | Status |
|---|---|---|
| DEL-001 | Detailed test plan document | Completed in this file |
| DEL-002 | Test plan identifier and document control | Completed |
| DEL-003 | Objectives and task list | Completed |
| DEL-004 | Scope and out-of-scope list | Completed |
| DEL-005 | Test item list | Completed |
| DEL-006 | Functional and non-functional requirement list | Completed |
| DEL-007 | Testing strategy | Completed |
| DEL-008 | Entry and exit criteria | Completed |
| DEL-009 | Resource and environment needs | Completed |
| DEL-010 | Schedule | Completed |
| DEL-011 | Test completeness criteria | Completed |
| DEL-012 | Risk and contingency list | Completed |
| DEL-013 | Manual test case design | Completed |
| DEL-014 | Current execution summary | Completed |
| DEL-015 | Defect and limitation log | Completed |
| DEL-016 | Recommendations | Completed |
| DEL-017 | Future automated test suite | Recommended, not implemented |
| DEL-018 | Screenshots/API evidence attachments | Recommended during manual execution |

## 15. Test Case Design

The table below follows the required test case template idea: each test case has a description, preconditions, scenario, steps, expected result, actual result, status, environment, and log/defect reference. Cases marked "Planned" should be executed during the full manual test cycle. Cases with current evidence are based on local commands or backend smoke checks from May 20, 2026.

### 15.1 Build, Static Quality, and Environment Cases

| Test Case | Description | Precondition | Scenario / Steps | Expected Result | Actual Result | Status | Env | Log/Defect |
|---|---|---|---|---|---|---|---|---|
| TC-001 | Backend automated test command | Backend dependencies available | Run `.\mvnw.cmd test` in backend folder | Maven test succeeds | Tests run: 1, failures: 0, errors: 0, skipped: 0; build success | Successful | ENV-001 | EVD-001 |
| TC-002 | Frontend production build | Frontend dependencies installed | Run `npm run build` in frontend folder | Vite build succeeds | Build succeeded; 266 modules transformed; warning about browserslist and Tailwind config | Successful with warnings | ENV-002 | EVD-002 |
| TC-003 | Frontend lint | Frontend dependencies installed | Run `npm run lint` | ESLint passes with zero errors | Failed with 44 problems: 36 errors, 8 warnings | Failed | ENV-002 | DEF-001 |
| TC-004 | External product API availability | Network available | Request Strapi `/api/products?pagination[pageSize]=1` | API returns 200 with product data | 200 returned with product data | Successful | ENV-004 | EVD-003 |
| TC-005 | Backend server starts on port 8080 | Port 8080 free | Run Spring Boot backend | Server accepts requests | Server accepted requests during smoke run | Successful | ENV-001 | EVD-004 |

### 15.2 Frontend Functional Cases

| Test Case | Description | Precondition | Scenario / Steps | Expected Result | Actual Result | Status | Env | Log/Defect |
|---|---|---|---|---|---|---|---|---|
| TC-006 | Open landing page | Frontend dev server running | Visit `/` | Landing page loads without crash and featured products display | Not fully executed in browser in this cycle | Planned | ENV-003 | N/A |
| TC-007 | Browse product list | External API available | Visit `/products` | Product cards display with image, title, price | Not fully executed in browser in this cycle | Planned | ENV-003 | N/A |
| TC-008 | Search products | Products page loaded | Enter search term and submit | URL query updates and filtered products display | Not fully executed | Planned | ENV-003 | N/A |
| TC-009 | Filter by category | Products page loaded | Select a category and submit | Matching products display | Not fully executed | Planned | ENV-003 | N/A |
| TC-010 | Filter by company | Products page loaded | Select company and submit | Matching products display | Not fully executed | Planned | ENV-003 | N/A |
| TC-011 | Sort products | Products page loaded | Select sort order | Products display in selected order | Not fully executed | Planned | ENV-003 | N/A |
| TC-012 | Filter by price range | Products page loaded | Move price range and submit | Products at or below selected price display | Not fully executed | Planned | ENV-003 | N/A |
| TC-013 | Reset filters | Filter values applied | Click reset | Products route returns to default state | Not fully executed | Planned | ENV-003 | N/A |
| TC-014 | View product detail | Product list loaded | Click a product | Detail page displays image, title, company, price, description, colors | Not fully executed | Planned | ENV-003 | N/A |
| TC-015 | Add product to cart | Product detail loaded | Select color and amount, click Add To Cart | Item appears in cart and cart badge updates | Not fully executed | Planned | ENV-003 | N/A |
| TC-016 | Add same product/color twice | Item already in cart | Add same product/color again | Quantity increases, no duplicate row | Not fully executed | Planned | ENV-003 | N/A |
| TC-017 | Add same product different color | Product supports multiple colors | Select different color and add | Separate cart row appears | Not fully executed | Planned | ENV-003 | N/A |
| TC-018 | Update cart quantity | Cart has item | Change quantity dropdown | Totals and cart count update | Not fully executed | Planned | ENV-003 | N/A |
| TC-019 | Remove cart item | Cart has item | Click remove | Item is removed and totals update | Not fully executed | Planned | ENV-003 | N/A |
| TC-020 | Cart persistence | Cart has item | Refresh browser | Cart remains in local storage | Not fully executed | Planned | ENV-003 | N/A |
| TC-021 | Checkout without login | Cart has item, no user | Visit `/checkout` | User is redirected to login and warning shown | Logic exists in code; browser execution pending | Planned | ENV-003 | N/A |
| TC-022 | Checkout with empty cart | User logged in, cart empty | Visit `/checkout` | Empty cart message displays | Logic exists in code; browser execution pending | Planned | ENV-003 | N/A |
| TC-023 | Checkout with valid cart/user | User logged in, cart has item | Submit name and address | Order posts to API, cart clears, redirect to orders | Not fully executed | Planned | ENV-003 | N/A |
| TC-024 | Orders without login | No user | Visit `/orders` | User redirects to login and warning shown | Logic exists in code; browser execution pending | Planned | ENV-003 | N/A |
| TC-025 | View orders after checkout | User has orders | Visit `/orders` | Orders table displays order rows | Not fully executed | Planned | ENV-003 | N/A |
| TC-026 | Login valid user | Existing Strapi user | Submit valid credentials | User stored and redirected home | Not fully executed | Planned | ENV-003 | N/A |
| TC-027 | Login wrong password | Existing user | Submit wrong password | Error message appears; user not logged in | Not fully executed | Planned | ENV-003 | N/A |
| TC-028 | Guest login | External API available | Click guest user | Test account logs in | Not fully executed | Planned | ENV-003 | N/A |
| TC-029 | Register valid user | Unique user data | Submit registration | Account created and redirected to login | Not fully executed | Planned | ENV-003 | N/A |
| TC-030 | Register duplicate email | Existing email | Submit registration | Duplicate error shown | Not fully executed | Planned | ENV-003 | N/A |

### 15.3 Backend API Functional and Security Cases

| Test Case | Description | Precondition | Scenario / Steps | Expected Result | Actual Result | Status | Env | Log/Defect |
|---|---|---|---|---|---|---|---|---|
| TC-031 | List backend products | Backend running | GET `/api/public/products` | 200 with product response | 200 returned with empty product content on fresh H2 | Successful with data limitation | ENV-001 | EVD-004 |
| TC-032 | List backend categories | Backend running | GET `/api/public/categories` | 200 with category response | 400 returned because no category exists | Failed/data limitation | ENV-001 | DEF-002 |
| TC-033 | Access orders without auth | Backend running, no token | GET `/api/orders` | 401 unauthorized | 401 unauthorized | Successful | ENV-001 | EVD-004 |
| TC-034 | Signup valid backend user | Backend running | POST `/api/auth/signup` with unique data | 200 registration success | 200 returned | Successful | ENV-001 | EVD-004 |
| TC-035 | Signup duplicate backend user | User already exists | POST same signup body again | 400 duplicate user/email | 400 returned | Successful | ENV-001 | EVD-004 |
| TC-036 | Signin seeded admin | Seeded admin exists | POST `/api/auth/signin` with admin/adminPass | 200 with user info/JWT cookie | 200 returned | Successful | ENV-001 | EVD-004 |
| TC-037 | Signin wrong password | Backend running | POST `/api/auth/signin` with wrong password | 404 or auth error response | Not executed in smoke cycle | Planned | ENV-001 | N/A |
| TC-038 | Get current user without auth | Backend running, no token | GET `/api/auth/user` | Unauthorized or safe error | Not executed in smoke cycle | Planned | ENV-001 | N/A |
| TC-039 | Create category anonymously | Backend running, no token | POST `/api/public/categories` | Should be blocked for public user | Code path appears public because `/api/public/**` is permitted | Failed by design/security review | ENV-001 | DEF-003 |
| TC-040 | Admin product create as normal user | Normal user logged in | POST `/api/admin/categories/{id}/product` | Should be blocked unless admin | Role enforcement not clearly configured | Planned/security risk | ENV-001 | DEF-004 |
| TC-041 | Add product to cart | Authenticated user and product exists | POST `/api/carts/products/{productId}/quantity/{quantity}` | 201 cart updated | Blocked by missing product test data | Blocked | ENV-001 | LIM-001 |
| TC-042 | Add duplicate product to cart | Product already in cart | Repeat add product request | 400 duplicate cart item error | Blocked by missing product test data | Blocked | ENV-001 | LIM-001 |
| TC-043 | Add quantity greater than stock | Product stock known | Add quantity greater than available | 400 quantity error | Blocked by missing product test data | Blocked | ENV-001 | LIM-001 |
| TC-044 | Create address | Authenticated user | POST `/api/addresses` | 201 address created | Not executed in smoke cycle | Planned | ENV-001 | N/A |
| TC-045 | Place order with empty cart | Authenticated user, empty cart | POST `/api/order/users/payments/{paymentMethod}` | 400 cart empty | Not executed in smoke cycle | Planned | ENV-001 | N/A |
| TC-046 | Place order with valid cart/address | Authenticated user, cart, address | POST order request | 201 order created, stock reduced, cart cleared | Blocked by missing catalog/cart data | Blocked | ENV-001 | LIM-001 |
| TC-047 | Get user orders | Authenticated user | GET `/api/orders/user` | Only user's orders return | Not executed in smoke cycle | Planned | ENV-001 | N/A |
| TC-048 | Get all orders as normal user | Normal user token | GET `/api/orders` | Should be blocked unless admin | Endpoint is protected but not clearly role-restricted | Planned/security risk | ENV-001 | DEF-005 |

### 15.4 Non-Functional Cases

| Test Case | Description | Precondition | Scenario / Steps | Expected Result | Actual Result | Status | Env | Log/Defect |
|---|---|---|---|---|---|---|---|---|
| TC-049 | Responsive layout | Frontend running | Test desktop and mobile widths | Text and controls remain usable | Not executed in browser in this cycle | Planned | ENV-003 | N/A |
| TC-050 | Basic browser compatibility | Frontend running | Open app in Chrome/Edge and one more browser | Core flows work | Not executed in this cycle | Planned | ENV-003 | N/A |
| TC-051 | Error feedback | API failure simulated | Trigger invalid login/order | Clear toast or error is shown | Code includes toast handling; browser execution pending | Planned | ENV-003 | N/A |
| TC-052 | Case-sensitive build risk | Inspect import paths | Compare `./pages` imports with `Pages` folder | Folder/import casing should match | Mismatch found; Windows build passes but Linux risk exists | Failed/risk | ENV-002 | DEF-006 |
| TC-053 | Secrets/config review | Inspect properties | Check JWT secret and logging | Secrets should be externalized; debug logs should be profile-specific | Hard-coded JWT secret and broad debug logging found | Failed/risk | ENV-001 | DEF-007 |
| TC-054 | Documentation accuracy | Compare README to code | Review README features vs implementation | README should match app behavior | README says inventory management, code is ecommerce/cart/order | Failed | ENV-001/002 | DEF-008 |

### 15.5 Backend API Endpoint Inventory

| Area | Method | Endpoint | Expected Access | Test Notes |
|---|---|---|---|---|
| Auth | POST | `/api/auth/signup` | Public | Test valid user, duplicate username, duplicate email, invalid email, short password |
| Auth | POST | `/api/auth/signin` | Public | Test valid seeded users and invalid credentials |
| Auth | GET | `/api/auth/username` | Public by path rule, but meaningful when authenticated | Test anonymous and authenticated behavior |
| Auth | GET | `/api/auth/user` | Public by path rule, but code expects authentication principal | Test for safe anonymous behavior |
| Auth | POST | `/api/auth/signout` | Public by path rule | Test cookie clearing response |
| Products | GET | `/api/public/products` | Public | Test empty list, populated list, pagination, sorting, keyword/category params |
| Products | GET | `/api/public/categories/{categoryId}/products` | Public | Test valid and invalid category IDs |
| Products | GET | `/api/public/products/keyword/{keyword}` | Public | Test found and not found keywords |
| Products | POST | `/api/admin/categories/{categoryId}/product` | Should be admin only | Current config requires auth but not clear admin role |
| Products | PUT | `/api/admin/products/{productId}` | Should be admin only | Test normal user rejection after role enforcement |
| Products | DELETE | `/api/admin/products/{productId}` | Should be admin only | Test normal user rejection after role enforcement |
| Products | PUT | `/api/products/{productId}/image` | Should be admin or seller only | Current path is protected but not role-specific |
| Categories | GET | `/api/public/categories` | Public | Current fresh H2 returned 400 when empty |
| Categories | POST | `/api/public/categories` | Should not be public for write | Security risk because public path is permitted |
| Categories | PUT | `/api/public/categories/{categoryId}` | Should not be public for write | Security risk because public path is permitted |
| Categories | DELETE | `/api/admin/categories/{categoryId}` | Should be admin only | Current config requires auth but not clear admin role |
| Cart | POST | `/api/carts/products/{productId}/quantity/{quantity}` | Authenticated | Requires product test data |
| Cart | GET | `/api/carts` | Authenticated, possibly admin only | Should not expose all carts to normal users |
| Cart | GET | `/api/carts/users/cart` | Authenticated | Should return only logged-in user's cart |
| Cart | PUT | `/api/cart/products/{productId}/quantity/{operation}` | Authenticated | Test increment/decrement/delete behavior |
| Cart | DELETE | `/api/carts/{cartId}/product/{productId}` | Authenticated and owner/admin | Test ownership behavior |
| Address | POST | `/api/addresses` | Authenticated | Test validation and ownership |
| Address | GET | `/api/addresses` | Authenticated, possibly admin only | Should not expose all addresses to normal users |
| Address | GET | `/api/addresses/{addressId}` | Authenticated and owner/admin | Test invalid ID and ownership |
| Address | GET | `/api/users/addresses` | Authenticated | Should return logged-in user's addresses |
| Address | PUT | `/api/addresses/{addressId}` | Authenticated and owner/admin | Test invalid ID and validation |
| Address | DELETE | `/api/addresses/{addressId}` | Authenticated and owner/admin | Test invalid ID and ownership |
| Orders | POST | `/api/order/users/payments/{paymentMethod}` | Authenticated | Requires cart and address |
| Orders | GET | `/api/orders` | Should be admin only | Current config may expose all orders to any authenticated user |
| Orders | GET | `/api/orders/user` | Authenticated | Should return logged-in user's orders only |

### 15.6 Frontend Route Inventory

| Route | Component | Access Rule | Main Tests |
|---|---|---|---|
| `/` | Landing | Public | Loads featured products, navigation visible |
| `/products` | Products | Public | Search, filters, sorting, pagination, product cards |
| `/products/:id` | SingleProduct | Public | Product details, color, quantity, add to cart |
| `/cart` | Cart | Public | Empty cart, cart items, totals, proceed to checkout |
| `/about` | About | Public | Page renders |
| `/contact` | Contact | Public | Page renders |
| `/checkout` | Checkout | Logged-in user required | Redirect anonymous users, block empty cart, submit valid order |
| `/orders` | Orders | Logged-in user required | Redirect anonymous users, display orders |
| `/login` | Login | Public | Valid login, invalid login, guest login |
| `/register` | Register | Public | Valid registration, duplicate registration, invalid fields |

### 15.7 Requirement Traceability Matrix

| Requirement Group | Representative Requirements | Related Test Cases |
|---|---|---|
| Build and local setup | OBJ-001, OBJ-002, NFR-001, NFR-002 | TC-001, TC-002, TC-005 |
| Static quality | OBJ-003, NFR-003, NFR-015 | TC-003 |
| Frontend product browsing | FR-001 through FR-012 | TC-006 through TC-015 |
| Frontend cart | FR-013 through FR-019 | TC-015 through TC-020 |
| Frontend checkout/orders | FR-020 through FR-026 | TC-021 through TC-025 |
| Frontend auth | FR-027 through FR-031 | TC-026 through TC-030 |
| Backend auth | FR-032 through FR-036 | TC-034 through TC-038 |
| Backend catalog | FR-037 through FR-042 | TC-031, TC-032, TC-039, TC-040 |
| Backend cart | FR-043 through FR-047 | TC-041 through TC-043 |
| Backend address/order | FR-048 through FR-052 | TC-044 through TC-048 |
| Security/access control | FR-053, FR-054, NFR-006 through NFR-008 | TC-033, TC-039, TC-040, TC-048, TC-053 |
| Integration | FR-055, NFR-018 | TC-004, TC-023, TC-025, integration mismatch table |
| Usability/compatibility | NFR-004, NFR-005, NFR-017 | TC-049, TC-050, TC-051 |
| Documentation/config | NFR-011 through NFR-016 | TC-052, TC-053, TC-054 |

### 15.8 Defect Report Template

Use this format for each failed test or discovered issue:

| Field | Description |
|---|---|
| Defect ID | Unique ID such as `DEF-001` |
| Related test case | Test case that found the issue |
| Related requirement | Requirement affected by the issue |
| Title | Short defect name |
| Severity | Critical, High, Medium, Low |
| Priority | Fix now, fix before submission, fix later |
| Environment | Frontend, backend, database, browser, API |
| Preconditions | Required state before reproducing |
| Steps to reproduce | Numbered steps |
| Expected result | What should happen |
| Actual result | What happened |
| Evidence | Screenshot, command output, API response, or log |
| Root cause guess | Optional technical explanation |
| Recommendation | Suggested fix |
| Status | Open, fixed, retest, closed, deferred |

### 15.9 Manual Execution Checklist

Use this checklist during the actual manual test session:

| Checklist ID | Item | Done |
|---|---|---|
| CHK-001 | Confirm backend test command result is recorded | No |
| CHK-002 | Confirm frontend build result is recorded | No |
| CHK-003 | Confirm frontend lint result is recorded | No |
| CHK-004 | Start backend on port 8080 | No |
| CHK-005 | Confirm backend public products endpoint | No |
| CHK-006 | Confirm backend public categories endpoint | No |
| CHK-007 | Confirm protected endpoint rejects anonymous user | No |
| CHK-008 | Create or confirm category/product test data | No |
| CHK-009 | Test backend signup/signin/signout | No |
| CHK-010 | Test backend cart flow | No |
| CHK-011 | Test backend address flow | No |
| CHK-012 | Test backend order flow | No |
| CHK-013 | Start frontend on port 5173 | No |
| CHK-014 | Test frontend landing/products/product detail | No |
| CHK-015 | Test frontend filters/search/sort/pagination | No |
| CHK-016 | Test frontend cart add/edit/remove/persist | No |
| CHK-017 | Test frontend login/register | No |
| CHK-018 | Test frontend checkout/orders | No |
| CHK-019 | Record all failed cases in defect log | No |
| CHK-020 | Write final pass/fail/block summary | No |

## 16. Current Test Execution Summary

### 16.1 Commands Executed

| Check | Command | Result | Notes |
|---|---|---|---|
| Backend automated tests | `.\mvnw.cmd test` | Passed | Only one context-load test exists, so coverage is very limited |
| Frontend production build | `npm run build` | Passed | Build completed; warnings appeared |
| Frontend lint | `npm run lint` | Failed | 44 problems: 36 errors, 8 warnings |
| Backend public products smoke | GET `/api/public/products` | Passed with empty data | Returned 200 and empty product list |
| Backend public categories smoke | GET `/api/public/categories` | Failed/data limitation | Returned 400 because no categories exist |
| Backend protected orders smoke | GET `/api/orders` without auth | Passed | Returned 401 unauthorized |
| Backend signup smoke | POST `/api/auth/signup` | Passed | Valid user returned success |
| Backend duplicate signup smoke | POST same signup | Passed | Duplicate request returned 400 |
| Backend signin smoke | POST `/api/auth/signin` | Passed | Seeded admin login returned 200 |
| External product API check | GET Strapi products page size 1 | Passed | Returned 200 with product data |

### 16.2 Frontend Lint Failure Summary

| Issue Type | Example Location | Impact |
|---|---|---|
| Constant condition | `Orders.jsx`, `CheckoutForm.jsx` | `status === 401 || 403` is always truthy on error paths |
| Unused variables | `Register.jsx`, `CheckoutForm.jsx`, `cartSlice.js`, `main.jsx` | Reduces code cleanliness and may hide incomplete logic |
| Missing prop validation | Form and cart components | Violates current ESLint React rules |
| Tailwind config parse error | `tailwind.config.cjs` | `.cjs` file uses ESM export syntax |
| Fast refresh warnings | Multiple page/action files | Loaders/actions exported with components trigger warnings |

### 16.3 Current Pass/Fail Count

| Category | Passed | Failed | Blocked/Planned | Notes |
|---|---:|---:|---:|---|
| Automated command checks | 2 | 1 | 0 | Backend test/build pass; lint fails |
| Backend smoke checks | 5 | 1 | 0 | Category list fails on empty H2 data |
| External API availability | 1 | 0 | 0 | Strapi products endpoint responded |
| Designed manual frontend cases | 0 | 0 | 25 | Browser manual run still needed |
| Designed backend/API cases | 6 | 4 | 8 | Several blocked by missing data or security design risks |

## 17. Defects, Limitations, and Reporting

### 17.1 Defect and Limitation Log

| ID | Severity | Area | Finding | Evidence | Recommendation |
|---|---|---|---|---|---|
| DEF-001 | High | Frontend quality | ESLint fails with 36 errors and 8 warnings | `npm run lint` | Fix lint issues before final release readiness |
| DEF-002 | Medium | Backend data/API | Fresh H2 category list returns 400 instead of empty success response | Backend smoke GET `/api/public/categories` | Consider returning 200 with empty content or seed categories |
| DEF-003 | High | Backend security | Category create/update endpoints are under `/api/public/**`, which is permitted to anonymous users | `CategoryController`, `WebSecurityConfig` | Move write endpoints under admin path and enforce roles |
| DEF-004 | High | Backend security | Admin paths require authentication but no clear admin role enforcement is active | `WebSecurityConfig`, method security commented | Add role matchers or enable method security |
| DEF-005 | High | Backend security/privacy | `/api/orders` can expose all orders to any authenticated user if not role-restricted | `OrderController`, `WebSecurityConfig` | Restrict all-order list to admin only |
| DEF-006 | Medium | Frontend portability | Imports use `./pages` while folder is `Pages`; Windows passes but Linux may fail | Source inspection | Normalize directory/import casing |
| DEF-007 | High | Backend config/security | JWT secret is hard-coded and debug logging is enabled broadly | `application.properties` | Use environment variables and profile-specific logging |
| DEF-008 | Medium | Documentation | README describes furniture inventory while code supports ecommerce/cart/order behavior | README inspection | Update README to match actual project |
| DEF-009 | Medium | Frontend behavior | Error condition `status === 401 || 403` is always truthy | ESLint no-constant-condition | Replace with explicit status checks |
| DEF-010 | Medium | Frontend config | `tailwind.config.cjs` uses `export default` with CommonJS extension and `require` | ESLint/build warning | Use consistent module syntax |
| LIM-001 | High | Backend test data | Full cart/order API testing is blocked on fresh H2 because no product/category data exists | Smoke test and source review | Add seed data or test fixtures |
| LIM-002 | High | Integration | Frontend and backend API paths/response shapes do not match | Source inspection | Choose Strapi or Spring Boot as the true backend and align code |
| LIM-003 | High | Automation | Backend only has one context-load test | Test source inspection | Add meaningful automated coverage |
| LIM-004 | High | Automation | Frontend has no test script/framework | `package.json` | Add Vitest/RTL and E2E tests |
| LIM-005 | Medium | Performance | No automated performance/stress tests exist | Project inspection | Add JMeter/k6 after stable data exists |

### 17.2 Main Integration Mismatches

| Feature | Frontend API | Backend API | Impact |
|---|---|---|---|
| Register | `/auth/local/register` | `/api/auth/signup` | Frontend cannot register against local backend without changes |
| Login | `/auth/local` | `/api/auth/signin` | Request body and response body differ |
| Product listing | `/products` | `/api/public/products` | Path and response shape differ |
| Product detail | `/products/{id}` | No matching single-product GET endpoint found | Product detail cannot use backend directly |
| Orders create | `/orders` with Strapi `{ data: ... }` | `/api/order/users/payments/{paymentMethod}` | Order payload and path differ |
| User orders | `/orders` with Strapi auth | `/api/orders/user` | Response structure differs |
| Cart | Redux/local storage only | `/api/carts/...` | Frontend does not use backend cart APIs |
| Address | Checkout form sends name/address to Strapi order | Backend has `/api/addresses` and address IDs for orders | Checkout models differ |

## 18. Recommendations

| Priority | Recommendation |
|---|---|
| 1 | Decide whether the project backend is the hosted Strapi API or the local Spring Boot backend. Do not present both as integrated until endpoints match. |
| 2 | Fix frontend lint failures, especially constant conditions, unused variables, Tailwind config syntax, and prop validation/config rule choices. |
| 3 | Add backend seed data for categories/products so cart and order flows can be tested locally. |
| 4 | Add backend controller/service/security tests for auth, products, categories, carts, orders, and addresses. |
| 5 | Add frontend tests for reducers, utilities, protected route behavior, forms, and core components. |
| 6 | Add E2E tests after the API contract is aligned. |
| 7 | Enforce backend role authorization for admin and all-order endpoints. |
| 8 | Move secrets and debug logging into environment/profile-based configuration. |
| 9 | Update the README to describe the actual ecommerce/cart/order system. |
| 10 | Normalize frontend folder/import casing for cross-platform builds. |

## 19. Test Summary / Review

The current project has a working baseline but is not yet fully tested or fully integrated. The backend Maven test command passes, but the result is weak because only one context-load test exists. This proves that the Spring application context can start during tests; it does not prove that authentication, products, categories, carts, addresses, orders, security rules, validation, or database behavior are correct.

The frontend production build passes, which is a good sign for basic compile and bundle readiness. However, the lint command fails with 36 errors and 8 warnings. This is a real quality issue and should be reported. Some lint failures are style/configuration issues, but others reveal behavior risks, especially the always-truthy 401/403 redirect condition.

Backend smoke testing showed that the server can respond locally. Public products returned 200 with an empty list, protected orders correctly rejected anonymous access, signup worked, duplicate signup failed, and seeded admin login worked. However, category listing returned a 400 error on a fresh H2 database because no categories existed. That result should be reported as a data setup or API design limitation.

The largest project limitation is the frontend/backend mismatch. The React application currently talks to an external Strapi API, not the local Spring Boot API. Therefore, a successful frontend demo does not validate the Spring Boot backend, and a successful backend smoke test does not validate the React frontend's actual runtime API usage. This limitation must be clearly stated in the final submission.

From a quality perspective, the project is suitable for a course test plan and review if the limitations are honestly reported. For a stronger final project, the next work should focus on fixing lint, adding meaningful automated tests, adding local test data, enforcing backend roles, and deciding one backend API contract for the frontend.

## 20. Step-by-Step Execution Guide

1. Open the project in Windows at `C:\Users\zacha\Documents\GitHub\Deluxe`.
2. Run backend tests from `Deluxe-Store-Backend` using `.\mvnw.cmd test`.
3. Record total tests, failures, errors, skipped tests, and build result.
4. Run frontend build from `Deluxe-Store-Frontend` using `npm run build`.
5. Record build result and any warnings.
6. Run frontend lint from `Deluxe-Store-Frontend` using `npm run lint`.
7. Record all lint errors and warnings.
8. Start the backend locally and confirm `http://localhost:8080/api/public/products`.
9. Use Postman, Swagger UI, or PowerShell to test auth, public catalog, protected orders, signup, duplicate signup, and login.
10. Start the frontend locally with `npm run dev`.
11. Manually execute frontend test cases for product browsing, filtering, cart, checkout, login, register, and orders.
12. For every failed test, create a defect entry with severity, steps, expected result, actual result, environment, and recommendation.
13. Mark blocked tests separately when missing test data or API mismatch prevents execution.
14. Retest any fixed defects.
15. Complete the final test summary with pass/fail/block counts and remaining limitations.
