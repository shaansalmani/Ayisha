(() => {
  "use strict";

  const firebaseConfig = {
    apiKey: "AIzaSyDaT8C5oZ2shf4JX6xy8F5MjOh3JFUYp20",
    authDomain: "ayisha-cosmatic.firebaseapp.com",
    projectId: "ayisha-cosmatic",
    storageBucket: "ayisha-cosmatic.firebasestorage.app",
    messagingSenderId: "1011644665296",
    appId: "1:1011644665296:web:7e3ad22a5b6e4249dcfdd5",
    measurementId: "G-HPCPM3FXV8",
  };

  if (typeof window.firebase === "undefined") {
    console.error("Firebase SDK is not loaded.");
    return;
  }

  if (!firebase.apps.length) {
    firebase.initializeApp(firebaseConfig);
  }

  const auth = firebase.auth();
  const db = firebase.firestore();
  const googleProvider = new firebase.auth.GoogleAuthProvider();

  googleProvider.setCustomParameters({ prompt: "select_account" });

  auth.setPersistence(firebase.auth.Auth.Persistence.LOCAL).catch((error) => {
    console.error("Could not set auth persistence:", error);
  });

  function normalizeProvider(user) {
    const providerId = user?.providerData?.[0]?.providerId || "";
    if (providerId === "google.com") return "google";
    if (providerId === "phone") return "phone";
    if (!providerId) return "unknown";
    return providerId.replace(".com", "");
  }

  function toISODate(value) {
    if (!value) return "";
    if (typeof value.toDate === "function") return value.toDate().toISOString();
    if (value instanceof Date) return value.toISOString();
    if (typeof value === "string") return value;
    return "";
  }

  async function upsertUserProfile(user) {
    if (!user?.uid) return null;

    const ref = db.collection("users").doc(user.uid);
    const snapshot = await ref.get();
    const provider = normalizeProvider(user);

    const payload = {
      uid: user.uid,
      name: user.displayName || "",
      email: user.email || "",
      phoneNumber: user.phoneNumber || "",
      profilePhoto: user.photoURL || "",
      provider,
    };

    if (!snapshot.exists) {
      payload.createdAt = firebase.firestore.FieldValue.serverTimestamp();
    }

    await ref.set(payload, { merge: true });
    return payload;
  }

  function subscribeUsers(onData, onError) {
    return db
      .collection("users")
      .orderBy("createdAt", "desc")
      .onSnapshot(
        (snapshot) => {
          const users = snapshot.docs.map((doc) => {
            const data = doc.data() || {};
            return {
              id: doc.id,
              uid: data.uid || doc.id,
              name: data.name || "",
              email: data.email || "",
              phoneNumber: data.phoneNumber || "",
              phone: data.phoneNumber || "",
              profilePhoto: data.profilePhoto || "",
              provider: data.provider || "unknown",
              createdAt: toISODate(data.createdAt),
            };
          });
          if (typeof onData === "function") onData(users);
        },
        (error) => {
          if (typeof onError === "function") onError(error);
        },
      );
  }

  window.AppFirebase = {
    auth,
    db,
    signInWithGooglePopup: () => auth.signInWithPopup(googleProvider),
    signInWithPhoneNumber: (phoneNumber, verifier) => auth.signInWithPhoneNumber(phoneNumber, verifier),
    createRecaptchaVerifier: (containerId, parameters = {}) => new firebase.auth.RecaptchaVerifier(containerId, parameters),
    signOut: () => auth.signOut(),
    onAuthStateChanged: (callback) => auth.onAuthStateChanged(callback),
    getCurrentUser: () => auth.currentUser,
    upsertUserProfile,
    subscribeUsers,
  };
})();
