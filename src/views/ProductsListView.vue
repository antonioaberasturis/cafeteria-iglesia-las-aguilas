<script setup>
import { onMounted } from "vue";
import { useProductsStore } from "../store/products";
import { useRouter } from "vue-router";

const productsStore = useProductsStore();
const router = useRouter();

onMounted(() => {
  productsStore.loadProducts();
});
</script>

<template>
  <div>
    <h2>Productos</h2>

    <button @click="router.push('/admin/products/new')">
      Crear producto
    </button>

    <table>
      <thead>
        <tr>
          <th>Imagen</th>
          <th>Nombre</th>
          <th>Precio</th>
          <th>Estado</th>
          <th></th>
        </tr>
      </thead>

      <tbody>
        <tr v-for="p in productsStore.products" :key="p.id">
          <td><img :src="p.imageUrl" width="50" /></td>
          <td>{{ p.name }}</td>
          <td>{{ p.price.toFixed(2) }} €</td>
          <td>{{ p.active ? "Activo" : "Deshabilitado" }}</td>
          <td>
            <button @click="router.push('/admin/products/' + p.id + '/edit')">
              Editar
            </button>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>
