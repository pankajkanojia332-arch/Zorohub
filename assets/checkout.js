(function () {
  const config = window.ZOROHUB_CONFIG || {};
  if (config.supabaseUrl && config.supabaseAnonKey && window.supabase) {
    window.ZOROHUB_SUPABASE = window.supabase.createClient(config.supabaseUrl, config.supabaseAnonKey);
  }
  const form = document.querySelector("#checkout-form");
  const status = document.querySelector("#checkout-status");
  if (!form || !status) return;

  const showStatus = (message, error = false) => {
    status.textContent = message;
    status.className = error ? "checkout-status is-error" : "checkout-status";
  };

  form.addEventListener("submit", async event => {
    event.preventDefault();
    showStatus("Preparing secure payment...");
    if (!config.apiBase || !window.Razorpay) {
      showStatus("Payment setup is incomplete. Please try again later.", true);
      return;
    }
    let cart;
    try {
      cart = JSON.parse(localStorage.getItem("zc") || "{}");
    } catch {
      showStatus("Your cart could not be read. Please add products again.", true);
      return;
    }
    const items = Object.entries(cart).map(([id, quantity]) => ({ id, quantity }));
    if (!items.length) {
      showStatus("Your cart is empty.", true);
      return;
    }

    const customer = Object.fromEntries(new FormData(form).entries());
    const rawPhone = String(customer.phone || "").replace(/[^\d+]/g, "");
    customer.phone = rawPhone.startsWith("+") ? rawPhone : `+91${rawPhone}`;
    const session = window.ZOROHUB_SUPABASE
      ? await window.ZOROHUB_SUPABASE.auth.getSession()
      : null;
    const activeSession = session && session.data.session;
    if (!activeSession || !activeSession.user.phone_confirmed_at) {
      showStatus("Login and phone verification are required before payment.", true);
      const loginLink = document.createElement("a");
      loginLink.className = "btn";
      loginLink.href = "account.html?return=cart";
      loginLink.textContent = "Verify Gmail & phone";
      status.append(document.createElement("br"), loginLink);
      return;
    }
    const token = activeSession.access_token;

    try {
      const response = await fetch(`${config.apiBase}/api/create-order`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(token ? { Authorization: `Bearer ${token}` } : {})
        },
        body: JSON.stringify({ items, customer })
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Unable to create payment");

      const razorpay = new window.Razorpay({
        key: data.keyId,
        amount: data.amount,
        currency: data.currency,
        name: "ZoroHub",
        description: "ZoroHub order",
        order_id: data.orderId,
        prefill: {
          name: customer.name,
          email: customer.email,
          contact: customer.phone
        },
        theme: { color: "#00ff9d" },
        handler: async payment => {
          try {
            const verifyResponse = await fetch(`${config.apiBase}/api/verify-payment`, {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                razorpay_order_id: payment.razorpay_order_id,
                razorpay_payment_id: payment.razorpay_payment_id,
                razorpay_signature: payment.razorpay_signature
              })
            });
            const verifyData = await verifyResponse.json();
            if (!verifyResponse.ok || !verifyData.success) throw new Error(verifyData.error || "Payment verification failed");
            localStorage.removeItem("zc");
            form.reset();
            showStatus("Payment successful. Your order has been received.");
            window.location.href = "account.html?payment=success";
          } catch (error) {
            showStatus(error.message || "Payment verification failed.", true);
          }
        },
        modal: {
          ondismiss: () => showStatus("Payment window closed. Your cart is still saved.")
        }
      });
      razorpay.open();
    } catch (error) {
      showStatus(error.message || "Unable to start payment.", true);
    }
  });
})();
