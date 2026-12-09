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
