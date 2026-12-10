const { sendJson, handleOptions, requireMethod } = require("../lib/http");
const { requireAdmin, supabaseFetch } = require("../lib/supabase");

function normalizeProduct(body) {
  const compatibleWith = typeof body.compatibleWith === "string"
    ? body.compatibleWith.split(",").map(value => value.trim()).filter(Boolean)
    : body.compatibleWith;
  const price = Number(body.price);
  if (!body.id || !body.name || !body.category || !Number.isFinite(price) || price < 0) {
    throw new Error("Product id, name, category and valid price are required");
  }
  if (!Array.isArray(compatibleWith)) throw new Error("Compatible brands must be an array");
  return {
    id: body.id.trim(),
    name: body.name.trim(),
    category: body.category.trim(),
    connector: (body.connector || "N/A").trim(),
    price,
    compatible_with: compatibleWith,
    description: (body.description || "").trim(),
    size: (body.size || "").trim(),
    material: (body.material || "").trim(),
    weight: (body.weight || "").trim(),
    image_url: (body.imageUrl || "").trim(),
    best_seller: Boolean(body.bestSeller),
    active: body.active !== false,
    updated_at: new Date().toISOString()
  };
}

module.exports = async function handler(req, res) {
  if (handleOptions(req, res)) return;
  try {
    if (!await requireAdmin(req, res)) return;
    if (req.method === "GET") {
      const products = await supabaseFetch("/rest/v1/products?select=*");
      return sendJson(res, 200, { products });
    }
    if (req.method === "POST") {
      const product = normalizeProduct(req.body || {});
      await supabaseFetch("/rest/v1/products", {
        method: "POST",
        headers: { Prefer: "return=minimal" },
        body: JSON.stringify({ ...product, created_at: new Date().toISOString() })
      });
      return sendJson(res, 200, { success: true });
    }
    if (req.method === "PATCH") {
      const id = req.query.id || (req.body || {}).id;
      if (!id) return sendJson(res, 400, { error: "Product id is required" });
      const product = normalizeProduct({ ...(req.body || {}), id });
      await supabaseFetch(`/rest/v1/products?id=eq.${encodeURIComponent(id)}`, {
        method: "PATCH",
        headers: { Prefer: "return=minimal" },
        body: JSON.stringify(product)
      });
      return sendJson(res, 200, { success: true });
    }
    if (req.method === "DELETE") {
      const id = req.query.id || (req.body || {}).id;
      if (!id) return sendJson(res, 400, { error: "Product id is required" });
      await supabaseFetch(`/rest/v1/products?id=eq.${encodeURIComponent(id)}`, {
        method: "DELETE",
        headers: { Prefer: "return=minimal" }
      });
      return sendJson(res, 200, { success: true });
    }
    return sendJson(res, 405, { error: "Use GET, POST, PATCH or DELETE" });
  } catch (error) {
    sendJson(res, 500, { error: error.message || "Unable to manage products" });
  }
};
