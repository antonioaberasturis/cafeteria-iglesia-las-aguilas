import { defineStore } from "pinia";
import { db } from "../firebase";
import { collection, getDocs, addDoc, updateDoc, doc } from "firebase/firestore";

export const useProductsStore = defineStore("products", {
  state: () => ({
    products: [],
    loading: false
  }),

  getters: {
    activeProducts: (state) => state.products.filter(p => p.active)
  },

  actions: {
    async loadProducts() {
      this.loading = true;
      const snap = await getDocs(collection(db, "products"));
      this.products = snap.docs.map(d => ({ id: d.id, ...d.data() }));
      this.loading = false;
    },

    async createProduct(data) {
      await addDoc(collection(db, "products"), {
        ...data,
        active: true
      });
      await this.loadProducts();
    },

    async updateProduct(id, data) {
      await updateDoc(doc(db, "products", id), data);
      await this.loadProducts();
    }
  }
});
