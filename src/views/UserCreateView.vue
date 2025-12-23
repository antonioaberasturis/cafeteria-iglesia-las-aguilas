<script setup>
import { ref } from "vue";
import { useUsersStore } from "../store/users";
import { useRouter } from "vue-router";

const usersStore = useUsersStore();
const router = useRouter();

const displayName = ref("");
const email = ref("");
const password = ref("");
const role = ref("employee");

async function save() {
  await usersStore.createUser({
    displayName: displayName.value,
    email: email.value,
    password: password.value,
    role: role.value
  });

  router.push("/admin/users");
}
</script>

<template>
  <div>
    <h2>Crear usuario</h2>

    <form @submit.prevent="save">
      <label>Nombre</label>
      <input v-model="displayName" required />

      <label>Email</label>
      <input v-model="email" type="email" required />

      <label>Contraseña</label>
      <input v-model="password" type="password" required />

      <label>Rol</label>
      <select v-model="role">
        <option value="admin">Administrador</option>
        <option value="employee">Empleado</option>
      </select>

      <button type="submit">Crear</button>
    </form>
  </div>
</template>
