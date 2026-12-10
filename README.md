# ZoroHub
Static storefront (HTML/CSS/JS) - no build step needed.

## Deploy on GitHub Pages
1. Is folder ki saari files apne GitHub repo me upload karo (repo root me).
2. Repo > Settings > Pages > Source: "Deploy from a branch" > `main` / `/ (root)` > Save.
3. Site `https://<username>.github.io/<repo>/` par live ho jayegi. Custom domain Pages settings me add karo.

## Edit karne ke liye
- WhatsApp number: `assets/app.js` aur build me `WA` (abhi placeholder 919999999999).
- Products: `assets/app.js` ke `P` array me. Har item me `compatibleWith`, `connector`, `image` aur product-detail attributes bhi update karein.
- Shop filters use URL parameters such as `shop.html?category=chargers-cables&brand=samsung`; search uses `q` and sorting uses `sort`.
- Theme and responsive layout: `assets/style.css`; the original SVG brand mark and abstract product art are in `assets/`.
- Orbitron and Inter load from Google Fonts, with local system-font fallbacks.
- Policy pages: draft hain, live karne se pehle review karo.

## Razorpay, accounts and admin dashboard

The static storefront is hosted on GitHub Pages. Secure payments and admin/customer data require a serverless backend.

1. Create a Supabase project and run `supabase-schema.sql`.
2. Create a Vercel project from this repository and add these environment variables:
   - `RAZORPAY_KEY_ID`
   - `RAZORPAY_KEY_SECRET`
   - `SUPABASE_URL`
   - `SUPABASE_SERVICE_ROLE_KEY`
   - `ADMIN_EMAILS` (comma-separated admin emails)
3. Set `assets/config.js` values:
   - `apiBase`: deployed Vercel API URL
   - `supabaseUrl`: Supabase project URL
   - `supabaseAnonKey`: Supabase anon/public key
4. Create the admin account in Supabase Auth and add its email to `ADMIN_EMAILS`.
5. Open `/admin.html` for the dashboard and `/account.html` for customer login/orders.

The admin dashboard can add/delete products and upload product photos to the
`product-images` Supabase Storage bucket. Public storefront products are loaded
from `/api/public/products`.

WooCommerce backend integration is optional. Set `WOOCOMMERCE_URL`,
`WOOCOMMERCE_CONSUMER_KEY`, and `WOOCOMMERCE_CONSUMER_SECRET` in Vercel to
fetch products from WooCommerce and create fulfillment orders after payment.

Customer checkout requires a verified Gmail and verified Indian phone number.
Supabase Auth must have email OTP enabled and a phone SMS provider (for example,
Twilio) configured. The account page sends a Gmail OTP first, then a phone OTP.

Never expose `RAZORPAY_KEY_SECRET` or `SUPABASE_SERVICE_ROLE_KEY` in `assets/config.js`.
