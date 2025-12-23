<script setup>
import { ref } from "vue";
import { useProductsStore } from "../store/products";
import { useRouter } from "vue-router";

const productsStore = useProductsStore();
const router = useRouter();

const name = ref("");
const price = ref(0);
const imageUrl = ref("");
const category = ref("");

async function save() {
  await productsStore.createProduct({
    name: name.value,
    price: parseFloat(price.value),
    imageUrl: imageUrl.value,
    category: category.value
  });

  router.push("/admin/products");
}
</script>

<template>
  <div>
    <h2>Crear producto</h2>

    <form @submit.prevent="save">
      <label>Nombre</label>
      <input v-model="name" required />

      <label>Precio</label>
      <input v-model="price" type="number" step="0.01" required />

      <label>Imagen (URL)</label>
      <input v-model="imageUrl" required />

      <label>Categoría</label>
      <input v-model="category" />

      <button type="submit">Guardar</button>
    </form>
  </div>
</template>
