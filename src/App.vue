<template>
  <div>
    <nav class="navbar">
      <div class="logo">My App</div>
      <button class="menu-btn" @click="toggleMenu">☰</button>
      <div :class="['menu', { active: isMenuOpen }]">
        <RouterLink to="/incomes">Incomes</RouterLink>
        <RouterLink to="/orders">Orders</RouterLink>
        <RouterLink to="/sales">Sales</RouterLink>
        <RouterLink to="/stocks">Stocks</RouterLink>
      </div>
    </nav>

    <hr />
    <RouterView />
  </div>
</template>

<script setup>
import { RouterLink, RouterView } from 'vue-router'
import { ref } from 'vue'

const isMenuOpen = ref(false)
const toggleMenu = () => {
  isMenuOpen.value = !isMenuOpen.value
}
</script>

<style scoped>
.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px;
  background: #42b983;
  color: white;
}

.logo {
  font-weight: bold;
  font-size: 18px;
}

.menu-btn {
  display: none;
  background: none;
  border: none;
  font-size: 20px;
  color: white;
  cursor: pointer;
}

.menu {
  display: flex;
  gap: 10px;
}

.menu a {
  text-decoration: none;
  color: white;
}

.menu a.router-link-exact-active {
  font-weight: bold;
  text-decoration: underline;
}

/* Mobil qurilmalarda */
@media (max-width: 768px) {
  .menu-btn {
    display: block;
  }
  .menu {
    display: none;
    flex-direction: column;
    background: #42b983;
    padding: 10px;
    position: absolute;
    top: 50px;
    right: 10px;
    border-radius: 5px;
  }
  .menu.active {
    display: flex;
  }
}
</style>
