<template>
  <div class="login-wrapper">
    <div class="login-box">
      <h1>Modulo Productos e Inventarios</h1>
      <p>Ingresa la información solicitada</p>

      <form @submit.prevent="handleLogin">
        <div class="input-group">
          <span class="icon">📧</span>
          <input type="email" v-model="email" placeholder="Email" required />
        </div>

        <div class="input-group">
          <span class="icon">🔒</span>
          <input type="password" v-model="password" placeholder="Password" required />
        </div>

        <button type="submit" class="login-btn">Login</button>
      </form>

      <div class="alt-login">
        <button class="google-btn">Registro con Google</button>
        <button class="apple-btn">Registro con Apple</button>
      </div>

      <div class="links">
        <router-link to="/Recordar">¿Olvidaste la contraseña?</router-link>
        <span> | </span>
        <router-link to="/RegistroView">No tienes una cuenta aún <strong>Registrate</strong></router-link>
      </div>

      <p v-if="error" class="error">{{ error }}</p>
    </div>
  </div>
</template>

<script>
export default {
  name: 'LoginForm',
  data() {
    return {
      email: '',
      password: '',
      error: ''
    };
  },
  methods: {
   handleLogin() {
    if (this.email === 'emalo@correo.com' && this.password === '123456') {
      this.$router.push('/dashboard'); 
    } else {
      this.error = 'Credenciales incorrectas';
    }
  }
}


};
</script>

<style scoped>
.login-wrapper {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  background-color: #f5f5f5;
}

.login-box {
  background: white;
  padding: 40px;
  border-radius: 12px;
  box-shadow: 0 0 20px rgba(0,0,0,0.1);
  text-align: center;
  width: 100%;
  max-width: 400px;
}

h1 {
  margin-bottom: 10px;
  font-size: 24px;
}

p {
  margin-bottom: 20px;
  color: #666;
}

.input-group {
  display: flex;
  align-items: center;
  margin-bottom: 15px;
  border: 1px solid #ccc;
  border-radius: 8px;
  padding: 8px;
  background: #fff;
}

.input-group .icon {
  margin-right: 8px;
  font-size: 18px;
}

input {
  border: none;
  outline: none;
  width: 100%;
  font-size: 16px;
}

.login-btn {
  background-color: #6c63ff;
  color: white;
  border: none;
  padding: 12px;
  width: 100%;
  border-radius: 8px;
  font-size: 16px;
  cursor: pointer;
  margin-top: 10px;
}

.alt-login {
  margin-top: 20px;
}

.google-btn,
.apple-btn {
  background-color: #eee;
  border: none;
  padding: 10px;
  width: 100%;
  margin-bottom: 10px;
  border-radius: 8px;
  font-size: 14px;
  cursor: pointer;
}

.links {
  margin-top: 20px;
  font-size: 14px;
}

.links a,
.links router-link {
  color: #6c63ff;
  text-decoration: none;
}

.error {
  color: red;
  margin-top: 15px;
}
</style>