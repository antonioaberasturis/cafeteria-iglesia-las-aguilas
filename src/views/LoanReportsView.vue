<script setup>
import { onMounted, computed } from "vue";
import { useLoanReportsStore } from "../store/loanReports";
import { Chart, registerables } from "chart.js";
import { ref } from "vue";

Chart.register(...registerables);

const store = useLoanReportsStore();
const chartCanvas = ref(null);

onMounted(async () => {
  await store.loadLoans();

  // Agrupar por día
  const grouped = {};
  store.loans.forEach(l => {
    const date = l.createdAt?.toDate().toLocaleDateString();
    grouped[date] = (grouped[date] || 0) + Math.abs(l.total);
  });

  const labels = Object.keys(grouped);
  const data = Object.values(grouped);

  new Chart(chartCanvas.value, {
    type: "bar",
    data: {
      labels,
      datasets: [
        {
          label: "Total prestado por día (€)",
          data,
          backgroundColor: "rgba(255, 99, 132, 0.5)"
        }
      ]
    }
  });
});
</script>

<template>
  <div>
    <h2>Gráficas de ventas prestadas</h2>

    <canvas ref="chartCanvas"></canvas>

    <h3>Listado de ventas prestadas</h3>
    <table>
      <thead>
        <tr>
          <th>Cliente</th>
          <th>Total</th>
          <th>Fecha</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="l in store.loans" :key="l.id">
          <td>{{ l.clientName || "Sin nombre" }}</td>
          <td>{{ l.total.toFixed(2) }} €</td>
          <td>{{ l.createdAt?.toDate().toLocaleString() }}</td>
          <td>
            <button @click="markPaid(l.id)">Marcar como pagada</button>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>
