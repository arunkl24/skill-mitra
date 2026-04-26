import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyCwClWqVV4_EyxGQ0dY7PPD9gRgX_M115Y",
  authDomain: "skillmintra-e73a3.firebaseapp.com",
  projectId: "skillmintra-e73a3",
  storageBucket: "skillmintra-e73a3.firebasestorage.app",
  messagingSenderId: "128684838319",
  appId: "1:128684838319:web:4ff6a8fb5e91f53e7c335a",
  measurementId: "G-LJ71LTHSSK"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const analytics = typeof window !== 'undefined' ? getAnalytics(app) : null;
export const GOOGLE_MAPS_API_KEY = "AIzaSyCs2ndLppvxZYK9iggJvEehnVRJAjipaDY";
