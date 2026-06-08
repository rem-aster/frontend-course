<script setup>
import { useProgress } from '@/composables/useProgress'

const progress = useProgress()
</script>

<template>
  <header class="header">
    <div class="header__inner">
      <RouterLink to="/" class="header__logo">
        <span class="header__logo-icon">📚</span>
        <span class="header__logo-text">CodeLearn</span>
      </RouterLink>
      <nav class="header__nav">
        <RouterLink to="/" class="header__link">Каталог</RouterLink>
        <RouterLink to="/progress" class="header__link">
          Мой прогресс
          <span v-if="progress.totalRead" class="header__badge">{{ progress.totalRead }}</span>
        </RouterLink>
      </nav>
    </div>
  </header>
</template>

<style scoped>
.header {
  background-color: var(--color-surface);
  border-bottom: 1px solid var(--color-border);
  box-shadow: var(--shadow);
  position: sticky;
  top: 0;
  z-index: 10;
}

.header__inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-md);
  max-width: var(--container-width);
  margin: 0 auto;
  padding: var(--space-md);
}

.header__logo {
  display: flex;
  align-items: center;
  gap: var(--space-sm);
  font-size: var(--font-lg);
  font-weight: 700;
  color: var(--color-accent);
}

.header__logo-icon {
  font-size: 1.5rem;
}

.header__nav {
  display: flex;
  align-items: center;
  gap: var(--space-md);
}

.header__link {
  display: inline-flex;
  align-items: center;
  gap: var(--space-xs);
  font-weight: 500;
  color: var(--color-text-muted);
  transition: color var(--transition);
}

.header__link:hover,
.header__link.router-link-active {
  color: var(--color-accent);
}

.header__badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 22px;
  height: 22px;
  padding: 0 6px;
  border-radius: 11px;
  background-color: var(--color-accent);
  color: #fff;
  font-size: 0.75rem;
  font-weight: 700;
}

@media (max-width: 480px) {
  .header__logo-text {
    display: none;
  }
}
</style>
