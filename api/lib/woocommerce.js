const crypto = require("crypto");

function woocommerceConfig() {
  const url = process.env.WOOCOMMERCE_URL;
  const consumerKey = process.env.WOOCOMMERCE_CONSUMER_KEY;
  const consumerSecret = process.env.WOOCOMMERCE_CONSUMER_SECRET;
  if (!url || !consumerKey || !consumerSecret) {
    throw new Error("WooCommerce environment variables are missing");
  }

  function sanitizeWooCommerceUrl(value) {
    const url = String(value || "").trim();
    if (!/^https?:\/\//i.test(url)) throw new Error("WooCommerce URL must use http or https");
    return url.replace(/\/$/, "");
  }
  return {
    url: sanitizeWooCommerceUrl(url),
    consumerKey,
    consumerSecret
  };
}

function isConfigured() {
  return Boolean(
    process.env.WOOCOMMERCE_URL &&
    process.env.WOOCOMMERCE_CONSUMER_KEY &&
    process.env.WOOCOMMERCE_CONSUMER_SECRET
  );
}

function authorizationHeader() {
  const { consumerKey, consumerSecret } = woocommerceConfig();
  return `Basic ${Buffer.from(`${consumerKey}:${consumerSecret}`).toString("base64")}`;
}

async function woocommerceFetch(path, options = {}) {
  const { url } = woocommerceConfig();
  const response = await fetch(`${url}/wp-json/wc/v3${path}`, {
    ...options,
    headers: {
      Authorization: authorizationHeader(),
      "Content-Type": "application/json",
      ...(options.headers || {})
    }
  });
  const text = await response.text();
  let data = {};
  if (text) data = JSON.parse(text);
  if (!response.ok) {
    throw new Error(data.message || data.code || `WooCommerce request failed (${response.status})`);
  }
  return data;
}

function attributeValue(product, name) {
  const attribute = (product.attributes || []).find(item =>
    String(item.name || "").toLocaleLowerCase() === String(name).toLocaleLowerCase()
  );
  if (!attribute) return "";
  return Array.isArray(attribute.options) ? attribute.options.join(", ") : String(attribute.option || "");
}

function normalizeProduct(product) {
  const compatible = attributeValue(product, "Compatible with");
  const category = Array.isArray(product.categories) && product.categories.length
    ? product.categories[0]
    : {};
  return {
    id: product.id,
    name: product.name,
    category: category.slug || category.name || "uncategorized",
    connector: attributeValue(product, "Connector") || "N/A",
    price: Number(product.price || 0),
    compatible_with: compatible ? compatible.split(",").map(value => value.trim()).filter(Boolean) : [],
    description: product.short_description || product.description || "",
    size: attributeValue(product, "Size"),
    material: attributeValue(product, "Material"),
    weight: product.weight || attributeValue(product, "Weight"),
    image_url: product.images && product.images[0] ? product.images[0].src : "",
    best_seller: Boolean(product.featured),
    active: product.status === "publish",
    stock_status: product.stock_status || "instock",
    stock_quantity: product.stock_quantity
  };
}

async function getProducts() {
  const products = await woocommerceFetch("/products?status=publish&per_page=100");
  return products.map(normalizeProduct);
}

async function validateItems(rawItems) {
  if (!Array.isArray(rawItems) || !rawItems.length) throw new Error("Cart is empty");
  const items = [];
  for (const rawItem of rawItems) {
    const productId = Number(rawItem && rawItem.id);
    const quantity = Number(rawItem && rawItem.quantity);
    if (!Number.isInteger(productId) || productId < 1 || !Number.isInteger(quantity) || quantity < 1 || quantity > 10) {
      throw new Error("Invalid cart item");
    }
    const product = normalizeProduct(await woocommerceFetch(`/products/${productId}`));
    if (!product.active || product.stock_status !== "instock") throw new Error(`${product.name} is out of stock`);
    if (Number.isInteger(product.stock_quantity) && product.stock_quantity < quantity) {
      throw new Error(`${product.name} has insufficient stock`);
    }
    items.push({
      id: product.id,
      name: product.name,
      price: product.price,
      quantity
    });
  }
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  if (total < 1) throw new Error("Invalid order amount");
  return { items, total };
}

async function createOrder({ customer, items, paymentId }) {
  const payload = {
    payment_method: "razorpay",
    payment_method_title: "Razorpay",
    set_paid: true,
    transaction_id: paymentId,
    status: "processing",
    billing: {
      first_name: customer.name,
      email: customer.email,
      phone: customer.phone,
      address_1: customer.address,
      city: customer.city,
      state: customer.state,
      postcode: customer.pincode,
      country: "IN"
    },
    shipping: {
      first_name: customer.name,
      address_1: customer.address,
      city: customer.city,
      state: customer.state,
      postcode: customer.pincode,
      country: "IN"
    },
    line_items: items.map(item => ({
      product_id: item.id,
      quantity: item.quantity
    })),
    meta_data: [
      { key: "_zorohub_razorpay_payment_id", value: paymentId }
    ]
  };
  return woocommerceFetch("/orders", {
    method: "POST",
    body: JSON.stringify(payload)
  });
}

function webhookSignature(rawBody, signature) {
  const { consumerSecret } = woocommerceConfig();
  const expected = crypto.createHmac("sha256", consumerSecret).update(rawBody).digest("base64");
  const received = Buffer.from(signature || "");
  return received.length === Buffer.from(expected).length &&
    crypto.timingSafeEqual(Buffer.from(expected), received);
}

module.exports = {
  isConfigured,
  getProducts,
  validateItems,
  createOrder,
  webhookSignature
};
