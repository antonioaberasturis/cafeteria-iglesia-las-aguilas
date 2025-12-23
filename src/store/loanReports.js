import { defineStore } from "pinia";
import { db } from "../firebase";
import { collection, query, where, getDocs, orderBy } from "firebase/firestore";

export const useLoanReportsStore = defineStore("loanReports", {
  state: () => ({
    loans: [],
    loading: false
  }),

  actions: {
    async loadLoans() {
      this.loading = true;
      const q = query(
        collection(db, "sales"),
        where("status", "==", "loan"),
        orderBy("createdAt", "asc")
      );

      const snap = await getDocs(q);
      this.loans = snap.docs.map(d => ({ id: d.id, ...d.data() }));
      this.loading = false;
    }
  }
});
