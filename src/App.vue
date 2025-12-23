<script setup>
import { computed } from "vue";
import { useRouter, useRoute } from "vue-router";
import { useAuthStore } from "./store/auth";

const authStore = useAuthStore();
const router = useRouter();
const route = useRoute();

const isAuthenticated = computed(() => authStore.isAuthenticated);
const isAdmin = computed(() => authStore.isAdmin);

async function logout() {
  await authStore.logout();
  router.push("/login");
}
</script>

<template>
  <div>
    <header v-if="isAuthenticated">
      <nav>
        <router-link to="/dashboard">Dashboard</router-link>
        <router-link to="/sales/new">Crear venta</router-link>
        <router-link v-if="isAdmin" to="/admin/users">Usuarios</router-link>

        <button @click="logout">Salir</button>
      </nav>
    </header>

    <main>
      <router-view />
    </main>
  </div>
</template>
