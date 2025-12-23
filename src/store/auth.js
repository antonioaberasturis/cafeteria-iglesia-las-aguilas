import { defineStore } from "pinia";
import { auth, db } from "../firebase";
import {
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged
} from "firebase/auth";
import {
  doc,
  getDoc
} from "firebase/firestore";

export const useAuthStore = defineStore("auth", {
  state: () => ({
    user: null,     // datos de la colección "users"
    authReady: false
  }),

  getters: {
    isAuthenticated: (state) => !!state.user,
    isAdmin: (state) => state.user?.role === "admin",
    isEmployee: (state) => state.user?.role === "employee"
  },

  actions: {
    async login(email, password) {
      const cred = await signInWithEmailAndPassword(auth, email, password);
      const authUid = cred.user.uid;

      const userDoc = await getDoc(doc(db, "users", authUid));
      if (!userDoc.exists()) {
        await signOut(auth);
        throw new Error("Usuario sin perfil configurado.");
      }

      const data = userDoc.data();
      if (!data.active) {
        await signOut(auth);
        throw new Error("Usuario deshabilitado.");
      }

      this.user = { id: userDoc.id, ...data };
    },

    async logout() {
      await signOut(auth);
      this.user = null;
    },

    // Se llama al iniciar la app para mantener sesión
    initAuthListener() {
      if (this._unsub) return; // para no duplicar

      this._unsub = onAuthStateChanged(auth, async (firebaseUser) => {
        if (!firebaseUser) {
          this.user = null;
          this.authReady = true;
          return;
        }

        const userDoc = await getDoc(doc(db, "users", firebaseUser.uid));
        if (!userDoc.exists()) {
          await signOut(auth);
          this.user = null;
          this.authReady = true;
          return;
        }

        const data = userDoc.data();
        if (!data.active) {
          await signOut(auth);
          this.user = null;
          this.authReady = true;
          return;
        }

        this.user = { id: userDoc.id, ...data };
        this.authReady = true;
      });
    }
  }
});
