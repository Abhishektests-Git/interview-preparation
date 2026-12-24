# UrbanKart — Automation Practice Store

Real-world style e-commerce site for Playwright / Selenium practice. Single static `index.html`, inline CSS/JS, no external dependencies, no bot check.

## Test credentials
- Email: `test@example.com`
- Password: `Password123`
- Promo code: `WELCOME10` (10% off)

## Fake payment (demo only — no real money)
- **Test card (accepted):** `4111 1111 1111 1111`, any name, any future expiry e.g. `12/30`, CVV `123`
- **Declined test card:** `4000 0000 0000 0002` (future expiry, CVV `123`) → "Payment failed: card declined by bank"
- **Invalid card:** any number failing Luhn check, e.g. `4111 1111 1111 1112` → "Invalid card number"
- **Expired card:** past expiry, e.g. `01/20` → "Card has expired"
- **Demo UPI ID:** `test@upi` (Google Pay / PhonePe / Paytm options)
- **Cash on Delivery:** no payment details needed, pay on delivery

Payment features: card number auto-formatting (groups of 4), Visa/Mastercard/Amex detection, live card preview, expiry MM/YY formatting, CVV validation, EMI options, save-card checkbox, processing state, payment success/failure/error states, order confirmation with generated Order ID, payment method, amount paid and estimated delivery date (+3 days). Empty-cart checkout is blocked with an error.

## Features
Search, category / price / in-stock filters, sort (price, rating, name), **28 products** across Electronics, Fashion, Home, Books, Sports & Fitness, Beauty — each with brand, ratings, reviews, MRP + discount %, stock status (some out of stock), wishlist, cart with quantity +/- and remove, promo code, order summary (subtotal / discount / delivery / total, free delivery over ₹999), login, registration, checkout (name, phone, address, city, PIN code) with Card / UPI / COD payment.

## Playwright locators (all 7 built-ins)
```ts
await page.getByRole("button", { name: "Log in" }).click();
await page.getByText("Up to 60% off top brands"); // hero / headings
await page.getByLabel("Email").fill("test@example.com");
await page.getByPlaceholder("Enter email").fill("test@example.com");
await page.getByAltText("Practice Store logo").click();
await page.getByTitle("Login button").click();
await page.getByTestId("email-input").fill("test@example.com");
await page.getByTestId("add-to-cart-1").click();
await page.getByTestId("cart-count");
await page.getByTestId("promo-code").fill("WELCOME10");
// Payment
await page.getByLabel("Card number").fill("4111111111111111"); // auto-formats to 4111 1111 1111 1111
await page.getByLabel("Name on card").fill("Abhishek Kumar");
await page.getByLabel("Expiry date").fill("1230"); // auto-formats to 12/30
await page.getByLabel("CVV").fill("123");
await page.getByTestId("pay-option-upi").check();
await page.getByTestId("upi-id").fill("test@upi");
await page.getByTestId("pay-option-cod").check();
await page.getByTestId("place-order-button").click();
await expect(page.getByTestId("payment-success")).toBeVisible();
await expect(page.getByTestId("order-confirmation")).toContainText("Order confirmed");
await expect(page.getByTestId("payment-error")).toContainText("Invalid card number");
await expect(page.getByTestId("payment-failure")).toContainText("card declined");
```

## Run locally
Open `index.html` directly, or:
```bash
npx serve .
# or
python3 -m http.server 8000
```

## Deploy to GitHub Pages (needs Abhishek's authorisation)
1. Create a GitHub repo, e.g. `practice-store`, under Abhishek's account.
2. `git remote add origin https://github.com/<username>/practice-store.git`
3. `git branch -M main && git push -u origin main`
4. Repo Settings → Pages → Source: Deploy from branch → `main` / root.
5. Site URL: `https://<username>.github.io/practice-store/`
