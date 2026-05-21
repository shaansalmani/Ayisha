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
    currentUser: "lumiere_current_user",
    messages: "lumiere_messages",
  };

  const SKIN_TYPES = ["Normal", "Dry", "Oily", "Combination", "Sensitive"];
  const CATEGORIES = ["Skincare", "Makeup", "Fragrance", "Hair Care", "Body Care", "Gift Sets"];

  const PAGE = document.body.dataset.page || "home";

  const sampleProducts = [
    {
      id: 101,
      name: "Radiance Renewal Serum",
      brand: "LUMIERE LABS",
      category: "Skincare",
      price: 1299,
      originalPrice: 1599,
      stock: 42,
      description: "A luminous vitamin complex serum to refine tone, texture, and glow.",
      howToUse: "Apply 2-3 drops to clean skin morning and night before moisturizer.",
      ingredients: "Niacinamide, Rosehip Oil, Hyaluronic Acid, Vitamin C Ester, Peptides",
      images: [
        "https://picsum.photos/seed/serum1/900/1200",
        "https://picsum.photos/seed/serum2/900/1200",
        "https://picsum.photos/seed/serum3/900/1200",
        "https://picsum.photos/seed/serum4/900/1200",
        "https://picsum.photos/seed/serum5/900/1200",
      ],
      badge: "BESTSELLER",
      skinTypes: ["Normal", "Dry", "Combination"],
      rating: 4.9,
      reviewCount: 248,
      isActive: true,
      isFeatured: true,
      createdAt: "2026-01-02T09:10:00.000Z",
    },
    {
      id: 102,
      name: "Velvet Matte Lip Cloud",
      brand: "LUMIERE COLOR",
      category: "Makeup",
      price: 899,
      originalPrice: 999,
      stock: 70,
      description: "Soft-focus matte lip color that feels cloud-light and nourished.",
      howToUse: "Swipe onto lips and blend with fingertip for blurred velvet finish.",
      ingredients: "Jojoba Oil, Shea Butter, Silica Blend, Plant Pigments",
      images: [
        "https://picsum.photos/seed/lip1/900/1200",
        "https://picsum.photos/seed/lip2/900/1200",
        "https://picsum.photos/seed/lip3/900/1200",
        "https://picsum.photos/seed/lip4/900/1200",
        "https://picsum.photos/seed/lip5/900/1200",
      ],
      badge: "HOT",
      skinTypes: ["Normal", "Dry", "Oily"],
      rating: 4.7,
      reviewCount: 189,
      isActive: true,
      isFeatured: true,
      createdAt: "2026-01-08T08:15:00.000Z",
    },
    {
      id: 103,
      name: "Moonflower Night Cream",
      brand: "LUMIERE LABS",
      category: "Skincare",
      price: 1499,
      originalPrice: 1799,
      stock: 38,
      description: "Overnight repair cream for smoother texture and deeply nourished skin.",
      howToUse: "Massage a pea-size amount as the final step of your evening routine.",
      ingredients: "Ceramides, Squalane, Moonflower Extract, Cica, Panthenol",
      images: [
        "https://picsum.photos/seed/night1/900/1200",
        "https://picsum.photos/seed/night2/900/1200",
        "https://picsum.photos/seed/night3/900/1200",
        "https://picsum.photos/seed/night4/900/1200",
        "https://picsum.photos/seed/night5/900/1200",
      ],
      badge: "NEW",
      skinTypes: ["Dry", "Sensitive", "Combination"],
      rating: 4.8,
      reviewCount: 142,
      isActive: true,
      isFeatured: true,
      createdAt: "2026-02-10T13:11:00.000Z",
    },
    {
      id: 104,
      name: "Aura Mist Rose Water",
      brand: "LUMIERE BOTANICAL",
      category: "Skincare",
      price: 699,
      originalPrice: 799,
      stock: 96,
      description: "A refreshing facial mist that hydrates and revives dull skin instantly.",
      howToUse: "Mist onto face anytime for a quick hydration reset.",
      ingredients: "Rose Hydrosol, Aloe Vera, Glycerin, Cucumber Extract",
      images: [
        "https://picsum.photos/seed/mist1/900/1200",
        "https://picsum.photos/seed/mist2/900/1200",
        "https://picsum.photos/seed/mist3/900/1200",
        "https://picsum.photos/seed/mist4/900/1200",
        "https://picsum.photos/seed/mist5/900/1200",
      ],
      badge: "SALE",
      skinTypes: ["Normal", "Dry", "Oily", "Combination", "Sensitive"],
      rating: 4.6,
      reviewCount: 321,
      isActive: true,
      isFeatured: true,
      createdAt: "2026-02-16T15:30:00.000Z",
    },
    {
      id: 105,
      name: "Silk Veil SPF 50",
      brand: "LUMIERE SUN",
      category: "Skincare",
      price: 1199,
      originalPrice: 1199,
      stock: 64,
      description: "Broad-spectrum sun defense with a weightless, invisible satin finish.",
      howToUse: "Apply generously 15 minutes before sun exposure.",
      ingredients: "Zinc Complex, Vitamin E, Green Tea, Niacinamide",
      images: [
        "https://picsum.photos/seed/spf1/900/1200",
        "https://picsum.photos/seed/spf2/900/1200",
        "https://picsum.photos/seed/spf3/900/1200",
        "https://picsum.photos/seed/spf4/900/1200",
        "https://picsum.photos/seed/spf5/900/1200",
      ],
      badge: "BESTSELLER",
      skinTypes: ["Normal", "Oily", "Combination", "Sensitive"],
      rating: 4.8,
      reviewCount: 276,
      isActive: true,
      isFeatured: false,
      createdAt: "2026-03-05T12:10:00.000Z",
    },
    {
      id: 106,
      name: "Noir Bloom Eau de Parfum",
      brand: "LUMIERE FRAGRANCE",
      category: "Fragrance",
      price: 1899,
      originalPrice: 2199,
      stock: 29,
      description: "An elegant floral-woody signature with warm amber depth.",
      howToUse: "Spray on pulse points and let the scent settle naturally.",
      ingredients: "Jasmine Absolute, Blackcurrant, Sandalwood, Amber Resin",
      images: [
        "https://picsum.photos/seed/perfume1/900/1200",
        "https://picsum.photos/seed/perfume2/900/1200",
        "https://picsum.photos/seed/perfume3/900/1200",
        "https://picsum.photos/seed/perfume4/900/1200",
        "https://picsum.photos/seed/perfume5/900/1200",
      ],
      badge: "HOT",
      skinTypes: ["Normal", "Dry", "Oily", "Combination", "Sensitive"],
      rating: 4.9,
      reviewCount: 97,
      isActive: true,
      isFeatured: true,
      createdAt: "2026-03-18T09:20:00.000Z",
    },
    {
      id: 107,
      name: "Silken Repair Hair Elixir",
      brand: "LUMIERE HAIR",
      category: "Hair Care",
      price: 999,
      originalPrice: 1199,
      stock: 57,
      description: "Lightweight hair oil blend for shine, frizz control, and smooth ends.",
      howToUse: "Apply a few drops on damp or dry hair from mid-length to ends.",
      ingredients: "Argan Oil, Camellia Oil, Vitamin F, Silk Proteins",
      images: [
        "https://picsum.photos/seed/hair1/900/1200",
        "https://picsum.photos/seed/hair2/900/1200",
        "https://picsum.photos/seed/hair3/900/1200",
        "https://picsum.photos/seed/hair4/900/1200",
        "https://picsum.photos/seed/hair5/900/1200",
      ],
      badge: "NEW",
      skinTypes: ["Normal", "Dry", "Oily", "Combination"],
      rating: 4.5,
      reviewCount: 112,
      isActive: true,
      isFeatured: false,
      createdAt: "2026-04-04T16:22:00.000Z",
    },
    {
      id: 108,
      name: "Velour Body Souffle",
      brand: "LUMIERE BODY",
      category: "Body Care",
      price: 1099,
      originalPrice: 1299,
      stock: 48,
      description: "Rich body cream that melts into skin for silk-soft hydration.",
      howToUse: "Massage over body after shower while skin is still slightly damp.",
      ingredients: "Cocoa Butter, Almond Oil, Squalane, Vanilla Orchid",
      images: [
        "https://picsum.photos/seed/body1/900/1200",
        "https://picsum.photos/seed/body2/900/1200",
        "https://picsum.photos/seed/body3/900/1200",
        "https://picsum.photos/seed/body4/900/1200",
        "https://picsum.photos/seed/body5/900/1200",
      ],
      badge: "SALE",
      skinTypes: ["Dry", "Normal", "Sensitive"],
      rating: 4.7,
      reviewCount: 154,
      isActive: true,
      isFeatured: false,
      createdAt: "2026-04-11T13:16:00.000Z",
    },
    {
      id: 109,
      name: "The Glow Edit Gift Set",
      brand: "LUMIERE CURATED",
      category: "Gift Sets",
      price: 2499,
      originalPrice: 2999,
      stock: 26,
      description: "A curated ritual set featuring top skincare and makeup icons.",
      howToUse: "Follow enclosed ritual card for your morning and night routine.",
      ingredients: "Multi-product kit featuring active concentrates and nourishing oils",
      images: [
        "https://picsum.photos/seed/gift1/900/1200",
        "https://picsum.photos/seed/gift2/900/1200",
        "https://picsum.photos/seed/gift3/900/1200",
        "https://picsum.photos/seed/gift4/900/1200",
        "https://picsum.photos/seed/gift5/900/1200",
      ],
      badge: "BESTSELLER",
      skinTypes: ["Normal", "Dry", "Oily", "Combination", "Sensitive"],
      rating: 4.8,
      reviewCount: 84,
      isActive: true,
      isFeatured: true,
      createdAt: "2026-04-20T10:00:00.000Z",
    },
    {
      id: 110,
      name: "Luminous Highlighter Balm",
      brand: "LUMIERE COLOR",
      category: "Makeup",
      price: 999,
      originalPrice: 1299,
      stock: 51,
      description: "Cream-balm highlighter that melts into skin for candlelight sheen.",
      howToUse: "Tap onto cheekbones, brow bone, and cupid's bow.",
      ingredients: "Mica Blend, Jojoba Esters, Vitamin E, Plant Wax",
      images: [
        "https://picsum.photos/seed/high1/900/1200",
        "https://picsum.photos/seed/high2/900/1200",
        "https://picsum.photos/seed/high3/900/1200",
        "https://picsum.photos/seed/high4/900/1200",
        "https://picsum.photos/seed/high5/900/1200",
      ],
      badge: "NEW",
      skinTypes: ["Normal", "Dry", "Combination"],
      rating: 4.6,
      reviewCount: 133,
      isActive: true,
      isFeatured: false,
      createdAt: "2026-05-01T09:45:00.000Z",
    },
  ];

  const defaultSettings = {
    siteName: "LUMIERE Beauty",
    tagline: "Reveal Your Natural Radiance",
    logoUrl: "",
    whatsappNumber: "919876543210",
    freeDeliveryMin: 499,
    deliveryCharge: 89,
    announcementEnabled: true,
    announcementText: "✦ Free Delivery on Orders Above ₹499 ✦ Use Code GLOW10 for 10% Off",
    heroHeadline: "Reveal Your Natural Radiance.",
    heroSubheadline: "Luxury formulas crafted with botanicals and modern skin science.",
    heroCta: "Explore Collection",
  };

  const defaultCoupons = [
    { code: "GLOW10", discountPercent: 10, expiry: "2027-01-31", used: 0, limit: 500, active: true },
    { code: "LUMIERE15", discountPercent: 15, expiry: "2026-12-31", used: 0, limit: 200, active: true },
  ];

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

  function escapeHTML(value = "") {
    return value
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function normalizePhone(value = "") {
    return String(value).replace(/\D/g, "");
  }

  function formatPhoneForDisplay(phoneDigits) {
    if (!phoneDigits) return "";
    const local = phoneDigits.length === 12 && phoneDigits.startsWith("91") ? phoneDigits.slice(2) : phoneDigits;
    if (local.length === 10) {
      return `+91 ${local.slice(0, 5)} ${local.slice(5)}`;
    }
    return `+${phoneDigits}`;
  }

  function getProducts() {
    return getJSON(KEYS.products, []);
  }

  function getCart() {
    return getJSON(KEYS.cart, []);
  }

  function getWishlist() {
    return getJSON(KEYS.wishlist, []);
  }

  function getOrders() {
    return getJSON(KEYS.orders, []);
  }

  function getCustomers() {
    return getJSON(KEYS.customers, []);
  }

  function getCoupons() {
    return getJSON(KEYS.coupons, []);
  }

  function getSettings() {
    return { ...defaultSettings, ...getJSON(KEYS.settings, {}) };
  }

  function getCurrentUser() {
    return getJSON(KEYS.currentUser, null);
  }

  function setCurrentUser(user) {
    setJSON(KEYS.currentUser, user);
  }

  function getFirebaseBridge() {
    return window.AppFirebase || null;
  }

  function normalizeAuthProvider(user) {
    const providerId = user?.providerData?.[0]?.providerId || "";
    if (providerId === "google.com") return "google";
    if (!providerId) return "unknown";
    return providerId.replace(".com", "");
  }

  function upsertLocalCustomer(user) {
    if (!user) return;
    const customers = getCustomers();
    const email = String(user.email || "")
      .trim()
      .toLowerCase();
    const index = customers.findIndex((customer) => {
      const customerEmail = String(customer.email || "")
        .trim()
        .toLowerCase();
      return (user.uid && customer.uid === user.uid) || (email && customerEmail === email);
    });

    const base = index > -1 ? customers[index] : {};
    const merged = {
      ...base,
      id: base.id || user.id || uid("cus_"),
      uid: user.uid || base.uid || "",
      name: user.name || base.name || "Customer",
      email: user.email || base.email || "",
      phone: user.phone || base.phone || "",
      address: user.address || base.address || "",
      profilePhoto: user.photo || base.profilePhoto || "",
      provider: user.provider || base.provider || "google",
      authProvider: user.authProvider || base.authProvider || "google",
      joinedAt: base.joinedAt || user.joinedAt || new Date().toISOString(),
    };

    if (index > -1) {
      customers[index] = merged;
    } else {
      customers.unshift(merged);
    }
    setJSON(KEYS.customers, customers);
  }

  function syncFirebaseUserToLocal(firebaseUser) {
    if (!firebaseUser) return null;

    const existing = getCurrentUser();
    const provider = normalizeAuthProvider(firebaseUser);
    const nameFromEmail = (firebaseUser.email || "user").split("@")[0];
    const localUser = {
      id: existing?.id || uid("cus_"),
      uid: firebaseUser.uid,
      name: firebaseUser.displayName || existing?.name || nameFromEmail,
      email: firebaseUser.email || existing?.email || "",
      phone: existing?.phone || firebaseUser.phoneNumber || "",
      address: existing?.address || "",
      skinType: existing?.skinType || "Normal",
      joinedAt: existing?.joinedAt || new Date().toISOString(),
      photo: firebaseUser.photoURL || existing?.photo || "",
      profilePhoto: firebaseUser.photoURL || existing?.profilePhoto || "",
      provider,
      authProvider: provider,
    };

    setCurrentUser(localUser);
    upsertLocalCustomer(localUser);
    return localUser;
  }

  function clearFirebaseSessionUser() {
    const existing = getCurrentUser();
    if (!existing) return false;
    const provider = existing.authProvider || existing.provider || "";
    if (!provider || provider === "guest") return false;
    localStorage.removeItem(KEYS.currentUser);
    return true;
  }

  function initFirebaseAuthBridge() {
    const bridge = getFirebaseBridge();
    if (!bridge || typeof bridge.onAuthStateChanged !== "function") return;
    if (window.__lumiereAuthBridgeBound) return;
    window.__lumiereAuthBridgeBound = true;

    const bootUser = typeof bridge.getCurrentUser === "function" ? bridge.getCurrentUser() : null;
    if (bootUser) {
      syncFirebaseUserToLocal(bootUser);
    }

    bridge.onAuthStateChanged(async (firebaseUser) => {
      const previousUser = getCurrentUser();

      if (!firebaseUser) {
        const cleared = clearFirebaseSessionUser();
        if (cleared && PAGE === "account") {
          window.location.href = "auth.html";
        } else if (cleared && PAGE !== "auth") {
          window.location.reload();
        }
        return;
      }

      const syncedUser = syncFirebaseUserToLocal(firebaseUser);

      try {
        if (typeof bridge.upsertUserProfile === "function") {
          await bridge.upsertUserProfile(firebaseUser);
        }
      } catch (error) {
        console.error("Failed to sync user profile to Firestore:", error);
      }

      if (PAGE === "auth") {
        sessionStorage.setItem("welcomeToast", `Welcome, ${syncedUser?.name || "there"}!`);
        window.location.href = "index.html";
        return;
      }

      const previousUid = previousUser?.uid || "";
      const currentUid = syncedUser?.uid || "";
      if (currentUid && previousUid !== currentUid && PAGE !== "account") {
        window.location.reload();
      }
    });
  }

  function initStorage() {
    if (!localStorage.getItem(KEYS.products)) setJSON(KEYS.products, sampleProducts);
    if (!localStorage.getItem(KEYS.customers)) setJSON(KEYS.customers, []);
    if (!localStorage.getItem(KEYS.cart)) setJSON(KEYS.cart, []);
    if (!localStorage.getItem(KEYS.wishlist)) setJSON(KEYS.wishlist, []);
    if (!localStorage.getItem(KEYS.orders)) setJSON(KEYS.orders, []);
    if (!localStorage.getItem(KEYS.coupons)) setJSON(KEYS.coupons, defaultCoupons);
    if (!localStorage.getItem(KEYS.settings)) setJSON(KEYS.settings, defaultSettings);
    if (!localStorage.getItem(KEYS.announcements)) setJSON(KEYS.announcements, []);
    if (!localStorage.getItem(KEYS.banners)) setJSON(KEYS.banners, []);
    if (!localStorage.getItem(KEYS.messages)) setJSON(KEYS.messages, []);
  }

  function createChrome() {
    const settings = getSettings();
    const user = getCurrentUser();
    const announcementClosed = sessionStorage.getItem("announcementClosed") === "1";
    const siteName = String(settings.siteName || defaultSettings.siteName).trim() || defaultSettings.siteName;
    const tagline = String(settings.tagline || defaultSettings.tagline).trim() || defaultSettings.tagline;
    const logoUrl = String(settings.logoUrl || "").trim();
    const brandShortName = siteName.replace(/\s*Beauty\s*$/i, "").trim() || siteName;
    const logoMarkup = logoUrl
      ? `<img src="${escapeHTML(logoUrl)}" alt="${escapeHTML(siteName)}" class="logo-img" />`
      : `✦ ${escapeHTML(brandShortName)}`;
    const currentFile = window.location.pathname.split("/").pop() || "index.html";
    const nav = [
      { label: "Home", href: "index.html" },
      { label: "Shop", href: "shop.html" },
      { label: "About", href: "about.html" },
      { label: "Contact", href: "contact.html" },
    ];
    const chrome = document.getElementById("chrome");
    if (!chrome) return;

    chrome.innerHTML = `
      <div class="custom-cursor"></div>
      <div class="cursor-ring"></div>
      <div class="announcement ${!settings.announcementEnabled || announcementClosed ? "hidden" : ""}" id="announcementBar">
        <div class="announcement-inner">
          <div class="announcement-track">${escapeHTML(settings.announcementText)}</div>
          <button class="announcement-close" id="closeAnnouncement" aria-label="Close announcement">×</button>
        </div>
      </div>

      <header class="site-header" id="siteHeader">
        <nav class="container navbar">
          <a href="index.html" class="logo nav-track">${logoMarkup}</a>
          <div class="nav-links">
            ${nav
              .map(
                (item) =>
                  `<a class="nav-link nav-track ${currentFile === item.href ? "active" : ""}" href="${item.href}">${item.label}</a>`,
              )
              .join("")}
          </div>
          <div class="nav-actions">
            <button class="icon-btn search-btn nav-track" data-open-search aria-label="Search"><i class="fa-solid fa-magnifying-glass" aria-hidden="true"></i></button>
            <a class="icon-btn wishlist-btn nav-track" href="wishlist.html" aria-label="Wishlist"><i class="fa-regular fa-heart" aria-hidden="true"></i> <span class="badge" id="wishlistBadge">0</span></a>
            <a class="icon-btn nav-track" href="cart.html" aria-label="Cart"><i class="fa-solid fa-bag-shopping" aria-hidden="true"></i> <span class="badge" id="cartBadge">0</span></a>
            <div class="profile-wrapper">
              <button class="icon-btn nav-track" id="profileToggle" aria-label="Profile">${
                user
                  ? `<span class="profile-pill">${escapeHTML((user.name || "U").slice(0, 1).toUpperCase())}</span>`
                  : '<i class="fa-regular fa-user" aria-hidden="true"></i>'
              }</button>
              <div class="profile-menu" id="profileMenu">
                ${
                  user
                    ? `
                      <a href="account.html">My Account</a>
                      <a href="account.html#orders">My Orders</a>
                      <button id="logoutBtn">Logout</button>
                    `
                    : `
                      <a href="auth.html">Login / Signup</a>
                    `
                }
              </div>
            </div>
            <button class="hamburger nav-track" id="menuToggle" aria-label="Open menu">
              <span></span><span></span><span></span>
            </button>
          </div>
        </nav>
      </header>

      <div class="mobile-menu" id="mobileMenu">
        <div class="mobile-links">
          <a href="index.html">Home</a>
          <a href="shop.html">Shop</a>
          <a href="about.html">About</a>
          <a href="contact.html">Contact</a>
        </div>
        <div class="mobile-social">
          <a href="#" aria-label="Instagram">IG</a>
          <a href="#" aria-label="Facebook">FB</a>
          <a href="#" aria-label="YouTube">YT</a>
        </div>
      </div>

      <div class="search-overlay" id="searchOverlay">
        <button class="search-close" id="searchClose" aria-label="Close search">×</button>
        <div class="search-panel">
          <h2 class="section-title align-left">What are you looking for?</h2>
          <input class="search-input-lg" id="globalSearchInput" placeholder="Search skincare, makeup..." />
          <div class="trending">
            <span>Face Serum</span>
            <span>Rose Water</span>
            <span>SPF 50</span>
            <span>Lip Gloss</span>
          </div>
          <div class="search-results">
            <p id="searchResultTitle"></p>
            <div class="search-results-grid" id="globalSearchResults"></div>
          </div>
        </div>
      </div>

      <footer class="footer">
        <div class="container footer-top">
          <div>
            <h4>✦ ${escapeHTML(brandShortName)}</h4>
            <p>${escapeHTML(tagline)}</p>
            <div class="social-row">
              <a href="#" aria-label="Instagram">IG</a>
              <a href="#" aria-label="Facebook">FB</a>
              <a href="#" aria-label="YouTube">YT</a>
              <a href="#" aria-label="Pinterest">PT</a>
            </div>
          </div>
          <div>
            <h4>Quick Links</h4>
            <ul>
              <li><a href="index.html">Home</a></li>
              <li><a href="shop.html">Shop</a></li>
              <li><a href="about.html">About</a></li>
              <li><a href="contact.html">Contact</a></li>
              <li><a href="wishlist.html">Wishlist</a></li>
            </ul>
          </div>
          <div>
            <h4>Customer Care</h4>
            <ul>
              <li>FAQ</li>
              <li>Returns</li>
              <li>Shipping</li>
              <li>Track Order</li>
              <li><a href="cart.html">Cart</a></li>
            </ul>
          </div>
          <div>
            <h4>Join the glow ritual</h4>
            <form class="newsletter" id="newsletterForm">
              <input type="email" id="newsletterEmail" placeholder="Your email" required />
              <button class="shimmer" type="submit">Subscribe</button>
            </form>
            <p class="form-note">No spam. Just glow.</p>
          </div>
        </div>
        <div class="container footer-bottom">
          <p>&copy; ${new Date().getFullYear()} ${escapeHTML(siteName)}. All rights reserved.</p>
          <p>VISA • MASTERCARD • UPI • RAZORPAY</p>
          <p><a href="#">Privacy</a> | <a href="#">Terms</a> | <a href="#">Returns</a></p>
        </div>
      </footer>

      <nav class="bottom-nav">
        <a href="index.html" class="${PAGE === "home" ? "active" : ""}">Home</a>
        <a href="shop.html" class="${PAGE === "shop" ? "active" : ""}">Shop</a>
        <a href="#" data-open-search>Search</a>
        <a href="cart.html" class="${PAGE === "cart" ? "active" : ""}">Cart</a>
        <a href="${user ? "account.html" : "auth.html"}" class="${PAGE === "account" || PAGE === "auth" ? "active" : ""}">Profile</a>
      </nav>
    `;

    const modals = document.getElementById("global-modals");
    if (modals) {
      modals.innerHTML = `
        <div class="quick-modal" id="quickModal">
          <div class="quick-modal-card">
            <div id="quickModalImage"></div>
            <div id="quickModalContent"></div>
          </div>
        </div>
        <div class="toast-wrap" id="toastWrap"></div>
      `;
    }

    const footer = chrome.querySelector(".footer");
    if (footer) {
      document.body.appendChild(footer);
    }
  }

  function applySiteSettings() {
    const settings = getSettings();
    const heroHeadline = String(settings.heroHeadline || defaultSettings.heroHeadline).trim() || defaultSettings.heroHeadline;
    const heroSubheadline = String(settings.heroSubheadline || defaultSettings.heroSubheadline).trim() || defaultSettings.heroSubheadline;
    const heroCta = String(settings.heroCta || defaultSettings.heroCta).trim() || defaultSettings.heroCta;
    const whatsappNumber = normalizePhone(settings.whatsappNumber || defaultSettings.whatsappNumber) || defaultSettings.whatsappNumber;

    const heroHeading = document.querySelector(".hero-copy h1[data-reveal-text]");
    if (heroHeading) {
      const lines = heroHeadline
        .split("|")
        .map((line) => line.trim())
        .filter(Boolean);
      const fallbackLines = lines.length ? lines : [heroHeadline];
      heroHeading.innerHTML = fallbackLines
        .map((line, index) => `<span class="line ${fallbackLines.length > 1 && index === 1 ? "gold" : ""}">${escapeHTML(line)}</span>`)
        .join("");
    }

    const heroSubtitle = document.querySelector(".hero-sub");
    if (heroSubtitle) {
      heroSubtitle.textContent = heroSubheadline;
    }

    const heroButton = document.querySelector(".hero-copy .btn-row .btn-primary");
    if (heroButton) {
      heroButton.textContent = heroCta;
    }

    document.querySelectorAll('a[href^="https://wa.me/"]').forEach((link) => {
      const href = link.getAttribute("href") || "";
      const queryIndex = href.indexOf("?");
      const suffix = queryIndex > -1 ? href.slice(queryIndex) : "";
      link.setAttribute("href", `https://wa.me/${whatsappNumber}${suffix}`);
    });

    const contactPhone = document.querySelector(".contact-grid .contact-card:nth-child(2) p");
    if (contactPhone) {
      contactPhone.textContent = formatPhoneForDisplay(whatsappNumber);
    }
  }

  function announceHiddenState() {
    const bar = document.getElementById("announcementBar");
    if (!bar || bar.classList.contains("hidden")) document.body.classList.add("announcement-hidden");
    else document.body.classList.remove("announcement-hidden");
  }

  function initBaseEvents() {
    announceHiddenState();
    initPageTransitions();

    const header = document.getElementById("siteHeader");
    window.addEventListener("scroll", () => {
      if (!header) return;
      header.classList.toggle("scrolled", window.scrollY > 50);
    });

    const closeAnnouncement = document.getElementById("closeAnnouncement");
    if (closeAnnouncement) {
      closeAnnouncement.addEventListener("click", () => {
        const bar = document.getElementById("announcementBar");
        if (bar) bar.classList.add("hidden");
        sessionStorage.setItem("announcementClosed", "1");
        announceHiddenState();
      });
    }

    const menuToggle = document.getElementById("menuToggle");
    const mobileMenu = document.getElementById("mobileMenu");
    if (menuToggle && mobileMenu) {
      menuToggle.addEventListener("click", () => {
        menuToggle.classList.toggle("open");
        mobileMenu.classList.toggle("open");
      });
      mobileMenu.addEventListener("click", (event) => {
        if (event.target instanceof HTMLElement && event.target.tagName === "A") {
          mobileMenu.classList.remove("open");
          menuToggle.classList.remove("open");
        }
      });
    }

    const profileToggle = document.getElementById("profileToggle");
    const profileWrap = profileToggle?.closest(".profile-wrapper");
    profileToggle?.addEventListener("click", () => {
      profileWrap?.classList.toggle("open");
    });
    document.addEventListener("click", (event) => {
      if (!profileWrap || !(event.target instanceof Node)) return;
      if (!profileWrap.contains(event.target)) profileWrap.classList.remove("open");
    });

    const logoutBtn = document.getElementById("logoutBtn");
    logoutBtn?.addEventListener("click", async () => {
      logoutBtn.disabled = true;
      const bridge = getFirebaseBridge();
      try {
        if (bridge && typeof bridge.signOut === "function") {
          await bridge.signOut();
        }
      } catch (error) {
        console.error("Logout failed:", error);
      } finally {
        localStorage.removeItem(KEYS.currentUser);
        toast("Logged out successfully", "success");
        setTimeout(() => window.location.reload(), 500);
      }
    });

    initSearchOverlay();
    initNewsletterForm();
    initCustomCursor();
    initMagneticButtons();
    initTiltCards();
    initParallax();
    initScrollReveal();
    initCounters();
    initParticles();
    initTextReveal();
    refreshCounts();
  }

  function initNewsletterForm() {
    const form = document.getElementById("newsletterForm");
    form?.addEventListener("submit", (event) => {
      event.preventDefault();
      toast("Thanks for subscribing to the glow ritual!", "success");
      form.reset();
    });
  }

  function refreshCounts() {
    const cartCount = getCart().reduce((total, item) => total + (item.qty || 1), 0);
    const wishlistCount = getWishlist().length;
    const cartBadge = document.getElementById("cartBadge");
    const wishBadge = document.getElementById("wishlistBadge");
    if (cartBadge) cartBadge.textContent = String(cartCount);
    if (wishBadge) wishBadge.textContent = String(wishlistCount);
  }

  function bounceBadge(type) {
    const badge = type === "cart" ? document.getElementById("cartBadge") : document.getElementById("wishlistBadge");
    if (!badge) return;
    badge.classList.remove("bounce");
    requestAnimationFrame(() => badge.classList.add("bounce"));
  }

  function toast(message, kind = "info") {
    const wrap = document.getElementById("toastWrap");
    if (!wrap) return;
    const el = document.createElement("div");
    el.className = `toast ${kind}`;
    el.textContent = message;
    wrap.appendChild(el);
    setTimeout(() => {
      el.remove();
    }, 3000);
  }

  function initCustomCursor() {
    if (window.matchMedia("(max-width: 768px)").matches) {
      document.body.classList.add("no-custom-cursor");
      return;
    }
    document.addEventListener("mousemove", (event) => {
      document.documentElement.style.setProperty("--cx", `${event.clientX}px`);
      document.documentElement.style.setProperty("--cy", `${event.clientY}px`);
    });

    document.addEventListener("mousedown", () => document.body.classList.add("cursor-click"));
    document.addEventListener("mouseup", () => document.body.classList.remove("cursor-click"));

    const hoverSelector = "a,button,input,textarea,select,.nav-track,.pill,.product-card";
    document.addEventListener("mouseover", (event) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      if (target.closest(hoverSelector)) document.body.classList.add("cursor-hover");
    });
    document.addEventListener("mouseout", (event) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const leavingHover = target.closest(hoverSelector);
      const entering = event.relatedTarget instanceof Element ? event.relatedTarget.closest(hoverSelector) : null;
      if (leavingHover && !entering) document.body.classList.remove("cursor-hover");
    });
  }

  function initMagneticButtons() {
    document.querySelectorAll(".magnetic").forEach((button) => {
      if (button.dataset.magneticBound === "1") return;
      button.dataset.magneticBound = "1";
      button.addEventListener("mousemove", (event) => {
        const rect = button.getBoundingClientRect();
        const x = event.clientX - (rect.left + rect.width / 2);
        const y = event.clientY - (rect.top + rect.height / 2);
        button.style.transform = `translate(${x * 0.12}px, ${y * 0.12}px)`;
      });
      button.addEventListener("mouseleave", () => {
        button.style.transform = "";
      });
    });
  }

  function initTiltCards(scope = document) {
    scope.querySelectorAll(".product-card,.category-card,.tilt-card,.testimonial-card,.stat-card,.team-card").forEach((card) => {
      if (card.dataset.tiltBound === "1") return;
      card.dataset.tiltBound = "1";
      card.addEventListener("mousemove", (event) => {
        const rect = card.getBoundingClientRect();
        const px = (event.clientX - rect.left) / rect.width;
        const py = (event.clientY - rect.top) / rect.height;
        const rotY = (px - 0.5) * 24;
        const rotX = (0.5 - py) * 16;
        card.style.transform = `perspective(1000px) rotateX(${rotX}deg) rotateY(${rotY}deg)`;
        card.style.setProperty("--mx", `${px * 100}%`);
        card.style.setProperty("--my", `${py * 100}%`);
      });
      card.addEventListener("mouseleave", () => {
        card.style.transform = "";
      });
    });
  }

  function initParallax() {
    const hero = document.querySelector("[data-parallax-root]");
    if (!hero) return;
    hero.addEventListener("mousemove", (event) => {
      const rect = hero.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      hero.querySelectorAll("[data-parallax-layer]").forEach((layer) => {
        const depth = Number(layer.getAttribute("data-parallax-layer"));
        layer.style.transform = `translate3d(${x * depth * 1.2}px, ${y * depth * 1.2}px,0)`;
      });
    });
    hero.addEventListener("mouseleave", () => {
      hero.querySelectorAll("[data-parallax-layer]").forEach((layer) => {
        layer.style.transform = "";
      });
    });
  }

  function initScrollReveal() {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          [...entry.target.children].forEach((child, index) => {
            child.style.transitionDelay = `${index * 80}ms`;
          });
        });
      },
      { threshold: 0.2 },
    );
    document.querySelectorAll(".scroll-reveal").forEach((el) => observer.observe(el));
  }

  function initCounters() {
    const counters = document.querySelectorAll("[data-target]");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting || entry.target.dataset.counted === "1") return;
          entry.target.dataset.counted = "1";
          animateCount(entry.target, Number(entry.target.getAttribute("data-target") || 0));
        });
      },
      { threshold: 0.4 },
    );
    counters.forEach((counter) => observer.observe(counter));
  }

  function animateCount(element, target) {
    const start = performance.now();
    const duration = 2000;
    const tick = (time) => {
      const progress = Math.min((time - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      element.textContent = `${Math.floor(target * eased).toLocaleString("en-IN")}${target === 100 ? "%" : "+"}`;
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }

  function initParticles() {
    document.querySelectorAll("[data-particles]").forEach((container) => {
      if (container.childElementCount) return;
      const total = 24;
      for (let i = 0; i < total; i += 1) {
        const dot = document.createElement("span");
        dot.style.left = `${Math.random() * 100}%`;
        dot.style.top = `${Math.random() * 100}%`;
        dot.style.opacity = `${0.15 + Math.random() * 0.25}`;
        dot.style.width = `${1 + Math.random() * 2}px`;
        dot.style.height = dot.style.width;
        dot.style.animationDuration = `${6 + Math.random() * 8}s`;
        dot.style.animationDelay = `${Math.random() * 4}s`;
        container.appendChild(dot);
      }
    });
  }

  function initTextReveal() {
    document.querySelectorAll("[data-reveal-text]").forEach((heading) => {
      let lines = heading.querySelectorAll(".line");
      if (!lines.length) {
        const text = heading.textContent || "";
        heading.innerHTML = `<span class="line">${escapeHTML(text)}</span>`;
        lines = heading.querySelectorAll(".line");
      }
      lines.forEach((line, lineIndex) => {
        const words = line.textContent?.trim().split(/\s+/) || [];
        line.innerHTML = words
          .map((word, index) => `<span class="delay-${(lineIndex + index) % 20}">${escapeHTML(word)}&nbsp;</span>`)
          .join("");
      });
    });
  }

  function initSearchOverlay() {
    const overlay = document.getElementById("searchOverlay");
    const openers = document.querySelectorAll("[data-open-search]");
    const close = document.getElementById("searchClose");
    const input = document.getElementById("globalSearchInput");
    const title = document.getElementById("searchResultTitle");
    const grid = document.getElementById("globalSearchResults");
    if (!overlay || !input || !grid || !title) return;

    const renderResults = (term) => {
      const products = getProducts().filter((item) => item.isActive);
      if (!term.trim()) {
        title.textContent = "";
        grid.innerHTML = "";
        return;
      }
      const results = products.filter((item) => `${item.name} ${item.category} ${item.brand}`.toLowerCase().includes(term.toLowerCase())).slice(0, 8);
      title.textContent = `${results.length} results for "${term}"`;
      if (!results.length) {
        grid.innerHTML = `<p>:( Try different keywords</p>`;
      } else {
        grid.innerHTML = results
          .map(
            (product) => `
              <a class="mini-card" href="product.html?id=${product.id}">
                <img src="${product.images[0]}" alt="${escapeHTML(product.name)}" />
                <p>${escapeHTML(product.name)}<br/><strong>${money(product.price)}</strong></p>
              </a>
            `,
          )
          .join("");
      }
    };

    openers.forEach((button) =>
      button.addEventListener("click", (event) => {
        event.preventDefault();
        overlay.classList.add("open");
        setTimeout(() => input.focus(), 50);
      }),
    );
    close?.addEventListener("click", () => overlay.classList.remove("open"));
    overlay.addEventListener("click", (event) => {
      if (event.target === overlay) overlay.classList.remove("open");
    });
    input.addEventListener("input", () => renderResults(input.value));
  }

  function initPageTransitions() {
    const page = document.querySelector("main.page");
    if (!page) return;
    const direction = sessionStorage.getItem("navDirection") || "forward";
    if (direction === "forward") page.classList.add("page-enter");
    requestAnimationFrame(() => page.classList.remove("page-enter"));

    document.addEventListener("click", (event) => {
      if (!(event.target instanceof HTMLElement)) return;
      const anchor = event.target.closest("a");
      if (!anchor) return;
      const href = anchor.getAttribute("href");
      if (!href || href.startsWith("#") || href.startsWith("http") || anchor.target === "_blank") return;
      event.preventDefault();
      sessionStorage.setItem("navDirection", "forward");
      page.classList.add("page-exit");
      setTimeout(() => {
        window.location.href = href;
      }, 230);
    });
  }

  function productCard(product) {
    const wishlist = getWishlist();
    const isInWishlist = wishlist.includes(product.id);
    const discount = product.originalPrice > product.price ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100) : 0;

    return `
      <article class="product-card tilt-card" data-product-id="${product.id}">
        <div class="p-image">
          <img src="${product.images[0]}" alt="${escapeHTML(product.name)}" />
          ${product.badge ? `<span class="p-badge">${escapeHTML(product.badge)}</span>` : ""}
          <button class="p-wish ${isInWishlist ? "active" : ""}" data-wishlist-toggle="${product.id}" aria-label="Wishlist">${
            isInWishlist ? '<i class="fa-solid fa-heart" aria-hidden="true"></i>' : '<i class="fa-regular fa-heart" aria-hidden="true"></i>'
          }</button>
          <button class="quick-view" data-quick-view="${product.id}">Quick View</button>
        </div>
        <div class="p-info">
          <p class="p-brand">${escapeHTML(product.brand)}</p>
          <h3 class="p-name">${escapeHTML(product.name)}</h3>
          <p class="p-rating"><span class="stars">★★★★★</span> (${product.reviewCount})</p>
          <div class="p-price">
            <span class="now">${money(product.price)}</span>
            ${product.originalPrice > product.price ? `<span class="old">${money(product.originalPrice)}</span>` : ""}
            ${discount ? `<span class="off">${discount}% OFF</span>` : ""}
          </div>
          <button class="p-add shimmer" data-add-cart="${product.id}">+ Add to Cart</button>
        </div>
      </article>
    `;
  }

  function bindProductCardEvents(scope = document) {
    scope.querySelectorAll("[data-add-cart]").forEach((button) => {
      if (button.dataset.bound) return;
      button.dataset.bound = "1";
      button.addEventListener("click", () => {
        addToCart(Number(button.getAttribute("data-add-cart")));
        button.textContent = "✓ Added!";
        setTimeout(() => {
          button.textContent = "+ Add to Cart";
        }, 1000);
      });
    });

    scope.querySelectorAll("[data-wishlist-toggle]").forEach((button) => {
      if (button.dataset.bound) return;
      button.dataset.bound = "1";
      button.addEventListener("click", () => {
        toggleWishlist(Number(button.getAttribute("data-wishlist-toggle")));
      });
    });

    scope.querySelectorAll("[data-quick-view]").forEach((button) => {
      if (button.dataset.bound) return;
      button.dataset.bound = "1";
      button.addEventListener("click", () => {
        openQuickView(Number(button.getAttribute("data-quick-view")));
      });
    });
  }

  function addToCart(productId, qty = 1, variant = "Default") {
    const products = getProducts();
    const product = products.find((item) => item.id === productId);
    if (!product) return;
    const cart = getCart();
    const found = cart.find((item) => item.productId === productId && item.variant === variant);
    if (found) found.qty += qty;
    else cart.push({ productId, qty, variant, price: product.price, name: product.name });
    setJSON(KEYS.cart, cart);
    bounceBadge("cart");
    refreshCounts();
    toast(`${product.name} added to cart`, "success");
  }

  function toggleWishlist(productId) {
    const wishlist = getWishlist();
    const index = wishlist.indexOf(productId);
    const active = index === -1;
    if (active) wishlist.push(productId);
    else wishlist.splice(index, 1);
    setJSON(KEYS.wishlist, wishlist);
    refreshCounts();
    bounceBadge("wishlist");
    document.querySelectorAll(`[data-wishlist-toggle="${productId}"]`).forEach((button) => {
      button.classList.toggle("active", active);
      button.innerHTML = active ? '<i class="fa-solid fa-heart" aria-hidden="true"></i>' : '<i class="fa-regular fa-heart" aria-hidden="true"></i>';
    });
    toast(active ? "Added to wishlist" : "Removed from wishlist", active ? "success" : "info");
  }

  function openQuickView(productId) {
    const product = getProducts().find((item) => item.id === productId);
    if (!product) return;
    const modal = document.getElementById("quickModal");
    const image = document.getElementById("quickModalImage");
    const content = document.getElementById("quickModalContent");
    if (!modal || !image || !content) return;

    image.innerHTML = `<img src="${product.images[0]}" alt="${escapeHTML(product.name)}" />`;
    content.innerHTML = `
      <p class="p-brand">${escapeHTML(product.brand)}</p>
      <h3 class="product-title">${escapeHTML(product.name)}</h3>
      <p>${escapeHTML(product.description)}</p>
      <p class="top-gap-sm"><strong>${money(product.price)}</strong></p>
      <div class="btn-row top-gap-sm">
        <a class="btn btn-secondary magnetic" href="product.html?id=${product.id}">View Details</a>
        <button class="btn btn-primary shimmer magnetic" id="quickAddCart">Add to Cart</button>
      </div>
    `;
    modal.classList.add("open");
    content.querySelector("#quickAddCart")?.addEventListener("click", () => {
      addToCart(product.id);
      modal.classList.remove("open");
    });
    initMagneticButtons();
  }

  function initQuickModalClose() {
    const modal = document.getElementById("quickModal");
    if (!modal) return;
    modal.addEventListener("click", (event) => {
      if (event.target === modal) modal.classList.remove("open");
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") modal.classList.remove("open");
    });
  }

  function renderHome() {
    const categories = [
      ["Skincare", "120+ products", "https://picsum.photos/seed/cat1/900/1200"],
      ["Makeup", "95+ products", "https://picsum.photos/seed/cat2/900/1200"],
      ["Fragrance", "45+ products", "https://picsum.photos/seed/cat3/900/1200"],
      ["Hair Care", "70+ products", "https://picsum.photos/seed/cat4/900/1200"],
      ["Body Care", "64+ products", "https://picsum.photos/seed/cat5/900/1200"],
      ["Gift Sets", "30+ products", "https://picsum.photos/seed/cat6/900/1200"],
    ];
    const categoryGrid = document.getElementById("homeCategories");
    if (categoryGrid) {
      categoryGrid.innerHTML = categories
        .map(
          ([name, count, img]) => `
            <a class="category-card tilt-card" href="shop.html?category=${encodeURIComponent(name)}">
              <img src="${img}" alt="${escapeHTML(name)}" />
              <div class="category-content">
                <h3 class="category-name">${escapeHTML(name)}</h3>
                <p class="category-count">${escapeHTML(count)}</p>
              </div>
            </a>
          `,
        )
        .join("");
    }

    const products = getProducts().filter((item) => item.isActive);
    const featured = products.filter((item) => item.isFeatured).slice(0, 4);
    const newest = [...products].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)).slice(0, 4);
    const featuredWrap = document.getElementById("featuredProducts");
    const newWrap = document.getElementById("newArrivalProducts");
    if (featuredWrap) featuredWrap.innerHTML = featured.map(productCard).join("");
    if (newWrap) newWrap.innerHTML = newest.map(productCard).join("");
    bindProductCardEvents();

    const ingredients = [
      ["🌹", "Rose Water", "Calms redness and restores soft hydration."],
      ["🍵", "Green Tea", "Rich in antioxidants for daily skin defense."],
      ["🥥", "Coconut Lipids", "Boosts moisture barrier and suppleness."],
      ["🌿", "Cica", "Soothes irritation and supports healing."],
      ["🍊", "Vitamin C", "Brightens tone and improves clarity."],
      ["💧", "Hyaluronic Acid", "Locks in water for plumper skin."],
    ];
    const ingredientGrid = document.getElementById("ingredientGrid");
    if (ingredientGrid) {
      ingredientGrid.innerHTML = ingredients
        .map(
          (item) => `
            <article class="ingredient-card tilt-card">
              <div class="ingredient-icon">${item[0]}</div>
              <h3>${item[1]}</h3>
              <p>${item[2]}</p>
            </article>
          `,
        )
        .join("");
    }

    const testimonials = [
      ["Ananya Rao", "AR", "My skin has never looked this radiant. Worth every rupee."],
      ["Priya Mehta", "PM", "The serum texture is luxe and results are visible in days."],
      ["Nisha Kapoor", "NK", "Elegant packaging and formulas that really perform."],
      ["Sonal Jain", "SJ", "No breakouts, just glow. Reordered already."],
      ["Mahi Verma", "MV", "Best purchase of the season. Highlighter is stunning."],
      ["Rhea Patel", "RP", "Fast delivery and premium quality across every product."],
    ];
    const track = document.getElementById("testimonialTrack");
    const dots = document.getElementById("testimonialDots");
    if (track && dots) {
      track.innerHTML = testimonials
        .map(
          (item) => `
            <article class="testimonial-card tilt-card">
              <span class="quote-mark">”</span>
              <p class="testimonial-text">${escapeHTML(item[2])}</p>
              <p class="p-rating"><span class="stars">★★★★★</span></p>
              <div class="t-user">
                <span class="avatar">${escapeHTML(item[1])}</span>
                <div>
                  <strong>${escapeHTML(item[0])}</strong>
                  <p>Verified Buyer</p>
                </div>
              </div>
            </article>
          `,
        )
        .join("");
      const pages = Math.ceil(testimonials.length / (window.innerWidth < 768 ? 1 : 3));
      dots.innerHTML = Array.from({ length: pages }, (_, index) => `<button class="slider-dot ${index === 0 ? "active" : ""}" data-dot="${index}"></button>`).join(
        "",
      );
      let current = 0;
      const go = (index) => {
        current = index;
        const width = window.innerWidth < 768 ? track.clientWidth : track.clientWidth / 3;
        track.style.transform = `translateX(${-width * current}px)`;
        dots.querySelectorAll(".slider-dot").forEach((dot, idx) => dot.classList.toggle("active", idx === current));
      };
      dots.querySelectorAll(".slider-dot").forEach((dot) => {
        dot.addEventListener("click", () => go(Number(dot.getAttribute("data-dot"))));
      });
      setInterval(() => go((current + 1) % pages), 5000);
    }

    const lookBook = document.getElementById("lookBookGrid");
    if (lookBook) {
      lookBook.innerHTML = Array.from({ length: 6 }, (_, index) => {
        return `<a class="look-item" href="#"><img src="https://picsum.photos/seed/look${index + 1}/600/600" alt="Lookbook ${index + 1}" /></a>`;
      }).join("");
    }

    initMagneticButtons();
    initTiltCards();
  }

  function renderShop() {
    const products = getProducts().filter((item) => item.isActive);
    const categoryWrap = document.getElementById("categoryChecks");
    const skinWrap = document.getElementById("skinTypePills");
    const searchInput = document.getElementById("shopSearch");
    const minInput = document.getElementById("priceMin");
    const maxInput = document.getElementById("priceMax");
    const ratingInputs = document.querySelectorAll('input[name="rating"]');
    const sortSelect = document.getElementById("shopSort");
    const viewGrid = document.getElementById("gridViewBtn");
    const viewList = document.getElementById("listViewBtn");
    const loadMoreButton = document.getElementById("loadMoreShop");
    const grid = document.getElementById("shopProducts");
    const priceLabel = document.getElementById("priceRangeLabel");
    const activePills = document.getElementById("activeFilterPills");
    const countLabel = document.getElementById("shopCountLabel");

    if (!grid) return;

    const params = new URLSearchParams(window.location.search);
    const state = {
      search: "",
      categories: new Set(params.get("category") ? [params.get("category")] : []),
      min: Number(minInput?.value || 299),
      max: Number(maxInput?.value || 2999),
      rating: 0,
      skins: new Set(),
      sort: params.get("sort") || "featured",
      list: false,
      limit: 8,
    };
    if (sortSelect) sortSelect.value = state.sort;

    if (categoryWrap) {
      categoryWrap.innerHTML = CATEGORIES.map((category) => {
        const count = products.filter((product) => product.category === category).length;
        const checked = state.categories.has(category) ? "checked" : "";
        return `<label class="check-item"><input type="checkbox" value="${category}" ${checked} /> ${category} <span>(${count})</span></label>`;
      }).join("");
    }

    if (skinWrap) {
      skinWrap.innerHTML = SKIN_TYPES.map((skin) => `<button class="pill" data-skin="${skin}">${skin}</button>`).join("");
    }

    const applyFilters = () => {
      if (!priceLabel) return;
      priceLabel.textContent = `₹${state.min} — ₹${state.max}`;
      let filtered = products.filter((product) => {
        const q = `${product.name} ${product.brand} ${product.category}`.toLowerCase();
        if (state.search && !q.includes(state.search.toLowerCase())) return false;
        if (state.categories.size && !state.categories.has(product.category)) return false;
        if (product.price < state.min || product.price > state.max) return false;
        if (product.rating < state.rating) return false;
        if (state.skins.size && !product.skinTypes.some((skin) => state.skins.has(skin))) return false;
        return true;
      });

      switch (state.sort) {
        case "priceAsc":
          filtered = filtered.sort((a, b) => a.price - b.price);
          break;
        case "priceDesc":
          filtered = filtered.sort((a, b) => b.price - a.price);
          break;
        case "newest":
          filtered = filtered.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
          break;
        case "rating":
          filtered = filtered.sort((a, b) => b.rating - a.rating);
          break;
        case "reviews":
          filtered = filtered.sort((a, b) => b.reviewCount - a.reviewCount);
          break;
        default:
          filtered = filtered.sort((a, b) => Number(b.isFeatured) - Number(a.isFeatured));
      }

      const visible = filtered.slice(0, state.limit);
      grid.innerHTML = visible.map(productCard).join("");
      grid.classList.toggle("product-list-view", state.list);
      countLabel.textContent = `Showing ${filtered.length} products`;
      loadMoreButton.style.display = state.limit >= filtered.length ? "none" : "inline-flex";

      activePills.innerHTML = [
        ...state.categories,
        ...state.skins,
        state.search ? `Search: ${state.search}` : "",
        state.rating ? `${state.rating}★+` : "",
      ]
        .filter(Boolean)
        .map((pill) => `<button class="pill" data-remove-filter="${escapeHTML(pill)}">${escapeHTML(pill)} ×</button>`)
        .join("");

      bindProductCardEvents();
      initTiltCards(grid);
      initMagneticButtons();
    };

    searchInput?.addEventListener("input", () => {
      state.search = searchInput.value.trim();
      state.limit = 8;
      applyFilters();
    });
    categoryWrap?.addEventListener("change", (event) => {
      const target = event.target;
      if (!(target instanceof HTMLInputElement)) return;
      if (target.checked) state.categories.add(target.value);
      else state.categories.delete(target.value);
      state.limit = 8;
      applyFilters();
    });

    const syncPrice = () => {
      const min = Number(minInput?.value || 299);
      const max = Number(maxInput?.value || 2999);
      state.min = Math.min(min, max);
      state.max = Math.max(min, max);
      applyFilters();
    };
    minInput?.addEventListener("input", syncPrice);
    maxInput?.addEventListener("input", syncPrice);

    ratingInputs.forEach((radio) =>
      radio.addEventListener("change", () => {
        state.rating = Number(radio.value);
        applyFilters();
      }),
    );
    skinWrap?.addEventListener("click", (event) => {
      const target = event.target;
      if (!(target instanceof HTMLElement) || !target.matches("[data-skin]")) return;
      const skin = target.getAttribute("data-skin");
      if (!skin) return;
      if (state.skins.has(skin)) state.skins.delete(skin);
      else state.skins.add(skin);
      target.classList.toggle("active");
      applyFilters();
    });
    sortSelect?.addEventListener("change", () => {
      state.sort = sortSelect.value;
      applyFilters();
    });
    viewGrid?.addEventListener("click", () => {
      state.list = false;
      viewGrid.classList.add("active");
      viewList?.classList.remove("active");
      applyFilters();
    });
    viewList?.addEventListener("click", () => {
      state.list = true;
      viewList.classList.add("active");
      viewGrid?.classList.remove("active");
      applyFilters();
    });
    loadMoreButton?.addEventListener("click", () => {
      state.limit += 8;
      applyFilters();
    });
    activePills?.addEventListener("click", (event) => {
      const target = event.target;
      if (!(target instanceof HTMLElement) || !target.matches("[data-remove-filter]")) return;
      const text = target.getAttribute("data-remove-filter") || "";
      if (text.startsWith("Search:")) {
        state.search = "";
        if (searchInput) searchInput.value = "";
      } else if (text.endsWith("★+")) {
        state.rating = 0;
        const first = document.querySelector('input[name="rating"][value="0"]');
        if (first instanceof HTMLInputElement) first.checked = true;
      } else if (state.categories.has(text)) {
        state.categories.delete(text);
        categoryWrap?.querySelectorAll("input").forEach((input) => {
          if (input instanceof HTMLInputElement && input.value === text) input.checked = false;
        });
      } else if (state.skins.has(text)) {
        state.skins.delete(text);
        skinWrap?.querySelectorAll("[data-skin]").forEach((pill) => {
          if (pill.textContent === text) pill.classList.remove("active");
        });
      }
      applyFilters();
    });

    applyFilters();
  }

  function renderProductDetail() {
    const wrap = document.getElementById("productDetail");
    if (!wrap) return;
    const params = new URLSearchParams(window.location.search);
    const productId = Number(params.get("id"));
    const allProducts = getProducts().filter((item) => item.isActive);
    const product = allProducts.find((item) => item.id === productId) || allProducts[0];
    if (!product) return;

    const shades = ["Rose Gold", "Nude Glow", "Champagne", "Berry Veil"];
    const sizes = [
      { label: "30ml", price: product.price - 200 },
      { label: "50ml", price: product.price },
      { label: "100ml", price: product.price + 500 },
    ];

    wrap.innerHTML = `
      <div>
        <div class="gallery-main" id="galleryMain">
          <img id="mainProductImage" src="${product.images[0]}" alt="${escapeHTML(product.name)}" />
          <div class="zoom-box" id="zoomBox"></div>
        </div>
        <div class="thumb-row" id="thumbRow">
          ${product.images
            .map(
              (image, index) => `
                <button class="thumb ${index === 0 ? "active" : ""}" data-thumb="${index}">
                  <img src="${image}" alt="${escapeHTML(product.name)} thumb ${index + 1}" />
                </button>
              `,
            )
            .join("")}
        </div>
      </div>
      <div>
        <p class="breadcrumb"><a href="index.html">Home</a> > <a href="shop.html">Shop</a> > ${escapeHTML(product.category)}</p>
        <p class="pd-brand">${escapeHTML(product.brand)}</p>
        <h1 class="product-title">${escapeHTML(product.name)}</h1>
        <p class="p-rating"><span class="stars">★★★★★</span> (${product.reviewCount} reviews) • <a href="#reviewsSection">Read reviews</a></p>
        <div class="p-price">
          <span class="price-lg" id="detailPrice">${money(product.price)}</span>
          ${product.originalPrice > product.price ? `<span class="price-old">${money(product.originalPrice)}</span>` : ""}
          ${product.originalPrice > product.price ? `<span class="save-pill">Save ${money(product.originalPrice - product.price)}</span>` : ""}
        </div>
        <p>${product.stock > 5 ? "✓ In Stock" : "⚠ Only a few left"}</p>
        <div class="divider"></div>
        <p><strong>Shade:</strong> <span id="shadeValue">${shades[0]}</span></p>
        <div class="variant-row" id="shadeOptions">
          ${shades
            .map(
              (shade, index) => `
                <button class="selector-btn ${index === 0 ? "active" : ""}" data-shade="${shade}">
                  <span class="swatch swatch-${index}"></span>${shade}
                </button>
              `,
            )
            .join("")}
        </div>
        <p class="top-gap-sm"><strong>Size:</strong></p>
        <div class="size-row" id="sizeOptions">
          ${sizes
            .map(
              (size, index) => `
                <button class="selector-btn ${index === 1 ? "active" : ""}" data-size="${size.label}" data-price="${size.price}">${size.label}</button>
              `,
            )
            .join("")}
        </div>
        <div class="top-gap-sm">
          <div class="qty-step">
            <button id="qtyMinus">−</button>
            <input id="qtyValue" value="1" readonly />
            <button id="qtyPlus">+</button>
          </div>
        </div>
        <div class="top-gap-sm">
          <button class="btn btn-primary shimmer magnetic full-btn" id="detailAddCart">Add to Cart</button>
        </div>
        <div class="top-gap-sm">
          <button class="btn btn-secondary magnetic full-btn" id="detailWish">Add to Wishlist</button>
        </div>
        <div class="top-gap-sm">
          <button class="pill" id="shareProduct">Share Product</button>
        </div>
        <div class="highlights top-gap-sm">
          <p>🌿 Natural Ingredients</p>
          <p>✓ Dermatologist Tested</p>
          <p>🐰 Cruelty Free</p>
          <p>♻️ Eco Packaging</p>
        </div>
        <div class="accordion">
          <article class="acc-item open">
            <div class="acc-head">Description <i>⌄</i></div>
            <div class="acc-body"><p>${escapeHTML(product.description)}</p></div>
          </article>
          <article class="acc-item">
            <div class="acc-head">How to Use <i>⌄</i></div>
            <div class="acc-body"><p>${escapeHTML(product.howToUse)}</p></div>
          </article>
          <article class="acc-item">
            <div class="acc-head">Ingredients <i>⌄</i></div>
            <div class="acc-body"><p>${escapeHTML(product.ingredients)}</p></div>
          </article>
          <article class="acc-item">
            <div class="acc-head">Delivery & Returns <i>⌄</i></div>
            <div class="acc-body"><p>Free delivery above ₹499. Easy 7-day returns on unused products.</p></div>
          </article>
        </div>
      </div>
    `;

    const reviewSummary = document.getElementById("reviewSummary");
    const reviewList = document.getElementById("reviewList");
    const moreReviewsBtn = document.getElementById("loadMoreReviews");
    if (reviewSummary) {
      reviewSummary.innerHTML = `
        <div class="cart-summary">
          <p class="price-lg">4.8</p>
          <p class="p-rating"><span class="stars">★★★★★</span> Based on ${product.reviewCount} reviews</p>
          <p>5★ ██████████ 72%</p>
          <p>4★ ███████ 19%</p>
          <p>3★ ███ 6%</p>
          <p>2★ █ 2%</p>
          <p>1★ ▏1%</p>
        </div>
      `;
    }

    const reviews = [
      ["Aditi", "May 1, 2026", "This is now my holy-grail. My skin looks clear and bright."],
      ["Sana", "April 20, 2026", "Beautiful texture and no irritation on sensitive skin."],
      ["Mrunal", "April 10, 2026", "Packaging is premium and product quality is excellent."],
      ["Kritika", "March 28, 2026", "Works really well under makeup and lasts all day."],
      ["Isha", "March 12, 2026", "Worth the price. Repurchasing for sure."],
      ["Ritu", "February 25, 2026", "Fast delivery and lovely finish on skin."],
    ];
    let reviewLimit = 3;
    const drawReviews = () => {
      if (!reviewList) return;
      reviewList.innerHTML = reviews
        .slice(0, reviewLimit)
        .map(
          (item) => `
            <article class="testimonial-card top-gap-sm">
              <div class="t-user">
                <span class="avatar">${item[0].slice(0, 2).toUpperCase()}</span>
                <div><strong>${item[0]}</strong><p>${item[1]}</p></div>
              </div>
              <p class="p-rating"><span class="stars">★★★★★</span></p>
              <p>${item[2]}</p>
            </article>
          `,
        )
        .join("");
      if (moreReviewsBtn) moreReviewsBtn.style.display = reviewLimit >= reviews.length ? "none" : "inline-flex";
    };
    moreReviewsBtn?.addEventListener("click", () => {
      reviewLimit += 3;
      drawReviews();
    });
    drawReviews();

    const relatedWrap = document.getElementById("relatedProducts");
    if (relatedWrap) {
      relatedWrap.innerHTML = allProducts
        .filter((item) => item.category === product.category && item.id !== product.id)
        .slice(0, 4)
        .map(productCard)
        .join("");
      bindProductCardEvents();
    }

    let selectedShade = shades[0];
    let selectedSize = sizes[1];
    let qty = 1;
    const qtyValue = document.getElementById("qtyValue");
    const priceEl = document.getElementById("detailPrice");
    const shadeValue = document.getElementById("shadeValue");
    const addCartBtn = document.getElementById("detailAddCart");
    const wishBtn = document.getElementById("detailWish");

    document.getElementById("qtyMinus")?.addEventListener("click", () => {
      qty = Math.max(1, qty - 1);
      if (qtyValue) qtyValue.value = String(qty);
    });
    document.getElementById("qtyPlus")?.addEventListener("click", () => {
      qty += 1;
      if (qtyValue) qtyValue.value = String(qty);
    });

    wrap.querySelectorAll("[data-size]").forEach((button) => {
      button.addEventListener("click", () => {
        wrap.querySelectorAll("[data-size]").forEach((node) => node.classList.remove("active"));
        button.classList.add("active");
        selectedSize = { label: button.getAttribute("data-size") || "", price: Number(button.getAttribute("data-price")) };
        if (priceEl) priceEl.textContent = money(selectedSize.price);
      });
    });

    wrap.querySelectorAll("[data-shade]").forEach((button) => {
      button.addEventListener("click", () => {
        wrap.querySelectorAll("[data-shade]").forEach((node) => node.classList.remove("active"));
        button.classList.add("active");
        selectedShade = button.getAttribute("data-shade") || shades[0];
        if (shadeValue) shadeValue.textContent = selectedShade;
      });
    });

    addCartBtn?.addEventListener("click", () => {
      addToCart(product.id, qty, `Shade: ${selectedShade} | ${selectedSize.label}`);
      addCartBtn.textContent = "✓ Added to Cart";
      flyToCart(document.getElementById("mainProductImage"));
      setTimeout(() => (addCartBtn.textContent = "Add to Cart"), 1200);
    });

    wishBtn?.addEventListener("click", () => {
      toggleWishlist(product.id);
      wishBtn.textContent = getWishlist().includes(product.id) ? "♥ In Wishlist" : "Add to Wishlist";
    });

    document.getElementById("shareProduct")?.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(window.location.href);
        toast("Link copied ✓", "success");
      } catch (error) {
        toast("Unable to copy link", "error");
      }
    });

    wrap.querySelectorAll(".acc-head").forEach((header) => {
      header.addEventListener("click", () => {
        header.parentElement?.classList.toggle("open");
      });
    });

    const mainImage = document.getElementById("mainProductImage");
    const zoomBox = document.getElementById("zoomBox");
    const galleryMain = document.getElementById("galleryMain");
    const thumbs = document.querySelectorAll("[data-thumb]");
    thumbs.forEach((thumb) => {
      thumb.addEventListener("click", () => {
        const index = Number(thumb.getAttribute("data-thumb"));
        if (!mainImage) return;
        mainImage.src = product.images[index];
        thumbs.forEach((node) => node.classList.remove("active"));
        thumb.classList.add("active");
      });
    });

    galleryMain?.addEventListener("mousemove", (event) => {
      if (!mainImage || !zoomBox) return;
      const rect = galleryMain.getBoundingClientRect();
      const x = ((event.clientX - rect.left) / rect.width) * 100;
      const y = ((event.clientY - rect.top) / rect.height) * 100;
      zoomBox.style.backgroundImage = `url(${mainImage.src})`;
      zoomBox.style.backgroundPosition = `${x}% ${y}%`;
    });
  }

  function flyToCart(image) {
    if (!(image instanceof HTMLElement)) return;
    const cartIcon = document.querySelector('a[href="cart.html"]');
    if (!(cartIcon instanceof HTMLElement)) return;
    const clone = image.cloneNode(true);
    const imageRect = image.getBoundingClientRect();
    const cartRect = cartIcon.getBoundingClientRect();
    clone.style.position = "fixed";
    clone.style.left = `${imageRect.left}px`;
    clone.style.top = `${imageRect.top}px`;
    clone.style.width = `${imageRect.width}px`;
    clone.style.height = `${imageRect.height}px`;
    clone.style.borderRadius = "16px";
    clone.style.pointerEvents = "none";
    clone.style.zIndex = "2000";
    clone.style.transition = "all 0.8s cubic-bezier(.2,.8,.2,1)";
    document.body.appendChild(clone);
    requestAnimationFrame(() => {
      clone.style.left = `${cartRect.left}px`;
      clone.style.top = `${cartRect.top}px`;
      clone.style.width = "28px";
      clone.style.height = "28px";
      clone.style.opacity = "0.2";
    });
    setTimeout(() => clone.remove(), 820);
  }

  function renderCart() {
    const wrap = document.getElementById("cartContentWrap");
    const count = document.getElementById("cartPageCount");
    if (!wrap || !count) return;
    const settings = getSettings();
    const products = getProducts();
    const coupons = getCoupons();

    let activeCoupon = null;

    const render = () => {
      const cart = getCart();
      const items = cart.map((item) => {
        const product = products.find((productItem) => productItem.id === item.productId);
        return {
          ...item,
          product,
          lineTotal: item.qty * (item.price || product?.price || 0),
        };
      });
      const subtotal = items.reduce((sum, item) => sum + item.lineTotal, 0);
      const shipping = subtotal >= settings.freeDeliveryMin ? 0 : subtotal ? settings.deliveryCharge : 0;
      const discount = activeCoupon ? Math.round((subtotal * activeCoupon.discountPercent) / 100) : 0;
      const total = Math.max(0, subtotal + shipping - discount);

      count.textContent = `(${items.reduce((sum, item) => sum + item.qty, 0)})`;
      if (!items.length) {
        wrap.innerHTML = `
          <div class="center-empty">
            <div>
              <p class="empty-icon">🛍️</p>
              <h2 class="section-title">Your cart is empty</h2>
              <a class="btn btn-primary shimmer magnetic" href="shop.html">Discover our bestsellers</a>
            </div>
          </div>
        `;
        initMagneticButtons();
        return;
      }

      wrap.innerHTML = `
        <div class="cart-wrap">
          <div id="cartItems">
            ${items
              .map(
                (item) => `
                  <article class="cart-item" data-cart-id="${item.productId}">
                    <img src="${item.product?.images[0] || "https://picsum.photos/seed/fallback/300/300"}" alt="${escapeHTML(item.name)}" />
                    <div>
                      <h3 class="p-name">${escapeHTML(item.name)}</h3>
                      <p class="form-note">${escapeHTML(item.variant || "Default")}</p>
                      <p class="p-brand">${money(item.price)}</p>
                    </div>
                    <div>
                      <div class="qty-step">
                        <button data-cart-dec="${item.productId}">−</button>
                        <input value="${item.qty}" readonly />
                        <button data-cart-inc="${item.productId}">+</button>
                      </div>
                      <button class="pill top-gap-sm" data-cart-remove="${item.productId}">Remove ×</button>
                    </div>
                  </article>
                `,
              )
              .join("")}
          </div>
          <aside class="cart-summary">
            <h3 class="product-title">Order Summary</h3>
            <div class="summary-row"><span>Subtotal</span><span>${money(subtotal)}</span></div>
            <div class="summary-row"><span>Shipping</span><span>${shipping ? money(shipping) : "FREE"}</span></div>
            <div class="summary-row"><span>Discount</span><span>${discount ? `-${money(discount)}` : "—"}</span></div>
            <div class="divider"></div>
            <div class="summary-row"><strong>Total</strong><strong>${money(total)}</strong></div>
            ${discount ? `<p class="savings-pill">You're saving ${money(discount)}!</p>` : ""}
            <div class="coupon-box">
              <label class="form-note">Have a coupon?</label>
              <div class="coupon-input">
                <input id="couponInput" placeholder="Enter code" />
                <button class="shimmer" id="applyCouponBtn">Apply</button>
              </div>
            </div>
            <button class="wa-btn" id="placeOrderWa">Place Order on WhatsApp</button>
            <p class="form-note top-gap-sm">🔒 Secure Order • 💳 Pay on Delivery</p>
            <p class="form-note">UPI • Cash on Delivery</p>
          </aside>
        </div>
      `;

      wrap.querySelectorAll("[data-cart-inc]").forEach((button) => {
        button.addEventListener("click", () => {
          const id = Number(button.getAttribute("data-cart-inc"));
          updateCartQty(id, 1);
        });
      });
      wrap.querySelectorAll("[data-cart-dec]").forEach((button) => {
        button.addEventListener("click", () => {
          const id = Number(button.getAttribute("data-cart-dec"));
          updateCartQty(id, -1);
        });
      });
      wrap.querySelectorAll("[data-cart-remove]").forEach((button) => {
        button.addEventListener("click", () => {
          const id = Number(button.getAttribute("data-cart-remove"));
          removeFromCart(id);
        });
      });
      document.getElementById("applyCouponBtn")?.addEventListener("click", () => {
        const input = document.getElementById("couponInput");
        if (!(input instanceof HTMLInputElement)) return;
        const code = input.value.trim().toUpperCase();
        const match = coupons.find((coupon) => coupon.code === code && coupon.active);
        if (!match) {
          toast("Invalid coupon code", "error");
          return;
        }
        activeCoupon = match;
        toast(`Coupon ${code} applied`, "success");
        render();
      });

      document.getElementById("placeOrderWa")?.addEventListener("click", () => {
        placeOrder(items, subtotal, shipping, discount, total, activeCoupon?.code || "");
      });
      initMagneticButtons();
    };

    render();
  }

  function updateCartQty(productId, delta) {
    const cart = getCart();
    const item = cart.find((row) => row.productId === productId);
    if (!item) return;
    item.qty = Math.max(1, item.qty + delta);
    setJSON(KEYS.cart, cart);
    refreshCounts();
    renderCart();
  }

  function removeFromCart(productId) {
    const cart = getCart().filter((item) => item.productId !== productId);
    setJSON(KEYS.cart, cart);
    refreshCounts();
    renderCart();
    toast("Item removed", "info");
  }

  function placeOrder(items, subtotal, shipping, discount, total, couponCode) {
    const user = getCurrentUser();
    let customer = user;
    if (!customer) {
      const name = window.prompt("Enter your name:");
      const phone = window.prompt("Enter your phone number:");
      const email = window.prompt("Enter your email:");
      const address = window.prompt("Enter your delivery address:");
      if (!name || !phone || !email || !address) {
        toast("Customer details are required", "error");
        return;
      }
      customer = { name, phone, email, address };
    }

    const id = `LM-${new Date().toISOString().slice(0, 10).replace(/-/g, "")}-${Math.floor(1000 + Math.random() * 9000)}`;
    const order = {
      id,
      customer: {
        name: customer.name,
        phone: customer.phone,
        email: customer.email,
        address: customer.address,
        uid: customer.uid || "",
        provider: customer.provider || customer.authProvider || "guest",
      },
      items: items.map((item) => ({
        productId: item.productId,
        name: item.name,
        variant: item.variant,
        qty: item.qty,
        price: item.price,
      })),
      subtotal,
      discount,
      shipping,
      total,
      couponCode,
      status: "New",
      createdAt: new Date().toISOString(),
    };

    const orders = getOrders();
    orders.unshift(order);
    setJSON(KEYS.orders, orders);
    setJSON(KEYS.cart, []);
    refreshCounts();
    sessionStorage.setItem("lastOrder", JSON.stringify(order));

    const settings = getSettings();
    const messageLines = [
      "🌸 *New Order — LUMIERE Beauty* 🌸",
      "",
      "👤 *Customer Details*",
      `Name: ${order.customer.name}`,
      `📱 Phone: ${order.customer.phone}`,
      `📧 Email: ${order.customer.email}`,
      `📍 Address: ${order.customer.address}`,
      "",
      "🛒 *Order Items*",
      ...order.items.map((row) => `• ${row.name} (${row.variant}) × ${row.qty} = ${money(row.price * row.qty)}`),
      "",
      "━━━━━━━━━━━━━━",
      `💰 Subtotal: ${money(subtotal)}`,
      `🚚 Shipping: ${shipping ? money(shipping) : "FREE"}`,
      `🎁 Discount: -${money(discount)}`,
      "━━━━━━━━━━━━━━",
      `💳 *Total: ${money(total)}*`,
      "",
      "Thank you for choosing LUMIERE! ✨",
    ];
    const url = `https://wa.me/${settings.whatsappNumber}?text=${encodeURIComponent(messageLines.join("\n"))}`;
    window.open(url, "_blank", "noopener");
    window.location.href = "confirmation.html";
  }

  function renderConfirmation() {
    const summary = document.getElementById("confirmationSummary");
    const trackButton = document.getElementById("trackOnWhatsapp");
    if (!summary) return;
    const raw = sessionStorage.getItem("lastOrder");
    if (!raw) {
      summary.innerHTML = `<p>No recent order found.</p>`;
      return;
    }
    const order = JSON.parse(raw);
    const date = new Date(order.createdAt);
    summary.innerHTML = `
      <h3 class="product-title">Order Summary</h3>
      <div class="summary-row"><span>Order ID</span><strong>#${order.id}</strong></div>
      <div class="summary-row"><span>Date</span><span>${date.toLocaleDateString("en-IN")} ${date.toLocaleTimeString("en-IN")}</span></div>
      <div class="summary-row"><span>Items</span><span>${order.items.length}</span></div>
      <div class="summary-row"><span>Total</span><strong>${money(order.total)}</strong></div>
    `;
    trackButton?.addEventListener("click", () => {
      const settings = getSettings();
      const url = `https://wa.me/${settings.whatsappNumber}?text=${encodeURIComponent(`Hi, I want to track order ${order.id}`)}`;
      window.open(url, "_blank", "noopener");
    });
  }

  function renderAuth() {
    if (window.LumiereLogin && typeof window.LumiereLogin.initAuthPage === "function") {
      window.LumiereLogin.initAuthPage();
    }
  }

  function renderAbout() {
    const team = document.getElementById("teamGrid");
    const values = document.getElementById("valuesGrid");
    const timeline = document.getElementById("aboutTimeline");
    if (team) {
      const members = [
        ["Aarav Mehra", "Founder", "Vision-led product strategy with skin-first philosophy.", "https://picsum.photos/seed/team1/300/300"],
        ["Sia Roy", "Creative Director", "Shapes the luxury identity of LUMIERE experiences.", "https://picsum.photos/seed/team2/300/300"],
        ["Ira Kapoor", "R&D Lead", "Develops clinically effective botanical formulas.", "https://picsum.photos/seed/team3/300/300"],
        ["Milan Shah", "Operations", "Ensures quality and smooth delivery nationwide.", "https://picsum.photos/seed/team4/300/300"],
      ];
      team.innerHTML = members
        .map(
          (member) => `
            <article class="team-card tilt-card">
              <img class="team-photo" src="${member[3]}" alt="${escapeHTML(member[0])}" />
              <h3>${member[0]}</h3>
              <p class="p-brand">${member[1]}</p>
              <p>${member[2]}</p>
              <a class="pill top-gap-sm" href="#">LinkedIn</a>
            </article>
          `,
        )
        .join("");
    }

    if (values) {
      const valueItems = [
        ["✨", "Premium Craft", "Every texture and detail is created for luxury performance."],
        ["🌿", "Clean Beauty", "Cruelty-free formulas with skin-safe ingredients."],
        ["🧪", "Science Backed", "Actives chosen for visible, tested results."],
        ["♻️", "Sustainable", "Thoughtful packaging and reduced impact operations."],
        ["💛", "Customer First", "Designed around real routines and feedback."],
        ["🤝", "Transparent", "Clear sourcing, clear claims, clear care."],
      ];
      values.innerHTML = valueItems
        .map(
          (value) => `
            <article class="value-card tilt-card">
              <p class="ingredient-icon">${value[0]}</p>
              <h3>${value[1]}</h3>
              <p>${value[2]}</p>
            </article>
          `,
        )
        .join("");
    }

    if (timeline) {
      const entries = [
        ["2014", "Founded with a mission to make luxury clean beauty accessible."],
        ["2017", "Launched first glow serum collection across India."],
        ["2020", "Reached 10,000 loyal customers and expanded rituals."],
        ["2023", "Introduced refillable packaging and fragrance line."],
        ["2026", "Crossed 50,000 customers with 500+ curated products."],
      ];
      timeline.innerHTML = entries
        .map(
          (entry) => `
            <article class="timeline-item">
              <p class="year">${entry[0]}</p>
              <p class="event">${entry[1]}</p>
            </article>
          `,
        )
        .join("");
    }
    initTiltCards();
  }

  function renderContact() {
    const form = document.getElementById("contactForm");
    const success = document.getElementById("contactSuccess");
    form?.addEventListener("submit", (event) => {
      event.preventDefault();
      const payload = {
        id: uid("msg_"),
        name: (document.getElementById("contactName") || {}).value || "",
        email: (document.getElementById("contactEmail") || {}).value || "",
        phone: (document.getElementById("contactPhone") || {}).value || "",
        subject: (document.getElementById("contactSubject") || {}).value || "",
        message: (document.getElementById("contactMessage") || {}).value || "",
        createdAt: new Date().toISOString(),
      };
      const messages = getJSON(KEYS.messages, []);
      messages.unshift(payload);
      setJSON(KEYS.messages, messages);
      form.classList.add("hidden-form");
      success?.classList.remove("hidden-form");
      toast("Message sent successfully", "success");
    });
  }

  function renderWishlist() {
    const wrap = document.getElementById("wishlistWrap");
    if (!wrap) return;
    const wishlist = getWishlist();
    const products = getProducts().filter((item) => wishlist.includes(item.id));
    if (!products.length) {
      wrap.innerHTML = `
        <div class="center-empty">
          <div>
            <p class="empty-icon">♡</p>
            <h2 class="section-title">Save your favorites</h2>
          </div>
        </div>
      `;
    } else {
      wrap.innerHTML = `<div class="product-grid">${products.map(productCard).join("")}</div>`;
      bindProductCardEvents();
    }
    document.getElementById("shareWishlist")?.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(window.location.href);
        toast("Wishlist link copied", "success");
      } catch (error) {
        toast("Could not copy link", "error");
      }
    });
  }

  function renderAccount() {
    const user = getCurrentUser();
    if (!user) {
      window.location.href = "auth.html";
      return;
    }
    const tabButtons = document.querySelectorAll(".account-tab-btn");
    const content = document.getElementById("accountContent");
    if (!content) return;
    const tabState = { current: "profile" };

    const renderTab = () => {
      const customers = getCustomers();
      const freshUser = customers.find((customer) => customer.id === user.id) || user;
      if (tabState.current === "profile") {
        content.innerHTML = `
          <h2 class="product-title">My Profile</h2>
          <form id="profileForm" class="form-grid">
            <div class="field"><input id="accName" placeholder=" " value="${escapeHTML(freshUser.name)}" required /><label>Name</label></div>
            <div class="field"><input id="accEmail" placeholder=" " value="${escapeHTML(freshUser.email)}" required /><label>Email</label></div>
            <div class="field"><input id="accPhone" placeholder=" " value="${escapeHTML(freshUser.phone)}" required /><label>Phone</label></div>
            <div class="field"><textarea id="accAddress" placeholder=" " required>${escapeHTML(freshUser.address || "")}</textarea><label>Address</label></div>
            <button class="btn btn-primary shimmer magnetic">Save Changes</button>
          </form>
        `;
        document.getElementById("profileForm")?.addEventListener("submit", (event) => {
          event.preventDefault();
          const updated = {
            ...freshUser,
            name: (document.getElementById("accName") || {}).value || "",
            email: (document.getElementById("accEmail") || {}).value || "",
            phone: (document.getElementById("accPhone") || {}).value || "",
            address: (document.getElementById("accAddress") || {}).value || "",
          };
          const updatedCustomers = customers.map((customer) => (customer.id === updated.id ? updated : customer));
          setJSON(KEYS.customers, updatedCustomers);
          setCurrentUser(updated);
          toast("Profile updated", "success");
        });
      } else if (tabState.current === "orders") {
        const orders = getOrders().filter((order) => {
          const orderCustomer = order.customer || {};
          if (freshUser.uid && orderCustomer.uid) return orderCustomer.uid === freshUser.uid;
          return orderCustomer.email === freshUser.email || orderCustomer.phone === freshUser.phone;
        });
        content.innerHTML = `
          <h2 class="product-title">My Orders</h2>
          ${
            orders.length
              ? orders
                  .map(
                    (order) => `
                      <article class="testimonial-card top-gap-sm">
                        <p><strong>#${order.id}</strong> • ${new Date(order.createdAt).toLocaleDateString("en-IN")} • ${order.status}</p>
                        <p>${order.items.length} items • ${money(order.total)}</p>
                        <button class="pill top-gap-sm" data-reorder="${order.id}">Reorder</button>
                      </article>
                    `,
                  )
                  .join("")
              : "<p>No orders yet.</p>"
          }
        `;
        content.querySelectorAll("[data-reorder]").forEach((button) => {
          button.addEventListener("click", () => {
            const order = orders.find((item) => item.id === button.getAttribute("data-reorder"));
            if (!order) return;
            const cart = order.items.map((item) => ({ productId: item.productId, qty: item.qty, variant: item.variant, price: item.price, name: item.name }));
            setJSON(KEYS.cart, cart);
            refreshCounts();
            toast("Items added to cart", "success");
          });
        });
      } else if (tabState.current === "wishlist") {
        const wishlistProducts = getProducts().filter((product) => getWishlist().includes(product.id));
        content.innerHTML = `
          <h2 class="product-title">Wishlist</h2>
          <div class="product-grid">${wishlistProducts.map(productCard).join("")}</div>
        `;
        bindProductCardEvents(content);
      } else if (tabState.current === "addresses") {
        content.innerHTML = `
          <h2 class="product-title">Addresses</h2>
          <p class="form-note">Primary delivery address</p>
          <div class="testimonial-card top-gap-sm">${escapeHTML(freshUser.address || "No address saved yet")}</div>
        `;
      } else {
        content.innerHTML = `
          <h2 class="product-title">Change Password</h2>
          <p class="form-note">Sign in is managed with Google. Please update password in your Google Account settings.</p>
        `;
      }
      initMagneticButtons();
    };

    tabButtons.forEach((button) =>
      button.addEventListener("click", () => {
        tabButtons.forEach((node) => node.classList.remove("active"));
        button.classList.add("active");
        tabState.current = button.getAttribute("data-account-tab") || "profile";
        renderTab();
      }),
    );
    if (window.location.hash === "#orders") {
      const ordersButton = document.querySelector('[data-account-tab="orders"]');
      ordersButton?.dispatchEvent(new MouseEvent("click"));
    } else {
      renderTab();
    }
  }

  function showWelcomeToast() {
    const message = sessionStorage.getItem("welcomeToast");
    if (!message) return;
    toast(message, "success");
    sessionStorage.removeItem("welcomeToast");
  }

  function bindStorageSync() {
    window.addEventListener("storage", (event) => {
      if (event.key === KEYS.settings) {
        window.location.reload();
      }
    });
  }

  function startPage() {
    initStorage();
    initFirebaseAuthBridge();
    createChrome();
    applySiteSettings();
    initBaseEvents();
    bindStorageSync();
    initQuickModalClose();

    switch (PAGE) {
      case "home":
        renderHome();
        break;
      case "shop":
        renderShop();
        break;
      case "product":
        renderProductDetail();
        break;
      case "cart":
        renderCart();
        break;
      case "confirmation":
        renderConfirmation();
        break;
      case "auth":
        renderAuth();
        break;
      case "about":
        renderAbout();
        break;
      case "contact":
        renderContact();
        break;
      case "wishlist":
        renderWishlist();
        break;
      case "account":
        renderAccount();
        break;
      default:
        break;
    }
    showWelcomeToast();
  }

  startPage();
})();

