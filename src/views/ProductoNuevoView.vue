<template>
  <div id="product-form">
    <button class="back-button" @click="$router.push('/dashboard')">← Volver</button>
    <h1>+ Nuevo Producto</h1>

    <form @submit.prevent="guardarProducto">
      <div class="form-group">
        <label class="label">Nombre</label>
        <input type="text" v-model="producto.nombre" class="input" required />
      </div>

      <div class="form-group">
        <label class="label">Descripción</label>
        <textarea v-model="producto.descripcion" class="input" required></textarea>
      </div>

      <div class="form-group">
        <label class="label">Precio de venta</label>
        <input type="number" v-model="producto.precio_venta" class="input" required />
      </div>

      <div class="form-group">
        <label class="label">Precio de compra</label>
        <input type="number" v-model="producto.precio_compra" class="input" required />
      </div>

      <div class="form-group">
        <label class="label">Categoría</label>
        <input type="text" v-model="producto.categoria" class="input" required />
      </div>

      <div class="form-group">
        <label class="label">Cantidad</label>
        <input type="number" v-model="producto.cantidad" class="input" required />
      </div>

      <div class="form-group">
        <label class="label">Stock mínimo</label>
        <input type="number" v-model="producto.stock_minimo" class="input" required />
      </div>

      <button type="submit" class="submit-button">Guardar producto</button>
    </form>
  </div>
</template>

<script>
export default {
  name: 'ProductoNuevoView',
  data() {
    return {
      producto: {
        nombre: '',
        descripcion: '',
        precio_venta: 0,
        precio_compra: 0,
        categoria: '',
        cantidad: 0,
        stock_minimo: 0
      }
    };
  },
  methods: {
    guardarProducto() {
      // Aquí puedes insertar el producto en la tabla `productos` vía API o localStorage
      console.log('Producto registrado:', this.producto);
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