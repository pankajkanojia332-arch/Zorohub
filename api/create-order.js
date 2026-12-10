const { sendJson, handleOptions, requireMethod, bearerToken } = require("./lib/http");
const { validateItems } = require("./lib/catalog");
const { createRazorpayOrder } = require("./lib/razorpay");
const { supabaseFetch, userFromToken } = require("./lib/supabase");

module.exports = async function handler(req, res) {
  if (handleOptions(req, res)) return;
  if (!requireMethod(req, res, "POST")) return;
  try {
    const { items: rawItems, customer = {} } = req.body || {};
    const { items, total } = validateItems(rawItems);
    if (!customer.name || !customer.email || !customer.phone || !customer.address || !customer.pincode) {
      return sendJson(res, 400, { error: "Complete customer details are required" });
    }
    const user = await userFromToken(bearerToken(req));
    const razorpayOrder = await createRazorpayOrder(total, `zoro-${Date.now()}`);
    await supabaseFetch("/rest/v1/orders", {
      method: "POST",
      headers: { Prefer: "return=minimal" },
      body: JSON.stringify({
        razorpay_order_id: razorpayOrder.id,
        user_id: user ? user.id : null,
        customer,
        items,
        amount: total,
        currency: "INR",
        payment_status: "pending",
        fulfillment_status: "new"
      })
    });
    sendJson(res, 200, {
      keyId: process.env.RAZORPAY_KEY_ID,
      orderId: razorpayOrder.id,
      amount: total * 100,
      currency: "INR"
    });
  } catch (error) {
    sendJson(res, 500, { error: error.message || "Unable to create order" });
  }
};
