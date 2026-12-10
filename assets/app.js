const categories = [
  { id: "phone-accessories", name: "Phone Accessories", image: "assets/category-phone.svg" },
  { id: "chargers-cables", name: "Chargers & Cables", image: "assets/category-cables.svg" },
  { id: "earbuds-earphones", name: "Earbuds & Earphones", image: "assets/category-earbuds.svg" },
  { id: "headphones", name: "Headphones", image: "assets/category-headphones.svg" },
  { id: "laptop-accessories", name: "Laptop Accessories", image: "assets/category-laptop.svg" },
  { id: "car-desk", name: "Car & Desk", image: "assets/category-car.svg" }
];
const brands = ["Apple", "Samsung", "OnePlus", "Xiaomi", "Realme", "Vivo", "Oppo", "Google Pixel", "boAt", "JBL", "Sony", "Noise", "Dell", "HP", "Lenovo", "Asus", "Acer"];
const connectors = ["USB-C", "Lightning", "Micro-USB", "3.5mm", "Bluetooth"];
const priceRanges = [
  { id: "under-299", name: "Under ₹299" },
  { id: "300-599", name: "₹300-599" },
  { id: "600-plus", name: "₹600 and above" }
];
const productIcons = {
  "phone-accessories": "📱",
  "chargers-cables": "🔌",
  "earbuds-earphones": "🎧",
  headphones: "🎵",
  "laptop-accessories": "💻",
  "car-desk": "🚘"
};
const categoryImages = Object.fromEntries(categories.map(category => [category.id, category.image]));
const product = (id, name, category, connector, price, compatibleWith, description, size, material, weight, bestSeller) => ({
  id, name, category, brand: "ZoroHub", connector, price, compatibleWith, description, size, material, weight,
  image: categoryImages[category] || "assets/product-visual.svg",
  bestSeller
});
let P = [
  product("shockproof-phone-case", "Shockproof Phone Case", "phone-accessories", "N/A", 249, ["Apple", "Samsung", "OnePlus", "Xiaomi"], "A slim, impact-absorbing case with raised edges for everyday protection.", "Multiple phone sizes", "TPU", "45 g", true),
  product("adjustable-phone-stand", "Adjustable Phone Stand", "phone-accessories", "N/A", 279, ["Apple", "Samsung", "Google Pixel", "OnePlus"], "Sturdy, adjustable stand for desk, video calls and streaming.", "Adjustable", "Aluminum alloy", "120 g", true),
  product("privacy-screen-guard", "Privacy Screen Guard", "phone-accessories", "N/A", 699, ["Apple", "Samsung", "Xiaomi", "Google Pixel"], "A scratch-resistant screen protector with a privacy viewing filter.", "Multiple phone sizes", "Tempered glass", "35 g", false),
  product("usb-c-fast-charge-cable", "USB-C Fast Charge Cable", "chargers-cables", "USB-C", 249, ["Samsung", "OnePlus", "Xiaomi", "Realme", "Vivo", "Oppo", "Google Pixel"], "A durable braided cable for charging and data transfer.", "1 m", "Braided nylon", "38 g", true),
  product("lightning-charge-cable", "Lightning Charge Cable", "chargers-cables", "Lightning", 499, ["Apple"], "A flexible charging and sync cable. Compatible with Apple devices using a Lightning port.", "1.5 m", "TPE", "42 g", false),
  product("micro-usb-charge-cable", "Micro-USB Charge Cable", "chargers-cables", "Micro-USB", 599, ["Samsung", "Xiaomi", "Realme", "Vivo", "Oppo"], "A flexible braided charging and sync cable for devices with a Micro-USB port.", "1 m", "Braided nylon", "38 g", true),
  product("wireless-earbuds", "Wireless Earbuds", "earbuds-earphones", "Bluetooth", 1299, ["Apple", "Samsung", "OnePlus", "Xiaomi", "Realme", "Vivo", "Oppo", "Google Pixel"], "Lightweight wireless earbuds with a pocket-sized charging case.", "One size", "ABS plastic", "48 g", true),
  product("wired-usb-c-earphones", "Wired USB-C Earphones", "earbuds-earphones", "USB-C", 399, ["Samsung", "OnePlus", "Xiaomi", "Realme", "Vivo", "Oppo", "Google Pixel"], "Comfortable in-ear earphones with a USB-C connector and inline controls.", "One size", "Silicone and ABS", "24 g", false),
  product("earbud-carry-case", "Earbud Carry Case", "earbuds-earphones", "N/A", 199, ["Apple", "Samsung", "boAt", "JBL", "Sony", "Noise"], "Compact, protective case for earbuds and small charging cables.", "Compact", "EVA and fabric", "35 g", false),
  product("over-ear-bluetooth-headphones", "Over-Ear Bluetooth Headphones", "headphones", "Bluetooth", 1799, ["Sony", "JBL", "boAt", "Apple", "Samsung"], "Cushioned wireless headphones with foldable ear cups.", "Adjustable headband", "ABS and PU leather", "235 g", true),
  product("wired-studio-headphones", "Wired Studio Headphones", "headphones", "3.5mm", 899, ["Sony", "JBL", "boAt", "Samsung", "Apple"], "Comfortable over-ear headphones with a standard 3.5mm audio plug.", "Adjustable headband", "ABS and fabric", "220 g", false),
  product("compact-bluetooth-headphones", "Compact Bluetooth Headphones", "headphones", "Bluetooth", 2499, ["Sony", "JBL", "boAt", "Noise"], "Foldable wireless headphones with soft ear cushions for travel.", "Foldable, adjustable", "ABS and PU leather", "205 g", false),
  product("usb-c-laptop-hub", "USB-C Laptop Hub", "laptop-accessories", "USB-C", 1499, ["Dell", "HP", "Lenovo", "Asus", "Acer", "Apple"], "A compact hub that adds useful ports to compatible USB-C laptops.", "6-in-1", "Aluminum alloy", "95 g", true),
  product("wireless-mouse", "Wireless Optical Mouse", "laptop-accessories", "Bluetooth", 599, ["Dell", "HP", "Lenovo", "Asus", "Acer", "Apple"], "An ergonomic wireless mouse for work, study and travel.", "Compact", "ABS plastic", "78 g", false),
  product("adjustable-laptop-stand", "Adjustable Laptop Stand", "laptop-accessories", "N/A", 999, ["Dell", "HP", "Lenovo", "Asus", "Acer", "Apple"], "A ventilated adjustable stand that raises your laptop for a comfortable setup.", "Fits 11- to 16-inch laptops", "Aluminum alloy", "680 g", true),
  product("car-phone-holder", "Car Phone Holder", "car-desk", "N/A", 449, ["Apple", "Samsung", "OnePlus", "Xiaomi", "Realme", "Vivo", "Oppo", "Google Pixel"], "A sturdy dashboard and vent mount for hands-free navigation.", "Adjustable", "ABS plastic", "160 g", true),
  product("cable-organizer-set", "Cable Organizer Set", "car-desk", "N/A", 249, ["Dell", "HP", "Lenovo", "Asus", "Acer", "Apple"], "Keep desk and bedside cables tidy with reusable organizers.", "Pack of 6", "Silicone", "30 g", false),
  product("bluetooth-car-receiver", "Bluetooth Car Audio Receiver", "car-desk", "Bluetooth", 799, ["Apple", "Samsung", "OnePlus", "Xiaomi", "Realme", "Vivo", "Oppo", "Google Pixel"], "Add wireless audio streaming to a compatible car stereo.", "Compact", "ABS plastic", "42 g", false)
];
const WA = "919999999999";
const $ = selector => document.querySelector(selector);
const inr = amount => "₹" + Number(amount).toFixed(2);
const escapeHTML = value => String(value).replace(/[&<>"']/g, char => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
})[char]);
const categoryName = id => (categories.find(category => category.id === id) || {}).name || id;
const normalizeRemoteProduct = product => ({
  id: product.id,
  name: product.name,
  category: product.category,
  brand: "ZoroHub",
  connector: product.connector || "N/A",
  price: Number(product.price),
  compatibleWith: Array.isArray(product.compatible_with) ? product.compatible_with : [],
  description: product.description || "",
  size: product.size || "",
  material: product.material || "",
  weight: product.weight || "",
  image: product.image_url || categoryImages[product.category] || "assets/product-visual.svg",
  bestSeller: Boolean(product.best_seller)
});

async function loadRemoteProducts() {
  const config = window.ZOROHUB_CONFIG || {};
  if (!config.apiBase) return false;
  try {
    const response = await fetch(`${config.apiBase}/api/public/products`);
    const contentType = response.headers.get("content-type") || "";
    if (!response.ok || !contentType.includes("application/json")) return false;
    const data = await response.json();
    if (!response.ok || !Array.isArray(data.products)) throw new Error(data.error || "Unable to load products");
    P = data.products.map(normalizeRemoteProduct);
    return true;
  } catch (error) {
    console.warn("Using the built-in product catalog.", error);
    return false;
  }
}
const cart = () => {
  try { return JSON.parse(localStorage.getItem("zc") || "{}"); }
  catch (error) { return {}; }
};
const save = items => {
  try { localStorage.setItem("zc", JSON.stringify(items)); }
  catch (error) { console.error("Could not save the cart.", error); }
  count();
};
const count = () => {
  const element = $("#cc");
  if (element) element.textContent = Object.values(cart()).reduce((total, quantity) => total + quantity, 0);
};
const add = id => {
  const items = cart();
  items[id] = (items[id] || 0) + 1;
  save(items);
};
const card = item => `<article class="card prod">
  <a href="product.html?id=${encodeURIComponent(item.id)}" class="prod-link">
    <div class="product-visual">
      <img src="${escapeHTML(item.image)}" alt="${escapeHTML(item.name)}" loading="lazy">
      <span class="product-visual-tag">ZH / ${escapeHTML(item.category.toUpperCase())}</span>
    </div>
    <p class="product-category">${escapeHTML(categoryName(item.category))}</p>
    <h3>${escapeHTML(item.name)}</h3>
  </a>
  <p class="muted compatibility">Compatible with ${escapeHTML(item.compatibleWith.join(", "))}</p>
  <p class="price">${inr(item.price)}</p>
  <button class="btn" data-add="${escapeHTML(item.id)}">Add to cart</button>
</article>`;

function installHeader() {
  const header = $(".top");
  const nav = header && $("nav");
  if (!header || !nav) return;

  const menuToggle = document.createElement("button");
  menuToggle.className = "menu-toggle";
  menuToggle.type = "button";
  menuToggle.setAttribute("aria-label", "Open navigation menu");
  menuToggle.setAttribute("aria-controls", "site-menu");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.innerHTML = `<span></span><span></span><span></span>`;
  header.insertBefore(menuToggle, header.firstChild);

  const logo = $(".logo");
  if (logo) {
    logo.setAttribute("aria-label", "Zoro Hub home");
    logo.innerHTML = `<img src="assets/zorohub-logo.svg" alt="Zoro Hub">`;
  }
  nav.setAttribute("aria-label", "Product categories");
  nav.innerHTML = categories.map(category =>
    `<a href="shop.html?category=${encodeURIComponent(category.id)}">${escapeHTML(category.name)}</a>`
  ).join("");

  const drawer = document.createElement("aside");
  drawer.className = "menu-drawer";
  drawer.id = "site-menu";
  drawer.setAttribute("aria-label", "ZoroHub navigation");
  drawer.setAttribute("aria-hidden", "true");
  drawer.innerHTML = `<div class="menu-drawer-top">
      <a class="menu-drawer-logo" href="index.html" aria-label="ZoroHub home"><img src="assets/zorohub-logo.svg" alt="ZoroHub"></a>
      <button class="menu-close" type="button" aria-label="Close navigation menu">×</button>
    </div>
    <div class="menu-feature"><img src="assets/menu-feature.svg" alt="ZoroHub everyday tech accessories"></div>
    <nav class="menu-links" aria-label="Product categories">
      ${categories.map(category => `<a href="shop.html?category=${encodeURIComponent(category.id)}"><span>${escapeHTML(category.name)}</span><b aria-hidden="true">↗</b></a>`).join("")}
    </nav>
    <div class="menu-meta"><a href="account.html">My account</a><a href="about.html">About ZoroHub</a><a href="contact.html">Contact</a><a href="cart.html">Your cart</a></div>`;
  const backdrop = document.createElement("div");
  backdrop.className = "menu-backdrop";
  backdrop.setAttribute("aria-hidden", "true");
  document.body.append(drawer, backdrop);

  const setMenu = open => {
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
    drawer.setAttribute("aria-hidden", String(!open));
    document.body.classList.toggle("menu-open", open);
  };
  menuToggle.addEventListener("click", () => setMenu(menuToggle.getAttribute("aria-expanded") !== "true"));
  drawer.querySelector(".menu-close").addEventListener("click", () => setMenu(false));
  backdrop.addEventListener("click", () => setMenu(false));
  drawer.addEventListener("click", event => {
    if (event.target.closest("a")) setMenu(false);
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
      setMenu(false);
      menuToggle.focus();
    }
  });

  const search = document.createElement("form");
  search.className = "site-search";
  search.action = "shop.html";
  search.setAttribute("role", "search");
  search.innerHTML = `<label class="sr-only" for="site-search-input">Search products</label>
    <input id="site-search-input" type="search" name="q" placeholder="Search products..." autocomplete="off" aria-controls="search-suggestions" aria-expanded="false">
    <button class="search-submit" type="submit" aria-label="Search">
      <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.8"></circle><path d="m16 16 5 5"></path></svg>
    </button>
    <div class="search-suggestions" id="search-suggestions" role="listbox" hidden></div>`;
  header.insertBefore(search, nav);
  const input = $("#site-search-input");
  const suggestions = $("#search-suggestions");
  const query = new URLSearchParams(location.search).get("q") || "";
  input.value = query;

  const matches = text => {
    const needle = text.trim().toLocaleLowerCase();
    if (!needle) return [];
    return P.filter(item => [
      item.name, item.brand, categoryName(item.category), ...item.compatibleWith
    ].join(" ").toLocaleLowerCase().includes(needle)).slice(0, 6);
  };
  const updateSuggestions = () => {
    const found = matches(input.value);
    if (!found.length) {
      suggestions.innerHTML = input.value.trim()
        ? `<p class="suggestion-empty">No matching products</p>`
        : "";
    } else {
      suggestions.innerHTML = found.map(item =>
        `<a role="option" href="product.html?id=${encodeURIComponent(item.id)}">
          <span>${escapeHTML(item.name)}</span><small>${escapeHTML(categoryName(item.category))} · ${inr(item.price)}</small>
        </a>`
      ).join("");
    }
    suggestions.hidden = !input.value.trim();
    input.setAttribute("aria-expanded", String(!suggestions.hidden));
  };
  input.addEventListener("input", updateSuggestions);
  input.addEventListener("focus", updateSuggestions);
  search.addEventListener("submit", event => {
    event.preventDefault();
    const text = input.value.trim();
    if (!text) {
      location.href = "shop.html";
      return;
    }
    location.href = `shop.html?q=${encodeURIComponent(text)}`;
  });
  document.addEventListener("click", event => {
    if (!search.contains(event.target)) {
      suggestions.hidden = true;
      input.setAttribute("aria-expanded", "false");
    }
  });
}

function filterProducts(items, filters) {
  return items.filter(item => {
    if (filters.category && item.category !== filters.category) return false;
    if (filters.brand && !item.compatibleWith.includes(filters.brand)) return false;
    if (filters.connector && item.connector !== filters.connector) return false;
    if (filters.price === "under-299" && item.price >= 299) return false;
    if (filters.price === "300-599" && (item.price < 300 || item.price > 599)) return false;
    if (filters.price === "600-plus" && item.price < 600) return false;
    if (filters.q) {
      const text = [item.name, item.brand, categoryName(item.category), ...item.compatibleWith].join(" ").toLocaleLowerCase();
      if (!text.includes(filters.q.toLocaleLowerCase())) return false;
    }
    return true;
  });
}

function getFiltersFromUrl() {
  const params = new URLSearchParams(location.search);
  const brand = brands.find(value => value.toLocaleLowerCase() === (params.get("brand") || "").toLocaleLowerCase()) || "";
  const connector = connectors.find(value => value.toLocaleLowerCase() === (params.get("connector") || "").toLocaleLowerCase()) || "";
  const price = priceRanges.some(range => range.id === params.get("price")) ? params.get("price") : "";
  return {
    category: categories.some(category => category.id === params.get("category")) ? params.get("category") : "",
    brand,
    connector,
    price,
    sort: ["price-asc", "price-desc", "best-sellers", "new-arrivals"].includes(params.get("sort")) ? params.get("sort") : "best-sellers",
    q: params.get("q") || ""
  };
}

function renderShop() {
  const form = $("#filters");
  const list = $("#list");
  if (!form || !list) return;

  const filters = getFiltersFromUrl();
  const title = $("#collection-title");
  const description = $("#collection-description");
  const tabs = $("#collection-tabs");
  const selectedCategory = categories.find(category => category.id === filters.category);
  if (title) title.textContent = selectedCategory ? selectedCategory.name : "All Accessories";
  if (description) {
    description.textContent = selectedCategory
      ? `Explore ${selectedCategory.name.toLocaleLowerCase()} selected for everyday use, with clear compatibility details and quick ordering.`
      : "Browse phone, charging, audio, laptop and car accessories in one clean collection.";
  }
  if (tabs) {
    tabs.innerHTML = `<a href="shop.html" class="${filters.category ? "" : "is-active"}">All</a>` +
      categories.map(category => `<a href="shop.html?category=${encodeURIComponent(category.id)}" class="${filters.category === category.id ? "is-active" : ""}">${escapeHTML(category.name)}</a>`).join("");
  }
  const setRadio = (name, value) => {
    const input = Array.from(form.querySelectorAll(`[name="${name}"]`)).find(option => option.value === value);
    if (input) input.checked = true;
  };
  ["category", "brand", "connector", "price"].forEach(name => {
    const value = filters[name];
    setRadio(name, value);
  });
  const sort = $("#sort");
  if (sort) sort.value = filters.sort;
  const search = $("#site-search-input");
  if (search) search.value = filters.q;

  let results = filterProducts(P, filters);
  if (filters.sort === "price-asc") results.sort((a, b) => a.price - b.price);
  if (filters.sort === "price-desc") results.sort((a, b) => b.price - a.price);
  if (filters.sort === "best-sellers") results.sort((a, b) => Number(b.bestSeller) - Number(a.bestSeller));
  if (filters.sort === "new-arrivals") results.reverse();

  $("#count").textContent = `Showing ${results.length} ${results.length === 1 ? "product" : "products"}`;
  list.innerHTML = results.length ? results.map(card).join("") : `<p class="empty-results">No products match these filters. Try changing or clearing a filter.</p>`;
  initTilt();
  const clear = $("#clear-filters");
  if (clear) clear.hidden = !filters.category && !filters.brand && !filters.connector && !filters.price && !filters.q;

  const panel = $(".filter-panel");
  if (panel && !panel.dataset.initialized) {
    panel.open = window.matchMedia("(min-width: 760px)").matches;
    panel.dataset.initialized = "true";
  }
}

function writeFiltersToUrl() {
  const params = new URLSearchParams(location.search);
  ["category", "brand", "connector", "price"].forEach(name => {
    const selected = $(`#filters [name="${name}"]:checked`);
    const value = selected ? selected.value.toLocaleLowerCase() : "";
    if (value) params.set(name, value);
    else params.delete(name);
  });
  const sort = $("#sort").value;
  if (sort === "best-sellers") params.delete("sort");
  else params.set("sort", sort);
  const query = $("#site-search-input");
  if (query && query.value.trim()) params.set("q", query.value.trim());
  else params.delete("q");
  const search = params.toString();
  history.pushState(null, "", `${location.pathname}${search ? `?${search}` : ""}`);
  renderShop();
}

document.addEventListener("click", event => {
  const addButton = event.target.closest("[data-add]");
  if (addButton) {
    add(addButton.dataset.add);
    addButton.textContent = "Added ✓";
  }
  const removeButton = event.target.closest("[data-rm]");
  if (removeButton) {
    const items = cart();
    delete items[removeButton.dataset.rm];
    save(items);
    renderCart();
  }
});

count();
installHeader();
const q = new URLSearchParams(location.search);
function renderBestProducts() {
  const best = $("#best");
  if (!best) return;
  best.innerHTML = P.filter(item => item.bestSeller).map(card).join("");
  initTilt();
}
renderBestProducts();

if ($("#list")) {
  $("#filters").innerHTML = [
    { key: "category", label: "Category", options: categories.map(item => [item.id, item.name]) },
    { key: "brand", label: "Brand compatibility", options: brands.map(item => [item, item]) },
    { key: "connector", label: "Connector type", options: connectors.map(item => [item, item]) },
    { key: "price", label: "Price range", options: priceRanges.map(item => [item.id, item.name]) }
  ].map(group => `<fieldset class="filter-group">
    <legend>${escapeHTML(group.label)}</legend>
    <label><input type="radio" name="${group.key}" value=""> All</label>
    ${group.options.map(([value, label]) => `<label><input type="radio" name="${group.key}" value="${escapeHTML(value)}"> ${escapeHTML(label)}</label>`).join("")}
  </fieldset>`).join("");
  $("#filters").addEventListener("change", event => {
    if (event.target.matches("input[type=radio]")) writeFiltersToUrl();
  });
  $("#sort").addEventListener("change", writeFiltersToUrl);
  $("#clear-filters").addEventListener("click", () => {
    const search = $("#site-search-input");
    if (search) search.value = "";
    history.pushState(null, "", location.pathname);
    renderShop();
  });
  renderShop();
  window.addEventListener("popstate", renderShop);
}

function renderProductPage() {
  if (!$("#prod")) return;
  const item = P.find(productItem => productItem.id === q.get("id")) || P[0];
  document.title = `${item.name} | ZoroHub`;
  $("#prod").innerHTML = `<div class="pd">
    <div class="product-visual product-detail-visual">
      <img src="${escapeHTML(item.image)}" alt="" aria-hidden="true">
      <span class="product-glyph" aria-hidden="true">${productIcons[item.category] || "✦"}</span>
      <span class="product-visual-tag">ZH / ${escapeHTML(item.category.toUpperCase())}</span>
    </div>
    <div>
      <p class="product-category">${escapeHTML(categoryName(item.category))}</p>
      <h1>${escapeHTML(item.name)}</h1>
      <p class="price">${inr(item.price)}</p>
      <p>${escapeHTML(item.description)}</p>
      <p><strong>Brand:</strong> ${escapeHTML(item.brand)}</p>
      <p><strong>Compatible with:</strong> ${escapeHTML(item.compatibleWith.join(", "))}</p>
      <p><strong>Connector:</strong> ${escapeHTML(item.connector === "N/A" ? "Not applicable" : item.connector)}</p>
      <p><strong>Size:</strong> ${escapeHTML(item.size)} · <strong>Material:</strong> ${escapeHTML(item.material)} · <strong>Weight:</strong> ${escapeHTML(item.weight)}</p>
      <p class="muted">Cash on Delivery • 7-Day Replacement</p>
      <button class="btn" data-add="${escapeHTML(item.id)}">Add to cart</button>
      <a class="btn alt" href="https://wa.me/${WA}?text=${encodeURIComponent(`Hi, I want to order ${item.name}`)}">Order on WhatsApp</a>
    </div>
  </div>`;
  $("#prod").setAttribute("data-reveal", "");
  initTilt();
}
renderProductPage();

loadRemoteProducts().then(loaded => {
  if (!loaded) return;
  renderBestProducts();
  if ($("#list")) renderShop();
  renderProductPage();
});

function renderCart() {
  const element = $("#cart");
  if (!element) return;
  const items = cart();
  const ids = Object.keys(items);
  if (!ids.length) {
    element.innerHTML = '<p>Your cart is empty. <a href="shop.html">Browse the shop</a></p>';
    return;
  }
  let total = 0;
  let message = "Hi ZoroHub, I want to order:%0A";
  element.innerHTML = ids.map(id => {
    const item = P.find(productItem => productItem.id === id);
    if (!item) return "";
    total += item.price * items[id];
    message += encodeURIComponent(`${item.name} x${items[id]}`) + "%0A";
    return `<div class="line"><span>${escapeHTML(item.name)} × ${items[id]}</span><span>${inr(item.price * items[id])} <button class="link" data-rm="${escapeHTML(id)}">Remove</button></span></div>`;
  }).join("") + `<p class="total">Total: ${inr(total)}</p><a class="btn" href="https://wa.me/${WA}?text=${message}${encodeURIComponent(`Total: ${inr(total)}`)}">Place order on WhatsApp (COD)</a>`;
}
renderCart();

function initLoadingScreen() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  let alreadyShown = false;
  try {
    alreadyShown = sessionStorage.getItem("zorohub-loader-seen") === "1";
    if (!alreadyShown) sessionStorage.setItem("zorohub-loader-seen", "1");
  } catch (error) {
    console.warn("Could not save loading-screen state.", error);
  }
  if (alreadyShown) return;

  const loader = document.createElement("div");
  loader.className = "loading-screen";
  loader.setAttribute("role", "status");
  loader.setAttribute("aria-label", "Loading Zoro Hub");
  loader.innerHTML = `<img class="loading-logo" src="assets/zorohub-logo.svg" alt="">`;
  document.body.prepend(loader);
  window.setTimeout(() => {
    loader.classList.add("is-hidden");
    window.setTimeout(() => loader.remove(), 480);
  }, 720);
}

function initReveal() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
  const targets = document.querySelectorAll("main section, main .card, main .filter-panel, main .shop-toolbar, main #prod, main #cart");
  if (!targets.length) return;
  targets.forEach(target => target.setAttribute("data-reveal", ""));
  document.body.classList.add("reveal-enabled");
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.12 });
  targets.forEach(target => observer.observe(target));
}

function initCountUps() {
  const metrics = document.querySelectorAll("[data-count]");
  const finish = metric => {
    metric.textContent = `${metric.dataset.prefix || ""}${metric.dataset.count}${metric.dataset.suffix || ""}`;
  };
  if (!metrics.length) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
    metrics.forEach(finish);
    return;
  }
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const metric = entry.target;
      const end = Number(metric.dataset.count);
      const start = performance.now();
      const duration = 850;
      const tick = now => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        metric.textContent = `${metric.dataset.prefix || ""}${Math.round(end * eased)}${progress === 1 ? metric.dataset.suffix || "" : ""}`;
        if (progress < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
      observer.unobserve(metric);
    });
  }, { threshold: 0.65 });
  metrics.forEach(metric => observer.observe(metric));
}

function initTilt() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
  document.querySelectorAll(".prod:not([data-tilt])").forEach(cardElement => {
    cardElement.dataset.tilt = "true";
    cardElement.addEventListener("pointermove", event => {
      const bounds = cardElement.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width;
      const y = (event.clientY - bounds.top) / bounds.height;
      cardElement.style.setProperty("--tilt-x", `${(0.5 - y) * 5}deg`);
      cardElement.style.setProperty("--tilt-y", `${(x - 0.5) * 5}deg`);
    });
    cardElement.addEventListener("pointerleave", () => {
      cardElement.style.setProperty("--tilt-x", "0deg");
      cardElement.style.setProperty("--tilt-y", "0deg");
    });
  });
}

initLoadingScreen();
initReveal();
initCountUps();

const newsletter = $("#nl");
if (newsletter) newsletter.onsubmit = event => {
  event.preventDefault();
  newsletter.innerHTML = "Thanks for subscribing!";
};
const contact = $("#cf");
if (contact) contact.onsubmit = event => {
  event.preventDefault();
  location.href = `https://wa.me/${WA}?text=${encodeURIComponent(`${$("#n").value} (${$("#e").value}): ${$("#m").value}`)}`;
};
