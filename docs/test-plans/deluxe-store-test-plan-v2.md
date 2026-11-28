# Deluxe Store Master Test Plan and Test Review

**Project:** Deluxe Store ecommerce / furniture store system  
**Test Plan ID:** TP-DELUXE-STORE-001  
**Version:** 2.0  
**Date:** May 19, 2026  
**Prepared for:** Software Quality Assurance and Testing project  
**Prepared by:** Student tester / project reviewer  
**Reference materials:** Provided test plan template and Chapter 4 Test Planning slides

## Document Control

| Item | Details |
|---|---|
| Document title | Deluxe Store Master Test Plan and Test Review |
| Test plan identifier | TP-DELUXE-STORE-001 |
| Version | 2.0 |
| Prepared date | May 19, 2026 |
| Application under test | Deluxe Store |
| Application type | Full-stack ecommerce / furniture store application |
| Test basis | Source code inspection, README review, local command execution, provided test plan template, Chapter 4 IEEE 829-based planning guidance |
| Testing level covered | Unit planning, integration planning, system testing, user acceptance testing, non-functional review |
| Evidence collected | Backend Maven test result, frontend Vite build result, frontend ESLint result, project structure review, endpoint review |
| Primary limitation | The frontend currently points to an external Strapi API while the repository also contains a Spring Boot backend with different endpoint contracts |

## Revision History

| Version | Date | Description |
|---|---|---|
| 1.0 | May 15, 2026 | Initial test plan, basic test cases, and test execution summary |
| 2.0 | May 19, 2026 | Expanded objectives, tasks, scope, test items, requirements, traceability, detailed test strategy, detailed test cases, limitations, and reporting sections |

## 1. Introduction

Deluxe Store is a full-stack ecommerce-style project intended to support furniture or product browsing, user authentication, cart operations, checkout, and order management. The project has two major parts. The frontend is a React/Vite application that provides the user interface, route-based pages, Redux state management, API calls through Axios, and shopping cart behavior stored in browser local storage. The backend is a Spring Boot application that exposes REST APIs for authentication, products, categories, carts, addresses, orders, images, JWT-based security, and database persistence.

The purpose of this test plan is to document what must be tested, how it should be tested, what was already checked, what limitations were discovered, and what evidence supports the test review. The plan follows the structure of the provided test plan template and uses the Chapter 4 test planning process based on IEEE 829. The Chapter 4 process emphasizes analyzing the product structure, designing the test strategy, defining objectives, defining the test scope, identifying resources, scheduling activities, and determining test deliverables. This document applies those steps directly to the Deluxe Store project.

This test plan is written to help a reader understand the depth of the testing effort. It does not only list test cases; it also explains the application architecture, the test basis, functional requirements, non-functional requirements, test environment, test data, risks, entry criteria, exit criteria, test deliverables, defect reporting, and recommendations for improving quality.

### 1.1 Product Summary

The application under test is a web-based store system. A normal user should be able to browse products, inspect product details, choose product options, add items to a cart, edit cart quantities, log in, check out, and view orders. Administrators or authorized users should be able to access backend operations such as managing categories and products. The backend also supports address management and payment-related order creation fields.

### 1.2 Architecture Summary

| Layer | Technology / Component | Purpose |
|---|---|---|
| Frontend application | React 18 with Vite | Browser-based user interface and routing |
| Frontend state | Redux Toolkit | Cart state, user session state, theme state |
| Frontend data fetching | Axios and React Query | API requests, caching, route loader data |
| Frontend styling | Tailwind CSS and DaisyUI | Layout, theme, and visual components |
| Backend application | Spring Boot 3.2.5, Java 17 | REST API and server-side business logic |
| Backend security | Spring Security and JWT cookie support | Authentication, authorization, protected endpoints |
| Backend data access | Spring Data JPA | Repository abstraction for database operations |
| Local database | H2 in-memory database | Local development and automated test database |
| Deployment database expectation | PostgreSQL | README-stated database for real deployment |

### 1.3 Testing Purpose

The testing effort has four purposes:

1. Verify whether the project can be built and tested in its current local state.
2. Define a complete set of functional and non-functional requirements to guide testing.
3. Design manual and future automated tests that cover the real behavior of the project.
4. Report defects, gaps, limitations, and recommended improvements clearly enough for a reader or instructor to understand the current quality status.

## 2. Test Plan Identifier

| Field | Value |
|---|---|
| Test plan ID | TP-DELUXE-STORE-001 |
| Project name | Deluxe Store |
| Test cycle | Local academic project test cycle |
| Version | 2.0 |
| Test date | May 19, 2026 |
| Frontend folder | Deluxe-Store-Frontend |
| Backend folder | Deluxe-Store-Backend |
| Frontend package name | deluxestore |
| Backend artifact | com.ecommerce:sb-ecom:0.0.1-SNAPSHOT |
| Backend test class found | SbEcomApplicationTests |
| Test basis | Source code, README, template PDF, Chapter 4 slides, local command results |

The identifier TP-DELUXE-STORE-001 should be referenced by all test cases, defect records, evidence screenshots, and final review notes. This supports traceability from test objectives to test cases and from defects back to the tested feature area.

## 3. Product Analysis

### 3.1 Product Structure and Architecture

The first step from Chapter 4 is to analyze the product structure and architecture. For Deluxe Store, the product is separated into a frontend and backend. This separation means testing must cover each layer individually and also the integration between them.

### 3.2 Frontend Modules Identified

| Module / File Area | Testing Importance |
|---|---|
| App.jsx | Defines application routes, route loaders, actions, protected checkout/orders behavior, and main page structure |
| Pages/Register.jsx | Handles user registration form and API call |
| Pages/Login.jsx | Handles login form, demo login, user state update, and API authentication call |
| Pages/Products.jsx | Loads product list using query parameters and React Query |
| Pages/SingleProduct.jsx | Loads one product, displays details, color choices, quantity selector, and add-to-cart action |
| Pages/Cart.jsx | Displays selected cart items and cart totals |
| Pages/Checkout.jsx | Protects checkout route and blocks checkout when cart is empty |
| Pages/Orders.jsx | Protects order history route and requests order data |
| features/cart/cartSlice.js | Adds, removes, edits, clears cart items; calculates subtotal, tax, shipping, and total |
| features/user/userSlice.js | Stores logged-in user, token, logout behavior, and theme choice |
| utils/index.jsx | Defines API base URL, price formatting, and quantity options |
| components | Form controls, filters, product containers, cart items, totals, navigation, loaders, and pagination |

### 3.3 Backend Modules Identified

| Module / File Area | Testing Importance |
|---|---|
| AuthController | Sign up, sign in, current user, username, and sign out endpoints |
| ProductController | Product creation, product listing, product search, category products, product update/delete, image update |
| CategoryController | Category listing, creation, update, and delete |
| CartController | Add product to cart, get carts, get current user's cart, update quantity, remove product |
| OrderController | Place order, list all orders, list logged-in user's orders |
| AddressController | Create, list, retrieve, update, and delete addresses |
| WebSecurityConfig | Public/private endpoint rules, JWT filter, password encoding, default seeded users and roles |
| WebConfig | CORS configuration for frontend origins |
| payload package | Request and response DTOs used in API testing |
| repositories package | Database access layer that supports service behavior |
| service package | Business logic layer for product, category, cart, address, order, file handling |

### 3.4 Key Architecture Observation

A major finding from code inspection is that the frontend and backend are not currently wired together as one integrated system. The frontend API client uses an external Strapi server at https://strapi-store-server.onrender.com/api. The local backend uses Spring Boot API paths such as /api/auth/signin, /api/auth/signup, /api/public/products, /api/public/categories, /api/carts/products/{productId}/quantity/{quantity}, and /api/order/users/payments/{paymentMethod}.

This mismatch is important because a frontend user flow may pass against the external Strapi server but still not validate the local Spring Boot backend. The test plan therefore separates frontend UI testing, backend API testing, and integration testing.

## 4. Objectives and Tasks

### 4.1 Overall Test Objectives

The overall testing objective is to determine whether Deluxe Store is sufficiently correct, stable, usable, secure, and understandable for an academic ecommerce/furniture store project. Testing must confirm what works, identify what is untested, and report what blocks full validation.

### 4.2 Detailed Test Objectives

| Objective ID | Objective | Reason |
|---|---|---|
| OBJ-001 | Confirm the backend project compiles and its automated tests execute successfully | Establish a baseline for backend health |
| OBJ-002 | Confirm the frontend project builds into a production bundle | Establish a baseline for frontend deployability |
| OBJ-003 | Identify frontend lint and maintainability problems | Lint failures affect quality and readiness |
| OBJ-004 | Verify user registration behavior with valid and invalid data | Registration is a core authentication feature |
| OBJ-005 | Verify login behavior with valid, invalid, empty, and duplicate credentials | Login controls protected workflows |
| OBJ-006 | Verify logout and session persistence behavior | User state must be cleared safely |
| OBJ-007 | Verify product listing, product detail, filtering, sorting, and pagination behavior | Product browsing is the main store activity |
| OBJ-008 | Verify cart add, update, remove, clear, subtotal, tax, shipping, and total calculations | Cart correctness affects checkout and user trust |
| OBJ-009 | Verify checkout route protection and empty-cart handling | Checkout must not proceed in invalid states |
| OBJ-010 | Verify order creation and order listing behavior | Order management completes the purchase journey |
| OBJ-011 | Verify backend public endpoints are accessible without authentication where intended | Public catalog endpoints should be usable by guests |
| OBJ-012 | Verify backend protected endpoints reject unauthenticated users | Security rules must protect private data |
| OBJ-013 | Verify role-sensitive operations for admin/product/category paths | Admin operations should not be available to ordinary users |
| OBJ-014 | Verify address creation, update, retrieval, and deletion behavior | Address data is required for order placement |
| OBJ-015 | Verify API validation and error responses for invalid payloads | The system should fail safely and clearly |
| OBJ-016 | Verify CORS behavior between frontend and backend local origins | Integration requires browser requests to be allowed |
| OBJ-017 | Verify basic usability across common screen sizes | Users should be able to navigate and complete flows comfortably |
| OBJ-018 | Verify basic compatibility in modern browsers | Web app behavior should not depend on one browser only |
| OBJ-019 | Verify documentation accuracy against actual implementation | README and report should not misrepresent the system |
| OBJ-020 | Identify limitations, blocked tests, missing automation, and future work | The final report must be honest and useful |

### 4.3 Detailed Testing Tasks

| Task ID | Task | Output |
|---|---|---|
| TSK-001 | Review provided test plan template | Confirm required report headings |
| TSK-002 | Review Chapter 4 slides | Align test planning approach with IEEE 829 steps |
| TSK-003 | Inspect repository folder structure | Identify frontend and backend project boundaries |
| TSK-004 | Review frontend package scripts and dependencies | Identify build, lint, and missing test scripts |
| TSK-005 | Review backend Maven dependencies | Identify backend frameworks and test dependencies |
| TSK-006 | Review frontend routing in App.jsx | Identify user-facing pages and protected routes |
| TSK-007 | Review frontend API client | Identify external API dependency and integration mismatch |
| TSK-008 | Review Redux cart and user slices | Identify state-related test conditions |
| TSK-009 | Review backend controllers | Identify API endpoints and API test scope |
| TSK-010 | Review backend security configuration | Identify public/protected endpoint behavior |
| TSK-011 | Review backend DTO validation | Identify boundary and negative test conditions |
| TSK-012 | Run backend automated tests | Record pass/fail and coverage limitation |
| TSK-013 | Run frontend production build | Record build readiness and warnings |
| TSK-014 | Run frontend lint | Record maintainability defects |
| TSK-015 | Design functional test cases | Produce repeatable user/API tests |
| TSK-016 | Design non-functional test scenarios | Cover usability, compatibility, security, reliability, maintainability, performance |
| TSK-017 | Create requirements traceability matrix | Connect requirements to test cases |
| TSK-018 | Create defect and limitation log | Record quality findings and recommendations |
| TSK-019 | Create final test review | Explain what testing proves and does not prove |
| TSK-020 | Generate DOCX/PDF deliverables | Produce submission-ready report artifacts |

## 5. Scope

### 5.1 In-Scope Areas

| Scope Area | Included Testing |
|---|---|
| Frontend routing | Home, products, product details, cart, checkout, orders, login, register, about, contact, error page |
| Frontend forms | Registration, login, checkout shipping details, filter controls |
| Frontend state | User state, cart state, theme state, local storage persistence |
| Frontend catalog behavior | Product listing, product details, filtering, sorting, pagination, price formatting |
| Frontend cart behavior | Add item, remove item, edit quantity, clear cart, tax/shipping/total calculation |
| Frontend protected pages | Checkout and orders redirect behavior when user is not logged in |
| Backend authentication | Sign up, sign in, sign out, current user, username endpoint |
| Backend catalog APIs | Categories, products, product search, products by category, pagination, sorting |
| Backend cart APIs | Add to cart, retrieve carts, retrieve current user's cart, update quantity, remove product |
| Backend order APIs | Place order, list all orders, list current user's orders |
| Backend address APIs | Create, list, retrieve, update, delete addresses |
| Backend security | JWT filter, public endpoints, protected endpoints, seeded roles/users |
| Environment | H2 local database, PostgreSQL expectation, Java 17, Node/npm, Vite build |
| Quality checks | Maven test, Vite build, ESLint linting, documentation review |
| Reporting | Test cases, defects, limitations, recommendations, summary review |

### 5.2 Out-of-Scope Areas

| Out-of-Scope Area | Reason |
|---|---|
| Real online payment processing | No real payment gateway credentials or certification process are included |
| Production deployment verification | Testing is local and academic, not a deployed production release |
| Full load/stress test with many virtual users | Requires additional tools, scripts, and production-like environment |
| Third-party Strapi internal testing | The Strapi API is external and not part of this repository |
| Real email/SMS notification testing | No notification integration is present in the inspected project |
| Browser matrix beyond common modern browsers | Deep browser lab testing is outside available resources |
| Mobile device hardware testing | Responsive viewport checks are included, physical device lab testing is not |
| Fix implementation | This report identifies and recommends fixes but does not change app behavior |
| Penetration testing | Security review is limited to basic authentication/authorization checks |

### 5.3 Test Assumptions

- Testing is performed locally on Windows.
- Backend local tests can use the default H2 in-memory database.
- PostgreSQL is treated as a deployment expectation because the README mentions it.
- Manual testing is acceptable for the academic submission unless the instructor explicitly requires automated scripts.
- The frontend behavior may depend on the external Strapi server unless the API base URL is changed.
- The local Spring Boot backend and React frontend are treated as separate test items until their API contracts are aligned.

## 6. Test Items

### 6.1 Frontend Test Items

| Test Item ID | Frontend Test Item | Description | Priority |
|---|---|---|---|
| FE-001 | Application router | Routes, nested layout, error elements, loaders, actions | High |
| FE-002 | Landing page | Featured products and main store entry point | Medium |
| FE-003 | Product listing page | Filters, search params, product container, pagination | High |
| FE-004 | Product detail page | Product image, name, company, price, description, color, amount, add-to-cart | High |
| FE-005 | Cart page | Cart item list, item editing, item removal, totals | High |
| FE-006 | Checkout page | Login protection, empty cart behavior, checkout form | High |
| FE-007 | Orders page | Login protection, order fetching, empty order behavior, pagination | High |
| FE-008 | Login page | Normal login and demo login behavior | High |
| FE-009 | Register page | Account creation form and registration API call | High |
| FE-010 | Header/navbar/navigation | Main navigation, auth-based links, theme toggle if available | Medium |
| FE-011 | Cart Redux slice | Add, remove, edit, clear, calculate totals, local storage write | High |
| FE-012 | User Redux slice | Login, logout, theme persistence, local storage write | High |
| FE-013 | Utility functions | API client, price formatting, amount options | Medium |
| FE-014 | Shared form components | Input, select, range, checkbox, submit button | Medium |
| FE-015 | Error/loading states | API failure handling, route errors, loading indicator | High |

### 6.2 Backend Test Items

| Test Item ID | Backend Test Item | Description | Priority |
|---|---|---|---|
| BE-001 | Authentication controller | Sign up, sign in, current user, username, sign out | High |
| BE-002 | Product controller | Create, list, search, update, delete, image update | High |
| BE-003 | Category controller | List, create, update, delete categories | High |
| BE-004 | Cart controller | Add product, list carts, current cart, update quantity, remove product | High |
| BE-005 | Order controller | Place order, all orders, current user's orders | High |
| BE-006 | Address controller | Create, list, user addresses, update, delete | High |
| BE-007 | Security filter chain | Public routes, protected routes, JWT filter, stateless sessions | High |
| BE-008 | CORS configuration | Allowed origins and methods for frontend integration | Medium |
| BE-009 | Repositories | Data persistence and query behavior | Medium |
| BE-010 | Services | Business rules for cart, product, category, address, order | High |
| BE-011 | DTOs and validation | Request shape, required fields, field lengths, email format | High |
| BE-012 | Exception handling | API errors, not found cases, validation messages | High |
| BE-013 | Seed data | Default roles and users created by command-line runner | Medium |
| BE-014 | Application properties | H2/PostgreSQL configuration, image path, JWT settings | Medium |

### 6.3 Interface and Data Test Items

| Test Item ID | Interface/Data Item | Description | Priority |
|---|---|---|---|
| INT-001 | Frontend to external Strapi API | Current frontend API dependency | High |
| INT-002 | Frontend to local Spring Boot API | Intended full-stack integration candidate | High |
| INT-003 | JSON request/response contracts | DTO and frontend shape compatibility | High |
| INT-004 | JWT/cookie/token handling | Auth persistence and request authorization | High |
| INT-005 | Browser local storage | User and cart persistence | Medium |
| INT-006 | Product image URLs | Frontend image rendering and backend image base URL | Medium |
| INT-007 | H2 database schema | Local database used during backend test startup | Medium |

## 7. Functional and Non-Functional Requirements To Be Tested

### 7.1 Functional Requirements

| Req ID | Functional Requirement | Source / Component | Priority | Related Test Cases |
|---|---|---|---|---|
| FR-001 | The system shall allow a new user to register with username, email, and password | Register page, /api/auth/signup | High | TC-001, TC-002, TC-003 |
| FR-002 | The system shall validate registration username length between 3 and 20 characters | SignupRequest | High | TC-004 |
| FR-003 | The system shall validate email format during registration | SignupRequest | High | TC-005 |
| FR-004 | The system shall prevent duplicate usernames | AuthController | High | TC-006 |
| FR-005 | The system shall prevent duplicate email addresses | AuthController | High | TC-007 |
| FR-006 | The system shall allow a registered user to log in with valid credentials | Login page, /api/auth/signin | High | TC-008 |
| FR-007 | The system shall reject invalid login credentials | AuthController | High | TC-009 |
| FR-008 | The system shall allow a user to log out and clear user state | User slice, /api/auth/signout | High | TC-010 |
| FR-009 | The system shall show product listings to users | Products page, product APIs | High | TC-011 |
| FR-010 | The system shall allow users to view product details | SingleProduct page | High | TC-012 |
| FR-011 | The system shall support product search by keyword | ProductController | Medium | TC-013 |
| FR-012 | The system shall support product filtering by category and query params | Products page, ProductController | Medium | TC-014 |
| FR-013 | The system shall support pagination and sorting for products | ProductController, Products page | Medium | TC-015 |
| FR-014 | The system shall allow products to be added to the cart | SingleProduct, cartSlice | High | TC-016 |
| FR-015 | The system shall combine quantities when the same product/color is added twice | cartSlice | Medium | TC-017 |
| FR-016 | The system shall allow cart item quantity edits | Cart components, cartSlice | High | TC-018 |
| FR-017 | The system shall allow cart item removal | Cart components, cartSlice | High | TC-019 |
| FR-018 | The system shall calculate subtotal, tax, shipping, and order total correctly | cartSlice, CartTotals | High | TC-020 |
| FR-019 | The system shall persist cart data in local storage | cartSlice | Medium | TC-021 |
| FR-020 | The system shall block checkout when the user is not logged in | Checkout loader | High | TC-022 |
| FR-021 | The system shall show an empty-cart message when checkout is attempted with no items | Checkout page | High | TC-023 |
| FR-022 | The system shall allow logged-in users with cart items to submit checkout information | CheckoutForm | High | TC-024 |
| FR-023 | The backend shall allow authenticated users to place orders with address and payment method | OrderController | High | TC-025 |
| FR-024 | The system shall allow authenticated users to view their own orders | Orders page, /api/orders/user | High | TC-026 |
| FR-025 | The backend shall allow authorized users to create, update, and delete categories | CategoryController | Medium | TC-027, TC-028 |
| FR-026 | The backend shall allow product creation, update, delete, and image update where authorized | ProductController | High | TC-029, TC-030 |
| FR-027 | The backend shall allow authenticated users to create and manage addresses | AddressController | High | TC-031, TC-032 |
| FR-028 | The backend shall expose public category and product endpoints without login | WebSecurityConfig | High | TC-033 |
| FR-029 | The backend shall reject protected endpoint access without authentication | WebSecurityConfig | High | TC-034 |
| FR-030 | The frontend shall show usable error feedback when API requests fail | Loaders/actions/toasts | High | TC-035 |
| FR-031 | The frontend and backend API contracts shall be aligned for integrated full-stack testing | Frontend API client and backend controllers | High | TC-036 |

### 7.2 Non-Functional Requirements

| Req ID | Non-Functional Requirement | Quality Attribute | Priority | Related Test Cases |
|---|---|---|---|---|
| NFR-001 | The frontend production build shall complete successfully | Buildability | High | TC-037 |
| NFR-002 | The backend automated test command shall complete successfully | Buildability | High | TC-038 |
| NFR-003 | The frontend lint command shall complete without errors before quality sign-off | Maintainability | High | TC-039 |
| NFR-004 | The project shall provide meaningful automated tests beyond a context-load test | Testability | High | TC-040 |
| NFR-005 | The application shall provide clear navigation between core pages | Usability | Medium | TC-041 |
| NFR-006 | Forms shall provide understandable validation or error feedback | Usability | High | TC-042 |
| NFR-007 | The UI shall remain usable at desktop, tablet, and mobile widths | Responsiveness | Medium | TC-043 |
| NFR-008 | Public pages shall load in modern browsers such as Chrome, Edge, and Firefox | Compatibility | Medium | TC-044 |
| NFR-009 | Protected data shall not be available to unauthenticated users | Security | High | TC-034, TC-045 |
| NFR-010 | Passwords shall be stored using a password encoder, not plaintext | Security | High | TC-046 |
| NFR-011 | JWT/session state shall not allow unauthorized access after logout | Security | High | TC-047 |
| NFR-012 | API error responses shall not expose sensitive implementation details | Security/Reliability | Medium | TC-048 |
| NFR-013 | Product listing and cart interactions shall respond within acceptable local manual testing time | Performance | Medium | TC-049 |
| NFR-014 | The app shall handle unavailable API or failed network requests gracefully | Reliability | High | TC-050 |
| NFR-015 | Documentation shall match actual implementation and environment behavior | Maintainability | Medium | TC-051 |
| NFR-016 | CORS settings shall allow the intended local frontend origin | Integrability | High | TC-052 |
| NFR-017 | The default local database setup shall be documented clearly | Operability | Medium | TC-053 |
| NFR-018 | Logged data and debug configuration shall be suitable for local testing and reviewed before production | Security/Maintainability | Medium | TC-054 |

## 8. Features To Be Tested

### 8.1 Functional Features To Be Tested

| Feature Area | Specific Features | Testing Depth |
|---|---|---|
| User registration | Valid registration, invalid email, short password, duplicate username, duplicate email, default role assignment | Positive, negative, boundary, duplicate data |
| User login | Valid login, wrong password, unknown user, empty fields, user state storage, token/cookie behavior | Positive, negative, state validation |
| Logout/session | Logout action, local storage clearing, protected route behavior after logout | State transition and security |
| Product catalog | Listing, product card content, empty results, API failure, pagination, sorting, search, category filtering | Functional, error, integration |
| Product details | Product image, title/name, description, price formatting, color selection, quantity options, add-to-cart | UI and state behavior |
| Cart | Add item, duplicate item quantity merge, edit quantity, remove item, clear cart, subtotal/tax/shipping/total | Functional and calculation testing |
| Checkout | Login protection, empty cart handling, shipping form, submit order, order success/failure feedback | Workflow and negative testing |
| Orders | Protected route, order list, no-order state, pagination, unauthorized request handling | Workflow and security |
| Categories | List categories, create category, update category, delete category, invalid category ID | API functional testing |
| Products admin/API | Create product, update product, delete product, upload image, invalid category, invalid product ID | API functional and authorization testing |
| Cart API | Add to cart, update quantity, remove product, retrieve user cart, invalid product/cart IDs | API functional and security testing |
| Address API | Create address, list addresses, get user addresses, update address, delete address, invalid address ID | API functional and ownership testing |
| Order API | Place order, list all orders, list user orders, invalid address, missing payment method | API functional and transaction testing |
| Error handling | Not found routes, API errors, validation errors, unauthorized errors | Reliability and usability |
| Integration | Frontend API paths versus backend API paths, payload shape, auth format, CORS | Full-stack compatibility |

### 8.2 Non-Functional Features To Be Tested

| Quality Attribute | Feature / Requirement | Testing Depth |
|---|---|---|
| Usability | Navigation clarity, form labels, error messages, button feedback, cart visibility | Heuristic review and manual use |
| Accessibility | Keyboard access, visible labels, image alt text, color contrast, focus visibility | Basic manual accessibility review |
| Compatibility | Chrome, Edge, Firefox, desktop/tablet/mobile viewport checks | Browser/viewport smoke testing |
| Security | Protected routes, protected APIs, password encoding, JWT handling, role boundaries | Manual security and API checks |
| Reliability | API failure handling, invalid IDs, empty states, refresh persistence | Negative and recovery testing |
| Performance | Build size observation, page load, API response under normal local use | Basic timing observation |
| Maintainability | ESLint result, warnings, code quality, README accuracy, missing tests | Static review |
| Operability | Environment setup, database config, local URLs, H2 console behavior | Environment validation |
| Testability | Availability of test scripts, test data, controllable API state | Test process review |
| Integrability | CORS, endpoint path alignment, response shape compatibility | Integration review |

## 9. Testing Strategy

### 9.1 Strategy Overview

The strategy is layered so that failures can be isolated. The backend should first be tested independently through Maven/JUnit and API tools. The frontend should then be tested independently through build/lint/manual UI checks. After each layer is stable, integration testing should verify whether the frontend can communicate with the selected backend service. Because a significant API mismatch exists, integration testing must be treated as a separate risk area.

### 9.2 Unit Testing Strategy

**Definition:** Unit testing verifies small units of code in isolation, such as Redux reducers, utility functions, service methods, and validation logic.

**Current status:** The backend contains only SbEcomApplicationTests.contextLoads(). The frontend has no configured test script in package.json.

**Planned backend unit tests:**

| Unit Area | Example Tests |
|---|---|
| Auth service/user details | Load known user, reject unknown user, verify roles |
| Product service | Add product to category, update product, delete product, search by keyword |
| Category service | Create category, reject duplicate if implemented, update missing category |
| Cart service | Add product quantity, update quantity, remove product, recalculate total |
| Order service | Place order from cart, reject invalid address, persist payment data |
| Address service | Create address for logged-in user, update address, reject missing address |
| Utility/security | JWT generation, JWT validation, expired token behavior |

**Planned frontend unit tests:**

| Unit Area | Example Tests |
|---|---|
| formatPrice | Converts numeric price to ETB-formatted display |
| generateAmountOptions | Creates options from 1 through requested quantity |
| cartSlice.addItem | Adds new item and updates totals |
| cartSlice.addItem duplicate | Increases quantity instead of creating duplicate cart row |
| cartSlice.removeItem | Removes item and recalculates totals |
| cartSlice.editItem | Updates quantity and totals |
| userSlice.loginUser | Stores user and token in state/local storage |
| userSlice.logoutUser | Clears user state and local storage |

### 9.3 Integration Testing Strategy

**Definition:** Integration testing verifies that components work together across module boundaries.

**Backend integration tests:** Use Spring Boot testing with H2, MockMvc or TestRestTemplate, and seeded users. Verify controller-service-repository behavior for authentication, catalog, cart, address, and order APIs.

**Frontend integration tests:** Use React Testing Library or Playwright/Cypress to verify route loaders, form submissions, Redux state updates, and visible UI state after API responses.

**Full-stack integration tests:** After deciding whether the frontend should use Strapi or Spring Boot, align the API base URL and endpoint contracts. Then test the complete flow: register/sign in, browse products, add to cart, checkout, and view orders.

### 9.4 System Testing Strategy

System testing exercises the application as an end user would use it. The planned system tests cover guest browsing, authentication, cart, checkout, orders, and error flow behavior.

### 9.5 User Acceptance Testing Strategy

User Acceptance Testing asks whether the system is acceptable for the expected user. The acceptance test for this project is based on a shopper trying to use the store. The tester should confirm whether a user can understand the navigation, browse products, add items, and complete a purchase-like workflow without confusion.

### 9.6 Performance and Stress Testing Strategy

For this test cycle, performance testing is limited to basic local observation because no production-like load environment exists. A future performance cycle should use JMeter, k6, or similar tooling.

| Performance Area | Planned Check |
|---|---|
| Frontend build size | Record production bundle output size from Vite |
| Page responsiveness | Observe whether product and cart pages respond without visible delay |
| API response time | Use browser dev tools or Postman for basic response timing |
| Stress test recommendation | Later simulate concurrent product listing, login, and checkout requests |

### 9.7 Security Testing Strategy

| Security Area | Planned Check |
|---|---|
| Authentication | Valid login succeeds; invalid login fails |
| Authorization | Protected endpoints reject unauthenticated requests |
| Role behavior | Admin endpoints should not be available to unauthorized ordinary users |
| Password storage | Confirm BCrypt password encoder is configured |
| JWT handling | Confirm JWT filter is part of security chain |
| CORS | Confirm local frontend origin is allowed |
| Sensitive information | Review whether error/log settings expose excessive debug detail |

### 9.8 Defect Management Strategy

Every defect should include defect ID, test case ID, requirement ID, severity, priority, environment, steps to reproduce, expected result, actual result, evidence, recommendation, and status.

## 10. Test Design Techniques

| Technique | Use in This Project |
|---|---|
| Equivalence partitioning | Valid vs invalid login, valid vs invalid registration, valid vs invalid IDs |
| Boundary value analysis | Username length, password length, quantity limits, price range filters |
| Decision table testing | Checkout allowed or blocked based on login/cart state |
| State transition testing | Guest to logged in to logged out; empty cart to cart with items to cleared cart |
| Use-case testing | Shopper journey from product browsing to order view |
| Error guessing | Network failure, missing token, invalid product ID, duplicate registration |
| API contract testing | Compare frontend request paths/payloads to backend endpoints/DTOs |
| Regression testing | Re-run build, lint, backend tests, and key manual cases after fixes |

## 11. Entry Criteria

| Entry Criterion ID | Criterion | Status for Current Project |
|---|---|---|
| EC-001 | Source code is available locally | Met |
| EC-002 | Frontend dependencies are installed or installable | Met enough to run build/lint |
| EC-003 | Backend dependencies are resolvable through Maven Wrapper | Met |
| EC-004 | Java 17 is available for backend testing | Met |
| EC-005 | Node/npm is available for frontend testing | Met |
| EC-006 | Test plan template is available | Met |
| EC-007 | Chapter 4 planning reference is available | Met |
| EC-008 | Test cases are documented before execution | Met in this report |
| EC-009 | Test data strategy is defined | Partially met; backend seeds default users, product data still needs setup |
| EC-010 | Integration target is defined | Not fully met; frontend currently targets Strapi, local backend target not aligned |
| EC-011 | Defect log format is defined | Met |
| EC-012 | Test environment URLs are known | Met |

## 12. Exit Criteria

| Exit Criterion ID | Criterion | Required Result |
|---|---|---|
| XC-001 | All planned test cases are executed or explicitly marked blocked | 100% planned cases accounted for |
| XC-002 | All critical defects are fixed or formally deferred | No unresolved critical blockers |
| XC-003 | Backend automated test result is recorded | Pass/fail documented |
| XC-004 | Frontend build result is recorded | Pass/fail documented |
| XC-005 | Frontend lint result is recorded | Pass/fail and issue count documented |
| XC-006 | Integration decision is documented | Strapi or local Spring Boot backend selected |
| XC-007 | Requirement traceability is documented | Requirements mapped to tests |
| XC-008 | Defect/limitation log is complete | All observed gaps listed |
| XC-009 | Final test summary is written | Reader can understand actual quality status |
| XC-010 | Recommendations are provided | Next actions are clear |

## 13. Resource and Environment Needs

### 13.1 People and Responsibilities

| Role | Responsibility |
|---|---|
| Test planner | Prepare test plan, scope, objectives, test strategy, schedule, deliverables |
| Manual tester | Execute browser and API test cases, record actual results |
| Backend tester | Run Maven tests, design API tests, check security and database behavior |
| Frontend tester | Run Vite build, ESLint, browser workflows, responsive checks |
| Developer | Fix defects and support clarification of expected behavior |
| Reviewer/instructor | Review final test plan, evidence, and conclusions |

For this academic project, one person may perform multiple roles, but the responsibilities are still separated in the plan to show how a complete testing effort should be organized.

### 13.2 Hardware and Software Environment

| Item | Environment / Tool |
|---|---|
| Operating system | Windows local development environment |
| Shell | PowerShell |
| Backend runtime | Java 17 |
| Backend framework | Spring Boot 3.2.5 |
| Backend build tool | Maven Wrapper |
| Frontend runtime | Node/npm |
| Frontend framework | React 18 with Vite |
| Frontend build tool | Vite |
| Frontend static analysis | ESLint |
| Styling | Tailwind CSS, DaisyUI |
| Local backend database | H2 in-memory database by default |
| Deployment database expectation | PostgreSQL |
| API documentation candidate | Swagger UI / OpenAPI dependency present |
| Manual API tool | Postman, Swagger UI, or browser/cURL |
| Browser tools | Chrome/Edge/Firefox developer tools |
| Frontend local URL | http://localhost:5173 |
| Backend local URL | http://localhost:8080 |
| H2 console path | /h2-console |

### 13.3 Test Data

| Data Type | Example / Source | Purpose |
|---|---|---|
| Seeded normal user | user1 / user1@example.com | Login and user-level tests |
| Seeded seller user | seller1 / seller1@example.com | Seller/role testing |
| Seeded admin user | admin / admin@example.com | Admin API testing |
| Registration test user | Unique username/email per test run | Registration positive tests |
| Duplicate email/user | Reuse registered test data | Duplicate validation tests |
| Product data | Existing external Strapi data or backend seeded/created products | Product listing and cart tests |
| Category data | Backend category records | Category filtering and API tests |
| Address data | Street, building, city, state, country, pincode | Checkout/order tests |
| Invalid IDs | Negative numbers, very large IDs, missing IDs | Not-found and error tests |
| Invalid payloads | Blank username, invalid email, short password, missing addressId | Validation tests |

### 13.4 Tools Needed

| Tool | Purpose | Current Status |
|---|---|---|
| Maven Wrapper | Backend build/test execution | Available |
| npm | Frontend script execution | Available |
| Vite | Frontend production build | Available |
| ESLint | Frontend static analysis | Available but failing |
| Browser | Manual frontend testing | Required |
| Postman or Swagger UI | Manual backend API testing | Recommended |
| JUnit/Spring Boot Test | Backend automated testing | Dependency present |
| Spring Security Test | Backend security test support | Dependency present |
| Vitest/React Testing Library | Frontend unit/component tests | Not currently configured |
| Playwright/Cypress | End-to-end browser tests | Not currently configured |
| JMeter/k6 | Future load/stress tests | Not currently configured |

## 14. Schedule

| Phase | Activity | Suggested Duration | Output |
|---|---|---|---|
| Phase 1 | Product analysis and architecture review | 0.5 day | Product structure notes |
| Phase 2 | Test planning and scope definition | 0.5 day | Test plan scope, objectives, risks |
| Phase 3 | Requirements and traceability design | 0.5 day | Functional and non-functional requirements matrix |
| Phase 4 | Test case design | 1 day | Manual test cases and expected results |
| Phase 5 | Environment setup | 0.5 day | Local frontend/backend readiness |
| Phase 6 | Static/build checks | 0.5 day | Maven, Vite, ESLint results |
| Phase 7 | Backend API testing | 1 day | API actual results and defect log |
| Phase 8 | Frontend manual testing | 1 day | UI actual results and screenshots if required |
| Phase 9 | Integration testing | 1 day | Frontend/backend integration results or blocked report |
| Phase 10 | Non-functional testing | 0.5 day | Usability, security, compatibility, maintainability findings |
| Phase 11 | Defect retesting | 0.5-1 day | Updated pass/fail status after fixes |
| Phase 12 | Final reporting | 0.5 day | Final test summary and recommendations |

## 15. Test Completeness

Testing is complete when every listed requirement has at least one planned test case, every planned test case has a status, command-based evidence is recorded, high-severity defects are logged, blocked tests explain the blocker, the frontend/backend API mismatch has a decision or is listed as a blocking limitation, and the final report states what was verified, what failed, and what remains untested.

## 16. Risks and Contingencies

| Risk ID | Risk | Impact | Probability | Mitigation / Contingency |
|---|---|---|---|---|
| R-001 | Frontend and backend API contracts do not match | High | High | Document as integration blocker; choose Strapi or Spring Boot as target; align endpoint paths/payloads |
| R-002 | Frontend lint errors remain unresolved | Medium | High | Fix no-unused-vars, constant conditions, prop validation, and config parsing before final quality sign-off |
| R-003 | Backend automated tests are too shallow | High | High | Add service/controller/repository/security tests |
| R-004 | No frontend automated tests exist | Medium | High | Add Vitest/React Testing Library and later Playwright/Cypress |
| R-005 | Product test data is not available in local backend | High | Medium | Seed categories/products or create data through admin APIs before testing |
| R-006 | Authentication behavior differs between Strapi frontend expectations and Spring Boot backend | High | High | Standardize auth response shape, token/cookie storage, and protected request headers |
| R-007 | README does not match actual application behavior | Medium | Medium | Update documentation to describe ecommerce/cart/order implementation accurately |
| R-008 | H2 local behavior differs from PostgreSQL deployment behavior | Medium | Medium | Run a later database compatibility test with PostgreSQL |
| R-009 | Debug logging exposes too much detail | Medium | Medium | Reduce DEBUG logging before production-like release |
| R-010 | Payment behavior is simulated/incomplete | Medium | High | Mark real payment gateway testing out of scope and document placeholder payment fields |
| R-011 | Browser/local storage state causes inconsistent manual test results | Medium | Medium | Clear local storage before repeatable tests |
| R-012 | External Strapi server availability affects frontend tests | High | Medium | Mock API responses or align frontend with local backend |
| R-013 | API validation is incomplete for some DTOs | Medium | Medium | Add validation annotations and negative tests |
| R-014 | Role authorization may not be strict enough on admin endpoints | High | Medium | Add role-based tests and review Spring Security route rules |
| R-015 | Lack of screenshots/evidence weakens reporting | Low | Medium | Capture screenshots for failed manual cases and attach command output summaries |

## 17. Test Deliverables

| Deliverable | Description | Status |
|---|---|---|
| Master Test Plan | This detailed document | Complete |
| Requirements Matrix | Functional and non-functional requirements mapped to tests | Complete |
| Test Case Suite | Manual test cases for UI, API, security, and non-functional behavior | Complete |
| Execution Summary | Results of current command-based checks | Complete |
| Defect and Limitation Log | List of discovered gaps and issues | Complete |
| Recommendations | Next actions for improving project quality | Complete |
| Future Automated Tests | Unit, integration, E2E, security, and performance tests | Recommended |
| Evidence Pack | Screenshots, API responses, logs, command outputs | Recommended for final submission after manual execution |

## 18. Requirements Traceability Matrix

| Requirement ID | Requirement Summary | Test Case IDs | Current Status |
|---|---|---|---|
| FR-001 to FR-007 | Registration and login behavior | TC-001 to TC-009 | Planned; command evidence only |
| FR-008 | Logout and session state | TC-010, TC-047 | Planned |
| FR-009 to FR-013 | Product catalog and filtering | TC-011 to TC-015 | Planned |
| FR-014 to FR-021 | Cart and checkout state | TC-016 to TC-024 | Planned |
| FR-022 to FR-024 | Checkout and order behavior | TC-024 to TC-026 | Planned; integration risk |
| FR-025 to FR-027 | Category, product admin, address APIs | TC-027 to TC-032 | Planned |
| FR-028 to FR-030 | Public/protected APIs and error handling | TC-033 to TC-035 | Planned |
| FR-031 | Frontend/backend contract alignment | TC-036 | Currently failing by inspection |
| NFR-001 | Frontend build | TC-037 | Passed on May 19, 2026 |
| NFR-002 | Backend test command | TC-038 | Passed on May 19, 2026 |
| NFR-003 | Frontend lint | TC-039 | Failed on May 19, 2026 |
| NFR-004 | Meaningful automated test coverage | TC-040 | Failed/limited by inspection |
| NFR-005 to NFR-008 | Usability/responsiveness/browser compatibility | TC-041 to TC-044 | Planned |
| NFR-009 to NFR-012 | Security and sensitive error handling | TC-034, TC-045 to TC-048 | Planned |
| NFR-013 to NFR-018 | Performance, reliability, documentation, CORS, operability, logging | TC-049 to TC-054 | Planned/partially inspected |

## 19. Test Case Design

The test cases below use the template idea of description, preconditions, scenario, steps, expected result, actual result, status, environment, and log/evidence. Most manual cases are marked Not Run because the current work focused on planning, code inspection, and command-based checks. The command-based checks have actual results recorded in the execution summary.

### TC-001: Register With Valid Data

**Description:** Verify that a new user can register using valid username, email, and password.  
**Preconditions:** Registration page is available; test email and username are unique.  
**Scenario:** A new shopper creates an account.

| Step | Step Description | Expected Result | Actual Result | Status | Environment | Log |
|---|---|---|---|---|---|---|
| 1 | Open /register | Registration page displays username, email, password fields and register button | Not run | Pending | Browser | N/A |
| 2 | Enter username testuser01, valid email, password of at least 6 characters | Input is accepted | Not run | Pending | Browser | N/A |
| 3 | Submit the form | Account is created and user is redirected to login page | Not run | Pending | Browser/API | N/A |

### TC-002: Register With Blank Required Fields

| Step | Step Description | Expected Result | Actual Result | Status | Environment | Log |
|---|---|---|---|---|---|---|
| 1 | Open /register and submit empty form | User remains on registration page and error feedback is shown | Not run | Pending | Browser/API | N/A |

### TC-003: Register With Invalid Field Boundaries

| Step | Step Description | Expected Result | Actual Result | Status | Environment | Log |
|---|---|---|---|---|---|---|
| 1 | Submit username shorter than 3 characters | Request is rejected by validation | Not run | Pending | API | N/A |
| 2 | Submit invalid email format | Account is not created | Not run | Pending | API | N/A |
| 3 | Submit password shorter than 6 characters | Account is not created | Not run | Pending | API | N/A |

### TC-004: Register With Duplicate Username

| Step | Step Description | Expected Result | Actual Result | Status | Environment | Log |
|---|---|---|---|---|---|---|
| 1 | Submit registration with an existing username | Error message states username is already taken | Not run | Pending | API | N/A |

### TC-005: Register With Duplicate Email

| Step | Step Description | Expected Result | Actual Result | Status | Environment | Log |
|---|---|---|---|---|---|---|
| 1 | Submit registration with an existing email | Error message states email is already in use | Not run | Pending | API | N/A |

### TC-006: Login With Valid Credentials

| Step | Step Description | Expected Result | Actual Result | Status | Environment | Log |
|---|---|---|---|---|---|---|
| 1 | Open /login and enter valid credentials | User is authenticated and redirected | Not run | Pending | Browser/API | N/A |
| 2 | Inspect user state | User/token state is stored as expected | Not run | Pending | Browser | N/A |

### TC-007: Login With Invalid Password

| Step | Step Description | Expected Result | Actual Result | Status | Environment | Log |
|---|---|---|---|---|---|---|
| 1 | Enter correct username and wrong password | Error feedback appears and user remains unauthenticated | Not run | Pending | Browser/API | N/A |

### TC-008: Login With Empty Fields

| Step | Step Description | Expected Result | Actual Result | Status | Environment | Log |
|---|---|---|---|---|---|---|
| 1 | Submit login form with blank username or password | Login is rejected and user receives feedback | Not run | Pending | Browser/API | N/A |

### TC-009: Logout Clears Session State

| Step | Step Description | Expected Result | Actual Result | Status | Environment | Log |
|---|---|---|---|---|---|---|
| 1 | Log in, then click logout | User state and local storage user entry are cleared | Not run | Pending | Browser | N/A |
| 2 | Open /orders | User is redirected to login | Not run | Pending | Browser | N/A |

### TC-010: Browse Product Listing

| Step | Step Description | Expected Result | Actual Result | Status | Environment | Log |
|---|---|---|---|---|---|---|
| 1 | Open /products | Products route loads without crash | Not run | Pending | Browser | N/A |
| 2 | Observe product cards/list | Product names/images/prices are displayed | Not run | Pending | Browser/API | N/A |

### TC-011: View Product Details

| Step | Step Description | Expected Result | Actual Result | Status | Environment | Log |
|---|---|---|---|---|---|---|
| 1 | Click product from listing | Product detail page opens | Not run | Pending | Browser | N/A |
| 2 | Review details | Image, title, company, price, description, colors, and amount selector are visible | Not run | Pending | Browser | N/A |

### TC-012: Search, Filter, Sort, And Paginate Products

| Step | Step Description | Expected Result | Actual Result | Status | Environment | Log |
|---|---|---|---|---|---|---|
| 1 | Enter keyword, category, price, shipping, sort, and page values | Query parameters update and results match selected criteria | Not run | Pending | Browser/API | N/A |

### TC-013: Add Product To Cart

| Step | Step Description | Expected Result | Actual Result | Status | Environment | Log |
|---|---|---|---|---|---|---|
| 1 | Select product color and quantity | Selection is visible | Not run | Pending | Browser | N/A |
| 2 | Click Add To Cart | Cart count increases and success toast appears | Not run | Pending | Browser | N/A |

### TC-014: Add Same Product Twice

| Step | Step Description | Expected Result | Actual Result | Status | Environment | Log |
|---|---|---|---|---|---|---|
| 1 | Add same product/color again | Existing cart item quantity increases instead of creating unwanted duplicate row | Not run | Pending | Browser | N/A |

### TC-015: Edit Cart Quantity And Totals

| Step | Step Description | Expected Result | Actual Result | Status | Environment | Log |
|---|---|---|---|---|---|---|
| 1 | Change quantity in cart | Quantity, subtotal, 10% tax, 500 shipping, and order total update correctly | Not run | Pending | Browser | N/A |

### TC-016: Remove Item From Cart

| Step | Step Description | Expected Result | Actual Result | Status | Environment | Log |
|---|---|---|---|---|---|---|
| 1 | Click remove on cart item | Item disappears and totals recalculate | Not run | Pending | Browser | N/A |

### TC-017: Cart Persistence After Refresh

| Step | Step Description | Expected Result | Actual Result | Status | Environment | Log |
|---|---|---|---|---|---|---|
| 1 | Add item, refresh browser | Cart item remains available from local storage | Not run | Pending | Browser | N/A |

### TC-018: Checkout Requires Login

| Step | Step Description | Expected Result | Actual Result | Status | Environment | Log |
|---|---|---|---|---|---|---|
| 1 | Open /checkout while logged out | Warning appears and user is redirected to /login | Not run | Pending | Browser | N/A |

### TC-019: Checkout Blocks Empty Cart

| Step | Step Description | Expected Result | Actual Result | Status | Environment | Log |
|---|---|---|---|---|---|---|
| 1 | Log in with empty cart and open /checkout | Message says cart is empty | Not run | Pending | Browser | N/A |

### TC-020: Submit Checkout Form

| Step | Step Description | Expected Result | Actual Result | Status | Environment | Log |
|---|---|---|---|---|---|---|
| 1 | Enter name and address, submit form | Order request is sent, cart clears, orders page opens | Not run | Pending | Browser/API | N/A |

### TC-021: Backend Place Order API

| Step | Step Description | Expected Result | Actual Result | Status | Environment | Log |
|---|---|---|---|---|---|---|
| 1 | POST /api/order/users/payments/{paymentMethod} with valid body | Response status is 201 Created and order data is returned | Not run | Pending | API | N/A |

### TC-022: View User Orders

| Step | Step Description | Expected Result | Actual Result | Status | Environment | Log |
|---|---|---|---|---|---|---|
| 1 | Open /orders or call /api/orders/user as logged-in user | User orders are returned | Not run | Pending | Browser/API | N/A |

### TC-023: Category API Management

| Step | Step Description | Expected Result | Actual Result | Status | Environment | Log |
|---|---|---|---|---|---|---|
| 1 | GET /api/public/categories | Category response returns successfully | Not run | Pending | API | N/A |
| 2 | POST /api/public/categories | Category is created with 201 status | Not run | Pending | API | N/A |
| 3 | PUT and DELETE category endpoints | Category updates/deletes or correct auth error is returned | Not run | Pending | API | N/A |

### TC-024: Product API Management

| Step | Step Description | Expected Result | Actual Result | Status | Environment | Log |
|---|---|---|---|---|---|---|
| 1 | POST /api/admin/categories/{categoryId}/product | Product is created with 201 status | Not run | Pending | API | N/A |
| 2 | PUT/DELETE product endpoints | Product updates/deletes or correct error is returned | Not run | Pending | API | N/A |

### TC-025: Address API Management

| Step | Step Description | Expected Result | Actual Result | Status | Environment | Log |
|---|---|---|---|---|---|---|
| 1 | POST /api/addresses as authenticated user | Address is created with 201 status | Not run | Pending | API | N/A |
| 2 | GET/PUT/DELETE address endpoints | Address can be read, updated, deleted, or correct error is returned | Not run | Pending | API | N/A |

### TC-026: Public Endpoint Access

| Step | Step Description | Expected Result | Actual Result | Status | Environment | Log |
|---|---|---|---|---|---|---|
| 1 | GET /api/public/products and /api/public/categories without auth | Responses return without 401 | Not run | Pending | API | N/A |

### TC-027: Protected Endpoint Rejects Anonymous User

| Step | Step Description | Expected Result | Actual Result | Status | Environment | Log |
|---|---|---|---|---|---|---|
| 1 | GET /api/orders/user without auth | Request is rejected as unauthorized/forbidden | Not run | Pending | API | N/A |

### TC-028: Frontend/Backend Contract Alignment Review

| Step | Step Description | Expected Result | Actual Result | Status | Environment | Log |
|---|---|---|---|---|---|---|
| 1 | Inspect frontend API base URL | Base URL should target selected backend | Found external Strapi base URL | Failed by inspection | Code review | D-001 |
| 2 | Compare auth/product/order paths | Paths and payloads should match backend | Frontend uses Strapi-style paths; backend uses Spring Boot paths | Failed by inspection | Code review | D-001 |

### TC-029: Frontend Production Build

| Step | Step Description | Expected Result | Actual Result | Status | Environment | Log |
|---|---|---|---|---|---|---|
| 1 | Run npm run build in frontend folder | Build completes successfully | Build passed on May 19, 2026 | Passed | PowerShell | Build output |
| 2 | Review warnings | Warnings are documented | Browserslist outdated and Tailwind config module warning documented | Passed with warnings | PowerShell | Build output |

### TC-030: Backend Automated Test Command

| Step | Step Description | Expected Result | Actual Result | Status | Environment | Log |
|---|---|---|---|---|---|---|
| 1 | Run .\\mvnw.cmd test in backend folder | Tests run and build succeeds | 1 test run, 0 failures, 0 errors, build success on May 19, 2026 | Passed | PowerShell | Maven output |
| 2 | Evaluate coverage meaning | Tests should meaningfully validate behavior | Only context-load behavior is tested | Passed with major limitation | Code review | D-003 |

### TC-031: Frontend Lint

| Step | Step Description | Expected Result | Actual Result | Status | Environment | Log |
|---|---|---|---|---|---|---|
| 1 | Run npm run lint in frontend folder | Lint completes with 0 errors | 44 problems: 36 errors, 8 warnings | Failed | PowerShell | ESLint output |
| 2 | Categorize issues | Findings are documented | Unused variables, constant conditions, prop validation, config parsing, fast refresh warnings | Failed | Code review | D-002 |

### TC-032: Automated Test Coverage Review

| Step | Step Description | Expected Result | Actual Result | Status | Environment | Log |
|---|---|---|---|---|---|---|
| 1 | Review backend tests | Multiple behavior tests should exist | Only context-load test found | Failed/limited | Code review | D-003 |
| 2 | Review frontend test script | Test script should exist | No frontend test script configured | Failed | Code review | D-004 |

### TC-033: Navigation Usability

| Step | Step Description | Expected Result | Actual Result | Status | Environment | Log |
|---|---|---|---|---|---|---|
| 1 | Navigate through Home, Products, Cart, About, Contact | Pages open without confusion or broken links | Not run | Pending | Browser | N/A |

### TC-034: Form Feedback Usability

| Step | Step Description | Expected Result | Actual Result | Status | Environment | Log |
|---|---|---|---|---|---|---|
| 1 | Submit invalid login/register/checkout forms | Clear message appears and user can recover | Not run | Pending | Browser | N/A |

### TC-035: Responsive Layout

| Step | Step Description | Expected Result | Actual Result | Status | Environment | Log |
|---|---|---|---|---|---|---|
| 1 | Test 1366px desktop, 768px tablet, 390px mobile | Content remains readable and usable without overlap | Not run | Pending | Browser | N/A |

### TC-036: Browser Compatibility

| Step | Step Description | Expected Result | Actual Result | Status | Environment | Log |
|---|---|---|---|---|---|---|
| 1 | Open app in Chrome, Edge, Firefox | Core routes load correctly | Not run | Pending | Browser | N/A |

### TC-037: Protected Data Cannot Be Accessed Anonymously

| Step | Step Description | Expected Result | Actual Result | Status | Environment | Log |
|---|---|---|---|---|---|---|
| 1 | Call /api/orders/user, /api/users/addresses, /api/carts/users/cart without token | Requests are rejected | Not run | Pending | API | N/A |

### TC-038: Password Encoder Configuration Review

| Step | Step Description | Expected Result | Actual Result | Status | Environment | Log |
|---|---|---|---|---|---|---|
| 1 | Inspect WebSecurityConfig | BCrypt password encoder is configured | BCryptPasswordEncoder is configured | Passed by inspection | Code review | Security config |

### TC-039: Network Failure Reliability

| Step | Step Description | Expected Result | Actual Result | Status | Environment | Log |
|---|---|---|---|---|---|---|
| 1 | Disable API/network or use invalid API URL | App shows controlled error instead of crashing | Not run | Pending | Browser | N/A |

### TC-040: Documentation Accuracy Review

| Step | Step Description | Expected Result | Actual Result | Status | Environment | Log |
|---|---|---|---|---|---|---|
| 1 | Compare README feature list with code | README accurately describes ecommerce/cart/order/auth behavior | README describes furniture inventory more than actual ecommerce flow | Failed by inspection | Code review | D-005 |

### TC-041: CORS Configuration Review

| Step | Step Description | Expected Result | Actual Result | Status | Environment | Log |
|---|---|---|---|---|---|---|
| 1 | Inspect allowed origins | http://localhost:5173 or configured frontend URL is allowed | frontend.url is configured and allowed origins include it | Passed by inspection | Code review | WebConfig/application.properties |

### TC-042: Database Configuration Review

| Step | Step Description | Expected Result | Actual Result | Status | Environment | Log |
|---|---|---|---|---|---|---|
| 1 | Review datasource settings | Local test DB and deployment DB expectations are clear | H2 default configured; README mentions PostgreSQL | Passed with documentation limitation | Code review | D-006 |

### TC-043: Logging Configuration Review

| Step | Step Description | Expected Result | Actual Result | Status | Environment | Log |
|---|---|---|---|---|---|---|
| 1 | Review logging levels | Debug logging can help local testing but should be reduced before production | Multiple DEBUG log levels are configured | Passed with recommendation | Code review | D-009 |

## 20. Test Execution Summary

| Check | Command | Result | Evidence / Notes |
|---|---|---|---|
| Backend automated test | .\\mvnw.cmd test from Deluxe-Store-Backend | Passed | Executed May 19, 2026; 1 test run; 0 failures; 0 errors; build success |
| Backend coverage review | Source inspection | Limited | Only contextLoads() test found; does not verify business rules |
| Frontend production build | npm run build from Deluxe-Store-Frontend | Passed with warnings | Executed May 19, 2026; Vite transformed 266 modules and produced dist; warnings about outdated Browserslist and Tailwind config module loading |
| Frontend lint | npm run lint from Deluxe-Store-Frontend | Failed | Executed May 19, 2026; 44 problems: 36 errors and 8 warnings |
| Frontend test script review | package.json inspection | Failed/Not configured | No frontend test script exists |
| Frontend/backend integration review | Source inspection | Failed by inspection | Frontend points to external Strapi API, backend exposes different Spring Boot routes |
| Security config review | Source inspection | Partially passed | BCrypt, JWT filter, protected route defaults found; role restrictions need deeper testing |
| Documentation review | README/code comparison | Failed/limited | README focuses on furniture inventory while implementation includes ecommerce cart/order/auth behavior |

## 21. Defect and Limitation Log

| Defect ID | Severity | Priority | Area | Finding | Evidence | Recommendation | Status |
|---|---|---|---|---|---|---|---|
| D-001 | Critical | High | Integration | Frontend uses external Strapi API while repository contains local Spring Boot backend with different endpoints and payloads | customFetch base URL and backend controller routes | Decide target backend; align API base URL, paths, auth shape, product shape, order shape | Open |
| D-002 | High | High | Frontend quality | ESLint fails with 36 errors and 8 warnings | npm run lint result | Fix unused variables, constant conditions, prop validation, config parsing, fast refresh warnings | Open |
| D-003 | High | High | Test coverage | Backend automated tests only verify application context startup | SbEcomApplicationTests.contextLoads() | Add controller, service, repository, and security tests | Open |
| D-004 | High | Medium | Test coverage | Frontend has no configured unit/component/E2E test script | package.json review | Add Vitest/React Testing Library and Playwright/Cypress | Open |
| D-005 | Medium | Medium | Documentation | README describes furniture inventory but implementation is ecommerce/cart/order/auth oriented | README/code comparison | Update README with actual architecture and features | Open |
| D-006 | Medium | Medium | Environment | Backend defaults to H2 while README references PostgreSQL | application.properties and README | Document H2 local mode and PostgreSQL deployment setup | Open |
| D-007 | Low | Medium | Build warnings | Frontend build warns about outdated Browserslist and Tailwind config module loading | npm run build output | Update Browserslist data and review config module format | Open |
| D-008 | Medium | Medium | API validation | Some DTOs such as ProductDTO, CategoryDTO, AddressDTO have limited explicit validation annotations | DTO inspection | Add required field, size, numeric range, and format validation as needed | Open |
| D-009 | Medium | Low | Logging/security | Backend has several DEBUG logging settings enabled | application.properties | Reduce debug logging before production-like release | Open |
| D-010 | High | Medium | Authorization | Admin route naming exists, but role-based method security needs deeper verification | Security config review | Add authorization tests for admin/seller/user role boundaries | Open |
| D-011 | Medium | Medium | Test data | Product/category data setup for local backend is not fully documented | Repo inspection | Add seed data or setup instructions for repeatable local tests | Open |
| D-012 | Medium | Medium | Payment flow | Order API accepts payment metadata but no real payment gateway is tested | OrderController inspection | Mark real payment out of scope or implement gateway test strategy | Open |

## 22. Limitations of Current Testing

The current testing provides a strong planning and review foundation, but it does not prove the complete system is production ready. Backend automated testing is shallow, frontend automated testing is absent, frontend linting fails, the frontend is configured against an external Strapi API, some backend DTOs do not define strong validation, real payment processing is not implemented or tested, performance testing is local and basic, security testing is not penetration testing, PostgreSQL compatibility is not proven, and the README does not fully describe the actual implemented ecommerce behavior.

## 23. Test Summary / Review

The Deluxe Store project has a recognizable full-stack ecommerce structure and enough modules to support a meaningful test plan. The frontend contains user-facing pages, cart state, user state, route protection, product browsing, and checkout/order flows. The backend contains a Spring Boot API with authentication, product, category, cart, address, and order controllers, supported by services, repositories, DTOs, JWT security, and database configuration.

The evidence collected on May 19, 2026 shows that the backend starts successfully under the existing automated test and that the frontend can produce a production build. These are positive baseline results. They show that the project can compile and that the main framework setup is not completely broken.

However, the project is not yet deeply validated. The backend test suite does not verify the business behavior of authentication, products, carts, addresses, or orders. The frontend has no automated tests and fails linting with 44 total problems. Most importantly, the frontend and backend are not currently integrated through matching API contracts. The frontend calls a Strapi API, while the local backend uses Spring Boot endpoints with different paths and data structures.

Therefore, the project should be described as partially verified but not fully validated. The next step is not only to run more tests, but also to fix the integration target. Once the frontend is aligned with the intended backend and the lint issues are resolved, the manual test cases in this report can be executed and converted from planned cases into actual pass/fail evidence.

## 24. Recommendations

### 24.1 Immediate Recommendations

1. Decide whether the final project should use the external Strapi API or the local Spring Boot backend.
2. If the Spring Boot backend is the intended backend, update frontend API paths and response handling.
3. Fix all frontend lint errors before final quality sign-off.
4. Add real backend tests for authentication, products, categories, cart, addresses, orders, and security.
5. Add frontend tests for reducers, utilities, forms, protected routes, product browsing, cart, checkout, and orders.
6. Create local seed data for categories and products so tests are repeatable.
7. Update README documentation to match the actual ecommerce project.

### 24.2 Recommended Automated Test Additions

| Area | Recommended Automation |
|---|---|
| Backend controller tests | MockMvc tests for auth, product, category, cart, address, order endpoints |
| Backend service tests | Unit tests with Mockito for business rules and error cases |
| Backend repository tests | JPA tests for persistence and query behavior |
| Backend security tests | Authenticated/unauthenticated/role-based access tests |
| Frontend unit tests | Vitest tests for utility functions and Redux slices |
| Frontend component tests | React Testing Library tests for forms, cart components, product components |
| End-to-end tests | Playwright/Cypress tests for register/login/browse/cart/checkout/orders |
| Contract tests | Tests comparing frontend API expectations to backend response shapes |
| Performance tests | JMeter/k6 tests for product listing, login, and checkout APIs |

### 24.3 Final Quality Judgment

Based on the current evidence, Deluxe Store is a promising project with a clear ecommerce structure, but it requires more test implementation and integration cleanup before it can be considered thoroughly tested. The strongest current evidence is successful backend startup and successful frontend production build. The weakest areas are frontend lint quality, missing automated tests, frontend/backend API mismatch, and incomplete manual execution evidence.

## 25. Appendix A: Current Command Evidence

| Command | Folder | Result |
|---|---|---|
| .\\mvnw.cmd test | Deluxe-Store-Backend | Passed, 1 test, 0 failures, 0 errors |
| npm run build | Deluxe-Store-Frontend | Passed with warnings |
| npm run lint | Deluxe-Store-Frontend | Failed, 36 errors, 8 warnings |

## 26. Appendix B: Key Endpoint Inventory

| Backend Area | Endpoint |
|---|---|
| Auth | POST /api/auth/signin |
| Auth | POST /api/auth/signup |
| Auth | GET /api/auth/username |
| Auth | GET /api/auth/user |
| Auth | POST /api/auth/signout |
| Products | GET /api/public/products |
| Products | GET /api/public/categories/{categoryId}/products |
| Products | GET /api/public/products/keyword/{keyword} |
| Products | POST /api/admin/categories/{categoryId}/product |
| Products | PUT /api/admin/products/{productId} |
| Products | DELETE /api/admin/products/{productId} |
| Products | PUT /api/products/{productId}/image |
| Categories | GET /api/public/categories |
| Categories | POST /api/public/categories |
| Categories | PUT /api/public/categories/{categoryId} |
| Categories | DELETE /api/admin/categories/{categoryId} |
| Cart | POST /api/carts/products/{productId}/quantity/{quantity} |
| Cart | GET /api/carts |
| Cart | GET /api/carts/users/cart |
| Cart | PUT /api/cart/products/{productId}/quantity/{operation} |
| Cart | DELETE /api/carts/{cartId}/product/{productId} |
| Addresses | POST /api/addresses |
| Addresses | GET /api/addresses |
| Addresses | GET /api/addresses/{addressId} |
| Addresses | GET /api/users/addresses |
| Addresses | PUT /api/addresses/{addressId} |
| Addresses | DELETE /api/addresses/{addressId} |
| Orders | POST /api/order/users/payments/{paymentMethod} |
| Orders | GET /api/orders |
| Orders | GET /api/orders/user |

## 27. Appendix C: Frontend Route Inventory

| Route | Purpose | Testing Priority |
|---|---|---|
| / | Landing page and featured products | Medium |
| /products | Product catalog, filtering, pagination | High |
| /products/:id | Product detail and add-to-cart | High |
| /cart | Shopping cart view and edit | High |
| /checkout | Protected checkout page | High |
| /orders | Protected order history page | High |
| /login | User login and demo login | High |
| /register | User registration | High |
| /about | Static/about content | Low |
| /contact | Static/contact content | Low |

## 28. Appendix D: Final Checklist for Submission

| Checklist Item | Status |
|---|---|
| Test plan identifier included | Complete |
| Objectives expanded | Complete |
| Tasks expanded | Complete |
| Scope and out-of-scope defined | Complete |
| Test items listed in detail | Complete |
| Functional requirements listed | Complete |
| Non-functional requirements listed | Complete |
| Test strategy included | Complete |
| Entry and exit criteria included | Complete |
| Resources and environment included | Complete |
| Risks and contingencies included | Complete |
| Test deliverables included | Complete |
| Test cases included | Complete |
| Execution summary included | Complete |
| Defect/limitation log included | Complete |
| Recommendations included | Complete |
| Reader can understand testing depth | Complete |
