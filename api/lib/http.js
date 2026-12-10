const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "Content-Type, Authorization",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS"
};

function sendJson(res, status, payload) {
  res.setHeader("Content-Type", "application/json");
  Object.entries(corsHeaders).forEach(([key, value]) => res.setHeader(key, value));
  res.status(status).json(payload);
}

function handleOptions(req, res) {
  if (req.method !== "OPTIONS") return false;
  Object.entries(corsHeaders).forEach(([key, value]) => res.setHeader(key, value));
  res.status(204).end();
  return true;
}

function requireMethod(req, res, method) {
  if (req.method === method) return true;
  sendJson(res, 405, { error: `Use ${method}` });
  return false;
}

function bearerToken(req) {
  const value = req.headers.authorization || "";
  return value.startsWith("Bearer ") ? value.slice(7).trim() : "";
}

module.exports = { sendJson, handleOptions, requireMethod, bearerToken };
