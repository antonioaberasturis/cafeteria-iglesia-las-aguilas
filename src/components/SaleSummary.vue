<script setup>
import { ref, computed } from "vue";
import { useSalesStore } from "../store/sales";

const salesStore = useSalesStore();

const clientName = ref("");
const type = ref("normal");

const items = computed(() => salesStore.items);
const total = computed(() => salesStore.total);

async function save() {
  await salesStore.saveSale({
    clientName: clientName.value,
    type: type.value
  });

  clientName.value = "";
  type.value = "normal";
}
</script>

<template>
  <div class="summary">
    <h3>Venta actual</h3>

    <ul>
      <li v-for="i in items" :key="i.productId">
        {{ i.name }} - {{ i.unitPrice.toFixed(2) }} €
        <div>
          <button @click="salesStore.decreaseQuantity(i.productId)">-</button>
          {{ i.quantity }}
          <button @click="salesStore.increaseQuantity(i.productId)">+</button>
          <span>= {{ i.lineTotal.toFixed(2) }} €</span>
        </div>
      </li>
    </ul>

    <p>Total: {{ total.toFixed(2) }} €</p>

    <label>
      Tipo:
      <select v-model="type">
        <option value="normal">Normal</option>
        <option value="loan">Prestada</option>
      </select>
    </label>

    <label>
      Cliente:
      <input v-model="clientName" />
    </label>

    <button @click="save">Guardar venta</button>
  </div>
</template>
