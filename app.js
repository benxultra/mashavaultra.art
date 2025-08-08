// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDEptwI7o97lpK3hb1iBshOKIv1nyyHf80",
  authDomain: "mashava-ultra-v2-feb77.firebaseapp.com",
  projectId: "mashava-ultra-v2-feb77",
  storageBucket: "mashava-ultra-v2-feb77.firebasestorage.app",
  messagingSenderId: "982268178150",
  appId: "1:982268178150:web:eefbc0121cb92f2bc69527"
};

// Initialize Firebase
// The firebase object is now available globally because of the CDN script tags in index.html
firebase.initializeApp(firebaseConfig);

// This function will be called by the "Login" button in your HTML
window.validateLogin = async () => {
  const email = document.getElementById('email').value;
  const password = document.getElementById('password').value;
  const errorMsg = document.getElementById('errorMsg');
  const loginTitle = document.getElementById('loginTitle').textContent;

  // Clear any previous errors
  errorMsg.textContent = ''; 

  // Check the credentials in the local script first
  if (loginTitle === 'Registration Login') {
    if (password === 'mashava2025' && email) {
      window.location.href = 'register.html';
      return; // Exit the function after redirecting
    } else {
      errorMsg.textContent = 'Incorrect credentials. Try again.';
      return; // Exit the function
    }
  }

  // If not a Registration Login, proceed with Firebase Authentication
  try {
    const auth = firebase.auth();
    // The signInWithEmailAndPassword method is now called correctly
    const userCredential = await auth.signInWithEmailAndPassword(email, password);
    // If login is successful, redirect to admin dashboard
    window.location.href = 'admin_dashboard.html';
  } catch (error) {
    // Handle specific Firebase errors
    const errorCode = error.code;
    const errorMessage = error.message;

    if (errorCode === 'auth/user-not-found' || errorCode === 'auth/wrong-password') {
      errorMsg.textContent = 'Incorrect email or password.';
    } else {
      errorMsg.textContent = 'Login failed. Please try again.';
      console.error(error);
    }
  }
};

