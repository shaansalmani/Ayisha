(() => {
  "use strict";

  const KEYS = {
    products: "lumiere_products",
    customers: "lumiere_customers",
    cart: "lumiere_cart",
    wishlist: "lumiere_wishlist",
    orders: "lumiere_orders",
    coupons: "lumiere_coupons",
    settings: "lumiere_settings",
    announcements: "lumiere_announcements",
    banners: "lumiere_banners",
  };

  const state = {
    view: "dashboard",
    editingProduct: null,
    deletingProduct: null,
    orderFilter: "All",
    orderSearch: "",
    firebaseUsers: [],
    usersUnsubscribe: null,
    usersSyncErrorShown: false,
  };

  const authScreen = document.getElementById("adminAuthScreen");
  const appScreen = document.getElementById("adminApp");
  const loginForm = document.getElementById("adminLoginForm");
  const loginPassword = document.getElementById("adminPassword");
  const adminContent = document.getElementById("adminContent");
  const adminTitle = document.getElementById("adminTitle");
  const productPanel = document.getElementById("productPanel");
  const panelTitle = document.getElementById("panelTitle");
  const productForm = document.getElementById("productForm");
  const closeProductPanel = document.getElementById("closeProductPanel");
  const deleteModal = document.getElementById("deleteModal");
  const deleteName = document.getElementById("deleteName");

  function getJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (error) {
      return fallback;
    }
  }

  function setJSON(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
  }

  function money(value) {
    return `\u20B9${Math.round(value).toLocaleString("en-IN")}`;
  }

  function uid(prefix) {
    return `${prefix}${Math.random().toString(36).slice(2, 8)}`;
  }

  function toast(message, type = "info") {
    const stack = document.getElementById("adminToasts");
    if (!stack) return;
    const el = document.createElement("div");
    el.className = `toast ${type}`;
    el.textContent = message;
    stack.appendChild(el);
    setTimeout(() => el.remove(), 3000);
  }

  function escapeHTML(value = "") {
    return value
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function getProducts() {
    return getJSON(KEYS.products, []);
  }

  function setProducts(products) {
    setJSON(KEYS.products, products);
  }

  function getOrders() {
    return getJSON(KEYS.orders, []);
  }

  function getCustomers() {
    return getJSON(KEYS.customers, []);
  }

  function getFirebaseBridge() {
    return window.AppFirebase || null;
  }

  function isAdminAuthed() {
    return sessionStorage.getItem("adminAuth") === "true";
  }

  function startUsersRealtimeSync() {
    const bridge = getFirebaseBridge();
    if (!bridge || typeof bridge.subscribeUsers !== "function") return;
    if (typeof state.usersUnsubscribe === "function") return;

    state.usersUnsubscribe = bridge.subscribeUsers(
      (users) => {
        state.firebaseUsers = Array.isArray(users) ? users : [];
        if (isAdminAuthed()) renderCurrentView();
      },
      (error) => {
        console.error("Realtime users sync failed:", error);
        if (!state.usersSyncErrorShown) {
          state.usersSyncErrorShown = true;
          toast("Realtime users sync is unavailable right now.", "error");
        }
      },
    );
  }

  function getCustomersForView() {
    if (state.firebaseUsers.length) {
      return state.firebaseUsers.map((user) => ({
        id: user.id || user.uid || "",
        uid: user.uid || "",
        name: user.name || "",
        email: user.email || "",
        phone: user.phone || "",
        provider: user.provider || "google",
        joinedAt: user.createdAt || "",
      }));
    }
    return getCustomers();
  }

  function getBanners() {
    return getJSON(KEYS.banners, []);
  }

  function getCoupons() {
    return getJSON(KEYS.coupons, []);
  }

  function getSettings() {
    return getJSON(KEYS.settings, {});
  }

  function setSettings(settings) {
    setJSON(KEYS.settings, settings);
  }

  function statusClass(status) {
    const map = {
      New: "new",
      Confirmed: "confirmed",
      Delivered: "delivered",
      Cancelled: "cancelled",
    };
    return map[status] || "new";
  }

  function attachAuth() {
    const authed = sessionStorage.getItem("adminAuth") === "true";
    if (authed) {
      authScreen?.classList.add("hidden");
      appScreen?.classList.remove("hidden");
      startUsersRealtimeSync();
      renderCurrentView();
      return;
    }
    authScreen?.classList.remove("hidden");
    appScreen?.classList.add("hidden");

    loginForm?.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!loginPassword) return;
      if (loginPassword.value === "admin123") {
        sessionStorage.setItem("adminAuth", "true");
        authScreen?.classList.add("hidden");
        appScreen?.classList.remove("hidden");
        toast("Welcome admin", "success");
        startUsersRealtimeSync();
        renderCurrentView();
      } else {
        toast("Incorrect password", "error");
        authScreen?.querySelector(".auth-card")?.animate(
          [
            { transform: "translateX(0)" },
            { transform: "translateX(-12px)" },
            { transform: "translateX(12px)" },
            { transform: "translateX(0)" },
          ],
          { duration: 300 },
        );
      }
    });
  }

  function bindLayoutEvents() {
    const sidebar = document.querySelector(".admin-sidebar");
    const menuToggle = document.getElementById("adminMenuToggle");
    menuToggle?.addEventListener("click", () => {
      sidebar?.classList.toggle("open");
    });

    document.querySelectorAll(".nav-item[data-admin-view]").forEach((button) => {
      button.addEventListener("click", () => {
        state.view = button.getAttribute("data-admin-view") || "dashboard";
        setActiveNav(state.view);
        sidebar?.classList.remove("open");
        renderCurrentView();
      });
    });

    document.getElementById("viewSiteBtn")?.addEventListener("click", () => {
      window.location.href = "index.html";
    });

    document.getElementById("adminLogout")?.addEventListener("click", () => {
      sessionStorage.removeItem("adminAuth");
      window.location.reload();
    });

    closeProductPanel?.addEventListener("click", () => {
      productPanel?.classList.remove("open");
    });

    document.getElementById("cancelDelete")?.addEventListener("click", () => {
      deleteModal?.classList.remove("open");
      state.deletingProduct = null;
    });

    document.getElementById("confirmDelete")?.addEventListener("click", () => {
      if (!state.deletingProduct) return;
      const products = getProducts().filter((product) => product.id !== state.deletingProduct);
      setProducts(products);
      deleteModal?.classList.remove("open");
      toast("Product deleted", "success");
      renderProductsView();
    });

    document.getElementById("adminSearch")?.addEventListener("input", () => {
      renderCurrentView();
    });
  }

  function setActiveNav(view) {
    document.querySelectorAll(".nav-item[data-admin-view]").forEach((item) => {
      item.classList.toggle("active", item.getAttribute("data-admin-view") === view);
    });
  }

  function renderCurrentView() {
    if (!adminContent || !adminTitle) return;
    setActiveNav(state.view);
    const titles = {
      dashboard: "Dashboard",
      products: "Products",
      orders: "Orders",
      customers: "Customers",
      banners: "Banners",
      coupons: "Coupons",
      announcements: "Announcements",
      settings: "Settings",
    };
    adminTitle.textContent = titles[state.view] || "Dashboard";

    if (state.view === "dashboard") renderDashboard();
    if (state.view === "products") renderProductsView();
    if (state.view === "orders") renderOrdersView();
    if (state.view === "customers") renderCustomersView();
    if (state.view === "banners") renderBannersView();
    if (state.view === "coupons") renderCouponsView();
    if (state.view === "announcements") renderAnnouncementsView();
    if (state.view === "settings") renderSettingsView();
  }

  function renderDashboard() {
    if (!adminContent) return;
    const products = getProducts();
    const orders = getOrders();
    const customers = getCustomersForView();
    const revenue = orders.reduce((sum, order) => sum + Number(order.total || 0), 0);

    adminContent.innerHTML = `
      <div class="stat-grid">
        <article class="stat-box"><h3>${products.length}</h3><p>Products</p></article>
        <article class="stat-box"><h3>${orders.length}</h3><p>Orders</p></article>
        <article class="stat-box"><h3>${customers.length}</h3><p>Customers</p></article>
        <article class="stat-box"><h3>${money(revenue)}</h3><p>Revenue</p></article>
      </div>

      <div class="card">
        <h3>Quick Actions</h3>
        <div class="quick-grid">
          <div class="quick-card"><button id="qaAddProduct">+ Add Product</button></div>
          <div class="quick-card"><button id="qaOrders"><i class="fa-solid fa-box" aria-hidden="true"></i> View Orders</button></div>
          <div class="quick-card"><button id="qaSettings"><i class="fa-solid fa-gear" aria-hidden="true"></i> Settings</button></div>
        </div>
      </div>

      <div class="card">
        <h3>Recent Orders</h3>
        <div class="table-wrap">
          <table>
            <thead>
              <tr><th>Order</th><th>Customer</th><th>Total</th><th>Status</th></tr>
            </thead>
            <tbody>
              ${
                orders.length
                  ? orders
                      .slice(0, 5)
                      .map(
                        (order) => `
                          <tr>
                            <td>#${escapeHTML(order.id)}</td>
                            <td>${escapeHTML(order.customer?.name || "-")}</td>
                            <td>${money(order.total || 0)}</td>
                            <td><span class="chip ${statusClass(order.status)}">${escapeHTML(order.status || "New")}</span></td>
                          </tr>
                        `,
                      )
                      .join("")
                  : '<tr><td colspan="4">No orders yet.</td></tr>'
              }
            </tbody>
          </table>
        </div>
      </div>
    `;

    document.getElementById("qaAddProduct")?.addEventListener("click", () => openProductPanel());
    document.getElementById("qaOrders")?.addEventListener("click", () => {
      state.view = "orders";
      setActiveNav("orders");
      renderCurrentView();
    });
    document.getElementById("qaSettings")?.addEventListener("click", () => {
      state.view = "settings";
      setActiveNav("settings");
      renderCurrentView();
    });
  }

  function renderProductsView() {
    if (!adminContent) return;
    const query = ((document.getElementById("adminSearch") || {}).value || "").toLowerCase();
    const products = getProducts().filter((product) => {
      if (!query) return true;
      return `${product.name} ${product.category} ${product.brand}`.toLowerCase().includes(query);
    });
    adminContent.innerHTML = `
      <div class="section-top">
        <h3>Products (${products.length})</h3>
        <div class="actions">
          <button class="ghost-btn" id="refreshProducts">Refresh</button>
          <button class="add-btn" id="addProductBtn">+ Add Product</button>
        </div>
      </div>
      <div class="card">
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Image</th>
                <th>Name</th>
                <th>Category</th>
                <th>Price</th>
                <th>Stock</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              ${
                products.length
                  ? products
                      .map(
                        (product) => `
                          <tr>
                            <td><img src="${product.images?.[0] || "https://picsum.photos/seed/fallback/80/80"}" alt="${escapeHTML(product.name)}" width="48" height="48" /></td>
                            <td>${escapeHTML(product.name)}</td>
                            <td>${escapeHTML(product.category)}</td>
                            <td>${money(product.price)}</td>
                            <td>${product.stock}</td>
                            <td><button class="switch ${product.isActive ? "active" : ""}" data-toggle-status="${product.id}"></button></td>
                            <td>
                              <button class="action-btn edit" data-edit-product="${product.id}" aria-label="Edit product"><i class="fa-solid fa-pen" aria-hidden="true"></i></button>
                              <button class="action-btn delete" data-delete-product="${product.id}" aria-label="Delete product"><i class="fa-solid fa-trash" aria-hidden="true"></i></button>
                            </td>
                          </tr>
                        `,
                      )
                      .join("")
                  : '<tr><td colspan="7">No products found.</td></tr>'
              }
            </tbody>
          </table>
        </div>
      </div>
    `;

    document.getElementById("addProductBtn")?.addEventListener("click", () => openProductPanel());
    document.getElementById("refreshProducts")?.addEventListener("click", renderProductsView);

    adminContent.querySelectorAll("[data-toggle-status]").forEach((button) => {
      button.addEventListener("click", () => {
        const id = Number(button.getAttribute("data-toggle-status"));
        const productsAll = getProducts();
        const found = productsAll.find((item) => item.id === id);
        if (!found) return;
        found.isActive = !found.isActive;
        setProducts(productsAll);
        renderProductsView();
      });
    });

    adminContent.querySelectorAll("[data-edit-product]").forEach((button) => {
      button.addEventListener("click", () => {
        const id = Number(button.getAttribute("data-edit-product"));
        const product = getProducts().find((item) => item.id === id);
        if (!product) return;
        openProductPanel(product);
      });
    });

    adminContent.querySelectorAll("[data-delete-product]").forEach((button) => {
      button.addEventListener("click", () => {
        const id = Number(button.getAttribute("data-delete-product"));
        const product = getProducts().find((item) => item.id === id);
        if (!product || !deleteModal || !deleteName) return;
        state.deletingProduct = id;
        deleteName.textContent = product.name;
        deleteModal.classList.add("open");
      });
    });
  }

  function openProductPanel(product = null) {
    if (!productForm || !productPanel || !panelTitle) return;
    state.editingProduct = product?.id || null;
    panelTitle.textContent = product ? "Edit Product" : "Add Product";

    const model = {
      id: product?.id || Date.now(),
      name: product?.name || "",
      brand: product?.brand || "",
      category: product?.category || "Skincare",
      price: product?.price || 999,
      originalPrice: product?.originalPrice || 1299,
      stock: product?.stock || 20,
      description: product?.description || "",
      howToUse: product?.howToUse || "",
      ingredients: product?.ingredients || "",
      skinTypes: (product?.skinTypes || ["Normal"]).join(", "),
      imageUrl: product?.images?.[0] || "",
      badge: product?.badge || "NEW",
      isActive: product?.isActive ?? true,
      isFeatured: product?.isFeatured ?? false,
    };

    productForm.innerHTML = `
      <label>Product Name<input required name="name" value="${escapeHTML(model.name)}" /></label>
      <label>Brand Name<input required name="brand" value="${escapeHTML(model.brand)}" /></label>
      <label>Category
        <select name="category">
          ${["Skincare", "Makeup", "Fragrance", "Hair Care", "Body Care", "Gift Sets"]
            .map((category) => `<option ${category === model.category ? "selected" : ""}>${category}</option>`)
            .join("")}
        </select>
      </label>
      <div class="two">
        <label>Price &#8377;<input required type="number" name="price" value="${model.price}" /></label>
        <label>Original Price &#8377;<input type="number" name="originalPrice" value="${model.originalPrice}" /></label>
      </div>
      <label>Stock Quantity<input required type="number" name="stock" value="${model.stock}" /></label>
      <label>Description<textarea name="description">${escapeHTML(model.description)}</textarea></label>
      <label>How to Use<textarea name="howToUse">${escapeHTML(model.howToUse)}</textarea></label>
      <label>Ingredients<textarea name="ingredients">${escapeHTML(model.ingredients)}</textarea></label>
      <label>Skin Type Tags (comma separated)<input name="skinTypes" value="${escapeHTML(model.skinTypes)}" /></label>
      <label>Image URL<input name="imageUrl" value="${escapeHTML(model.imageUrl)}" /></label>
      <div class="preview" id="imagePreview">${model.imageUrl ? `<img src="${model.imageUrl}" alt="Preview" />` : "Image preview"}</div>
      <label>Badge
        <select name="badge">
          ${["None", "NEW", "SALE", "HOT", "BESTSELLER"].map((badge) => `<option ${badge === model.badge ? "selected" : ""}>${badge}</option>`).join("")}
        </select>
      </label>
      <label><input type="checkbox" name="isActive" ${model.isActive ? "checked" : ""} /> Active</label>
      <label><input type="checkbox" name="isFeatured" ${model.isFeatured ? "checked" : ""} /> Featured</label>
      <div class="panel-actions">
        <button class="save" type="submit">Save Product</button>
        <button class="cancel" type="button" id="cancelProductPanel">Cancel</button>
      </div>
    `;

    productPanel.classList.add("open");

    const imageInput = productForm.querySelector('input[name="imageUrl"]');
    const imagePreview = document.getElementById("imagePreview");
    imageInput?.addEventListener("input", () => {
      if (!imagePreview) return;
      if (!imageInput.value.trim()) {
        imagePreview.innerHTML = "Image preview";
        return;
      }
      imagePreview.innerHTML = `<img src="${imageInput.value.trim()}" alt="Preview" />`;
    });

    document.getElementById("cancelProductPanel")?.addEventListener("click", () => {
      productPanel.classList.remove("open");
    });

    productForm.onsubmit = (event) => {
      event.preventDefault();
      const formData = new FormData(productForm);
      const data = Object.fromEntries(formData.entries());
      const payload = {
        id: model.id,
        name: String(data.name || ""),
        brand: String(data.brand || ""),
        category: String(data.category || "Skincare"),
        price: Number(data.price || 0),
        originalPrice: Number(data.originalPrice || 0),
        stock: Number(data.stock || 0),
        description: String(data.description || ""),
        howToUse: String(data.howToUse || ""),
        ingredients: String(data.ingredients || ""),
        images: [String(data.imageUrl || ""), `https://picsum.photos/seed/${model.id}a/900/1200`, `https://picsum.photos/seed/${model.id}b/900/1200`],
        badge: data.badge === "None" ? "" : String(data.badge || ""),
        skinTypes: String(data.skinTypes || "")
          .split(",")
          .map((item) => item.trim())
          .filter(Boolean),
        rating: product?.rating || 4.7,
        reviewCount: product?.reviewCount || 50,
        isActive: Boolean(formData.get("isActive")),
        isFeatured: Boolean(formData.get("isFeatured")),
        createdAt: product?.createdAt || new Date().toISOString(),
      };

      const products = getProducts();
      const index = products.findIndex((item) => item.id === payload.id);
      if (index > -1) products[index] = payload;
      else products.unshift(payload);
      setProducts(products);
      toast(index > -1 ? "Product updated" : "Product added", "success");
      productPanel.classList.remove("open");
      renderProductsView();
    };
  }

  function renderOrdersView() {
    if (!adminContent) return;
    const orders = getOrders();
    const query = state.orderSearch.toLowerCase();
    const filtered = orders.filter((order) => {
      if (state.orderFilter !== "All" && order.status !== state.orderFilter) return false;
      if (!query) return true;
      return `${order.id} ${order.customer?.name || ""} ${order.customer?.email || ""}`.toLowerCase().includes(query);
    });

    adminContent.innerHTML = `
      <div class="section-top">
        <div class="chip-row" id="orderFilterPills">
          ${["All", "New", "Confirmed", "Delivered", "Cancelled"]
            .map((status) => `<button class="chip ${status === state.orderFilter ? "confirmed" : ""}" data-order-filter="${status}">${status}</button>`)
            .join("")}
        </div>
        <div class="actions">
          <input id="orderSearch" placeholder="Search order/customer" value="${escapeHTML(state.orderSearch)}" />
        </div>
      </div>
      <div class="order-grid">
        ${
          filtered.length
            ? filtered
                .map(
                  (order) => `
                    <article class="order-card">
                      <div class="order-head">
                        <strong>#${escapeHTML(order.id)}</strong>
                        <span class="chip ${statusClass(order.status)}">${escapeHTML(order.status || "New")}</span>
                      </div>
                      <p>${new Date(order.createdAt).toLocaleDateString("en-IN")} &bull; ${new Date(order.createdAt).toLocaleTimeString("en-IN")}</p>
                      <p>${escapeHTML(order.customer?.name || "Unknown")} &bull; ${escapeHTML(order.customer?.phone || "-")}</p>
                      <p>${escapeHTML(order.customer?.email || "-")}</p>
                      <p>UID: ${escapeHTML(order.customer?.uid || "-")} &bull; Login: ${escapeHTML(order.customer?.provider || "guest")}</p>
                      <p>${escapeHTML(order.customer?.address || "-")}</p>
                      <p class="top-gap-sm">${order.items.slice(0, 3).map((item) => `${escapeHTML(item.name)} &times; ${item.qty}`).join(", ")}</p>
                      <div class="order-foot">
                        <strong>${money(order.total || 0)}</strong>
                        <a class="chip" href="https://wa.me/${escapeHTML(order.customer?.phone || "")}" target="_blank" rel="noopener">WhatsApp</a>
                        <select data-order-status="${escapeHTML(order.id)}">
                          ${["New", "Confirmed", "Delivered", "Cancelled"]
                            .map((status) => `<option ${status === order.status ? "selected" : ""}>${status}</option>`)
                            .join("")}
                        </select>
                        <button class="action-btn delete" data-delete-order="${escapeHTML(order.id)}" aria-label="Delete order"><i class="fa-solid fa-trash" aria-hidden="true"></i></button>
                      </div>
                    </article>
                  `,
                )
                .join("")
            : '<div class="empty"><div><p>No orders match this filter.</p></div></div>'
        }
      </div>
    `;

    document.querySelectorAll("[data-order-filter]").forEach((button) => {
      button.addEventListener("click", () => {
        state.orderFilter = button.getAttribute("data-order-filter") || "All";
        renderOrdersView();
      });
    });
    document.getElementById("orderSearch")?.addEventListener("input", (event) => {
      state.orderSearch = event.target.value;
      renderOrdersView();
    });
    adminContent.querySelectorAll("[data-order-status]").forEach((select) => {
      select.addEventListener("change", () => {
        const orderId = select.getAttribute("data-order-status");
        const ordersAll = getOrders();
        const found = ordersAll.find((item) => item.id === orderId);
        if (!found) return;
        found.status = select.value;
        setJSON(KEYS.orders, ordersAll);
        toast("Order status updated", "success");
        renderOrdersView();
      });
    });
    adminContent.querySelectorAll("[data-delete-order]").forEach((button) => {
      button.addEventListener("click", () => {
        const id = button.getAttribute("data-delete-order");
        const ordersAll = getOrders().filter((order) => order.id !== id);
        setJSON(KEYS.orders, ordersAll);
        toast("Order deleted", "success");
        renderOrdersView();
      });
    });
  }

  function renderCustomersView() {
    if (!adminContent) return;
    const customers = getCustomersForView();
    const orders = getOrders();
    const byCustomer = customers.map((customer) => {
      const customerOrders = orders.filter((order) => {
        const orderCustomer = order.customer || {};
        if (customer.uid && orderCustomer.uid) return orderCustomer.uid === customer.uid;
        return orderCustomer.email === customer.email || orderCustomer.phone === customer.phone;
      });
      const spent = customerOrders.reduce((sum, order) => sum + Number(order.total || 0), 0);
      return { ...customer, orders: customerOrders.length, spent };
    });

    adminContent.innerHTML = `
      <div class="card">
        <h3>Customers</h3>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Name</th><th>Email</th><th>UID</th><th>Login</th><th>Joined</th><th>Orders</th><th>Spent</th></tr></thead>
            <tbody>
              ${
                byCustomer.length
                  ? byCustomer
                      .map(
                        (customer) => `
                          <tr>
                            <td>${escapeHTML(customer.name || "-")}</td>
                            <td>${escapeHTML(customer.email || "-")}</td>
                            <td>${escapeHTML(customer.uid || "-")}</td>
                            <td>${escapeHTML(customer.provider || customer.authProvider || "local")}</td>
                            <td>${new Date(customer.joinedAt || Date.now()).toLocaleDateString("en-IN")}</td>
                            <td>${customer.orders}</td>
                            <td>${money(customer.spent)}</td>
                          </tr>
                        `,
                      )
                      .join("")
                  : '<tr><td colspan="7">No customers yet.</td></tr>'
              }
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  function renderBannersView() {
    if (!adminContent) return;
    const banners = getBanners();
    adminContent.innerHTML = `
      <div class="section-top">
        <h3>Banners</h3>
        <button class="add-btn" id="addBannerBtn">+ Add Banner</button>
      </div>
      <div class="banner-grid">
        ${
          banners.length
            ? banners
                .map(
                  (banner) => `
                    <article class="banner-card">
                      <img src="${banner.image}" alt="Banner" />
                      <div class="order-foot">
                        <span class="chip ${banner.active ? "confirmed" : ""}">${banner.active ? "Active" : "Inactive"}</span>
                        <button class="switch ${banner.active ? "active" : ""}" data-toggle-banner="${banner.id}"></button>
                        <button class="action-btn delete" data-delete-banner="${banner.id}" aria-label="Delete banner"><i class="fa-solid fa-trash" aria-hidden="true"></i></button>
                      </div>
                    </article>
                  `,
                )
                .join("")
            : '<div class="empty"><div><p>No banners yet.</p></div></div>'
        }
      </div>
    `;

    document.getElementById("addBannerBtn")?.addEventListener("click", () => {
      const url = window.prompt("Enter banner image URL:");
      if (!url) return;
      const updated = [{ id: uid("bnr_"), image: url, active: true }, ...banners];
      setJSON(KEYS.banners, updated);
      toast("Banner added", "success");
      renderBannersView();
    });

    adminContent.querySelectorAll("[data-toggle-banner]").forEach((button) => {
      button.addEventListener("click", () => {
        const id = button.getAttribute("data-toggle-banner");
        const updated = getBanners().map((banner) => (banner.id === id ? { ...banner, active: !banner.active } : banner));
        setJSON(KEYS.banners, updated);
        renderBannersView();
      });
    });

    adminContent.querySelectorAll("[data-delete-banner]").forEach((button) => {
      button.addEventListener("click", () => {
        const id = button.getAttribute("data-delete-banner");
        setJSON(
          KEYS.banners,
          getBanners().filter((banner) => banner.id !== id),
        );
        toast("Banner removed", "success");
        renderBannersView();
      });
    });
  }

  function renderCouponsView() {
    if (!adminContent) return;
    const coupons = getCoupons();
    adminContent.innerHTML = `
      <div class="section-top">
        <h3>Coupons</h3>
        <button class="add-btn" id="addCouponBtn">+ Add Coupon</button>
      </div>
      <div class="coupon-grid">
        ${
          coupons.length
            ? coupons
                .map(
                  (coupon) => `
                    <article class="coupon-card ${coupon.active ? "" : "expired"}">
                      <p class="coupon-code">${escapeHTML(coupon.code)}</p>
                      <p>${coupon.discountPercent}% OFF</p>
                      <p>Expiry: ${escapeHTML(coupon.expiry)}</p>
                      <p>Used: ${coupon.used || 0} / ${coupon.limit || 0}</p>
                      <div class="order-foot">
                        <button class="chip" data-copy-coupon="${coupon.code}">Copy Code</button>
                        <button class="switch ${coupon.active ? "active" : ""}" data-toggle-coupon="${coupon.code}"></button>
                      </div>
                    </article>
                  `,
                )
                .join("")
            : '<div class="empty"><div><p>No coupons available.</p></div></div>'
        }
      </div>
    `;

    document.getElementById("addCouponBtn")?.addEventListener("click", () => {
      const code = window.prompt("Coupon code:");
      if (!code) return;
      const discount = Number(window.prompt("Discount %:", "10") || 0);
      const expiry = window.prompt("Expiry (YYYY-MM-DD):", "2026-12-31");
      const couponsAll = getCoupons();
      couponsAll.push({ code: code.toUpperCase(), discountPercent: discount, expiry, used: 0, limit: 100, active: true });
      setJSON(KEYS.coupons, couponsAll);
      toast("Coupon added", "success");
      renderCouponsView();
    });

    adminContent.querySelectorAll("[data-copy-coupon]").forEach((button) => {
      button.addEventListener("click", async () => {
        const code = button.getAttribute("data-copy-coupon") || "";
        try {
          await navigator.clipboard.writeText(code);
          toast("Coupon copied", "success");
        } catch (error) {
          toast("Could not copy", "error");
        }
      });
    });
    adminContent.querySelectorAll("[data-toggle-coupon]").forEach((button) => {
      button.addEventListener("click", () => {
        const code = button.getAttribute("data-toggle-coupon");
        const updated = getCoupons().map((coupon) => (coupon.code === code ? { ...coupon, active: !coupon.active } : coupon));
        setJSON(KEYS.coupons, updated);
        renderCouponsView();
      });
    });
  }

  function renderAnnouncementsView() {
    if (!adminContent) return;
    const settings = getSettings();
    const announcements = getJSON(KEYS.announcements, []);
    adminContent.innerHTML = `
      <div class="card">
        <h3>Announcement Bar</h3>
        <form id="announcementForm" class="panel-form">
          <label><input type="checkbox" name="enabled" ${settings.announcementEnabled ? "checked" : ""} /> Enabled</label>
          <label>Message<textarea name="message">${escapeHTML(settings.announcementText || "")}</textarea></label>
          <button class="add-btn" type="submit">Save Announcement</button>
        </form>
      </div>
      <div class="card">
        <h3>History</h3>
        ${
          announcements.length
            ? announcements
                .map(
                  (row) => `
                    <article class="banner-card">
                      <p>${escapeHTML(row.text)}</p>
                      <p>${new Date(row.updatedAt).toLocaleString("en-IN")}</p>
                    </article>
                  `,
                )
                .join("")
            : "<p>No updates yet.</p>"
        }
      </div>
    `;

    document.getElementById("announcementForm")?.addEventListener("submit", (event) => {
      event.preventDefault();
      const form = new FormData(event.target);
      const enabled = Boolean(form.get("enabled"));
      const message = String(form.get("message") || "");
      const newSettings = { ...settings, announcementEnabled: enabled, announcementText: message };
      setSettings(newSettings);
      const history = [{ text: message, updatedAt: new Date().toISOString() }, ...announcements].slice(0, 10);
      setJSON(KEYS.announcements, history);
      toast("Announcement updated", "success");
      renderAnnouncementsView();
    });
  }

  function renderSettingsView() {
    if (!adminContent) return;
    const settings = getSettings();
    adminContent.innerHTML = `
      <div class="settings-grid">
        <article class="settings-card">
          <h3>Brand Identity</h3>
          <form data-settings-card="brand">
            <input name="siteName" placeholder="Site Name" value="${escapeHTML(settings.siteName || "")}" />
            <input name="tagline" placeholder="Tagline" value="${escapeHTML(settings.tagline || "")}" />
            <input name="logoUrl" placeholder="Logo URL" value="${escapeHTML(settings.logoUrl || "")}" />
            <button>Save</button>
          </form>
        </article>
        <article class="settings-card">
          <h3>WhatsApp</h3>
          <form data-settings-card="whatsapp">
            <input name="whatsappNumber" placeholder="WhatsApp Number" value="${escapeHTML(settings.whatsappNumber || "")}" />
            <button>Save</button>
          </form>
        </article>
        <article class="settings-card">
          <h3>Hero Text</h3>
          <form data-settings-card="hero">
            <input name="heroHeadline" placeholder="Headline" value="${escapeHTML(settings.heroHeadline || "")}" />
            <input name="heroSubheadline" placeholder="Sub-headline" value="${escapeHTML(settings.heroSubheadline || "")}" />
            <input name="heroCta" placeholder="CTA text" value="${escapeHTML(settings.heroCta || "")}" />
            <button>Save</button>
          </form>
        </article>
        <article class="settings-card">
          <h3>Delivery</h3>
          <form data-settings-card="delivery">
            <input name="freeDeliveryMin" type="number" placeholder="Free Delivery Min" value="${Number(settings.freeDeliveryMin || 499)}" />
            <input name="deliveryCharge" type="number" placeholder="Delivery Charge" value="${Number(settings.deliveryCharge || 89)}" />
            <button>Save</button>
          </form>
        </article>
      </div>
    `;

    adminContent.querySelectorAll("[data-settings-card]").forEach((form) => {
      form.addEventListener("submit", (event) => {
        event.preventDefault();
        const data = Object.fromEntries(new FormData(form).entries());
        const merged = { ...getSettings(), ...data };
        merged.freeDeliveryMin = Number(merged.freeDeliveryMin || 0);
        merged.deliveryCharge = Number(merged.deliveryCharge || 0);
        setSettings(merged);
        toast("Settings saved", "success");
      });
    });
  }

  function bindRealtimeSync() {
    const watchedKeys = new Set([
      KEYS.orders,
      KEYS.products,
      KEYS.customers,
      KEYS.settings,
      KEYS.banners,
      KEYS.coupons,
      KEYS.announcements,
    ]);
    window.addEventListener("storage", (event) => {
      if (!watchedKeys.has(event.key || "")) return;
      if (sessionStorage.getItem("adminAuth") !== "true") return;
      renderCurrentView();
    });
  }

  function init() {
    bindLayoutEvents();
    attachAuth();
    bindRealtimeSync();
  }

  init();
})();
