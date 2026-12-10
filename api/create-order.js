const { sendJson, handleOptions, requireMethod, bearerToken } = require("./lib/http");
const { validateItems } = require("./lib/catalog");
const { createRazorpayOrder } = require("./lib/razorpay");
const { supabaseFetch, userFromToken } = require("./lib/supabase");
const woocommerce = require("./lib/woocommerce");

module.exports = async function handler(req, res) {
  if (handleOptions(req, res)) return;
  if (!requireMethod(req, res, "POST")) return;
  try {
    const { items: rawItems, customer = {} } = req.body || {};
    const { items, total } = woocommerce.isConfigured()
      ? await woocommerce.validateItems(rawItems)
      : validateItems(rawItems);
    if (!customer.name || !customer.email || !customer.phone || !customer.address || !customer.pincode) {
      return sendJson(res, 400, { error: "Complete customer details are required" });
    }
    const user = await userFromToken(bearerToken(req));
    if (!user || !user.phone_confirmed_at) {
      return sendJson(res, 401, { error: "Gmail and phone verification required" });
    }
    if (String(customer.email).toLocaleLowerCase() !== String(user.email).toLocaleLowerCase()) {
      return sendJson(res, 400, { error: "Checkout email must match your verified Gmail" });
    }
    const rawPhone = String(customer.phone || "").replace(/[^\d+]/g, "");
    const normalizedPhone = rawPhone.startsWith("+") ? rawPhone : `+91${rawPhone}`;
    if (normalizedPhone !== String(user.phone || "")) {
      return sendJson(res, 400, { error: "Checkout phone must match your verified phone" });
    }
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
