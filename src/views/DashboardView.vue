<script setup>
import { onMounted } from "vue";
import { useDashboardStore } from "../store/dashboard";

const dashboard = useDashboardStore();

onMounted(() => {
  dashboard.loadToday();
});
</script>

<template>
  <div class="dashboard">

    <h2>Dashboard del día</h2>

    <div v-if="dashboard.loading">Cargando...</div>

    <div v-else>
      <div class="stats">
        <div class="stat">
          <h3>Total ventas</h3>
          <p>{{ dashboard.totalSalesCount }}</p>
        </div>

        <div class="stat">
          <h3>Recaudado hoy</h3>
          <p>{{ dashboard.totalSalesAmount.toFixed(2) }} €</p>
        </div>

        <div class="stat">
          <h3>Ventas prestadas</h3>
          <p>{{ dashboard.totalLoanCount }}</p>
        </div>

        <div class="stat">
          <h3>Total prestado</h3>
          <p>{{ dashboard.totalLoanAmount.toFixed(2) }} €</p>
        </div>
      </div>

      <h3>Ventas prestadas</h3>

      <table class="loans-table">
        <thead>
          <tr>
            <th>Cliente</th>
            <th>Total</th>
            <th>Fecha</th>
            <th></th>
          </tr>
        </thead>

        <tbody>
          <tr v-for="sale in dashboard.loansToday" :key="sale.id">
            <td>{{ sale.clientName || "Sin nombre" }}</td>
            <td>{{ sale.total.toFixed(2) }} €</td>
            <td>{{ sale.createdAt?.toDate().toLocaleString() }}</td>
            <td>
              <button @click="dashboard.markAsPaid(sale.id)">
                Marcar como pagada
              </button>
            </td>
          </tr>
        </tbody>
      </table>

    </div>

  </div>
</template>
