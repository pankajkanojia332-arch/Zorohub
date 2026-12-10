const { sendJson, handleOptions, requireMethod } = require("../lib/http");
const { supabaseFetch } = require("../lib/supabase");
const woocommerce = require("../lib/woocommerce");

module.exports = async function handler(req, res) {
  if (handleOptions(req, res)) return;
  if (!requireMethod(req, res, "GET")) return;
  try {
    let products;
    if (woocommerce.isConfigured()) {
      products = await woocommerce.getProducts();
    } else {
      products = await supabaseFetch("/rest/v1/products?active=eq.true&select=*");
    }
    sendJson(res, 200, { products });
  } catch (error) {
    sendJson(res, 500, { error: error.message || "Unable to load products" });
  }
};
