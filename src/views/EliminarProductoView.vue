<template>
  <div id="eliminar-producto">
    <h1>Eliminar Producto</h1>
    <input type="number" v-model="id" placeholder="ID del producto" />
    <button @click="eliminarProducto">Eliminar</button>
  </div>
</template>

<script>
export default {
  name: 'EliminarProductoView',
  data() {
    return {
      id: ''
    };
  },
  methods: {
    async eliminarProducto() {
      try {
        const res = await fetch(`http://127.0.0.1:8000/api/productos/${this.id}`, {
          method: 'DELETE',
          headers: {
            Accept: 'application/json'
          }
        });
        if (!res.ok) throw new Error('No se pudo eliminar');
        alert('Producto eliminado');
        this.$router.push('/consultar-productos');
      } catch (err) {
        alert(err.message);
      }
    }
  }
};
</script>