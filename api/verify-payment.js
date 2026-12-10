const { sendJson, handleOptions, requireMethod } = require("./lib/http");
const { verifySignature, fetchRazorpayPayment } = require("./lib/razorpay");
const { supabaseFetch } = require("./lib/supabase");
const woocommerce = require("./lib/woocommerce");

module.exports = async function handler(req, res) {
  if (handleOptions(req, res)) return;
  if (!requireMethod(req, res, "POST")) return;
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body || {};
    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
      return sendJson(res, 400, { error: "Payment details are incomplete" });
    }
    if (!verifySignature(razorpay_order_id, razorpay_payment_id, razorpay_signature)) {
      return sendJson(res, 400, { error: "Payment signature verification failed" });
    }
    const payment = await fetchRazorpayPayment(razorpay_payment_id);
    if (payment.order_id !== razorpay_order_id || payment.status !== "captured") {
      return sendJson(res, 400, { error: "Payment was not captured" });
    }
    const orders = await supabaseFetch(`/rest/v1/orders?razorpay_order_id=eq.${encodeURIComponent(razorpay_order_id)}&select=amount,currency,customer,items`);
    const order = Array.isArray(orders) ? orders[0] : null;
    if (!order || payment.amount !== Number(order.amount) * 100 || payment.currency !== order.currency) {
      return sendJson(res, 400, { error: "Payment amount or currency mismatch" });
    }
    let wooOrderId = null;
    let fulfillmentStatus = "new";
    let fulfillmentError = null;
    if (woocommerce.isConfigured()) {
      try {
        const wooOrder = await woocommerce.createOrder({
          customer: order.customer,
          items: order.items,
          paymentId: razorpay_payment_id
        });
        wooOrderId = wooOrder.id;
        fulfillmentStatus = "sent_to_fulfillment";
      } catch (error) {
        fulfillmentStatus = "fulfillment_failed";
        fulfillmentError = error.message || "WooCommerce fulfillment failed";
      }
    }
    await supabaseFetch(`/rest/v1/orders?razorpay_order_id=eq.${encodeURIComponent(razorpay_order_id)}`, {
      method: "PATCH",
      headers: { Prefer: "return=minimal" },
      body: JSON.stringify({
        razorpay_payment_id,
        payment_status: "paid",
        fulfillment_status: fulfillmentStatus,
        payment_method: payment.method || "",
        payment_details: payment,
        woo_order_id: wooOrderId,
        fulfillment_error: fulfillmentError,
        updated_at: new Date().toISOString()
      })
    });
    sendJson(res, 200, { success: true });
  } catch (error) {
    sendJson(res, 500, { error: error.message || "Unable to verify payment" });
  }
};
