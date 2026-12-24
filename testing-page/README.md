# UrbanKart — Automation Practice Store
Real-world e-commerce practice site for Selenium/Playwright: login, search, filters, wishlist, cart, promo, checkout, card/UPI/COD payment.
Live: https://abhishektests-git.github.io/interview-preparation/testing-page/
Test credentials are kept private by the owner.

## Product detail view

Clicking a product card (outside its Add to Cart / Wishlist buttons) opens the product detail view; `#product-<id>` deep-links to it. Existing card locators are unchanged.

- Detail view: `#product-detail`, `[data-testid="product-detail"]`
- Back: `#back-to-products`, `[data-testid="back-button"]`
- Title / price / delivery: `#detail-title`, `#detail-price`, `#delivery-estimate`
- Variants: `[data-testid="variant-selector"]`, `[data-testid="variant-option"][data-variant-group][data-variant-option]`
- Actions: `#detail-add-to-cart`, `#detail-add-to-wishlist`, `#detail-status`
- Sections: `[data-testid="specifications"]`, `[data-testid="customer-reviews"]`, `[data-testid="review-item"]`, `[data-testid="related-products"]`, `[data-testid="related-product"][data-product-id]`
