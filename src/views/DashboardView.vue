<template>
  <div id="dashboard">
    <aside id="sidebar">
      <header><H3><CEnter>Módulo</CEnter></H3></header>
      <h1>Productos</h1>
      <ul>
        <li><router-link to="/dashboard">Productos</router-link></li>
        <li><router-link to="/dashboard/registrar">Registrar</router-link></li>
        <li><router-link to="/dashboard/actualizar">Actualizar</router-link></li>
        <li><router-link to="/dashboard/consultar">Consultar</router-link></li>
        <li><router-link to="/dashboard/eliminar">Eliminar</router-link></li>
      </ul>
   </aside>

    <main id="main">
      <router-view /> 
    </main>
  </div>
</template>

<script>
export default {
  name: 'DashboardView'
};
</script>
<style scoped>
#dashboard {
  display: grid;
  grid-template-columns: 240px 1fr;
  height: 100vh;
  font-family: sans-serif;
}

#sidebar {
  background: linear-gradient(to bottom, #7E22CE, #5B1FA6);
  color: white;
  padding: 20px;
}

#sidebar h1 {
  margin-bottom: 20px;
}

#sidebar ul {
  list-style: none;
  padding: 0;
}

#sidebar li {
  margin: 10px 0;
}

#sidebar a {
  color: white;
  text-decoration: none;
}

#main {
  padding: 40px;
  background: #f9f9f9;
}

.register-button {
  background: #6c63ff;
  color: white;
  padding: 10px 20px;
  border-radius: 8px;
  font-weight: bold;
  border: none;
  cursor: pointer;
  margin-bottom: 20px;
}

.search-bar {
  padding: 8px;
  margin-bottom: 20px;
  width: 100%;
  max-width: 300px;
}

.product-table {
  width: 100%;
  border-collapse: collapse;
}

.product-table th,
.product-table td {
  padding: 12px;
  border-bottom: 1px solid #ddd;
  text-align: left;
}
</style>