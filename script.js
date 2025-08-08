import { initializeApp } from "https://www.gstatic.com/firebasejs/9.22.1/firebase-app.js";
import { getFirestore, collection, addDoc } from "https://www.gstatic.com/firebasejs/9.22.1/firebase-firestore.js";

// 🔐 Your Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyABNEqaWaNQxsUc0hj2dOHmXk6wbIjYukM",
  authDomain: "mashava-ultra-v2-d56e8.firebaseapp.com",
  projectId: "mashava-ultra-v2-d56e8",
  storageBucket: "mashava-ultra-v2-d56e8.firebasestorage.app",
  messagingSenderId: "269524532497",
  appId: "1:269524532497:web:5aed2c8ba4de53da0320b0"
};

// 🔧 Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// 🎯 Handle registration submit
document.getElementById("registrationForm").addEventListener("submit", async function (e) {
  e.preventDefault();

  const data = Object.fromEntries(new FormData(e.target).entries());

  try {
    await addDoc(collection(db, "registrations"), data);
    showPopup("✅ Registration successful!", "success");
    this.reset();
  } catch (error) {
    showPopup("❌ Error: " + error.message, "error");
  }
});

// 🔔 Popup display logic
function showPopup(message, type) {
  const popup = document.getElementById("popup");
  const popupMsg = document.getElementById("popup-message");

  popupMsg.textContent = message;
  popup.className = "popup " + type;
  popup.style.display = "block";
}

// 🧹 Close popup
function closePopup() {
  document.getElementById("popup").style.display = "none";
}
