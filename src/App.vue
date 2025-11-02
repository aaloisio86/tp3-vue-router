<template>
  <div>
    <nav class="navbar navbar-expand-lg navbar-light bg-light">
      <div class="container-fluid">
      <a>#TP3</a>
        <div class="navbar-nav">
          <router-link to="/" class="nav-link">Formulario</router-link>
          <router-link to="/usuarios" class="nav-link">Usuarios</router-link>
        </div>
      </div>
    </nav>
    <div class="container mt-4">
      <router-view></router-view>
    </div>
  </div>
</template>

<script>
export default {
  name: 'App'
}
</script>

<style>
.navbar-nav .nav-link {
  margin-right: 10px;
}
</style>
