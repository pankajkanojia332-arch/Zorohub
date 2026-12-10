const crypto = require("crypto");

function razorpayConfig() {
  const keyId = process.env.RAZORPAY_KEY_ID;
  const keySecret = process.env.RAZORPAY_KEY_SECRET;
  if (!keyId || !keySecret) throw new Error("Razorpay environment variables are missing");
  return { keyId, keySecret };
}

function authHeader() {
  const { keyId, keySecret } = razorpayConfig();
  return `Basic ${Buffer.from(`${keyId}:${keySecret}`).toString("base64")}`;
}

async function createRazorpayOrder(amount, receipt) {
  const response = await fetch("https://api.razorpay.com/v1/orders", {
    method: "POST",
    headers: { Authorization: authHeader(), "Content-Type": "application/json" },
    body: JSON.stringify({ amount: amount * 100, currency: "INR", receipt })
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.error?.description || "Razorpay order creation failed");
  return data;
}

async function fetchRazorpayPayment(paymentId) {
  const response = await fetch(`https://api.razorpay.com/v1/payments/${encodeURIComponent(paymentId)}`, {
    headers: { Authorization: authHeader() }
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.error?.description || "Payment lookup failed");
  return data;
}

function verifySignature(orderId, paymentId, signature) {
  const { keySecret } = razorpayConfig();
  const expected = crypto.createHmac("sha256", keySecret).update(`${orderId}|${paymentId}`).digest("hex");
  const received = Buffer.from(signature || "");
  return received.length === Buffer.from(expected).length
    && crypto.timingSafeEqual(Buffer.from(expected), received);
}

module.exports = { createRazorpayOrder, fetchRazorpayPayment, verifySignature };
