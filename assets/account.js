(function () {
  const config = window.ZOROHUB_CONFIG || {};
  const status = document.querySelector("#auth-status");
  const loginForm = document.querySelector("#login-form");
  const signupForm = document.querySelector("#signup-form");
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
  const showStatus = message => { status.textContent = message; };

  async function loadOrders(session) {
    if (!session) {
      orders.innerHTML = '<p class="muted">Login to view your orders.</p>';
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
      showStatus("You are logged out.");
      loginForm.hidden = false;
      signupForm.hidden = true;
      logout.hidden = true;
      loadOrders(null);
      return;
    }
    showStatus(`Logged in as ${session.user.email}`);
    loginForm.hidden = true;
    signupForm.hidden = true;
    logout.hidden = false;
    try {
      await loadOrders(session);
    } catch (error) {
      showStatus(error.message);
    }
  }

  loginForm.addEventListener("submit", async event => {
    event.preventDefault();
    const data = new FormData(loginForm);
    const { error } = await supabase.auth.signInWithPassword({
      email: data.get("email"),
      password: data.get("password")
    });
    if (error) return showStatus(error.message);
    const session = (await supabase.auth.getSession()).data.session;
    renderSession(session);
  });

  signupForm.addEventListener("submit", async event => {
    event.preventDefault();
    const data = new FormData(signupForm);
    const { error } = await supabase.auth.signUp({
      email: data.get("email"),
      password: data.get("password"),
      options: { data: { full_name: data.get("name") } }
    });
    showStatus(error ? error.message : "Check your email to confirm your account.");
  });

  document.querySelector("#show-signup").addEventListener("click", () => {
    loginForm.hidden = true;
    signupForm.hidden = false;
  });
  document.querySelector("#show-login").addEventListener("click", () => {
    signupForm.hidden = true;
    loginForm.hidden = false;
  });
  logout.addEventListener("click", async () => {
    await supabase.auth.signOut();
    renderSession(null);
  });

  supabase.auth.onAuthStateChange((_, session) => renderSession(session));
  supabase.auth.getSession().then(({ data }) => renderSession(data.session));
})();
