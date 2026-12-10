const { sendJson } = require("./http");

function config() {
  const url = process.env.SUPABASE_URL;
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !serviceRoleKey) throw new Error("Supabase environment variables are missing");
  return { url: url.replace(/\/$/, ""), serviceRoleKey };
}

async function supabaseFetch(path, options = {}) {
  const { url, serviceRoleKey } = config();
  const response = await fetch(`${url}${path}`, {
    ...options,
    headers: {
      apikey: serviceRoleKey,
      Authorization: `Bearer ${serviceRoleKey}`,
      "Content-Type": "application/json",
      ...(options.headers || {})
    }
  });
  const text = await response.text();
  let data = {};
  if (text) data = JSON.parse(text);
  if (!response.ok) throw new Error(data.message || data.error || `Supabase request failed (${response.status})`);
  return data;
}

async function userFromToken(token) {
  if (!token) return null;
  const { url, serviceRoleKey } = config();
  const response = await fetch(`${url}/auth/v1/user`, {
    headers: { apikey: serviceRoleKey, Authorization: `Bearer ${token}` }
  });
  if (!response.ok) return null;
  return response.json();
}

function isAdmin(user) {
  const allowed = (process.env.ADMIN_EMAILS || "").split(",").map(value => value.trim().toLowerCase()).filter(Boolean);
  return Boolean(user && allowed.includes(String(user.email || "").toLowerCase()));
}

async function requireAdmin(req, res) {
  const token = (req.headers.authorization || "").replace(/^Bearer\s+/i, "").trim();
  const user = await userFromToken(token);
  if (!user || !isAdmin(user)) {
    sendJson(res, 401, { error: "Admin authorization required" });
    return null;
  }
  return user;
}

module.exports = { supabaseFetch, userFromToken, requireAdmin };
