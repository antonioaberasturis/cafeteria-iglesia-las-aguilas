import { defineStore } from "pinia";
import { collection, query, where, getDocs, updateDoc, doc } from "firebase/firestore";
import { db } from "../firebase";
import { startOfDay, endOfDay } from "date-fns";

export const useDashboardStore = defineStore("dashboard", {
  state: () => ({
    salesToday: [],
    loansToday: [],
    loading: false
  }),

  getters: {
    totalSalesCount: (state) => state.salesToday.length,

    totalSalesAmount: (state) =>
      state.salesToday
        .filter(s => s.status === "paid")
        .reduce((sum, s) => sum + s.total, 0),

    totalLoanAmount: (state) =>
      state.loansToday.reduce((sum, s) => sum + s.total, 0),

    totalLoanCount: (state) => state.loansToday.length
  },

  actions: {
    async loadToday() {
      this.loading = true;

      const start = startOfDay(new Date());
      const end = endOfDay(new Date());

      const q = query(
        collection(db, "sales"),
        where("createdAt", ">=", start),
        where("createdAt", "<=", end)
      );

      const snap = await getDocs(q);

      const sales = snap.docs.map(d => ({ id: d.id, ...d.data() }));

      this.salesToday = sales;
      this.loansToday = sales.filter(s => s.status === "loan");

      this.loading = false;
    },

    async markAsPaid(saleId) {
      const ref = doc(db, "sales", saleId);
      await updateDoc(ref, {
        status: "paid",
        paidAt: new Date()
      });

      // Recargar dashboard
      await this.loadToday();
    }
  }
});
