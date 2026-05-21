(() => {
  "use strict";

  const AUTH_PAGE = "auth";
  const OTP_RESEND_SECONDS = 30;
  const STORAGE_KEYS = {
    currentUser: "lumiere_current_user",
    customers: "lumiere_customers",
  };
  const SKIN_TYPES = ["Normal", "Dry", "Oily", "Combination", "Sensitive"];
  const phoneState = {
    recaptchaVerifier: null,
    confirmationResult: null,
    lastPhoneNumber: "",
    resendTimerLeft: 0,
    resendTimerId: null,
  };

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
    if (providerId === "phone") return "phone";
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
    const fallbackName = firebaseUser.phoneNumber ? `User ${firebaseUser.phoneNumber.slice(-4)}` : (firebaseUser.email || "user").split("@")[0];
    const localUser = {
      id: existing.id || uid("cus_"),
      uid: firebaseUser.uid || "",
      name: firebaseUser.displayName || existing.name || fallbackName,
      email: firebaseUser.email || existing.email || "",
      phone: firebaseUser.phoneNumber || existing.phone || "",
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
    const normalizedPhone = String(localUser.phone || "").replace(/\D/g, "");
    const customerIndex = customers.findIndex((customer) => {
      const customerEmail = String(customer?.email || "")
        .trim()
        .toLowerCase();
      const customerPhone = String(customer?.phone || "").replace(/\D/g, "");
      return (
        (localUser.uid && customer?.uid === localUser.uid) ||
        (normalizedEmail && customerEmail === normalizedEmail) ||
        (normalizedPhone && customerPhone === normalizedPhone)
      );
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
    if (code === "auth/invalid-phone-number") return "Please enter a valid phone number.";
    if (code === "auth/missing-phone-number") return "Phone number is required.";
    if (code === "auth/invalid-verification-code") return "Invalid OTP code. Please check and try again.";
    if (code === "auth/missing-verification-code") return "Please enter the OTP code.";
    if (code === "auth/code-expired" || code === "auth/session-expired") return "OTP has expired. Please resend and try again.";
    if (code === "auth/captcha-check-failed") return "reCAPTCHA verification failed. Please try again.";
    if (code === "auth/quota-exceeded") return "SMS quota exceeded. Please try again later.";
    if (code === "auth/too-many-requests") return "Too many attempts. Please wait and try again.";
    if (code === "auth/network-request-failed") return "Network error. Please check your internet connection and retry.";
    if (code === "auth/unauthorized-domain") return "This domain is not authorized in Firebase Authentication settings.";
    if (code === "auth/operation-not-allowed") return "This sign-in method is not enabled in Firebase Authentication.";
    return error?.message || "Sign-in failed. Please try again.";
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

    const legacyMessage = "Email and password login has been removed. Please continue with Google or Phone.";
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

  function setPhoneActionLoading(kind, loading) {
    const map = {
      send: { buttonId: "sendOtpBtn", labelId: "sendOtpBtnLabel", idle: "Send OTP", busy: "Sending OTP..." },
      verify: { buttonId: "verifyOtpBtn", labelId: "verifyOtpBtnLabel", idle: "Verify OTP", busy: "Verifying..." },
    };
    const entry = map[kind];
    if (!entry) return;

    const button = document.getElementById(entry.buttonId);
    const label = document.getElementById(entry.labelId);
    if (!(button instanceof HTMLButtonElement)) return;

    button.disabled = loading || (kind === "verify" && !phoneState.confirmationResult);
    button.classList.toggle("loading", loading);
    if (label) {
      label.textContent = loading ? entry.busy : entry.idle;
    }
  }

  function updateOtpStatus(message) {
    const status = document.getElementById("otpStatusText");
    if (status) status.textContent = message;
  }

  function setPhonePanelVisible(visible) {
    const panel = document.getElementById("phoneAuthPanel");
    const toggleBtn = document.getElementById("phoneAuthToggleBtn");
    if (!panel) return;

    panel.classList.toggle("hidden-form", !visible);
    if (toggleBtn) {
      toggleBtn.setAttribute("aria-expanded", visible ? "true" : "false");
    }
  }

  function clearResendTimer() {
    if (phoneState.resendTimerId) {
      window.clearInterval(phoneState.resendTimerId);
      phoneState.resendTimerId = null;
    }
    phoneState.resendTimerLeft = 0;
  }

  function refreshResendButton() {
    const resendButton = document.getElementById("resendOtpBtn");
    if (!(resendButton instanceof HTMLButtonElement)) return;

    const canResend = phoneState.resendTimerLeft <= 0 && Boolean(phoneState.lastPhoneNumber);
    resendButton.disabled = !canResend;
    resendButton.textContent = canResend ? "Resend OTP" : `Resend OTP (${phoneState.resendTimerLeft}s)`;
  }

  function startResendTimer(seconds = OTP_RESEND_SECONDS) {
    clearResendTimer();
    phoneState.resendTimerLeft = Math.max(0, Number(seconds) || 0);
    refreshResendButton();
    if (phoneState.resendTimerLeft <= 0) return;

    phoneState.resendTimerId = window.setInterval(() => {
      phoneState.resendTimerLeft -= 1;
      if (phoneState.resendTimerLeft <= 0) {
        clearResendTimer();
      }
      refreshResendButton();
    }, 1000);
  }

  function clearRecaptchaVerifier() {
    if (!phoneState.recaptchaVerifier) return;
    try {
      if (typeof phoneState.recaptchaVerifier.clear === "function") {
        phoneState.recaptchaVerifier.clear();
      }
    } catch (error) {
      console.warn("Could not clear reCAPTCHA verifier:", error);
    }
    phoneState.recaptchaVerifier = null;
  }

  async function ensureRecaptchaVerifier() {
    if (phoneState.recaptchaVerifier) return phoneState.recaptchaVerifier;
    const bridge = getFirebaseBridge();
    if (!bridge || typeof bridge.createRecaptchaVerifier !== "function") {
      throw new Error("Phone verification is unavailable right now.");
    }

    phoneState.recaptchaVerifier = bridge.createRecaptchaVerifier("phoneRecaptchaContainer", {
      size: "invisible",
    });

    if (typeof phoneState.recaptchaVerifier.render === "function") {
      await phoneState.recaptchaVerifier.render();
    }
    return phoneState.recaptchaVerifier;
  }

  function getPhoneElements() {
    return {
      countryCode: document.getElementById("phoneCountryCode"),
      phoneNumber: document.getElementById("phoneNumberInput"),
      otpCode: document.getElementById("otpCodeInput"),
      verifyButton: document.getElementById("verifyOtpBtn"),
    };
  }

  function getPhoneNumberE164() {
    const { countryCode, phoneNumber } = getPhoneElements();
    const code = String(countryCode?.value || "").trim();
    const digits = String(phoneNumber?.value || "").replace(/\D/g, "").replace(/^0+/, "");
    if (!code.startsWith("+")) return "";
    if (digits.length < 6 || digits.length > 14) return "";
    return `${code}${digits}`;
  }

  async function sendPhoneOtp(isResend = false) {
    const bridge = getFirebaseBridge();
    if (!bridge || typeof bridge.signInWithPhoneNumber !== "function") {
      showToast("Phone sign-in is unavailable right now. Please refresh and try again.", "error");
      return;
    }

    const phoneNumber = getPhoneNumberE164();
    if (!phoneNumber) {
      showToast("Enter a valid phone number with country code.", "error");
      updateOtpStatus("Enter a valid phone number to receive OTP.");
      return;
    }

    setPhoneActionLoading("send", true);
    updateOtpStatus(isResend ? "Resending OTP..." : "Sending OTP...");

    try {
      const verifier = await ensureRecaptchaVerifier();
      phoneState.confirmationResult = await bridge.signInWithPhoneNumber(phoneNumber, verifier);
      phoneState.lastPhoneNumber = phoneNumber;

      const { otpCode, verifyButton } = getPhoneElements();
      if (verifyButton instanceof HTMLButtonElement) {
        verifyButton.disabled = false;
      }
      if (otpCode instanceof HTMLInputElement) {
        otpCode.focus();
      }

      startResendTimer();
      updateOtpStatus(`OTP sent to ${phoneNumber}.`);
      showToast("OTP sent successfully.", "success");
    } catch (error) {
      console.error("Failed to send OTP:", error);
      updateOtpStatus("Could not send OTP. Please try again.");
      showToast(getReadableAuthError(error), "error");
      if (String(error?.code || "") === "auth/captcha-check-failed") {
        clearRecaptchaVerifier();
      }
    } finally {
      setPhoneActionLoading("send", false);
    }
  }

  async function verifyPhoneOtp() {
    const bridge = getFirebaseBridge();
    if (!bridge) {
      showToast("Phone sign-in is unavailable right now.", "error");
      return;
    }

    if (!phoneState.confirmationResult || typeof phoneState.confirmationResult.confirm !== "function") {
      showToast("Please request OTP first.", "info");
      return;
    }

    const { otpCode } = getPhoneElements();
    const otp = String(otpCode?.value || "").replace(/\D/g, "");
    if (otp.length !== 6) {
      showToast("Enter a valid 6-digit OTP.", "error");
      return;
    }

    setPhoneActionLoading("verify", true);
    updateOtpStatus("Verifying OTP...");

    try {
      const result = await phoneState.confirmationResult.confirm(otp);
      const firebaseUser = result?.user || (typeof bridge.getCurrentUser === "function" ? bridge.getCurrentUser() : null);
      if (!firebaseUser) {
        throw new Error("OTP verified but user session is missing.");
      }

      syncAuthUserToLocal(firebaseUser);
      if (typeof bridge.upsertUserProfile === "function") {
        await bridge.upsertUserProfile(firebaseUser);
      }

      updateOtpStatus("Phone number verified successfully.");
      redirectToHome(firebaseUser, true);
    } catch (error) {
      console.error("OTP verification failed:", error);
      updateOtpStatus("Invalid or expired OTP.");
      showToast(getReadableAuthError(error), "error");
    } finally {
      setPhoneActionLoading("verify", false);
    }
  }

  function bindPhoneAuth() {
    const toggleBtn = document.getElementById("phoneAuthToggleBtn");
    const sendOtpBtn = document.getElementById("sendOtpBtn");
    const verifyOtpBtn = document.getElementById("verifyOtpBtn");
    const resendOtpBtn = document.getElementById("resendOtpBtn");
    const otpCodeInput = document.getElementById("otpCodeInput");
    const phoneNumberInput = document.getElementById("phoneNumberInput");
    const phoneForm = document.getElementById("phoneAuthForm");

    toggleBtn?.addEventListener("click", () => {
      const panel = document.getElementById("phoneAuthPanel");
      const currentlyHidden = panel?.classList.contains("hidden-form");
      setPhonePanelVisible(Boolean(currentlyHidden));
    });

    phoneForm?.addEventListener("submit", (event) => {
      event.preventDefault();
    });

    sendOtpBtn?.addEventListener("click", () => {
      sendPhoneOtp(false);
    });

    verifyOtpBtn?.addEventListener("click", () => {
      verifyPhoneOtp();
    });

    resendOtpBtn?.addEventListener("click", () => {
      sendPhoneOtp(true);
    });

    phoneNumberInput?.addEventListener("input", () => {
      if (!(phoneNumberInput instanceof HTMLInputElement)) return;
      phoneNumberInput.value = phoneNumberInput.value.replace(/[^\d]/g, "");
    });

    otpCodeInput?.addEventListener("input", () => {
      if (!(otpCodeInput instanceof HTMLInputElement)) return;
      otpCodeInput.value = otpCodeInput.value.replace(/[^\d]/g, "").slice(0, 6);
      if (verifyOtpBtn instanceof HTMLButtonElement) {
        verifyOtpBtn.disabled = !(phoneState.confirmationResult && otpCodeInput.value.length === 6);
      }
    });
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
    bindPhoneAuth();
    refreshResendButton();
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
