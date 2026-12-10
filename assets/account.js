(function () {
  const config = window.ZOROHUB_CONFIG || {};
  const status = document.querySelector("#auth-status");
  const loginForm = document.querySelector("#login-form");
  const emailOtpForm = document.querySelector("#email-otp-form");
  const phoneOtpForm = document.querySelector("#phone-otp-form");
  const orders = document.querySelector("#customer-orders");
  const logout = document.querySelector("#logout");
  const escapeHTML = value => String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
  if (!config.supabaseUrl || !config.supabaseAnonKey || !window.supabase) {
    status.textContent = "Account setup is incomplete.";
    return;
  }

  const supabase = window.supabase.createClient(config.supabaseUrl, config.supabaseAnonKey);
  window.ZOROHUB_SUPABASE = supabase;
  let pendingEmail = "";
  let pendingPhone = "";
  const showStatus = message => { status.textContent = message; };

  const normalizePhone = value => {
    const phone = String(value || "").replace(/[^\d+]/g, "");
    return phone.startsWith("+") ? phone : `+91${phone}`;
  };

  async function loadOrders(session) {
    if (!session) {
      orders.innerHTML = '<p class="muted">Verify Gmail and phone to view your orders.</p>';
      return;
    }
    const response = await fetch(`${config.apiBase}/api/customer/orders`, {
      headers: { Authorization: `Bearer ${session.access_token}` }
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || "Unable to load orders");
    const customerOrders = data.orders || [];
    orders.innerHTML = customerOrders.length
      ? customerOrders.map(order => `<article class="account-order">
          <h3>${escapeHTML(order.razorpay_order_id)}</h3>
          <p>${escapeHTML(order.payment_status)} · ${escapeHTML(order.fulfillment_status)}</p>
          <p>₹${Number(order.amount).toFixed(2)} · ${escapeHTML(new Date(order.created_at).toLocaleString("en-IN"))}</p>
        </article>`).join("")
      : '<p class="muted">No orders yet.</p>';
  }

  async function renderSession(session) {
    if (!session) {
      showStatus("Verify Gmail and phone to continue.");
      loginForm.hidden = false;
      emailOtpForm.hidden = true;
      phoneOtpForm.hidden = true;
      logout.hidden = true;
      loadOrders(null);
      return;
    }
    if (!session.user.phone_confirmed_at) {
      showStatus("Gmail verified. Complete phone OTP verification.");
      loginForm.hidden = true;
      emailOtpForm.hidden = true;
      phoneOtpForm.hidden = false;
      logout.hidden = false;
      return;
    }
    showStatus(`Verified as ${session.user.email} · ${session.user.phone}`);
    loginForm.hidden = true;
    emailOtpForm.hidden = true;
    phoneOtpForm.hidden = true;
    logout.hidden = false;
    await loadOrders(session);
    if (new URLSearchParams(location.search).get("return") === "cart") {
      location.href = "cart.html";
    }
  }

  loginForm.addEventListener("submit", async event => {
    event.preventDefault();
    const data = new FormData(loginForm);
    pendingEmail = String(data.get("email")).trim().toLocaleLowerCase();
    pendingPhone = normalizePhone(data.get("phone"));
    if (!pendingEmail.endsWith("@gmail.com")) return showStatus("Please use a Gmail address.");
    if (!/^\+91\d{10}$/.test(pendingPhone)) return showStatus("Enter an Indian phone number like +91XXXXXXXXXX.");
    showStatus("Sending Gmail OTP...");
    const { error } = await supabase.auth.signInWithOtp({ email: pendingEmail });
    if (error) return showStatus(error.message);
    loginForm.hidden = true;
    emailOtpForm.hidden = false;
    showStatus("Gmail OTP sent. Check your inbox.");
  });

  emailOtpForm.addEventListener("submit", async event => {
    event.preventDefault();
    const token = String(new FormData(emailOtpForm).get("token")).trim();
    showStatus("Verifying Gmail OTP...");
    const { data: authData, error } = await supabase.auth.verifyOtp({
      email: pendingEmail,
      token,
      type: "email"
    });
    if (error) return showStatus(error.message);
    const session = authData.session;
    if (!session) return showStatus("Gmail verified, but login session was not created.");
    if (session.user.phone === pendingPhone && session.user.phone_confirmed_at) {
      renderSession(session);
      return;
    }
    showStatus("Sending phone OTP...");
    const { error: phoneError } = await supabase.auth.updateUser({ phone: pendingPhone });
    if (phoneError) return showStatus(phoneError.message);
    emailOtpForm.hidden = true;
    phoneOtpForm.hidden = false;
    showStatus("Phone OTP sent. Check your SMS.");
  });

  phoneOtpForm.addEventListener("submit", async event => {
    event.preventDefault();
    const token = String(new FormData(phoneOtpForm).get("token")).trim();
    showStatus("Verifying phone OTP...");
    const { data: authData, error } = await supabase.auth.verifyOtp({
      phone: pendingPhone,
      token,
      type: "phone_change"
    });
    if (error) return showStatus(error.message);
    renderSession(authData.session);
  });

  logout.addEventListener("click", async () => {
    await supabase.auth.signOut();
    renderSession(null);
  });

  supabase.auth.onAuthStateChange((_, session) => renderSession(session));
  supabase.auth.getSession().then(({ data }) => renderSession(data.session));
})();
