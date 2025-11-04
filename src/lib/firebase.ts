
import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBUOSMWkQBsPn6TuOqKhXW_ht9XdHo3BrQ",
  authDomain: "studio-889193690-60f24.firebaseapp.com",
  projectId: "studio-889193690-60f24",
  storageBucket: "studio-889193690-60f24.appspot.com",
  messagingSenderId: "737308107195",
  appId: "1:737308107195:web:7bd206f064989ebe44249e"
};


// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);

export { app, auth };
