<template>
  <div class="sales-new">
    <div class="products">
      <ProductGrid />
    </div>
    <div class="summary-panel">
      <SaleSummary />
    </div>
  </div>
</template>

<script setup>
import ProductGrid from "../components/ProductGrid.vue";
import SaleSummary from "../components/SaleSummary.vue";
</script>

<style>
.sales-new {
  display: flex;
  gap: 20px;
}

.products {
  flex: 2;
}

.summary-panel {
  flex: 1;
  border-left: 1px solid #ccc;
  padding-left: 20px;
}
</style>
