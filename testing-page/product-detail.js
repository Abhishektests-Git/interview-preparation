/* UrbanKart product detail view.
   Additive only: existing ids, classes and data-testid locators are unchanged.
   Clicking a product card (outside its buttons) opens this view; the detail
   Add to Cart / Wishlist buttons delegate to the card's original buttons so
   cart, wishlist, counts and toasts keep their existing behaviour. */
(() => {
  "use strict";
  if (window.__urbanKartProductDetail) return;
  window.__urbanKartProductDetail = true;

  const style = document.createElement("style");
  style.textContent = `
    .product-card{cursor:pointer}
    .product-card:focus-visible{outline:3px solid #2874f0;outline-offset:2px}
    .pd{max-width:1180px;margin:0 auto;padding:20px 16px 48px;box-sizing:border-box}
    .pd[hidden]{display:none}
    .pd-back{background:#fff;border:1px solid #d7dce3;border-radius:8px;padding:10px 16px;font:inherit;font-weight:600;cursor:pointer;margin-bottom:16px}
    .pd-grid{display:grid;grid-template-columns:minmax(260px,420px) 1fr;gap:28px;background:#fff;border:1px solid #e3e7ee;border-radius:14px;padding:24px}
    .pd-media{background:#f1f5f9;border-radius:12px;min-height:320px;display:flex;align-items:center;justify-content:center;font-size:9rem;position:relative;overflow:hidden}
    .pd-media img{width:100%;height:100%;min-height:320px;object-fit:cover;display:block}
    .pd-badge{position:absolute;top:12px;left:12px;z-index:1;background:#fb641b;color:#fff;font-size:.8rem;font-weight:700;padding:4px 10px;border-radius:999px}
    .pd-brand{text-transform:uppercase;letter-spacing:.06em;color:#64748b;font-size:.82rem;font-weight:700;margin:0 0 6px}
    .pd-title{margin:0 0 8px;font-size:1.7rem;line-height:1.25}
    .pd-rating{color:#b45309;font-weight:700;margin:0 0 10px}
    .pd-desc{color:#334155;line-height:1.55}
    .pd-price{font-size:1.9rem;font-weight:800;margin:14px 0 4px}
    .pd-stock{font-weight:700;color:#15803d}.pd-stock.out{color:#dc2626}
    .pd-delivery{background:#f0fdf4;border:1px solid #bbf7d0;border-radius:10px;padding:12px 14px;margin:14px 0}
    .pd-variant{margin:14px 0}.pd-variant h3{margin:0 0 8px;font-size:1rem}
    .pd-options{display:flex;flex-wrap:wrap;gap:8px}
    .pd-option{background:#fff;border:1px solid #cbd5e1;border-radius:999px;padding:8px 16px;font:inherit;cursor:pointer}
    .pd-option[aria-pressed="true"]{border-color:#2874f0;background:#eaf2fe;color:#1d4ed8;font-weight:700}
    .pd-actions{display:flex;gap:12px;flex-wrap:wrap;margin-top:20px}
    .pd-actions button{flex:1 1 180px;padding:14px 18px;border-radius:10px;font:inherit;font-weight:800;cursor:pointer;border:1px solid #fb641b}
    .pd-cart{background:#fb641b;color:#fff}.pd-wish{background:#fff;color:#c2410c}
    .pd-actions button:disabled{opacity:.45;cursor:not-allowed}
    .pd-status{min-height:1.4em;color:#15803d;font-weight:600}
    .pd-section{background:#fff;border:1px solid #e3e7ee;border-radius:14px;padding:24px;margin-top:20px}
    .pd-section h2{margin-top:0}
    .pd-specs{width:100%;border-collapse:collapse}
    .pd-specs th,.pd-specs td{text-align:left;padding:10px;border-bottom:1px solid #e5e7eb;vertical-align:top}
    .pd-specs th{width:34%;color:#475569;background:#f8fafc}
    .pd-review{border-bottom:1px solid #e5e7eb;padding:14px 0}.pd-review:last-child{border-bottom:0}
    .pd-review .stars{color:#b45309;letter-spacing:.1em}
    .pd-related{display:grid;grid-template-columns:repeat(4,1fr);gap:14px}
    .pd-related-card{border:1px solid #e3e7ee;border-radius:12px;padding:16px;background:#fff;text-align:left;font:inherit;cursor:pointer;width:100%}
    .pd-related-card img{width:100%;height:130px;object-fit:cover;border-radius:8px;display:block}
    .pd-related-card .emoji{font-size:3rem;display:block;text-align:center;padding:12px 0}
    .pd-related-card .name{font-weight:700;display:block;margin:6px 0}
    .pd-related-card .price{font-weight:800}
    @media (max-width:760px){
      .pd{padding:14px 10px 36px}.pd-grid{grid-template-columns:1fr;padding:16px;gap:18px}
      .pd-media,.pd-media img{min-height:220px}.pd-media{font-size:6.5rem}.pd-title{font-size:1.4rem}
      .pd-actions{flex-direction:column}.pd-actions button{flex:none;width:100%}
      .pd-related{grid-template-columns:repeat(2,1fr)}
      .pd-section{padding:16px}.pd-specs th{width:42%}
    }
    @media (max-width:420px){.pd-related{grid-template-columns:1fr}}
  `;
  document.head.appendChild(style);

  const detail = document.createElement("section");
  detail.id = "product-detail";
  detail.className = "pd";
  detail.dataset.testid = "product-detail";
  detail.setAttribute("aria-label", "Product details");
  detail.hidden = true;
  document.body.appendChild(detail);

  let catalogue = new Map();
  let current = null;
  let selected = {};
  let savedScroll = 0;
  let hiddenEls = [];

  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const text = (el, sel) => { const n = el.querySelector(sel); return n ? n.textContent.trim().replace(/\s+/g, " ") : ""; };
  const seedOf = (s) => [...String(s)].reduce((a, c) => a + c.charCodeAt(0), 0);
  const CART_SEL = '[data-add], [data-add-to-cart], [data-testid^="add-to-cart"]';
  const WISH_SEL = '[data-wish], [data-add-to-wishlist], [data-testid^="wishlist-"]';

  function categoryOf(card, p) {
    const map = { electronics: "Electronics", fashion: "Fashion", home: "Home & Kitchen",
      books: "Books", sports: "Sports & Fitness", beauty: "Beauty & Personal Care" };
    if (card.dataset.category && map[card.dataset.category]) return map[card.dataset.category];
    const hay = (p.title + " " + p.desc + " " + p.brand).toLowerCase();
    if (/book|novel|paperback|author|fiction/.test(hay)) return "Books";
    if (/shoe|sneaker|shirt|dress|jacket|jeans|kurta|saree|watch|bag|fashion/.test(hay)) return "Fashion";
    if (/sofa|lamp|chair|table|kitchen|cookware|bedsheet|curtain|mixer|kettle/.test(hay)) return "Home & Kitchen";
    return "Electronics";
  }

  function variantsOf(p) {
    if (p.category === "Fashion" || p.category === "Sports & Fitness") return [
      { label: "Size", options: ["S", "M", "L", "XL"] },
      { label: "Colour", options: ["Black", "Blue", "White"] }];
    if (p.category === "Books") return [
      { label: "Format", options: ["Paperback", "Hardcover", "eBook"] },
      { label: "Language", options: ["English", "Hindi"] }];
    if (p.category === "Home & Kitchen") return [
      { label: "Colour", options: ["Natural", "White", "Grey"] },
      { label: "Pack size", options: ["Single", "Pack of 2", "Pack of 4"] }];
    if (p.category === "Beauty & Personal Care") return [
      { label: "Size", options: ["50 ml", "100 ml", "200 ml"] },
      { label: "Pack size", options: ["Single", "Pack of 2"] }];
    return [
      { label: "Colour", options: ["Black", "White", "Blue"] },
      { label: "Storage / Model", options: ["Standard", "Plus", "Pro"] }];
  }

  function readCard(card) {
    const priceEl = card.querySelector(".product-card__price");
    const priceMatch = priceEl ? priceEl.textContent.match(/₹[\d,]+/) : null;
    const ratingText = text(card, ".product-card__rating");
    const ratingMatch = ratingText.match(/(\d+(?:\.\d+)?)/);
    const reviewsMatch = ratingText.match(/\(([\d,]+)/);
    const stock = text(card, ".product-card__availability, .product-card__stock");
    const cartBtn = card.querySelector(CART_SEL);
    const img = card.querySelector(".product-card__image, img");
    const p = {
      id: card.dataset.productId || text(card, ".product-card__title"),
      brand: card.dataset.brand || text(card, ".product-card__brand"),
      title: text(card, ".product-card__title"),
      desc: text(card, ".product-card__description, .product-card__desc"),
      img: img ? (img.currentSrc || img.src || "") : "",
      emoji: "🛍️",
      badge: text(card, ".product-card__discount, .product-card__badge"),
      price: priceMatch ? priceMatch[0]
        : (card.dataset.price ? "₹" + Number(card.dataset.price).toLocaleString("en-IN") : ""),
      rating: ratingMatch ? parseFloat(ratingMatch[1]) : 0,
      reviews: reviewsMatch ? reviewsMatch[1] : "0",
      stock,
      out: card.dataset.inStock === "false" || /out of stock/i.test(stock) || !!(cartBtn && cartBtn.disabled),
      card
    };
    p.category = categoryOf(card, p);
    return p;
  }

  function refreshCatalogue() {
    document.querySelectorAll(".product-card").forEach((card) => {
      if (detail.contains(card)) return;
      const p = readCard(card);
      if (p.id && p.title) catalogue.set(p.id, p);
    });
  }

  function reviewsHtml(p) {
    const names = ["Aarav M.", "Priya S.", "Rohan K.", "Sneha D.", "Vikram T.", "Ananya R."];
    const comments = [
      "Exactly as described and the quality feels premium for the price.",
      "Delivery was quick and packaging was neat. Would buy again.",
      "Good value for money. Setup / first use was effortless.",
      "Matches the photos and description. Happy with the purchase.",
      "Solid build and finish. Customer support was responsive too."];
    const seed = seedOf(p.id);
    return [0, 1, 2].map((i) => {
      const stars = Math.max(3, Math.min(5, Math.round(p.rating || 4) - (i === 2 ? 1 : 0)));
      return `<article class="pd-review" data-testid="review-item">
        <div class="stars" aria-label="${stars} out of 5 stars">${"★".repeat(stars)}${"☆".repeat(5 - stars)}</div>
        <strong>${esc(names[(seed + i) % names.length])}</strong> · Verified purchase
        <p>${esc(comments[(seed + i * 2) % comments.length])}</p></article>`;
    }).join("");
  }

  function openDetail(p) {
    refreshCatalogue();
    current = catalogue.get(p.id) || p;
    p = current;
    const groups = variantsOf(p);
    selected = {};
    groups.forEach((g) => { selected[g.label] = g.options[0]; });
    const days = 2 + (seedOf(p.id) % 3);
    const eta = new Date(Date.now() + days * 864e5).toLocaleDateString("en-IN",
      { weekday: "short", day: "numeric", month: "short", year: "numeric" });
    const related = [...catalogue.values()].filter((x) => x.id !== p.id)
      .sort((a, b) => ((b.category === p.category) - (a.category === p.category)) ||
                      ((b.brand === p.brand) - (a.brand === p.brand)) || (b.rating - a.rating))
      .slice(0, 4);
    const specs = [
      ["Brand", p.brand || "UrbanKart"], ["Category", p.category],
      ["Product ID", p.id], ["Rating", p.rating ? p.rating.toFixed(1) + " / 5 (" + p.reviews + " reviews)" : "Not rated yet"],
      ["Availability", p.stock || (p.out ? "Out of stock" : "In stock")],
      ["Delivery", p.out ? "Unavailable until restocked" : "Free delivery in " + days + " days, by " + eta],
      ["Returns", "7-day easy returns"],
      ["Warranty / Support", p.category === "Electronics" ? "1-year brand warranty" : "UrbanKart quality assured"],
      ["Description", p.desc || p.title]];

    detail.innerHTML = `
      <button type="button" class="pd-back" id="back-to-products" data-testid="back-button">← Back to products</button>
      <div class="pd-grid">
        <div class="pd-media" data-testid="detail-media">${p.badge ? `<span class="pd-badge">${esc(p.badge)}</span>` : ""}${p.img
          ? `<img src="${esc(p.img)}" alt="${esc(p.title)}">`
          : `<span aria-hidden="true">${esc(p.emoji)}</span>`}</div>
        <div>
          <p class="pd-brand" data-testid="detail-brand">${esc(p.brand)}</p>
          <h1 class="pd-title" id="detail-title" data-testid="detail-title">${esc(p.title)}</h1>
          <p class="pd-rating" data-testid="detail-rating">${p.rating ? "★ " + p.rating.toFixed(1) + " · " + esc(p.reviews) + " ratings" : "No ratings yet"}</p>
          <p class="pd-desc" data-testid="detail-description">${esc(p.desc)}</p>
          <p class="pd-price" id="detail-price" data-testid="detail-price">${esc(p.price)}</p>
          <p class="pd-stock${p.out ? " out" : ""}" data-testid="detail-stock">${esc(p.stock || (p.out ? "Out of stock" : "In stock"))}</p>
          <div class="pd-delivery" id="delivery-estimate" data-testid="delivery-estimate">🚚 ${p.out
            ? "Delivery unavailable while this item is out of stock."
            : `<strong>Free delivery by ${esc(eta)}</strong> · arrives in ${days} days · Cash on Delivery available`}</div>
          <div data-testid="variant-selector">${groups.map((g) => `
            <div class="pd-variant"><h3>${esc(g.label)}: <span data-variant-value="${esc(g.label)}">${esc(selected[g.label])}</span></h3>
            <div class="pd-options" role="group" aria-label="${esc(g.label)}">${g.options.map((o) =>
              `<button type="button" class="pd-option" data-testid="variant-option" data-variant-group="${esc(g.label)}" data-variant-option="${esc(o)}" aria-pressed="${o === selected[g.label]}">${esc(o)}</button>`).join("")}
            </div></div>`).join("")}</div>
          <div class="pd-actions">
            <button type="button" class="pd-cart" id="detail-add-to-cart" data-testid="detail-add-to-cart" ${p.out ? "disabled" : ""}>🛒 Add to Cart</button>
            <button type="button" class="pd-wish" id="detail-add-to-wishlist" data-testid="detail-add-to-wishlist">♡ Add to Wishlist</button>
          </div>
          <p class="pd-status" id="detail-status" data-testid="detail-status" role="status" aria-live="polite"></p>
        </div>
      </div>
      <section class="pd-section" data-testid="specifications"><h2>Specifications</h2>
        <table class="pd-specs"><tbody>${specs.map(([k, v]) =>
          `<tr><th scope="row">${esc(k)}</th><td>${esc(v)}</td></tr>`).join("")}</tbody></table></section>
      <section class="pd-section" data-testid="customer-reviews"><h2>Customer reviews</h2>${reviewsHtml(p)}</section>
      ${related.length ? `<section class="pd-section" data-testid="related-products"><h2>Related products</h2>
        <div class="pd-related">${related.map((r) => `
          <button type="button" class="pd-related-card" data-testid="related-product" data-product-id="${esc(r.id)}">
            ${r.img ? `<img src="${esc(r.img)}" alt="">` : `<span class="emoji" aria-hidden="true">${esc(r.emoji)}</span>`}
            <span class="name">${esc(r.title)}</span>
            <span>★ ${r.rating ? r.rating.toFixed(1) : "—"}</span><br>
            <span class="price">${esc(r.price)}</span></button>`).join("")}</div></section>` : ""}`;

    if (detail.hidden) {
      savedScroll = window.scrollY;
      hiddenEls = [...document.querySelectorAll("main.page-main, footer.site-footer")];
      hiddenEls.forEach((el) => { el.dataset.pdPrevDisplay = el.style.display; el.style.display = "none"; });
      detail.hidden = false;
    }
    try { history.replaceState(null, "", "#product-" + encodeURIComponent(p.id)); } catch (e) {}
    window.scrollTo(0, 0);
    const back = detail.querySelector("#back-to-products");
    if (back) back.focus({ preventScroll: true });
    bindDetail();
  }

  function closeDetail(restoreScroll) {
    if (detail.hidden) return;
    detail.hidden = true;
    hiddenEls.forEach((el) => { el.style.display = el.dataset.pdPrevDisplay || ""; delete el.dataset.pdPrevDisplay; });
    hiddenEls = [];
    try { history.replaceState(null, "", location.pathname + location.search); } catch (e) {}
    if (restoreScroll) {
      window.scrollTo(0, savedScroll);
      const card = current && document.querySelector(`.product-card[data-product-id="${CSS.escape(current.id)}"]`);
      if (card) card.focus({ preventScroll: true });
    }
  }

  function delegate(kind) {
    const status = detail.querySelector("#detail-status");
    refreshCatalogue();
    const entry = catalogue.get(current.id) || current;
    const btn = entry.card && entry.card.querySelector(kind === "cart" ? CART_SEL : WISH_SEL);
    const variantText = Object.entries(selected).map(([k, v]) => k + ": " + v).join(" · ");
    if (!btn || btn.disabled) {
      if (status) status.textContent = kind === "cart" ? "This item is currently unavailable." : "Wishlist is unavailable for this item.";
      return;
    }
    btn.click();
    if (status) status.textContent = (kind === "cart" ? "Added to cart" : "Wishlist updated") + " — " + variantText;
  }

  function bindDetail() {
    detail.querySelector("#back-to-products").addEventListener("click", () => closeDetail(true));
    detail.querySelector("#detail-add-to-cart").addEventListener("click", () => delegate("cart"));
    detail.querySelector("#detail-add-to-wishlist").addEventListener("click", () => delegate("wishlist"));
    detail.querySelectorAll("[data-variant-option]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const group = btn.dataset.variantGroup;
        selected[group] = btn.dataset.variantOption;
        detail.querySelectorAll(`[data-variant-group="${CSS.escape(group)}"]`)
          .forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
        const label = detail.querySelector(`[data-variant-value="${CSS.escape(group)}"]`);
        if (label) label.textContent = selected[group];
      });
    });
    detail.querySelectorAll('[data-testid="related-product"]').forEach((btn) => {
      btn.addEventListener("click", () => {
        const next = catalogue.get(btn.dataset.productId);
        if (next) openDetail(next);
      });
    });
  }

  function enhance() {
    document.querySelectorAll(".product-card").forEach((card) => {
      if (detail.contains(card) || card.dataset.detailReady) return;
      card.dataset.detailReady = "true";
      card.tabIndex = 0;
      const title = text(card, ".product-card__title");
      if (title) card.title = "View details for " + title;
    });
  }

  document.addEventListener("click", (event) => {
    if (!detail.hidden && event.target.closest("header, .site-header")) { closeDetail(false); return; }
    if (detail.contains(event.target)) return;
    if (event.target.closest("button, a, input, select, textarea, label")) return;
    const card = event.target.closest(".product-card");
    if (card) openDetail(readCard(card));
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !detail.hidden) { closeDetail(true); return; }
    const card = event.target.classList && event.target.classList.contains("product-card") ? event.target : null;
    if (card && (event.key === "Enter" || event.key === " ")) {
      event.preventDefault();
      openDetail(readCard(card));
    }
  });

  enhance();
  refreshCatalogue();
  new MutationObserver(enhance).observe(document.body, { childList: true, subtree: true });

  if (location.hash.startsWith("#product-")) {
    const id = decodeURIComponent(location.hash.slice("#product-".length));
    const entry = catalogue.get(id);
    if (entry) openDetail(entry);
  }
})();
