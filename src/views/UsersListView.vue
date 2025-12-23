<script setup>
import { onMounted } from "vue";
import { useUsersStore } from "../store/users";
import { useRouter } from "vue-router";

const usersStore = useUsersStore();
const router = useRouter();

onMounted(() => {
  usersStore.loadUsers();
});
</script>

<template>
  <div>
    <h2>Usuarios</h2>

    <button @click="router.push('/admin/users/new')">
      Crear usuario
    </button>

    <table>
      <thead>
        <tr>
          <th>Nombre</th>
          <th>Email</th>
          <th>Rol</th>
          <th>Estado</th>
          <th></th>
        </tr>
      </thead>

      <tbody>
        <tr v-for="u in usersStore.users" :key="u.id">
          <td>{{ u.displayName }}</td>
          <td>{{ u.email }}</td>
          <td>{{ u.role }}</td>
          <td>{{ u.active ? "Activo" : "Deshabilitado" }}</td>
          <td>
            <button @click="router.push('/admin/users/' + u.id + '/edit')">
              Editar
            </button>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>
