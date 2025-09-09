// ✅ Firebase config (अपना config यहाँ paste करें)
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getFirestore, collection, addDoc } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyDLjtsP6kkWgEOW_B0PQ4B0Z6GNdKF_cYc",
  authDomain: "sweet-cf287.firebaseapp.com",
  databaseURL: "https://sweet-cf287-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "sweet-cf287",
  storageBucket: "sweet-cf287.firebasestorage.app",
  messagingSenderId: "561151096024",
  appId: "1:561151096024:web:fad10c5685bd5cdd73d3ad",
  measurementId: "G-659LWWJ7J2"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// ✅ Form handling
const form = document.getElementById("newsletterForm");

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const fullName = document.getElementById("fullName").value;
  const email = document.getElementById("email").value;

  try {
    await addDoc(collection(db, "subscribers"), {
      fullName,
      email,
      timestamp: new Date()
    });

    alert("🎉 Thanks for subscribing!");
    form.reset();
  } catch (error) {
    console.error("Error adding subscriber:", error);
    alert("❌ Subscription failed. Try again.");
  }
});
