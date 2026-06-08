<script setup>
import { useLanguages } from '@/composables/useLanguages'
import SearchBar from '@/components/SearchBar.vue'
import DifficultyFilter from '@/components/DifficultyFilter.vue'
import LanguageCard from '@/components/LanguageCard.vue'

const { searchQuery, selectedLevel, filteredLanguages } = useLanguages()
</script>

<template>
  <section class="home">
    <div class="home__intro">
      <h1 class="home__title">Изучайте языки программирования</h1>
      <p class="home__subtitle">
        Выберите язык, читайте уроки и отслеживайте свой прогресс обучения.
      </p>
    </div>

    <div class="home__controls">
      <SearchBar v-model="searchQuery" />
      <DifficultyFilter v-model="selectedLevel" />
    </div>

    <TransitionGroup v-if="filteredLanguages.length" tag="div" name="list" class="home__grid">
      <LanguageCard
        v-for="language in filteredLanguages"
        :key="language.id"
        :language="language"
      />
    </TransitionGroup>
    <p v-else class="home__empty">Ничего не найдено. Попробуйте изменить запрос.</p>
  </section>
</template>

<style scoped>
.home {
  display: flex;
  flex-direction: column;
  gap: var(--space-lg);
}

.home__title {
  font-size: var(--font-xl);
  margin-bottom: var(--space-xs);
}

.home__subtitle {
  color: var(--color-text-muted);
}

.home__controls {
  display: flex;
  flex-direction: column;
  gap: var(--space-md);
}

.home__grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--space-md);
}

.home__empty {
  color: var(--color-text-muted);
  text-align: center;
  padding: var(--space-xl) 0;
}

@media (min-width: 480px) {
  .home__grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (min-width: 768px) {
  .home__grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

@media (min-width: 1024px) {
  .home__grid {
    grid-template-columns: repeat(4, 1fr);
  }
}
</style>
