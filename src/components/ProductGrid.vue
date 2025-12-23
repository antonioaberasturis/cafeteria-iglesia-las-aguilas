<script setup>
import { useProductsStore } from "../store/products";
import { useSalesStore } from "../store/sales";

const productsStore = useProductsStore();
const salesStore = useSalesStore();

productsStore.loadProducts();

function add(p) {
  salesStore.addItem(p);
}
</script>

<template>
  <div class="grid">
    <div
      v-for="p in productsStore.activeProducts"
      :key="p.id"
      class="product-card"
      @click="add(p)"
    >
      <img :src="p.imageUrl" />
      <h4>{{ p.name }}</h4>
      <p>{{ p.price.toFixed(2) }} €</p>
    </div>
  </div>
</template>
