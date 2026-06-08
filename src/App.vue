<script setup>
import AppHeader from '@/components/AppHeader.vue'

const year = new Date().getFullYear()
</script>

<template>
  <div class="app">
    <AppHeader />
    <main class="app__main">
      <RouterView v-slot="{ Component }">
        <Transition name="page" mode="out-in">
          <component :is="Component" />
        </Transition>
      </RouterView>
    </main>
    <footer class="app__footer">
      <p class="app__footer-text">CodeLearn — учебный проект, {{ year }}</p>
    </footer>
  </div>
</template>

<style scoped>
.app {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

.app__main {
  flex: 1;
  width: 100%;
  max-width: var(--container-width);
  margin: 0 auto;
  padding: var(--space-lg) var(--space-md);
}

.app__footer {
  border-top: 1px solid var(--color-border);
  padding: var(--space-md);
  text-align: center;
}

.app__footer-text {
  color: var(--color-text-muted);
  font-size: var(--font-sm);
}
</style>
