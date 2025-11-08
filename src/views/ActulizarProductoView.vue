<template>
  <div id="product-form">
    <button class="back-button" @click="$router.push('/dashboard')">← Volver</button>
    <h1>+ Nuevo Producto</h1>

    <form @submit.prevent="guardarProducto">
      <div class="form-group">
        <label class="label">Nombre del producto</label>
        <input type="text" v-model="nombre" class="input" placeholder="Ingrese el nombre" required />
      </div>

      <div class="form-group">
        <label class="label">Categoría</label>
        <input type="text" v-model="categoria" class="input" placeholder="Categoría del producto" required />
      </div>

      <div class="form-group">
        <label class="label">Descripción</label>
        <textarea v-model="descripcion" class="input" placeholder="Descripción detallada" required></textarea>
      </div>

      <div class="form-group">
        <label class="label">Precio de venta</label>
        <input type="number" v-model="precio" class="input" placeholder="0.00" required />
      </div>

      <div class="form-group">
        <label class="label">Cantidad inicial</label>
        <input type="number" v-model="cantidad" class="input" placeholder="0" required />
      </div>

      <div class="form-group">
        <label class="label">Stock mínimo</label>
        <input type="number" v-model="stockMinimo" class="input" placeholder="0" required />
      </div>

      <button type="submit" class="submit-button">Actualizar producto</button>
    </form>
  </div>
</template>

<script>
export default {
  name: 'UpdateProductoView',
  data() {
    return {
      nombre: '',
      categoria: '',
      descripcion: '',
      precio: 0,
      cantidad: 0,
      stockMinimo: 0
    };
  },
  methods: {
    guardarProducto() {
      alert('Producto guardado correctamente');
      this.$router.push('/dashboard');
    }
  }
};
</script>

<style scoped>
#product-form {
  padding: 40px;
  background: #f9f9f9;
  min-height: 100vh;
}

.back-button {
  background: #6c63ff;
  color: white;
  padding: 10px 20px;
  border-radius: 8px;
  font-weight: bold;
  cursor: pointer;
  border: none;
  margin-bottom: 20px;
}

h1 {
  margin-bottom: 30px;
}

.form-group {
  margin-bottom: 20px;
}

.label {
  display: block;
  margin-bottom: 8px;
  font-weight: bold;
  text-transform: uppercase;
  font-size: 14px;
}

.input {
  width: 100%;
  padding: 10px;
  border: 1px solid #ddd;
  border-radius: 6px;
}

.submit-button {
  background: #6c63ff;
  color: white;
  padding: 12px;
  width: 100%;
  border-radius: 8px;
  font-weight: bold;
  border: none;
  cursor: pointer;
}
</style>