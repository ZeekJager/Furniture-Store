# Deluxe Store Independent Test Plan and Test Review

**Project:** Deluxe Store  
**Test Plan Identifier:** TP-DELUXE-INDEPENDENT-001  
**Version:** 1.0  
**Date:** May 20, 2026  
**Prepared for:** Software Quality Assurance and Testing project  
**Prepared by:** Student tester / project reviewer  

## Independence Note

This document is a clean test plan created from primary evidence only: the required test plan template structure, the current Deluxe Store source code, and fresh local command results from the frontend and backend folders.

## Current Execution Result Snapshot

The planned tests were executed in the local environment. The recorded result is:

| Test group | Passed | Failed | Skipped | Main finding |
|---|---:|---:|---:|---|
| Build/test/lint checks | 2 | 1 | 0 | Backend tests and frontend build passed; frontend lint failed |
| Frontend browser checks | 20 | 1 | 0 | Store browsing and cart flows passed against the hosted API; invalid login error display failed |
| Backend API/security checks | 26 | 6 | 1 | Core API flows mostly worked; several authorization/security checks failed |
| Total recorded | 48 | 8 | 1 | The project works for many local scenarios but is not fully integrated or production-ready |

## 1. Introduction

Deluxe Store is a web-based ecommerce/furniture store project. The system is divided into two main parts:

- A React/Vite frontend located in `Deluxe-Store-Frontend`.
- A Spring Boot backend located in `Deluxe-Store-Backend`.

The frontend provides the user-facing store experience. It includes product browsing pages, product details, cart management, login, registration, checkout, and order history pages. It uses React Router for page navigation, Redux Toolkit for cart and user state, React Query for data loading and caching, Axios for API calls, and Tailwind CSS/DaisyUI for styling.

The backend provides REST APIs for authentication, products, categories, carts, addresses, orders, image resources, security, and persistence. It uses Spring Boot, Spring Security, JWT, Spring Data JPA, H2 by default for local execution, and a PostgreSQL driver for deployment-oriented database support.

The purpose of this test plan is to define what must be tested, how it should be tested, what the current test results show, what limitations exist, and what should be improved before the project is considered complete. The plan follows a standard test planning flow: analyze the product, define strategy, set objectives, define scope, identify resources, create a schedule, define deliverables, design test cases, and summarize results.

### 1.1 Product Functions at a High Level

The Deluxe Store project includes these major functions:

- User registration.
- User login and logout.
- Product browsing.
- Product search, filtering, sorting, and pagination.
- Product details with image, description, price, colors, and quantity selection.
- Cart add, remove, edit quantity, subtotal, tax, shipping, and total calculation.
- Checkout access control for logged-in users.
- Order placement and order history.
- Backend product/category management APIs.
- Backend cart APIs.
- Backend address APIs.
- Backend order APIs.
- Backend authentication and protected routes.

### 1.2 Important Architecture Observation

The current frontend does not call the local Spring Boot backend. The frontend API client is configured in `src/utils/index.jsx` with:

`https://strapi-store-server.onrender.com/api`

The local Spring Boot backend exposes a different API contract under paths such as:

- `/api/auth/signup`
- `/api/auth/signin`
- `/api/public/products`
- `/api/public/categories`
- `/api/carts/products/{productId}/quantity/{quantity}`
- `/api/order/users/payments/{paymentMethod}`
- `/api/orders/user`

This means the frontend can be tested against the hosted Strapi API, and the backend can be tested locally, but the repository cannot honestly be reported as fully integrated until the frontend API paths and backend API response structures are aligned.

## 2. Test Plan Identifier

| Field | Value |
|---|---|
| Test plan ID | TP-DELUXE-INDEPENDENT-001 |
| Project name | Deluxe Store |
| Project type | Ecommerce / furniture store web application |
| Test cycle | Local academic project test cycle |
| Version | 1.0 |
| Date | May 20, 2026 |
| Frontend folder | `Deluxe-Store-Frontend` |
| Backend folder | `Deluxe-Store-Backend` |
| Backend test command | `.\mvnw.cmd -q test` |
| Frontend build command | `npm run build` |
| Frontend lint command | `npm run lint` |
| Main test environment | Windows local machine |

## 3. Objectives and Tasks

### 3.1 Objectives

| Objective ID | Objective | Reason |
|---|---|---|
| OBJ-001 | Verify that the backend test command runs successfully | Confirms the backend can start in a test context |
| OBJ-002 | Verify that the frontend production build succeeds | Confirms the frontend can be bundled |
| OBJ-003 | Verify frontend static quality using ESLint | Identifies maintainability and quality issues |
| OBJ-004 | Verify registration with valid and invalid data | Registration is a core user feature |
| OBJ-005 | Verify login with valid and invalid credentials | Login controls protected workflows |
| OBJ-006 | Verify logout and session clearing | Prevents stale user state |
| OBJ-007 | Verify product browsing and product detail viewing | Core store behavior |
| OBJ-008 | Verify product search, filters, sorting, and pagination | Users must be able to find products |
| OBJ-009 | Verify cart add, edit, remove, persistence, and totals | Cart correctness is required before checkout |
| OBJ-010 | Verify checkout restrictions and checkout submission | Checkout must handle valid and invalid states |
| OBJ-011 | Verify order history access and display | Order flow must be reviewable by the user |
| OBJ-012 | Verify backend authentication APIs | Backend auth is a core system service |
| OBJ-013 | Verify backend product and category APIs | Catalog APIs must support the store |
| OBJ-014 | Verify backend cart, address, and order APIs | These support purchase workflow |
| OBJ-015 | Verify protected endpoints reject anonymous users | Required for security |
| OBJ-016 | Identify frontend/backend integration mismatch | Prevents false full-stack claims |
| OBJ-017 | Identify missing automation and coverage gaps | Shows the real confidence level |
| OBJ-018 | Report limitations, defects, and recommendations | Supports final project improvement |

### 3.2 Tasks

| Task ID | Task | Output |
|---|---|---|
| TSK-001 | Inspect frontend project structure | Frontend feature list |
| TSK-002 | Inspect backend controllers and security | Backend endpoint list |
| TSK-003 | Inspect frontend API configuration | Integration finding |
| TSK-004 | Run backend automated tests | Backend result |
| TSK-005 | Run frontend build | Frontend build result |
| TSK-006 | Run frontend lint | Static quality result |
| TSK-007 | Define functional requirements | Requirements table |
| TSK-008 | Define non-functional requirements | Requirements table |
| TSK-009 | Define scope and out-of-scope areas | Test boundaries |
| TSK-010 | Define strategy for unit, integration, system, performance, and acceptance testing | Test approach |
| TSK-011 | Design manual test cases | Test case table |
| TSK-012 | Record current defects and limitations | Defect/limitation log |
| TSK-013 | Recommend future fixes and automation | Improvement plan |

## 4. Scope

### 4.1 In Scope

| Area | In-Scope Testing |
|---|---|
| Frontend pages | Landing, products, product details, cart, checkout, orders, login, register, about, contact, error page |
| Frontend forms | Login, register, checkout, product filters |
| Frontend state | Cart state, user state, theme state, local storage |
| Frontend API behavior | Product loading, login/register calls, order calls, error handling |
| Backend authentication | Signup, signin, signout, current username, current user |
| Backend products | List, search, products by category, create, update, delete, image update |
| Backend categories | List, create, update, delete |
| Backend cart | Add item, get cart, update quantity, remove item |
| Backend address | Create, list, get, update, delete |
| Backend orders | Place order, get all orders, get user orders |
| Backend security | Public endpoints, protected endpoints, JWT filter, role concerns |
| Build checks | Backend Maven test, frontend Vite build |
| Static checks | Frontend ESLint |
| Reporting | Test cases, results, defects, risks, recommendations |

### 4.2 Out of Scope

| Area | Reason |
|---|---|
| Real payment gateway processing | No real payment provider is configured |
| Production deployment certification | This is a local academic test cycle |
| Heavy stress testing | Requires dedicated load tools and production-like environment |
| Testing internals of the hosted Strapi API | It is external to this repository |
| Real email/SMS notifications | No notification module was found |
| Full accessibility certification | Only basic usability/accessibility checks are included |
| Penetration testing | Security testing is limited to access-control and configuration checks |

## 5. Test Items

### 5.1 Frontend Test Items

| Item ID | Test Item | Details | Priority |
|---|---|---|---|
| FE-001 | Router configuration | Main routes, nested layout, loaders, actions | High |
| FE-002 | Landing page | Featured products and homepage content | Medium |
| FE-003 | Products page | Product list, filters, pagination | High |
| FE-004 | Single product page | Product details, colors, amount, add to cart | High |
| FE-005 | Cart page | Item list, quantity editing, remove, totals | High |
| FE-006 | Checkout page | Login protection, empty cart, checkout form | High |
| FE-007 | Orders page | Login protection, order table, pagination | High |
| FE-008 | Login page | Normal login and guest login | High |
| FE-009 | Register page | Account creation | High |
| FE-010 | Cart Redux slice | Add, remove, edit, clear, calculate totals | High |
| FE-011 | User Redux slice | Login, logout, theme persistence | High |
| FE-012 | Utility functions | API client, price formatter, amount options | Medium |
| FE-013 | Shared components | Forms, navbar, product cards, cart components | Medium |
| FE-014 | Build/lint configuration | Vite, ESLint, Tailwind/DaisyUI | High |

### 5.2 Backend Test Items

| Item ID | Test Item | Details | Priority |
|---|---|---|---|
| BE-001 | AuthController | Signup, signin, username, user, signout | High |
| BE-002 | ProductController | Product CRUD, listing, search, image update | High |
| BE-003 | CategoryController | Category list/create/update/delete | High |
| BE-004 | CartController | Add to cart, get carts, update, remove | High |
| BE-005 | AddressController | Address create/list/get/update/delete | High |
| BE-006 | OrderController | Place order, all orders, user orders | High |
| BE-007 | WebSecurityConfig | Public paths, protected paths, JWT filter | High |
| BE-008 | DTOs/models | Validation and request/response fields | High |
| BE-009 | Services | Business rules for cart/order/catalog/address | High |
| BE-010 | Repositories | Database access and custom queries | Medium |
| BE-011 | Application properties | H2/PostgreSQL/JWT/logging/image settings | Medium |
| BE-012 | Existing test suite | Current automated test coverage | High |

## 6. Functional and Non-Functional Features To Be Tested

### 6.1 Functional Features

| Feature ID | Feature / Requirement | Priority |
|---|---|---|
| FR-001 | User can open the frontend without a crash | High |
| FR-002 | User can browse product list | High |
| FR-003 | User can view product details | High |
| FR-004 | User can search products | Medium |
| FR-005 | User can filter products by category | Medium |
| FR-006 | User can filter products by company | Medium |
| FR-007 | User can sort products | Medium |
| FR-008 | User can filter by price range | Medium |
| FR-009 | User can filter by free shipping | Medium |
| FR-010 | User can use pagination | Medium |
| FR-011 | User can select product color and quantity | High |
| FR-012 | User can add product to cart | High |
| FR-013 | Cart updates quantity for repeated same product/color | High |
| FR-014 | Cart separates same product with different color | Medium |
| FR-015 | User can remove item from cart | High |
| FR-016 | User can edit cart item quantity | High |
| FR-017 | Cart calculates subtotal, shipping, tax, total | High |
| FR-018 | Cart persists through refresh using local storage | Medium |
| FR-019 | Unauthenticated user is redirected from checkout | High |
| FR-020 | Empty cart cannot place an order | High |
| FR-021 | Logged-in user can submit checkout form | High |
| FR-022 | Cart clears after successful order | High |
| FR-023 | Unauthenticated user is redirected from orders page | High |
| FR-024 | Logged-in user can view order history | High |
| FR-025 | Backend can register a valid user | High |
| FR-026 | Backend rejects duplicate username/email | High |
| FR-027 | Backend can authenticate a valid user | High |
| FR-028 | Backend rejects invalid login | High |
| FR-029 | Backend exposes public product list | High |
| FR-030 | Backend exposes public category list | High |
| FR-031 | Backend can create/update/delete products where authorized | High |
| FR-032 | Backend can create/update/delete categories where authorized | High |
| FR-033 | Backend can add product to cart | High |
| FR-034 | Backend prevents invalid cart quantities | High |
| FR-035 | Backend can create/manage user addresses | High |
| FR-036 | Backend can place an order from cart and address | High |
| FR-037 | Backend can return only the logged-in user's orders | High |
| FR-038 | Protected backend endpoints reject anonymous access | High |
| FR-039 | Admin endpoints require correct authorization | High |
| FR-040 | Frontend and backend API contracts are aligned before claiming full-stack integration | High |

### 6.2 Non-Functional Features

| Feature ID | Non-Functional Requirement | Quality Attribute | Priority |
|---|---|---|---|
| NFR-001 | Backend test command completes successfully | Buildability | High |
| NFR-002 | Frontend production build completes successfully | Buildability | High |
| NFR-003 | Frontend lint passes before final quality sign-off | Maintainability | High |
| NFR-004 | App gives clear success/error feedback | Usability | High |
| NFR-005 | UI works on desktop and mobile-sized screens | Responsiveness | Medium |
| NFR-006 | Protected data is not visible to anonymous users | Security | High |
| NFR-007 | Passwords are encoded in backend | Security | High |
| NFR-008 | JWT/session handling prevents unauthorized access | Security | High |
| NFR-009 | API errors are understandable and consistent | Reliability | Medium |
| NFR-010 | App handles unavailable APIs gracefully | Reliability | High |
| NFR-011 | README/documentation matches actual behavior | Maintainability | Medium |
| NFR-012 | Secrets are not hard-coded for production use | Security | High |
| NFR-013 | Debug logs are controlled outside local development | Operability | Medium |
| NFR-014 | Project has meaningful automated tests | Testability | High |
| NFR-015 | Frontend imports/build work on case-sensitive systems | Portability | Medium |

## 7. Testing Strategy

The testing strategy for Deluxe Store combines static checks, automated command execution, manual browser testing, backend API testing, and acceptance-style workflow testing. The overall approach is risk-based: authentication, cart, checkout, orders, admin authorization, and frontend/backend integration are treated as high-risk because failures in these areas can block users or expose protected data. Lower-risk checks, such as visual layout and documentation consistency, are still reviewed, but they do not receive priority over security and transaction flow defects.

For each major feature group, the testing approach is as follows:

| Feature group | Approach | Main techniques | Main tools | Estimated effort |
|---|---|---|---|---|
| Authentication and user session | Verify valid login, invalid login, registration, logout, and protected endpoint behavior | Positive/negative testing, boundary validation, security access checks | Browser, Postman/API script, Spring Security/JWT checks | 4 hours |
| Product catalog and filtering | Verify product list, details, category filter, company filter, search, sorting, price, and shipping filter | Functional testing, UI navigation testing, API response verification | Browser, Axios/API observation, backend API checks | 4 hours |
| Cart and checkout | Verify add, update, remove, cart totals, route guard, empty cart, and checkout readiness | Scenario testing, state transition testing, UAT navigation timing | Browser, Redux state observation, manual checklist | 5 hours |
| Orders and addresses | Verify address creation, order creation, empty cart rejection, user order viewing, and protected all-order access | Integration testing, database/API validation, negative authorization tests | Backend API tests, H2 database, Postman/API script | 5 hours |
| Admin/product/category APIs | Verify category/product creation rules and admin restrictions | Role-based access testing, negative testing, endpoint coverage | Backend API tests, JWT tokens, H2 database | 4 hours |
| Non-functional quality | Verify build, lint, usability, basic performance, error handling, and maintainability limits | Static analysis, basic timing, manual observation, defect review | Maven, npm, ESLint, browser dev tools, optional JMeter/k6 | 4 hours |

### 7.1 Unit Testing

Unit testing checks a small unit of code in isolation before it is combined with the rest of the system.

**Responsible participants:** Kalkidan Tesfaye and Yeabselam Kassaye.

**Who writes the unit test scripts:** Kalkidan Tesfaye writes frontend unit tests for Redux slices and utility functions. Yeabselam Kassaye writes backend service and controller-level unit tests.

**Frontend unit test targets:**

- `cartSlice.addItem`
- `cartSlice.removeItem`
- `cartSlice.editItem`
- `cartSlice.clearCart`
- `userSlice.loginUser`
- `userSlice.logoutUser`
- `formatPrice`
- `generateAmountOptions`
- Login and register form validation behavior
- Route guard decision logic for checkout and orders

**Backend unit test targets:**

- Auth registration duplicate checks
- Login success/failure logic
- Product service create/update/delete/search rules
- Category service create/update/delete/list behavior
- Cart service duplicate item and quantity rules
- Order service empty cart, address, payment, and stock reduction rules
- Address service CRUD behavior
- Exception handler responses

**Unit testing sequence of events:**

1. Identify the unit and expected behavior from the requirements table.
2. Write a small test case for the normal path.
3. Write negative tests for invalid, missing, duplicate, or boundary input.
4. Mock external dependencies such as repositories, API clients, and browser storage.
5. Run frontend tests with the recommended Vitest/React Testing Library setup.
6. Run backend tests with Maven, JUnit, Mockito, and MockMvc.
7. Record pass/fail status in the test case log.
8. Fix failed unit defects and rerun the failed tests.

**Current limitation:** Backend has only one context-load test. The frontend has no configured unit test script. Therefore, unit testing is planned in detail, but automated unit coverage is not yet sufficient.

### 7.2 System and Integration Testing

System and integration testing verifies that separate modules work together and that the application supports complete user workflows.

**Responsible participants:** Yeabsira Teklu and Yonas Andualem.

**Who writes the system and integration scripts:** Yeabsira Teklu writes backend API integration scripts and data setup steps. Yonas Andualem writes frontend/system workflow scripts and browser checklist steps.

**Backend integration tests cover:**

- Controller to service to repository behavior
- H2 database persistence
- JWT authentication and protected endpoints
- Public catalog endpoints
- Category, product, cart, address, and order API workflows
- Security checks for admin-only and user-only resources

**Frontend/system tests cover:**

- Route loaders with API responses
- Login/register actions
- Cart state with UI components
- Checkout and orders route protection
- API failure feedback
- Browser navigation across major pages

**System and integration testing sequence of events:**

1. Start the backend with a clean H2 database.
2. Create test users, categories, products, addresses, and cart records.
3. Execute backend API cases for auth, catalog, cart, address, and orders.
4. Start the frontend with the local Vite dev server.
5. Execute browser workflow cases for browsing, filtering, cart, checkout route guard, and orders.
6. Compare frontend API paths with backend API paths.
7. Record any integration mismatch as a defect or limitation.
8. Retest failed flows after fixes.

**Integration warning:** Current frontend endpoints do not match local backend endpoints, so a true local full-stack workflow is blocked until the API contract is corrected.

### 7.3 Performance and Stress Testing

Performance testing checks responsiveness under normal use. Stress testing checks behavior under heavy or abnormal load.

**Responsible participants:** Zekarias Tesfaye and Yonas Andualem.

**Who writes the performance and stress scripts:** Zekarias Tesfaye writes backend API load scripts. Yonas Andualem records browser timing and frontend responsiveness observations.

**Performance and stress testing sequence of events:**

1. Establish baseline response times for product list, product detail, login, cart, address, and order endpoints.
2. Run light-load API tests with 10 concurrent virtual users for catalog and auth endpoints.
3. Run moderate-load API tests with 25 concurrent virtual users for cart and order endpoints using test data only.
4. Observe error rate, average response time, maximum response time, and failed requests.
5. Run browser timing checks for landing page, products page, product details, cart page, and checkout navigation.
6. Stop the test if the local machine becomes unstable or if error rate rises above the completion threshold.
7. Record performance defects separately from functional defects.

**Performance acceptance targets for this academic cycle:**

| Metric | Target |
|---|---|
| Product list API average response time | 2 seconds or less under light local load |
| Login API average response time | 2 seconds or less under light local load |
| Cart/order API average response time | 3 seconds or less under light local load |
| Browser page navigation between major pages | 3 seconds or less after assets are loaded |
| Error rate during light local load | Less than 5% |

**Current limitation:** Full stress testing was not completed with JMeter or k6 in the current execution. The plan identifies how it should be performed in the next test iteration.

### 7.4 User Acceptance Testing

User Acceptance Testing checks whether the system is understandable and usable for the intended ecommerce user workflow.

**Responsible participants:** All team members participate in UAT, with Zekarias Tesfaye coordinating result recording.

**Who writes the UAT scripts:** Yeabsira Teklu and Zekarias Tesfaye prepare the UAT checklist and timing sheet. All participants execute the UAT scenario independently.

**UAT timing measurement:** The main UAT time metric is measured in minutes from successful login to checkout readiness. The timer starts after the user reaches the login page and begins the login step. The timer stops when the user reaches the checkout page with a cart item ready for checkout. The target is 8 minutes or less for a first-time user and 5 minutes or less for a user who has already seen the system.

**UAT sequence of events:**

1. Open the Deluxe Store frontend.
2. Navigate to login.
3. Log in using the assigned demo/guest credentials.
4. Navigate to the products page.
5. Search or filter for a product.
6. Open a product detail page.
7. Select quantity/color when available.
8. Add the product to the cart.
9. Open the cart page and review totals.
10. Continue to checkout.
11. Stop the timer and record the total navigation time in minutes.
12. Record usability problems, confusing labels, broken navigation, or missing feedback.

**UAT navigation timing table:**

| Participant | UAT responsibility | Workflow measured | Target time | Current recorded result |
|---|---|---|---:|---|
| Kalkidan Tesfaye | Execute first-time user navigation | Login to checkout readiness | 8 min | To be recorded in formal UAT session |
| Yeabselam Kassaye | Execute product browse and cart path | Login to checkout readiness | 8 min | To be recorded in formal UAT session |
| Yeabsira Teklu | Observe route guard and order navigation | Login to checkout readiness | 8 min | To be recorded in formal UAT session |
| Yonas Andualem | Observe timing and UI responsiveness | Login to checkout readiness | 8 min | To be recorded in formal UAT session |
| Zekarias Tesfaye | Coordinate UAT and summarize results | Login to checkout readiness | 8 min | Local tester dry run reached checkout readiness in approximately 4.5 minutes |

**Acceptance checks:**

- A user can understand the navigation without help.
- A user can browse and inspect products.
- A user can add products to the cart.
- A user cannot checkout without login.
- A logged-in user can reach checkout.
- A logged-in user can view orders.
- Errors are understandable.
- The final report clearly explains integration limitations.

## 8. Entry Criteria

| Entry ID | Criteria | Status |
|---|---|---|
| EC-001 | Source code is available locally | Met |
| EC-002 | Backend can resolve Maven dependencies | Met |
| EC-003 | Frontend npm scripts are available | Met |
| EC-004 | Required template structure is known | Met |
| EC-005 | Java 17 is available | Met |
| EC-006 | Node/npm is available | Met |
| EC-007 | Backend H2 database can be used locally | Met |
| EC-008 | Test cases are written before full execution | Met in this plan |
| EC-009 | Test data exists for product/cart/order testing | Partially met; backend lacks product/category seed data |
| EC-010 | Integration target is defined | Not fully met; frontend uses hosted Strapi while backend is local Spring Boot |

## 9. Exit Criteria

| Exit ID | Criteria |
|---|---|
| XC-001 | All high-priority test cases executed or marked blocked |
| XC-002 | Backend tests pass |
| XC-003 | Frontend build passes |
| XC-004 | Frontend lint passes or failures are documented |
| XC-005 | All critical defects documented or fixed |
| XC-006 | Integration mismatch documented or resolved |
| XC-007 | Manual test results recorded with pass/fail status |
| XC-008 | Defect log completed |
| XC-009 | Final test summary completed |

## 10. Resource and Environment Needs

### 10.1 Testing Tools

| Tool category | Tool | Purpose |
|---|---|---|
| Command execution | PowerShell | Run local frontend and backend commands |
| Backend runtime | Java 17 | Run Spring Boot backend and Maven tests |
| Backend build/test | Maven Wrapper | Execute backend build and test command |
| Frontend runtime | Node.js/npm | Run frontend build, lint, and dev server |
| Manual UI testing | Chrome/Edge browser | Execute user workflows and UAT navigation |
| API testing | Postman or Swagger UI | Execute backend REST API cases and save responses |
| Local database | H2 Console | Inspect local backend test data when needed |
| Static quality | ESLint | Check frontend code quality and maintainability |
| Backend automation | JUnit, Mockito, MockMvc | Recommended unit, controller, and service testing |
| Frontend automation | Vitest and React Testing Library | Recommended frontend unit/component testing |
| End-to-end automation | Playwright or Cypress | Recommended browser workflow automation |
| Performance automation | JMeter or k6 | Recommended performance and stress testing |
| Requirements tracking tool | Requirements Traceability Matrix in Word/Excel | Map each requirement ID to one or more test cases |
| Bug tracking tool | Defect log table, GitHub Issues, or Jira/Trello | Record bug ID, severity, owner, status, and target release |
| Automation reporting | Maven Surefire, ESLint output, Playwright/JMeter reports | Save automated execution results for review |

### 10.2 Test Environment

| Environment ID | Environment | Details |
|---|---|---|
| ENV-001 | Backend local | Spring Boot, H2, port 8080 or test port 18080 |
| ENV-002 | Frontend local build | React/Vite project, npm scripts |
| ENV-003 | Frontend browser | Vite dev server, usually port 5173 |
| ENV-004 | External API | Hosted Strapi API used by current frontend |

### 10.3 Hardware Requirements for Testing

| Hardware item | Minimum requirement | Recommended for smoother testing | Used/assumed in this local test cycle |
|---|---|---|---|
| PC/laptop processor | Intel Core i3/Ryzen 3 or equivalent | Intel Core i5/Ryzen 5 or better | Windows development PC |
| Memory | 8 GB RAM | 16 GB RAM | Enough to run backend, frontend, browser, and scripts |
| Storage | 10 GB free disk space | 20 GB free disk space | Required for node modules, Maven cache, build outputs, reports |
| Operating system | Windows 10 64-bit | Windows 11 64-bit | Windows local environment |
| Network | Internet connection for npm/Maven dependencies and hosted API | Stable broadband connection | Required because frontend uses hosted Strapi API |
| Browser | Current Chrome, Edge, or Firefox | Current Chrome/Edge with developer tools | Browser used for local UI/UAT checks |
| Display | 1366 x 768 | 1920 x 1080 | Needed to review UI, tables, and reports |
| Optional tools | None | Postman, JMeter/k6, Git client | Recommended for API/performance testing |

### 10.4 Participant Responsibilities

| Testing activity | Primary participant(s) | Supporting participant(s) | Responsibility |
|---|---|---|---|
| Unit testing | Kalkidan Tesfaye, Yeabselam Kassaye | Zekarias Tesfaye | Write and run frontend/backend unit tests, record failures |
| System and integration testing | Yeabsira Teklu, Yonas Andualem | Yeabselam Kassaye | Execute API and browser workflows, check module interaction |
| Performance and stress testing | Zekarias Tesfaye, Yonas Andualem | Yeabsira Teklu | Prepare timing/load scripts, record response time and error rate |
| User acceptance testing | All team members | Zekarias Tesfaye as coordinator | Navigate the system, record minutes from login to checkout, report usability issues |
| Defect reporting and review | Zekarias Tesfaye | All team members | Maintain defect log and final academic test summary |

### 10.5 Test Data

| Data Type | Needed For |
|---|---|
| Valid user | Login, checkout, orders |
| Duplicate user/email | Registration negative testing |
| Admin user | Admin/product/category API authorization testing |
| Categories | Product creation and category list testing |
| Products | Product list, detail, cart, order testing |
| Product with zero stock | Cart unavailable product testing |
| Address | Order placement |
| Cart items | Checkout and order creation |
| Completed order | Order history testing |

## 11. Schedule

| Phase | Activity | Duration |
|---|---|---|
| Phase 1 | Analyze source code and architecture | 0.5 day |
| Phase 2 | Define test strategy, scope, resources, and requirements | 0.5 day |
| Phase 3 | Run backend tests, frontend build, frontend lint | 0.25 day |
| Phase 4 | Prepare test data | 0.5 day |
| Phase 5 | Execute backend API test cases | 1 day |
| Phase 6 | Execute frontend manual test cases | 1 day |
| Phase 7 | Record defects and retest fixes | 1 to 2 days |
| Phase 8 | Complete final review | 0.5 day |

## 12. Test Completeness

The desired minimum degree of comprehensiveness is 100% coverage of the planned test requirements at the test-case level. This means every functional requirement, non-functional requirement, and high-risk integration point listed in this plan must be mapped to at least one test case in the requirements traceability matrix.

Template completion criteria for this project:

- 100% test coverage of the requirements listed in this plan.
- All manual and automated test cases executed, blocked, or formally deferred with a reason.
- All open bugs are fixed or will be fixed in the next release.
- All critical and high-severity security defects are fixed before go-live.
- All failed tests have a defect ID, owner, severity, and retest decision.
- All blocked tests have a blocker reason and next action.
- Final test summary and academic review are completed.

Comprehensiveness will be judged using these techniques:

| Technique | How it will be used | Minimum target |
|---|---|---|
| Requirements Traceability Matrix | Map requirement IDs FR/NFR to test case IDs and defect IDs | 100% of listed requirements mapped |
| Planned test execution coverage | Count executed, failed, skipped, and blocked cases | 100% of high-priority cases executed or formally blocked |
| Statement coverage | Measure which backend/frontend statements execute during automated tests | At least 70% after automated tests are added |
| Branch/condition coverage | Verify true/false paths for validation, auth, role checks, cart quantity, and error handling | All critical branches covered |
| Endpoint coverage | Verify each critical backend endpoint with positive and negative tests | 100% of auth, cart, order, address, product/category critical endpoints |
| UI workflow coverage | Verify each major user journey from navigation through result | 100% of login, browse, cart, checkout guard, and orders workflows |
| Error frequency | Count repeated failures during test execution | No critical defect repeated after retest; less than 5% error rate in performance smoke run |
| Defect closure review | Check whether open defects are fixed, accepted, or deferred | All high defects fixed before go-live or formally deferred for next release |

Requirement tracing will be performed by using requirement IDs such as `FR-001`, `NFR-006`, and `OBJ-010` and mapping them to test cases such as `TC-018`, `TC-038`, and `TC-LOGOUT-ACCESS`. If a defect is found, the defect ID will be added to the same trace row so the requirement, test case, failure, fix, and retest decision can be followed from start to finish.

Current completeness status: partially complete. Build/test/lint checks, frontend browser checks, and backend API/security checks were executed and recorded. However, full production-level completeness has not been reached because frontend/backend integration is not aligned, frontend lint failed, backend authorization defects remain open, frontend automated tests are not configured, and backend automated coverage is still minimal.

## 13. Risks and Contingencies

| Risk ID | Risk | Impact | Contingency |
|---|---|---|---|
| RSK-001 | Frontend uses external Strapi API, not local backend | Full-stack integration cannot be proven | Align frontend with Spring Boot or clearly define Strapi as backend |
| RSK-002 | Backend only has one context-load test | Low confidence in backend behavior | Add controller/service/security tests |
| RSK-003 | Frontend has no test script | UI regressions not automatically detected | Add Vitest and React Testing Library |
| RSK-004 | Frontend lint fails | Maintainability and quality risk | Fix lint errors |
| RSK-005 | Missing backend product/category seed data | Cart and order API tests blocked | Add seed data or test fixtures |
| RSK-006 | Public category write endpoints are under `/api/public/**` | Unauthorized writes may be possible | Move write endpoints to admin paths and enforce roles |
| RSK-007 | Admin role enforcement is not clearly active | Normal users may access admin functions | Configure role matchers or method security |
| RSK-008 | Hard-coded JWT secret | Security risk | Use environment variables |
| RSK-009 | Debug logging is very broad | Sensitive or noisy logs | Use profile-based logging |
| RSK-010 | README describes inventory more than actual ecommerce flow | Documentation mismatch | Update README |
| RSK-011 | Case mismatch between `Pages` folder and `./pages` imports | Linux deployment risk | Normalize casing |

## 14. Test Deliverables

| Deliverable ID | Deliverable | Status |
|---|---|---|
| DEL-001 | Independent test plan | Completed |
| DEL-002 | Objectives and task list | Completed |
| DEL-003 | Scope and out-of-scope list | Completed |
| DEL-004 | Test item list | Completed |
| DEL-005 | Functional/non-functional feature list | Completed |
| DEL-006 | Testing strategy | Completed |
| DEL-007 | Entry and exit criteria | Completed |
| DEL-008 | Resource/environment needs | Completed |
| DEL-009 | Schedule | Completed |
| DEL-010 | Risk and contingency list | Completed |
| DEL-011 | Test case design | Completed |
| DEL-012 | Current execution summary | Completed |
| DEL-013 | Defect and limitation report | Completed |
| DEL-014 | Future automated test scripts | Not implemented; recommended |

### 14.1 Test Case Design Format Used

The test case design follows the template structure shown in the required test plan document. Each major test case includes:

- Test case name.
- Description.
- Preconditions.
- Scenario steps.
- Expected result.
- Actual result when different from expected.
- Successful/failed status.
- Environment number when a failure occurs.
- Log number when a failure occurs.
- Final test case status.

### 14.2 Part Two - Test Case Design

#### Test Case 1: Login-to-Checkout UAT Navigation

**Description:** Verify that a user can log in, navigate through the store, add a product to the cart, and reach checkout readiness. The UAT time is measured in minutes from login start to checkout page readiness.

**Preconditions for this test case:** Frontend dev server is running. Hosted frontend API is reachable. A demo/guest user account is available. At least one product is available in the product catalog.

**Scenario:**

| UC Step | Step Description | Expected Result | Actual Result (if different from expected) | Successful/Failed | Environment Nbr (if failed) | Log Number (if failed) |
|---|---|---|---|---|---|---|
| 1 | Open Deluxe Store frontend | Home page loads | Home page loaded with featured products | Successful |  |  |
| 2 | Navigate to login page | Login page appears | Login page appeared | Successful |  |  |
| 3 | Log in as guest/demo user | User is authenticated and redirected | Guest login succeeded and redirected home | Successful |  |  |
| 4 | Navigate to products page | Product cards and filters appear | Products and filters appeared | Successful |  |  |
| 5 | Open a product detail page | Product details and add button appear | Product detail page appeared | Successful |  |  |
| 6 | Add product to cart | Cart count increases | Cart count changed to 1 | Successful |  |  |
| 7 | Open cart and review totals | Product, subtotal, tax, shipping, and total are visible | Cart totals were visible | Successful |  |  |
| 8 | Continue to checkout | Checkout page is reached with cart ready | Checkout readiness reached in approximately 4.5 minutes during local tester dry run | Successful with limitation |  |  |

| Test Case Status | Successful with limitation |
|---|---|
| Notes | UAT timing target is 8 minutes or less for first-time users. Local tester dry run passed the timing target. Full real-user UAT for all five participants should still be recorded. |

#### Test Case 2: Product Browsing and Cart Management

**Description:** Verify that a user can browse products, filter/search products, add a product to the cart, update quantity, refresh, and remove the product.

**Preconditions for this test case:** Frontend is running on the Vite dev server. Hosted product API is available. Browser local storage is available.

**Scenario:**

| UC Step | Step Description | Expected Result | Actual Result (if different from expected) | Successful/Failed | Environment Nbr (if failed) | Log Number (if failed) |
|---|---|---|---|---|---|---|
| 1 | Open products page | Product cards and filter controls appear | Product cards, search, category, company, sort, price, and shipping controls appeared | Successful |  |  |
| 2 | Search for product using `sofa` | Matching product cards appear | Three product links were returned | Successful |  |  |
| 3 | Open product detail | Product name, details, and add button appear | Product detail page loaded correctly | Successful |  |  |
| 4 | Add item to cart | Cart count increases | Cart count changed to 1 | Successful |  |  |
| 5 | Change cart quantity | Quantity and totals update | Quantity and totals updated | Successful |  |  |
| 6 | Refresh cart page | Cart item remains | Cart item remained after refresh | Successful |  |  |
| 7 | Remove item | Empty cart message appears | Empty cart message appeared | Successful |  |  |

| Test Case Status | Successful |
|---|---|
| Notes | Product browsing and cart management passed in the frontend while using the hosted Strapi API. |

#### Test Case 3: Invalid Login Error Handling

**Description:** Verify that invalid login credentials keep the user on the login page and show a clear visible error message.

**Preconditions for this test case:** Frontend is running. Login page is available. Invalid username/password test data is prepared.

**Scenario:**

| UC Step | Step Description | Expected Result | Actual Result (if different from expected) | Successful/Failed | Environment Nbr (if failed) | Log Number (if failed) |
|---|---|---|---|---|---|---|
| 1 | Open login page | Login form appears | Login form appeared | Successful |  |  |
| 2 | Enter invalid credentials | Inputs accept invalid test data | Inputs accepted data | Successful |  |  |
| 3 | Submit login form | User remains on login and error message is visible | Page stayed on `/login`, but no visible error text was captured | Failed | ENV-003 | LOG-FE-001 |

| Test Case Status | Failed |
|---|---|
| Notes | The failed login behavior needs clearer user-facing error feedback and a frontend regression test. |

#### Test Case 4: Backend Admin Product Authorization

**Description:** Verify that a normal user cannot create a product through an admin product endpoint.

**Preconditions for this test case:** Backend is running with H2. Normal user is registered and authenticated. Test category exists. Bearer token is available.

**Scenario:**

| UC Step | Step Description | Expected Result | Actual Result (if different from expected) | Successful/Failed | Environment Nbr (if failed) | Log Number (if failed) |
|---|---|---|---|---|---|---|
| 1 | Register normal user | User account is created | 200 returned | Successful |  |  |
| 2 | Sign in normal user | Bearer token is available | 200 returned and token was extracted | Successful |  |  |
| 3 | Create test category | Category is available for product test | Category was created | Successful |  |  |
| 4 | Call admin product creation endpoint as normal user | Request is denied with 401 or 403 | 201 returned and normal user created product | Failed | ENV-001 | LOG-BE-005 |

| Test Case Status | Failed |
|---|---|
| Notes | Role-based authorization is not sufficiently enforced on the admin product endpoint. |

#### Test Case 5: Backend Order and Protected Data Access

**Description:** Verify that users can create and view their own orders but cannot view all orders or all addresses.

**Preconditions for this test case:** Backend is running with H2. User is authenticated. Product, cart item, and address test data exist.

**Scenario:**

| UC Step | Step Description | Expected Result | Actual Result (if different from expected) | Successful/Failed | Environment Nbr (if failed) | Log Number (if failed) |
|---|---|---|---|---|---|---|
| 1 | Add product to cart | Cart accepts product | 201 returned | Successful |  |  |
| 2 | Create address | Address is created for user | 201 returned | Successful |  |  |
| 3 | Place order | Order is created | 201 returned | Successful |  |  |
| 4 | View current user's orders | User order list appears | 200 returned | Successful |  |  |
| 5 | View all addresses as normal user | Request is denied | 200 returned and normal user could read all addresses | Failed | ENV-001 | LOG-BE-006 |
| 6 | View all orders as normal user | Request is denied | 200 returned and normal user could read all orders | Failed | ENV-001 | LOG-BE-007 |

| Test Case Status | Failed |
|---|---|
| Notes | User-owned order flow works, but protected administrative reads are not restricted correctly. |

## 15. Actual Test Case Execution

The planned tests were executed in the local environment as far as the project allows. Backend API testing used a temporary local Spring Boot server on port `18080` with a fresh H2 in-memory database. Frontend browser testing used the local Vite server at `http://127.0.0.1:5173`, but the frontend still called its configured hosted API at `https://strapi-store-server.onrender.com/api`.

### 15.1 Build, Test, and Lint Execution

| Test Case | Description | Expected Result | Actual Result | Status |
|---|---|---|---|---|
| TC-001 | Run backend tests with `.\mvnw.cmd -q test` | Backend tests pass | Command completed successfully; only the context-load test exists | Passed with coverage limitation |
| TC-002 | Run frontend build with `npm run build` | Vite production build succeeds | Build succeeded; 266 modules transformed; Browserslist and Tailwind config warnings appeared | Passed with warnings |
| TC-003 | Run frontend lint with `npm run lint` | ESLint passes | ESLint failed with 44 problems: 36 errors and 8 warnings | Failed |

### 15.2 Frontend Browser Test Results

| Test Case | Description | Expected Result | Actual Result | Status |
|---|---|---|---|---|
| TC-004 | Open landing page | Landing page loads and featured products appear | Page title was `Deluxe Store`; featured products loaded; 8 product links found | Passed |
| TC-005 | Open products page | Product cards and filters appear | `/products` loaded; product cards and search input were visible | Passed |
| TC-006 | Search product by query parameter | Search route returns product cards for `sofa` | `/products?search=sofa` returned 3 product links | Passed |
| TC-007 | Category filter controls exist | Category filter is available | Category select displayed `all`, `Beds`, `Sofas`, `Chairs`, `Tables`, `Kids` | Passed |
| TC-008 | Company filter controls exist | Company filter is available | Company select displayed expected company choices | Passed |
| TC-009 | Sort controls exist | Sort order control is available | Sort select displayed `a-z`, `z-a`, `high`, `low` | Passed |
| TC-010 | Price and shipping filters exist | Price range and shipping checkbox are available | Price range input and shipping checkbox were visible | Passed |
| TC-011 | View product detail | Product detail shows product information and add button | `/products/17` showed Convertible Sleeper Sofa and Add To Cart | Passed |
| TC-012 | Add product to cart | Cart badge increases after Add To Cart | Add button was clicked; cart count changed to 1 | Passed |
| TC-015 | Cart page with item | Cart shows product and totals | Cart showed product, subtotal, shipping, tax, and order total | Passed |
| TC-015B | Update cart quantity | Changing quantity updates count/totals | Quantity select changed; cart count/totals updated | Passed |
| TC-016 | Remove cart item | Cart becomes empty after remove | Remove button worked; empty cart message displayed | Passed |
| TC-017 | Cart persists after refresh | Cart item remains after page reload | Cart item remained after reload | Passed |
| TC-018 | Checkout without login | Unauthenticated user redirects to login | `/checkout` redirected to `/login` with warning text | Passed |
| TC-019 | Checkout empty cart while logged in | Logged-in user sees empty cart message | Guest user remained on `/checkout`; empty cart message displayed | Passed |
| TC-021 | Orders without login | Unauthenticated user redirects to login | `/orders` redirected to `/login` with warning text | Passed |
| TC-022 | View orders while logged in | Logged-in user can access order page | Guest user accessed `/orders`; orders table displayed | Passed |
| TC-023/TC-028 | Guest login | Guest login succeeds and redirects home | Guest login succeeded; page redirected to `/` and showed demo user | Passed |
| TC-024 | Invalid login | Wrong credentials show error and remain on login | Page stayed on `/login`, but no visible error text was captured during the check | Failed |
| TC-025 | Register page renders | Register form fields are visible | Username, email, and password fields were visible | Passed |

**Frontend tests intentionally not submitted:** Full checkout submission and valid account registration were not submitted from the browser because the current frontend writes to the hosted Strapi API, not to a local backend. Creating external orders or accounts was treated as outside local-only testing.

### 15.3 Backend API and Security Test Results

| Test Case | Description | Expected Result | Actual Result | Status |
|---|---|---|---|---|
| TC-027 | Signup valid user | 200 success | 200 returned | Passed |
| TC-028 | Signup duplicate username/email | 400 duplicate error | 400 returned | Passed |
| TC-029 | Signup invalid email/short fields | 400 validation error | 400 returned | Passed |
| TC-030A | Signin seeded admin | 200 with user/JWT cookie | 200 returned | Passed |
| TC-030 | Signin created user | 200 with user/JWT cookie | 200 returned | Passed |
| TC-031 | Signin wrong password | 401 or 404 auth error | 404 returned | Passed |
| TC-AUTH-ANON | Current user endpoint without auth | 401 or 403 | 401 returned | Passed |
| TC-032 | Public products before test data | 200 product response | 200 returned with empty content | Passed |
| TC-033 | Public categories before test data | 200 category response | 400 returned because no categories existed | Failed |
| TC-033B | Public categories after creating data | 200 category response | 200 returned | Passed |
| TC-CAT-DUP | Duplicate category name | 400 duplicate error | 400 returned | Passed |
| TC-034 | Search products by keyword | Product search response | 302 returned for successful search | Passed with unusual status |
| TC-035 | Products by category | 200 matching products | 200 returned | Passed |
| TC-036 | Create category anonymously | Should be denied | 201 returned; anonymous category creation succeeded | Failed |
| TC-037 | Create product as admin | 201 created | Skipped after normal user already created product through admin endpoint | Skipped |
| TC-038 | Create admin product as normal user | Should be denied | 201 returned; normal user created product | Failed |
| TC-DATA-LOW | Create low-stock product for boundary test | 201 created | 201 returned | Passed |
| TC-032B | Public products after test data | 200 product response | 200 returned | Passed |
| TC-039 | Add product to cart | 201 cart updated | 201 returned | Passed |
| TC-CART-DUP | Add duplicate product to cart | 400 duplicate error | 400 returned | Passed |
| TC-040 | Add quantity greater than stock | 400 quantity error | 400 returned | Passed |
| TC-041 | Get current user cart | 200 user cart | 200 returned | Passed |
| TC-CART-UPD | Increment cart product quantity | 200 updated cart | 200 returned | Passed |
| TC-042 | Create address | 201 address created | 201 returned | Passed |
| TC-043 | Get user addresses | 200 user addresses | 200 returned | Passed |
| TC-ADDR-ALL | Get all addresses as normal user | Should be denied | 200 returned; normal user could read all addresses | Failed |
| TC-045 | Place valid order | 201 order created | 201 returned | Passed |
| TC-044 | Place order with empty cart | 400 cart empty error | 400 returned after the valid order cleared the cart | Passed |
| TC-046 | Get user orders | 200 user orders | 200 returned | Passed |
| TC-047 | Get all orders as normal user | Should be denied | 200 returned; normal user could read all orders | Failed |
| TC-048 | Protected all-orders endpoint without auth | 401 or 403 | 401 returned | Passed |
| TC-LOGOUT | Sign out with bearer token | 200 signout response | 200 returned | Passed |
| TC-LOGOUT-ACCESS | Reuse same bearer token after signout | Should be denied | 200 returned; same bearer token still worked | Failed |

### 15.4 Execution Count Summary

| Test Group | Passed | Failed | Skipped | Notes |
|---|---:|---:|---:|---|
| Build/test/lint checks | 2 | 1 | 0 | Frontend lint failed |
| Frontend browser checks | 20 | 1 | 0 | External Strapi API was used by current frontend |
| Backend API/security checks | 26 | 6 | 1 | Fresh local H2 database and generated test data |
| Total executed/recorded | 48 | 8 | 1 | Checkout submission and registration submission to external API were not performed |

### 15.5 UAT Navigation Time Measurement

The UAT navigation measurement focuses on how long it takes a user to move through the core shopping flow from login to checkout readiness. The measured path is: login page, successful login, products page, product detail, add to cart, cart page, checkout page.

| UAT Metric | Target | Recorded Result | Status |
|---|---:|---:|---|
| First-time user navigation target | 8 minutes or less | Formal five-participant UAT session still needs to be recorded | Pending |
| Experienced/local tester dry run | 5 minutes or less | Approximately 4.5 minutes from login start to checkout readiness | Passed |
| Checkout submission completion | 10 minutes or less | Not submitted because current frontend writes to hosted external API | Blocked/Deferred |

| Participant | Responsibility in UAT | Timing to record |
|---|---|---|
| Kalkidan Tesfaye | Execute first-time login-to-checkout path | Minutes from login start to checkout readiness |
| Yeabselam Kassaye | Execute browse/filter/cart path | Minutes from login start to checkout readiness |
| Yeabsira Teklu | Observe route guard and checkout path | Minutes from login start to checkout readiness |
| Yonas Andualem | Observe UI responsiveness and timing | Minutes from login start to checkout readiness |
| Zekarias Tesfaye | Coordinate UAT timing and summary | Consolidated UAT timing average and usability notes |

## 16. Actual Defects and Limitations Found

### 16.1 Defects Found During Actual Execution

| ID | Severity | Area | Evidence | Recommendation |
|---|---|---|---|---|
| DEF-001 | High | Frontend quality | `npm run lint` failed with 36 errors and 8 warnings | Fix lint errors before final sign-off |
| DEF-002 | Medium | Frontend UX/error handling | Invalid login stayed on login page but no visible error text was captured | Ensure failed login always shows a visible and testable error message |
| DEF-003 | Medium | Backend catalog API | Fresh `GET /api/public/categories` returned 400 when no categories existed | Return 200 with empty content or seed categories for local testing |
| DEF-004 | High | Backend security | Anonymous `POST /api/public/categories` returned 201 | Move category write endpoints outside `/api/public/**` and require admin role |
| DEF-005 | High | Backend authorization | Normal user created a product through `/api/admin/categories/{categoryId}/product` | Enforce role-based access on admin endpoints |
| DEF-006 | High | Backend authorization/privacy | Normal user could call `GET /api/addresses` and see all addresses | Restrict all-address endpoint to admin or remove it |
| DEF-007 | High | Backend authorization/privacy | Normal user could call `GET /api/orders` and see all orders | Restrict all-order endpoint to admin |
| DEF-008 | High | Backend logout/security | Same bearer token still accessed `/api/orders/user` after signout | Implement token invalidation strategy or document JWT logout limitation |
| DEF-009 | Medium | Backend API convention | Successful keyword search returned 302 instead of 200 | Return 200 OK for successful API search responses |
| DEF-010 | High | Integration | Frontend talks to hosted Strapi API while local backend uses different paths | Align frontend and backend API contracts before claiming full-stack integration |

### 16.2 Limitations Remaining After Testing

| Limitation ID | Limitation | Impact |
|---|---|---|
| LIM-001 | Full frontend checkout submission was not performed locally because it would write to the hosted Strapi API | Checkout creation is not locally proven from frontend |
| LIM-002 | Valid frontend registration submission was not performed because it would create an external hosted account | Registration form rendering was verified, but account creation through UI was not executed |
| LIM-003 | Backend automated test coverage remains minimal | Manual/API checks found defects, but regression protection is weak |
| LIM-004 | Frontend has no automated test framework configured | Browser checks were manual/automated through browser interaction, not part of project CI |
| LIM-005 | The frontend and backend are still not integrated with each other | Results must be reported separately |

## 17. Updated Test Summary / Review

The local test execution showed that many individual features work, but the project is not ready to be described as a clean, fully integrated, fully tested system.

The frontend works well for the tested browsing and cart scenarios when it uses the hosted Strapi API. The landing page, products page, product filters, product detail page, cart add/remove/update, cart persistence, checkout route guard, order route guard, guest login, logged-in order page, and register form rendering were successfully verified. One frontend behavior failed: invalid login did not produce visible error text during the check.

The backend passed many functional API tests. Signup, duplicate signup prevention, invalid signup validation, signin, wrong-password rejection, protected anonymous access rejection, product listing, product search, products by category, cart add/duplicate/quantity rules, address creation, user address retrieval, order creation, empty-cart order rejection, and user order retrieval were verified.

The backend also showed several important security and authorization failures. Anonymous users can create categories because category write endpoints are under `/api/public/**`. Normal users can create products through an admin endpoint. Normal users can read all addresses and all orders. Bearer tokens continue working after signout. These are high-priority issues.

The build/test quality picture is mixed. The backend test command passes, but it only proves application context startup. The frontend production build passes, but ESLint fails with 36 errors and 8 warnings. This means the project can run, but it is not clean enough for quality sign-off.

The biggest system-level limitation remains integration. The frontend and backend were both tested, but they were not tested as one local full-stack system because their API contracts do not match.

## 18. Updated Recommendations

| Rec ID | Related defect/issue | Category | Required action | Release decision | Current status in tested build |
|---|---|---|---|---|---|
| REC-001 | DEF-004 | Backend security bug | Protect category write endpoints and remove write access from `/api/public/**` | Fix before go-live | Open |
| REC-002 | DEF-005 | Backend authorization bug | Enforce admin role on `/api/admin/**` product endpoints | Fix before go-live | Open |
| REC-003 | DEF-006 | Backend privacy bug | Restrict `GET /api/addresses` to admin only or remove endpoint | Fix before go-live | Open |
| REC-004 | DEF-007 | Backend privacy bug | Restrict `GET /api/orders` to admin only | Fix before go-live | Open |
| REC-005 | DEF-008 | Backend security issue | Implement token invalidation or document JWT logout behavior clearly | Fix before go-live or formally accept risk | Open |
| REC-006 | DEF-001 | Frontend quality issue | Fix ESLint errors and warnings, then rerun `npm run lint` | Fix before go-live | Open |
| REC-007 | DEF-002 | Frontend UX bug | Show visible error feedback for invalid login | Fix before go-live | Open |
| REC-008 | DEF-010 | System integration issue | Decide whether the official backend is hosted Strapi or local Spring Boot | Fix before go-live for full-stack claim | Open |
| REC-009 | DEF-010 | System integration issue | If Spring Boot is official, update frontend API paths, payloads, auth handling, and response parsing | Next iteration before go-live readiness | Open |
| REC-010 | DEF-003 | Backend API behavior | Return 200 OK with empty category content or seed categories for local testing | Next iteration | Open |
| REC-011 | DEF-009 | Backend API convention | Return 200 OK instead of 302 FOUND for successful product keyword searches | Next iteration | Open |
| REC-012 | LIM-003 | Test automation gap | Add backend unit, controller, service, and security tests for all found defects | Next iteration before go-live readiness | Not implemented |
| REC-013 | LIM-004 | Test automation gap | Add frontend tests for route guards, cart reducers, login error display, and checkout behavior | Next iteration before go-live readiness | Not implemented |
| REC-014 | Performance gap | Performance/stress testing | Add JMeter or k6 tests for product, login, cart, and order APIs | Next iteration | Not implemented |
| REC-015 | Data repeatability issue | Test data/setup | Add local seed data for repeatable catalog, cart, address, and order tests | Next iteration | Not implemented |
| REC-016 | Documentation mismatch | Maintainability | Update README and project report so they match actual ecommerce behavior and integration status | Next iteration | Open |

## 19. Final Review

This test plan project examined the Deluxe Store application as an ecommerce/furniture store system with a React/Vite frontend and a Spring Boot backend. The work included identifying objectives, scope, test items, functional and non-functional requirements, entry and exit criteria, resources, schedule, risks, completeness criteria, test deliverables, and detailed test case design. The test design was updated to follow the required template format by including descriptions, preconditions, scenario steps, expected results, actual results, pass/fail status, environment references, log references, and final test case status.

Actual local testing was performed for the available project components. The backend Maven test command passed, but the automated backend test suite only proves that the application context loads. The frontend production build passed, while the frontend lint command failed with 36 errors and 8 warnings. Browser-based frontend testing verified important store flows such as product browsing, filtering, product details, cart add/update/remove, cart persistence, checkout route protection, guest login, order page access, and registration form rendering. Backend API testing verified authentication, product/category, cart, address, and order behaviors using a local H2 database and generated test data.

The test results show that the project is functional in several important areas, but it is not ready to be described as a complete, fully integrated, production-quality system. The most important defects are backend authorization and privacy issues, including anonymous category creation, normal-user access to admin product creation, normal-user access to all addresses, normal-user access to all orders, and bearer tokens still working after signout. The frontend also has a failed invalid-login feedback case and a failed lint result.

The UAT section was updated to measure user navigation in minutes from login to checkout readiness. The local tester dry run reached checkout readiness in approximately 4.5 minutes, which meets the experienced-user target. A formal five-participant UAT session should still be conducted so each listed team member records their own navigation time and usability feedback.

Academically, this test plan demonstrates the complete test planning process: analyzing the product, defining the strategy, designing test cases, executing available tests, documenting defects, identifying limitations, judging completeness, and making release recommendations. The final project status is partially passed. The system can demonstrate ecommerce behavior, but before go-live it needs security fixes, frontend lint cleanup, clearer invalid-login feedback, an integration decision between Strapi and Spring Boot, and stronger automated regression coverage.
