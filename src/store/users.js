import { defineStore } from "pinia";
import { db } from "../firebase";
import { collection, getDocs, setDoc, doc, updateDoc } from "firebase/firestore";
import { getAuth, createUserWithEmailAndPassword, updateProfile } from "firebase/auth";

export const useUsersStore = defineStore("users", {
  state: () => ({
    users: []
  }),

  actions: {
    async loadUsers() {
      const snap = await getDocs(collection(db, "users"));
      this.users = snap.docs.map(d => ({ id: d.id, ...d.data() }));
    },

    async createUser({ email, password, displayName, role }) {
      const auth = getAuth();
      const cred = await createUserWithEmailAndPassword(auth, email, password);
      await updateProfile(cred.user, { displayName });

      await setDoc(doc(db, "users", cred.user.uid), {
        authUid: cred.user.uid,
        email,
        displayName,
        role,
        active: true,
        createdAt: new Date()
      });

      await this.loadUsers();
    },

    async updateUser(uid, data) {
      await updateDoc(doc(db, "users", uid), data);
      await this.loadUsers();
    }
  }
});
