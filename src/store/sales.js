import { defineStore } from "pinia";
import { collection, addDoc, serverTimestamp, query, where, getDocs, orderBy } from "firebase/firestore";
import { db } from "../firebase";
import { defineStore } from "pinia";

export const useSalesStore = defineStore("sales", {
  state: () => ({
    items: [],
    sales: [], 
    loading: false
  }),

  getters: {
    total: (state) =>
      state.items.reduce((sum, i) => sum + i.lineTotal, 0)
  },

  actions: {
    async loadSales({ startDate, endDate, status, clientName }) {
      this.loading = true;

      let q = query(collection(db, "sales"), orderBy("createdAt", "desc"));

      // Filtro por fechas
      if (startDate && endDate) {
        q = query(
          collection(db, "sales"),
          where("createdAt", ">=", startDate),
          where("createdAt", "<=", endDate),
          orderBy("createdAt", "desc")
        );
      }

      const snap = await getDocs(q);
      let sales = snap.docs.map(d => ({ id: d.id, ...d.data() }));

      // Filtro por estado
      if (status) {
        sales = sales.filter(s => s.status === status);
      }

      // Filtro por cliente
      if (clientName) {
        sales = sales.filter(s =>
          (s.clientName || "").toLowerCase().includes(clientName.toLowerCase())
        );
      }

      this.sales = sales;
      this.loading = false;
    },

    addItem(product) {
      const existing = this.items.find(i => i.productId === product.id);

      if (existing) {
        existing.quantity++;
        existing.lineTotal = existing.quantity * existing.unitPrice;
      } else {
        this.items.push({
          productId: product.id,
          name: product.name,
          unitPrice: product.price,
          quantity: 1,
          lineTotal: product.price
        });
      }
    },

    increaseQuantity(productId) {
      const item = this.items.find(i => i.productId === productId);
      if (item) {
        item.quantity++;
        item.lineTotal = item.quantity * item.unitPrice;
      }
    },

    decreaseQuantity(productId) {
      const item = this.items.find(i => i.productId === productId);
      if (item) {
        item.quantity--;
        if (item.quantity <= 0) {
          this.items = this.items.filter(i => i.productId !== productId);
        } else {
          item.lineTotal = item.quantity * item.unitPrice;
        }
      }
    },

    clear() {
      this.items = [];
    },

    async saveSale({ clientName, type }) {
      const total = this.total;

      const sale = {
        items: this.items,
        total: type === "loan" ? -Math.abs(total) : total,
        status: type === "loan" ? "loan" : "paid",
        clientName: clientName || null,
        createdAt: serverTimestamp(),
        paidAt: type === "loan" ? null : serverTimestamp()
      };

      await addDoc(collection(db, "sales"), sale);

      this.clear();
    },

    async markAsPaid(saleId) {
      const ref = doc(db, "sales", saleId);
      await updateDoc(ref, {
        status: "paid",
        paidAt: new Date()
      });

      // Opcional: recargar listado
      this.sales = this.sales.map(s =>
        s.id === saleId ? { ...s, status: "paid", paidAt: new Date() } : s
      );
    }
  }
});
