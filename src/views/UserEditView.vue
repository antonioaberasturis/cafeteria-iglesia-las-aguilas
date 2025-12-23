<script setup>
import { ref, onMounted } from "vue";
import { useUsersStore } from "../store/users";
import { useRoute, useRouter } from "vue-router";

const usersStore = useUsersStore();
const route = useRoute();
const router = useRouter();

const user = ref(null);

onMounted(async () => {
  await usersStore.loadUsers();
  user.value = usersStore.users.find(u => u.id === route.params.id);
});

async function save() {
  await usersStore.updateUser({
    uid: user.value.id,
    displayName: user.value.displayName,
    role: user.value.role,
    active: user.value.active
  });

  router.push("/admin/users");
}
</script>

<template>
  <div v-if="user">
    <h2>Editar usuario</h2>

    <form @submit.prevent="save">
      <label>Nombre</label>
      <input v-model="user.displayName" />

      <label>Rol</label>
      <select v-model="user.role">
        <option value="admin">Administrador</option>
        <option value="employee">Empleado</option>
      </select>

      <label>Activo</label>
      <input type="checkbox" v-model="user.active" />

      <button type="submit">Guardar</button>
    </form>
  </div>
</template>
