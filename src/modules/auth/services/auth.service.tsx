import { signInWithPopup, GoogleAuthProvider } from "firebase/auth";
import type { UserCredential } from "firebase/auth"; 
import { auth, googleProvider } from "../../../app/config/firebase-config";
import axios from "axios";
import { API_URL } from "../../../app/config/api.config";

const api = axios.create({
  baseURL: API_URL,
  timeout: 5000,
  withCredentials: true,
});

export const loginWithGoogle = async (): Promise<UserCredential> => {
  try {
    const result = await signInWithPopup(auth, googleProvider);
    const user = result.user;


    const idToken = await user.getIdToken();

    console.log("User Info:", user);
    console.log("ID Token:", idToken);

    const response = await api.post("/api/v1/auth/google-login", { idToken });

    console.log("Server Response:", response.data);

    return result;
  } catch (error: any) {
    console.error("Google Login Error:", error);
    throw error;
  }
};
