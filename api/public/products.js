const { sendJson, handleOptions, requireMethod } = require("../lib/http");
const { supabaseFetch } = require("../lib/supabase");

module.exports = async function handler(req, res) {
  if (handleOptions(req, res)) return;
  if (!requireMethod(req, res, "GET")) return;
  try {
    const products = await supabaseFetch("/rest/v1/products?active=eq.true&select=*");
    sendJson(res, 200, { products });
  } catch (error) {
    sendJson(res, 500, { error: error.message || "Unable to load products" });
  }
};
