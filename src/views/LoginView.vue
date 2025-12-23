<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";
import { useAuthStore } from "../store/auth";

const email = ref("");
const password = ref("");
const error = ref("");
const loading = ref(false);

const router = useRouter();
const authStore = useAuthStore();

async function submit() {
  error.value = "";
  loading.value = true;
  try {
    await authStore.login(email.value, password.value);
    router.push("/dashboard");
  } catch (e) {
    error.value = e.message || "Error al iniciar sesión.";
  } finally {
    loading.value = false;
  }
}
</script>

<template>
  <div class="login">
    <h2>Iniciar sesión</h2>

    <form @submit.prevent="submit">
      <div>
        <label>Email</label>
        <input v-model="email" type="email" required />
      </div>

      <div>
        <label>Contraseña</label>
        <input v-model="password" type="password" required />
      </div>

      <button type="submit" :disabled="loading">
        {{ loading ? "Entrando..." : "Entrar" }}
      </button>

      <p v-if="error" class="error">{{ error }}</p>
    </form>
  </div>
</template>
