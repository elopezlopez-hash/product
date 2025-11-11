<template>
  <div id="consultar-productos">
    <h1>Lista de Productos</h1>
    <table class="product-table">
      <thead>
        <tr>
          <th>ID</th>
          <th>Nombre</th>
          <th>Precio Venta</th>
          <th>Stock</th>
          <th>Categoría</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="producto in productos" :key="producto.id">
          <td>{{ producto.id }}</td>
          <td>{{ producto.nombre }}</td>
          <td>{{ producto.precio_venta }}</td>
          <td>{{ producto.cantidad }}</td>
          <td>{{ producto.categoria }}</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script>
export default {
  name: 'ConsultarProductosView',
  data() {
    return {
      productos: []
    };
  },
  async mounted() {
    const res = await fetch('http://127.0.0.1:8000/api/productos');
    this.productos = await res.json();
  }
};
</script>

<style scoped>
.product-table {
  width: 100%;
  border-collapse: collapse;
}
.product-table th, .product-table td {
  padding: 10px;
  border-bottom: 1px solid #ccc;
}
</style>