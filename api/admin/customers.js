const { sendJson, handleOptions, requireMethod } = require("../lib/http");
const { requireAdmin, supabaseFetch } = require("../lib/supabase");

module.exports = async function handler(req, res) {
  if (handleOptions(req, res)) return;
  if (!requireMethod(req, res, "GET")) return;
  try {
    if (!await requireAdmin(req, res)) return;
    const users = await supabaseFetch("/auth/v1/admin/users?page=1&per_page=1000");
    sendJson(res, 200, { users: users.users || [] });
  } catch (error) {
    sendJson(res, 500, { error: error.message || "Unable to load customers" });
  }
};
