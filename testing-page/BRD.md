# UrbanKart — Business Requirement Document (BRD)

## 1. Purpose

UrbanKart is a demo e-commerce web application used for manual and automated (Playwright) testing practice and interview preparation. It simulates a realistic online store so testers can practise functional, UI, accessibility, responsive/mobile and end-to-end checkout testing against stable locators (`data-testid`, labels, alt text and placeholders), without real inventory, real users or real payments.

Live site: https://abhishektests-git.github.io/interview-preparation/testing-page/

## 2. Scope and users

- **Test user base:** the application is designed to support **100 users** (seeded/demo accounts) for login, profile, cart, wishlist, review and order scenarios.
- **Catalogue:** **300 products** in total — **50 products per category** across 6 categories.

| Category | Products |
| --- | ---: |
| Electronics | 50 |
| Fashion | 50 |
| Home | 50 |
| Books | 50 |
| Sports | 50 |
| Beauty | 50 |
| **Total** | **300** |

Each product has a name, brand, category, price, MRP, rating, review count, stock, description and an Unsplash image with alt text. Products are generated programmatically in JavaScript to keep the page file small, while the original products and all existing locators/testids are preserved.

## 3. Features

### 3.1 Login / sign up
- Users can sign up and log in with email and password, with validation for empty/invalid fields and incorrect credentials.
- Logged-in state is reflected in the header; users can log out.
- Demo account is available for quick testing (see the login form hint on the page).

### 3.2 Search
- Keyword search across product names/brands/categories, with a clear "no results" state.
- Search is full width and usable on mobile (<= 600px).

### 3.3 Filter, sort and pagination
- Filter by category (Electronics, Fashion, Home, Books, Sports, Beauty), price range, minimum rating and in-stock only.
- Sort by price (low to high / high to low), rating and popularity.
- Results show a product count and are paginated.

### 3.4 Product details and reviews
- Product card/detail shows image (with alt text), name, brand, price, MRP and discount, rating, stock status and description.
- Out-of-stock products cannot be added to the cart.
- Users can read and submit reviews with a star rating.

### 3.5 Cart
- Add/remove items, change quantities (not exceeding stock), and see line totals and subtotal.
- Promo code can be applied in the cart (see business rules).
- Cart table scrolls horizontally on mobile instead of overflowing the page.

### 3.6 Wishlist
- Add/remove products to a wishlist from product cards; move wishlist items to the cart.

### 3.7 Checkout
- Checkout form collects contact and delivery address details with field validation.
- Order summary shows items, subtotal, discount, delivery charge and grand total.
- Checkout table scrolls horizontally on mobile.

### 3.8 Payment
- Card payment form with validation for card number, expiry and CVV; UPI and cash-on-delivery style options may be offered for testing.
- Only test cards are accepted in this demo; no real money moves (see business rules).
- Successful payment shows an order confirmation with an order id; failed payment shows an error and keeps the cart intact.

### 3.9 Profile and orders
- Logged-in users can view/edit profile details and see their order history with order status.

### 3.10 Responsive / mobile
- At `max-width: 600px` the header stacks, navigation wraps, the product grid shows 2 columns (1 column on very small screens), search and buttons are full width, cart/checkout tables scroll horizontally, font sizes reduce and there is no horizontal page overflow.

## 4. Business rules

| Rule | Detail |
| --- | --- |
| Delivery charge | Rs. 79 flat per order |
| Free delivery | Free delivery on orders **above Rs. 999** (subtotal after discount) |
| Promo code | `WELCOME10` gives 10% off the subtotal; invalid/expired codes show an error and do not change totals |
| Pricing | Product price is always <= MRP; discount percentage is derived from price vs MRP |
| Stock | Quantity in cart cannot exceed available stock; out-of-stock items cannot be added |
| Totals | Grand total = subtotal - promo discount + delivery charge |
| Users | Designed for 100 demo/test users |
| Catalogue | 300 products, 50 per category (Electronics, Fashion, Home, Books, Sports, Beauty) |

### Test cards (demo only — never use real cards)

| Scenario | Card number | Expiry / CVV |
| --- | --- | --- |
| Successful payment | `4111 1111 1111 1111` | Any future expiry, any 3-digit CVV |
| Declined payment | `4000 0000 0000 0002` | Any future expiry, any 3-digit CVV |
| Invalid card | Any number failing validation (e.g. too short / bad checksum) | — |

## 5. Non-functional requirements

- **Testability:** stable `data-testid` attributes, accessible labels, alt text and placeholders must not change when features are added.
- **Performance:** catalogue generation is programmatic so the single-page file stays small despite 300 products.
- **Compatibility:** works in modern browsers and on mobile widths down to about 360px without horizontal overflow.
- **CI/CD:** pushes to `main` run the Playwright pipeline and deploy to GitHub Pages; both must pass before the change is considered live.

## 6. Out of scope

Real payments, real inventory/shipping, email/SMS notifications, admin panel and production security hardening. UrbanKart is a testing demo, not a production store.

See also: [ER_DIAGRAM.md](ER_DIAGRAM.md) for the data model.
