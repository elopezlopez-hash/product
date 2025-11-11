<template>
  <div id="product-update">
    <button class="back-button" @click="$router.push('/dashboard')">← Volver</button>
    <h1>Actualizar Producto</h1>

    <div class="form-group">
      <label>ID Producto</label>
      <input type="number" v-model="id_producto" class="input" placeholder="Ingrese el ID" />
      <button @click="consultarProducto" class="consult-button">Consultar</button>
    </div>

    <form v-if="producto" @submit.prevent="actualizarProducto">
      <div class="form-group">
        <label>Nombre</label>
        <input type="text" v-model="producto.nombre" class="input" required />
      </div>

      <div class="form-group">
        <label>Descripción</label>
        <textarea v-model="producto.descripcion" class="input" required></textarea>
      </div>

      <div class="form-group">
        <label>Precio de venta</label>
        <input type="number" v-model="producto.precio_venta" class="input" required />
      </div>

      <div class="form-group">
        <label>Precio de compra</label>
        <input type="number" v-model="producto.precio_compra" class="input" required />
      </div>

      <div class="form-group">
        <label>Categoría</label>
        <input type="text" v-model="producto.categoria" class="input" required />
      </div>

      <div class="form-group">
        <label>Cantidad</label>
        <input type="number" v-model="producto.cantidad" class="input" required />
      </div>

      <div class="form-group">
        <label>Stock mínimo</label>
        <input type="number" v-model="producto.stock_minimo" class="input" required />
      </div>

      <button type="submit" class="submit-button">Actualizar</button>
    </form>
  </div>
</template>

<script>
export default {
  name: 'ActualizarProductoView',
  data() {
    return {
      id_producto: '',
      producto: null
    };
  },
  methods: {
    async consultarProducto() {
      try {
        const response = await fetch(`http://127.0.0.1:8000/api/productos/${this.id_producto}`);
        if (!response.ok) throw new Error('Producto no encontrado');
        this.producto = await response.json();
      } catch (error) {
        alert('Error al consultar producto: ' + error.message);
        this.producto = null;
      }
    },
    async actualizarProducto() {
      try {
        const response = await fetch(`http://127.0.0.1:8000/api/productos/${this.id_producto}`, {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json'
          },
          body: JSON.stringify(this.producto)
        });
        if (!response.ok) throw new Error('Error al actualizar');
        alert('Producto actualizado correctamente');
        this.$router.push('/dashboard');
      } catch (error) {
        alert('Error al actualizar producto: ' + error.message);
      }
    }
  }
};
</script>

<style scoped>
#product-update {
  padding: 40px;
  background: #f9f9f9;
  min-height: 100vh;
}

.back-button,
.consult-button,
.submit-button {
  background: #6c63ff;
  color: white;
  padding: 10px 20px;
  border-radius: 8px;
  font-weight: bold;
  border: none;
  cursor: pointer;
  margin-bottom: 20px;
}

.form-group {
  margin-bottom: 20px;
}

label {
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
</style>