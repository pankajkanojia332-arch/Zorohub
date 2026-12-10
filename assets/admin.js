(function () {
  const config = window.ZOROHUB_CONFIG || {};
  const login = document.querySelector("#admin-login");
  const dashboard = document.querySelector("#admin-dashboard");
  const status = document.querySelector("#admin-status");
  const escapeHTML = value => String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
  if (!config.supabaseUrl || !config.supabaseAnonKey || !window.supabase) {
    status.textContent = "Admin setup is incomplete.";
    return;
  }

  const supabase = window.supabase.createClient(config.supabaseUrl, config.supabaseAnonKey);
  const showStatus = message => { status.textContent = message; };
  const api = async path => {
    const session = (await supabase.auth.getSession()).data.session;
    if (!session) throw new Error("Login required");
    const response = await fetch(`${config.apiBase}${path}`, {
      headers: { Authorization: `Bearer ${session.access_token}` }
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || "Admin request failed");
    return data;
  };

  const productApi = async (method, body = null, id = "") => {
    const session = (await supabase.auth.getSession()).data.session;
    if (!session) throw new Error("Login required");
    const response = await fetch(`${config.apiBase}/api/admin/products${id ? `?id=${encodeURIComponent(id)}` : ""}`, {
      method,
      headers: {
        Authorization: `Bearer ${session.access_token}`,
        ...(body ? { "Content-Type": "application/json" } : {})
      },
      ...(body ? { body: JSON.stringify(body) } : {})
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || "Product request failed");
    return data;
  };

  async function uploadProductImage(file) {
    if (!file) return "";
    const extension = file.name.split(".").pop().toLocaleLowerCase();
    const path = `${Date.now()}-${Math.random().toString(36).slice(2)}.${extension}`;
    const { error } = await supabase.storage.from("product-images").upload(path, file, {
      cacheControl: "3600",
      upsert: false
    });
    if (error) throw error;
    return supabase.storage.from("product-images").getPublicUrl(path).data.publicUrl;
  }

  async function loadDashboard() {
    const [ordersData, customersData, productsData] = await Promise.all([
      api("/api/admin/orders"),
      api("/api/admin/customers"),
      productApi("GET")
    ]);
    const orders = ordersData.orders || [];
    const users = customersData.users || [];
    const products = productsData.products || [];
    const paid = orders.filter(order => order.payment_status === "paid");
    document.querySelector("#metric-orders").textContent = orders.length;
    document.querySelector("#metric-paid").textContent = paid.length;
    document.querySelector("#metric-revenue").textContent = `₹${paid.reduce((sum, order) => sum + Number(order.amount || 0), 0).toFixed(2)}`;
    document.querySelector("#metric-customers").textContent = users.length;
    document.querySelector("#metric-products").textContent = products.length;
    document.querySelector("#orders-table").innerHTML = orders.length
      ? orders.map(order => `<tr><td>${escapeHTML(order.razorpay_order_id)}</td><td>${escapeHTML(order.customer?.name || "-")}</td><td>${escapeHTML(order.customer?.phone || "-")}</td><td>${escapeHTML(order.payment_status)}</td><td>${escapeHTML(order.fulfillment_status)}</td><td>₹${Number(order.amount).toFixed(2)}</td><td>${escapeHTML(order.payment_method || "-")}</td><td>${escapeHTML(new Date(order.created_at).toLocaleString("en-IN"))}</td></tr>`).join("")
      : '<tr><td colspan="8">No orders yet.</td></tr>';
    document.querySelector("#customers-table").innerHTML = users.length
      ? users.map(user => `<tr><td>${escapeHTML(user.email || "-")}</td><td>${escapeHTML(user.user_metadata?.full_name || "-")}</td><td>${escapeHTML(user.last_sign_in_at ? new Date(user.last_sign_in_at).toLocaleString("en-IN") : "Never")}</td><td>${escapeHTML(new Date(user.created_at).toLocaleString("en-IN"))}</td></tr>`).join("")
      : '<tr><td colspan="4">No customers yet.</td></tr>';
    document.querySelector("#products-table").innerHTML = products.length
      ? products.map(product => `<tr>
          <td>${product.image_url ? `<img class="product-thumb" src="${escapeHTML(product.image_url)}" alt="">` : "-"}</td>
          <td>${escapeHTML(product.name)}</td><td>${escapeHTML(product.category)}</td><td>₹${Number(product.price).toFixed(2)}</td>
          <td>${product.best_seller ? "Yes" : "No"}</td>
          <td><button class="link product-delete" type="button" data-delete-product="${escapeHTML(product.id)}">Delete</button></td>
        </tr>`).join("")
      : '<tr><td colspan="6">No products yet.</td></tr>';
  }

  document.querySelector("#product-form").addEventListener("submit", async event => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const file = data.get("image");
    try {
      showStatus("Saving product...");
      const imageUrl = await uploadProductImage(file && file.size ? file : null);
      await productApi("POST", {
        id: data.get("id"),
        name: data.get("name"),
        category: data.get("category"),
        connector: data.get("connector"),
        price: data.get("price"),
        compatibleWith: data.get("compatibleWith"),
        description: data.get("description"),
        size: data.get("size"),
        material: data.get("material"),
        weight: data.get("weight"),
        imageUrl,
        bestSeller: data.has("bestSeller")
      });
      form.reset();
      await loadDashboard();
      showStatus("Product saved.");
    } catch (error) {
      showStatus(error.message);
    }
  });

  document.querySelector("#products-table").addEventListener("click", async event => {
    const button = event.target.closest("[data-delete-product]");
    if (!button) return;
    if (!window.confirm("Delete this product?")) return;
    try {
      await productApi("DELETE", null, button.dataset.deleteProduct);
      await loadDashboard();
      showStatus("Product deleted.");
    } catch (error) {
      showStatus(error.message);
    }
  });

  login.addEventListener("submit", async event => {
    event.preventDefault();
    const data = new FormData(login);
    const { error } = await supabase.auth.signInWithPassword({
      email: data.get("email"),
      password: data.get("password")
    });
    if (error) return showStatus(error.message);
    try {
      await loadDashboard();
      login.hidden = true;
      dashboard.hidden = false;
      showStatus("Admin dashboard loaded.");
    } catch (loadError) {
      showStatus(loadError.message);
    }
  });

  document.querySelector("#admin-logout").addEventListener("click", async () => {
    await supabase.auth.signOut();
    dashboard.hidden = true;
    login.hidden = false;
    showStatus("Logged out.");
  });

  supabase.auth.getSession().then(async ({ data }) => {
    if (!data.session) return;
    try {
      await loadDashboard();
      login.hidden = true;
      dashboard.hidden = false;
    } catch (error) {
      showStatus(error.message);
    }
  });
})();
