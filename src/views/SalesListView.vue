<script setup>
import { ref, onMounted } from "vue";
import { useSalesStore } from "../store/sales";

const salesStore = useSalesStore();

const startDate = ref("");
const endDate = ref("");
const status = ref("");
const clientName = ref("");

async function applyFilters() {
  const start = startDate.value ? new Date(startDate.value) : null;
  const end = endDate.value ? new Date(endDate.value) : null;

  await salesStore.loadSales({
    startDate: start,
    endDate: end,
    status: status.value || null,
    clientName: clientName.value || null
  });
}

onMounted(() => {
  salesStore.loadSales({});
});
</script>

<template>
  <div>
    <h2>Listado de ventas</h2>

    <div class="filters">
      <label>Fecha inicio</label>
      <input type="date" v-model="startDate" />

      <label>Fecha fin</label>
      <input type="date" v-model="endDate" />

      <label>Estado</label>
      <select v-model="status">
        <option value="">Todos</option>
        <option value="paid">Pagadas</option>
        <option value="loan">Prestadas</option>
      </select>

      <label>Cliente</label>
      <input v-model="clientName" />

      <button @click="applyFilters">Aplicar filtros</button>
    </div>

    <div v-if="salesStore.loading">Cargando...</div>

    <table v-else>
      <thead>
        <tr>
          <th>Cliente</th>
          <th>Total</th>
          <th>Estado</th>
          <th>Fecha</th>
        </tr>
      </thead>

      <tbody>
        <tr v-for="s in salesStore.sales" :key="s.id">
          <td>{{ s.clientName || "Sin nombre" }}</td>
          <td>{{ s.total.toFixed(2) }} €</td>
          <td>{{ s.status }}</td>
          <td>{{ s.createdAt?.toDate().toLocaleString() }}</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>
