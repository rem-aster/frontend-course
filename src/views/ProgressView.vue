<script setup>
import { ref, onMounted } from 'vue'
import { useProgress } from '@/composables/useProgress'
import { getLanguageById } from '@/data/languages'
import { lessonService } from '@/classes/LessonService'
import ProgressBar from '@/components/ProgressBar.vue'
import AppSpinner from '@/components/AppSpinner.vue'

const progress = useProgress()
const items = ref([])
const isLoading = ref(false)

async function build() {
  isLoading.value = true
  const result = []
  for (const id of progress.startedLanguageIds) {
    const language = getLanguageById(id)
    if (!language) continue
    let total = 0
    try {
      total = (await lessonService.fetchLessons(id)).length
    } catch {
      total = 0
    }
    const read = progress.readCount(id)
    result.push({
      id,
      language,
      read,
      total,
      percent: total ? Math.round((read / total) * 100) : 0,
    })
  }
  items.value = result
  isLoading.value = false
}

onMounted(build)

function reset(id) {
  progress.resetLanguage(id)
  items.value = items.value.filter((item) => item.id !== id)
}

function clearAll() {
  progress.clearAll()
  items.value = []
}
</script>

<template>
  <section class="progress">
    <div class="progress__head">
      <h1 class="progress__title">Мой прогресс</h1>
      <button v-if="items.length" class="btn btn--danger" @click="clearAll">Очистить всё</button>
    </div>

    <AppSpinner v-if="isLoading">Подсчёт прогресса…</AppSpinner>

    <ul v-else-if="items.length" class="progress__list">
      <li v-for="item in items" :key="item.id" class="progress__item">
        <RouterLink :to="`/language/${item.id}`" class="progress__lang">
          <span class="progress__icon">{{ item.language.icon }}</span>
          <span class="progress__name">{{ item.language.name }}</span>
        </RouterLink>
        <div class="progress__bar">
          <ProgressBar :value="item.percent" />
          <span class="progress__count">{{ item.read }} из {{ item.total }} уроков</span>
        </div>
        <button class="btn btn--secondary progress__reset" @click="reset(item.id)">Сбросить</button>
      </li>
    </ul>

    <div v-else class="progress__empty">
      <p>Вы ещё не отметили ни одного урока как прочитанный.</p>
      <RouterLink to="/" class="btn">Перейти к каталогу</RouterLink>
    </div>
  </section>
</template>

<style scoped>
.progress {
  display: flex;
  flex-direction: column;
  gap: var(--space-lg);
}

.progress__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-md);
}

.progress__title {
  font-size: var(--font-xl);
}

.progress__list {
  display: flex;
  flex-direction: column;
  gap: var(--space-md);
}

.progress__item {
  display: flex;
  flex-direction: column;
  gap: var(--space-sm);
  background-color: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius);
  padding: var(--space-md);
  box-shadow: var(--shadow);
}

.progress__lang {
  display: flex;
  align-items: center;
  gap: var(--space-sm);
  font-weight: 600;
}

.progress__icon {
  font-size: 1.5rem;
}

.progress__bar {
  display: flex;
  flex-direction: column;
  gap: var(--space-xs);
}

.progress__count {
  font-size: var(--font-sm);
  color: var(--color-text-muted);
}

.progress__reset {
  align-self: flex-start;
}

.progress__empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-md);
  padding: var(--space-xl) 0;
  color: var(--color-text-muted);
}

@media (min-width: 768px) {
  .progress__item {
    flex-direction: row;
    align-items: center;
  }

  .progress__lang {
    min-width: 180px;
  }

  .progress__bar {
    flex: 1;
  }

  .progress__reset {
    align-self: center;
  }
}
</style>
