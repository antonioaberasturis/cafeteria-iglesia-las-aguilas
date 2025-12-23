<script setup>
import { ref, onMounted } from "vue";
import { useRoute } from "vue-router";
import { db } from "../firebase";
import { doc, getDoc } from "firebase/firestore";

const route = useRoute();
const sale = ref(null);

onMounted(async () => {
  const snap = await getDoc(doc(db, "sales", route.params.id));
  if (snap.exists()) {
    sale.value = { id: snap.id, ...snap.data() };
  }
});
</script>

<template>
  <div v-if="sale">
    <h2>Detalle de venta</h2>

    <p>Cliente: {{ sale.clientName || "Sin nombre" }}</p>
    <p>Total: {{ sale.total.toFixed(2) }} €</p>
    <p>Estado: {{ sale.status }}</p>
    <p>Fecha: {{ sale.createdAt?.toDate().toLocaleString() }}</p>

    <h3>Productos</h3>
    <ul>
      <li v-for="item in sale.items" :key="item.productId">
        {{ item.name }} x {{ item.quantity }} = {{ item.lineTotal.toFixed(2) }} €
      </li>
    </ul>
  </div>
</template>
