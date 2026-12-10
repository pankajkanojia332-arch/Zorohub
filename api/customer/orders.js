const { sendJson, handleOptions, requireMethod, bearerToken } = require("./lib/http");
const { userFromToken, supabaseFetch } = require("./lib/supabase");

module.exports = async function handler(req, res) {
  if (handleOptions(req, res)) return;
  if (!requireMethod(req, res, "GET")) return;
  try {
    const user = await userFromToken(bearerToken(req));
    if (!user) return sendJson(res, 401, { error: "Login required" });
    const orders = await supabaseFetch(`/rest/v1/orders?user_id=eq.${encodeURIComponent(user.id)}&select=*`);
    sendJson(res, 200, { orders });
  } catch (error) {
    sendJson(res, 500, { error: error.message || "Unable to load orders" });
  }
};
