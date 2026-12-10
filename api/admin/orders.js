const { sendJson, handleOptions, requireMethod } = require("../lib/http");
const { requireAdmin, supabaseFetch } = require("../lib/supabase");

module.exports = async function handler(req, res) {
  if (handleOptions(req, res)) return;
  if (!requireMethod(req, res, "GET")) return;
  try {
    if (!await requireAdmin(req, res)) return;
    const orders = await supabaseFetch("/rest/v1/orders?select=*");
    sendJson(res, 200, { orders });
  } catch (error) {
    sendJson(res, 500, { error: error.message || "Unable to load orders" });
  }
};
