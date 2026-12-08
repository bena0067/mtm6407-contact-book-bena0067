<script>
export default {
  data() {
    return {
      darkMode: localStorage.getItem('darkMode') === 'true'
    }
  },

  mounted() {
    document.body.classList.toggle('dark-mode', this.darkMode)
  },

  methods: {
    toggleDarkMode() {
      this.darkMode = !this.darkMode

      document.body.classList.toggle('dark-mode', this.darkMode)

      localStorage.setItem('darkMode', this.darkMode)
    }
  }
}
</script>

<template>
  <header>
    <nav>
      <RouterLink to="/" class="logo">Contact Book</RouterLink>

      <div class="nav-links">
        <RouterLink to="/">Contacts</RouterLink>

        <RouterLink to="/add" class="add-btn">
          + Add Contact
        </RouterLink>

        <button class="theme-btn" @click="toggleDarkMode">
          {{ darkMode ? '☀️' : '🌙' }}
        </button>
      </div>
    </nav>
  </header>

  <main>
    <RouterView />
  </main>
</template>