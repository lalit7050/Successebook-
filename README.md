# Success Book — free starter website

This is a responsive, custom-coded static storefront prototype built with plain HTML, CSS and JavaScript.

## Run it
1. Extract `success-book-starter.zip`.
2. Open `index.html` in a browser.
3. Edit the sample catalogue in `app.js` and the contact details in `index.html`.

## Publish free with GitHub Pages
1. Create a GitHub account (ask a parent/guardian to help if needed).
2. Create a public repository named `success-book`.
3. Upload `index.html`, `styles.css`, and `app.js` to the repository root.
4. Open repository Settings → Pages.
5. Under Build and deployment, choose Deploy from a branch, select `main` and `/ (root)`, then Save.
6. GitHub will show your free `https://YOUR-USERNAME.github.io/success-book/` address.

Cloudflare Pages is another free static-hosting option: https://pages.cloudflare.com/

## Important: prototype limitations
- Sample books and prices are placeholders, not real products.
- Cart works in the browser, but checkout is deliberately not connected.
- No customer accounts, secure PDF delivery, admin dashboard, database, or payment gateway is included yet.
- Do not upload or sell ebooks/newspapers unless you own them or have written distribution rights.
- A static website cannot securely protect paid PDFs or payment credentials. Before accepting real orders, add a trusted backend, secure authentication, server-side order validation, payment-gateway verification, and protected file delivery.
- A custom `.in` domain and payment processing are not free. Payment providers may charge transaction fees. Have a parent/guardian help with any accounts, legal requirements, and payment setup.

## Suggested next development phases
1. Replace sample books with licensed products and real descriptions.
2. Add a backend (for example, Supabase free tier) for customer accounts and catalogue data.
3. Build an admin area with role-based access.
4. Integrate a payment provider only after its account and webhook verification are configured.
5. Deliver PDFs through short-lived, authenticated download links.
6. Add privacy policy, terms, refund policy, and contact/support details.
