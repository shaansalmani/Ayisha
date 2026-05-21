(() => {
  "use strict";

  const AUTH_PAGE = "auth";
  const STORAGE_KEYS = {
    currentUser: "lumiere_current_user",
    customers: "lumiere_customers",
  };
  const SKIN_TYPES = ["Normal", "Dry", "Oily", "Combination", "Sensitive"];

  function isAuthPage() {
    return document.body?.dataset?.page === AUTH_PAGE;
  }

  function getFirebaseBridge() {
    return window.AppFirebase || null;
  }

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

  function uid(prefix) {
    return `${prefix}${Math.random().toString(36).slice(2, 8)}`;
  }

  function normalizeProvider(user) {
    const providerId = user?.providerData?.[0]?.providerId || "";
    if (providerId === "google.com") return "google";
    if (!providerId) return "unknown";
    return providerId.replace(".com", "");
  }

  function showToast(message, kind = "info") {
    if (!message) return;
    const wrap = document.getElementById("toastWrap");
    if (!wrap) return;

    const toast = document.createElement("div");
    toast.className = `toast ${kind}`;
    toast.textContent = message;
    wrap.appendChild(toast);
    window.setTimeout(() => toast.remove(), 3200);
  }

  function syncAuthUserToLocal(firebaseUser) {
    if (!firebaseUser) return null;

    const existing = getJSON(STORAGE_KEYS.currentUser, null) || {};
    const provider = normalizeProvider(firebaseUser);
    const fallbackName = (firebaseUser.email || "user").split("@")[0];
    const localUser = {
      id: existing.id || uid("cus_"),
      uid: firebaseUser.uid || "",
      name: firebaseUser.displayName || existing.name || fallbackName,
      email: firebaseUser.email || existing.email || "",
      phone: existing.phone || "",
      address: existing.address || "",
      skinType: existing.skinType || "Normal",
      joinedAt: existing.joinedAt || new Date().toISOString(),
      photo: firebaseUser.photoURL || existing.photo || "",
      profilePhoto: firebaseUser.photoURL || existing.profilePhoto || "",
      provider,
      authProvider: provider,
    };

    setJSON(STORAGE_KEYS.currentUser, localUser);

    const customers = getJSON(STORAGE_KEYS.customers, []);
    const normalizedEmail = String(localUser.email || "")
      .trim()
      .toLowerCase();
    const customerIndex = customers.findIndex((customer) => {
      const customerEmail = String(customer?.email || "")
        .trim()
        .toLowerCase();
      return (localUser.uid && customer?.uid === localUser.uid) || (normalizedEmail && customerEmail === normalizedEmail);
    });

    if (customerIndex > -1) {
      customers[customerIndex] = { ...customers[customerIndex], ...localUser };
    } else {
      customers.unshift(localUser);
    }
    setJSON(STORAGE_KEYS.customers, customers);

    return localUser;
  }

  function getReadableAuthError(error) {
    const code = String(error?.code || "");
    if (code === "auth/popup-closed-by-user") return "Google sign-in popup was closed before completion.";
    if (code === "auth/popup-blocked") return "Popup was blocked. Please allow popups and try again.";
    if (code === "auth/cancelled-popup-request") return "Another sign-in request is already in progress.";
    if (code === "auth/network-request-failed") return "Network error. Please check your internet connection and retry.";
    if (code === "auth/unauthorized-domain") return "This domain is not authorized in Firebase Authentication settings.";
    if (code === "auth/operation-not-allowed") return "Google sign-in is not enabled in Firebase Authentication.";
    return error?.message || "Google sign-in failed. Please try again.";
  }

  function setGoogleLoading(loading) {
    const button = document.getElementById("googleAuthBtn");
    const label = document.getElementById("googleAuthBtnLabel");
    if (!(button instanceof HTMLButtonElement)) return;

    button.disabled = loading;
    button.classList.toggle("loading", loading);
    if (label) {
      label.textContent = loading ? "Signing in..." : "Continue with Google";
    }
  }

  function redirectToHome(firebaseUser, showWelcome = false) {
    if (showWelcome) {
      const name = firebaseUser?.displayName || (firebaseUser?.email ? firebaseUser.email.split("@")[0] : "there");
      sessionStorage.setItem("welcomeToast", `Welcome, ${name}!`);
    }
    window.location.href = "index.html";
  }

  function bindAuthTabs() {
    const loginForm = document.getElementById("loginForm");
    const signupForm = document.getElementById("signupForm");
    const tabButtons = Array.from(document.querySelectorAll("[data-auth-tab]"));
    const skinWrap = document.getElementById("signupSkinType");

    if (skinWrap) {
      skinWrap.innerHTML = SKIN_TYPES.map((skin) => `<button type="button" class="pill ${skin === "Normal" ? "active" : ""}" data-signup-skin="${skin}">${skin}</button>`).join("");
      skinWrap.addEventListener("click", (event) => {
        const target = event.target;
        if (!(target instanceof HTMLElement) || !target.matches("[data-signup-skin]")) return;
        skinWrap.querySelectorAll("[data-signup-skin]").forEach((pill) => pill.classList.remove("active"));
        target.classList.add("active");
      });
    }

    tabButtons.forEach((button) => {
      button.addEventListener("click", () => {
        tabButtons.forEach((item) => item.classList.remove("active"));
        button.classList.add("active");
        const tab = button.getAttribute("data-auth-tab");
        loginForm?.classList.toggle("hidden-form", tab !== "login");
        signupForm?.classList.toggle("hidden-form", tab !== "signup");
      });
    });

    loginForm?.setAttribute("novalidate", "novalidate");
    signupForm?.setAttribute("novalidate", "novalidate");

    const legacyMessage = "Email and password login has been removed. Please continue with Google.";
    loginForm?.addEventListener("submit", (event) => {
      event.preventDefault();
      showToast(legacyMessage, "info");
    });

    signupForm?.addEventListener("submit", (event) => {
      event.preventDefault();
      showToast(legacyMessage, "info");
    });
  }

  async function handleGoogleLogin() {
    const bridge = getFirebaseBridge();
    if (!bridge || typeof bridge.signInWithGooglePopup !== "function") {
      showToast("Google sign-in is unavailable right now. Please refresh and try again.", "error");
      return;
    }

    setGoogleLoading(true);
    try {
      const result = await bridge.signInWithGooglePopup();
      const firebaseUser = result?.user || (typeof bridge.getCurrentUser === "function" ? bridge.getCurrentUser() : null);
      if (!firebaseUser) {
        throw new Error("Google sign-in did not return a user.");
      }

      syncAuthUserToLocal(firebaseUser);
      if (typeof bridge.upsertUserProfile === "function") {
        await bridge.upsertUserProfile(firebaseUser);
      }
      redirectToHome(firebaseUser, true);
    } catch (error) {
      console.error("Google sign-in failed:", error);
      showToast(getReadableAuthError(error), "error");
    } finally {
      setGoogleLoading(false);
    }
  }

  function bindGoogleButton() {
    const button = document.getElementById("googleAuthBtn");
    if (!button || button.dataset.bound === "true") return;
    button.dataset.bound = "true";
    button.addEventListener("click", handleGoogleLogin);
  }

  function bindAutoLoginRedirect() {
    const bridge = getFirebaseBridge();
    if (!bridge) return;

    const current = typeof bridge.getCurrentUser === "function" ? bridge.getCurrentUser() : null;
    if (current) {
      syncAuthUserToLocal(current);
      redirectToHome(current, false);
      return;
    }

    if (typeof bridge.onAuthStateChanged !== "function") return;
    if (window.__lumiereAuthPageObserverBound) return;
    window.__lumiereAuthPageObserverBound = true;

    bridge.onAuthStateChanged((firebaseUser) => {
      if (!firebaseUser) return;
      syncAuthUserToLocal(firebaseUser);
      redirectToHome(firebaseUser, true);
    });
  }

  function initAuthPage() {
    if (!isAuthPage()) return;
    if (window.__lumiereAuthPageInitDone) return;
    window.__lumiereAuthPageInitDone = true;

    bindAuthTabs();
    bindGoogleButton();
    bindAutoLoginRedirect();
  }

  window.LumiereLogin = {
    initAuthPage,
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initAuthPage);
  } else {
    initAuthPage();
  }
})();
