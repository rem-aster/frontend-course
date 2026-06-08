<script setup>
import { ref, computed, watch, onMounted } from 'vue'
import { getLanguageById } from '@/data/languages'
import { useLessons } from '@/composables/useLessons'
import { useProgress } from '@/composables/useProgress'
import LessonList from '@/components/LessonList.vue'
import LessonReader from '@/components/LessonReader.vue'
import ProgressBar from '@/components/ProgressBar.vue'
import AppSpinner from '@/components/AppSpinner.vue'
import AppError from '@/components/AppError.vue'

const props = defineProps({
  id: {
    type: String,
    required: true,
  },
})

const { lessons, isLoading, error, loadLessons } = useLessons()
const progress = useProgress()

const language = computed(() => getLanguageById(props.id))
const activeLesson = ref(null)

async function load() {
  activeLesson.value = null
  await loadLessons(props.id)
  if (lessons.value.length) activeLesson.value = lessons.value[0]
}

onMounted(load)
watch(() => props.id, load)

const isReadFn = (lessonId) => progress.isRead(props.id, lessonId)
const percent = computed(() => progress.languageProgress(props.id, lessons.value.length))

function selectLesson(lesson) {
  activeLesson.value = lesson
}

function toggleRead(lesson) {
  progress.toggle(props.id, lesson.id)
}
</script>

<template>
  <section v-if="language" class="language">
    <RouterLink to="/" class="language__back">← К каталогу</RouterLink>

    <header class="language__header">
      <span class="language__icon">{{ language.icon }}</span>
      <div class="language__meta">
        <h1 class="language__title">{{ language.name }}</h1>
        <span class="language__level">{{ language.formattedLevel }}</span>
        <p class="language__description">{{ language.description }}</p>
      </div>
    </header>

    <ul class="language__topics">
      <li v-for="topic in language.topics" :key="topic" class="language__topic">{{ topic }}</li>
    </ul>

    <div v-if="lessons.length" class="language__progress">
      <span class="language__progress-label">Прогресс по урокам</span>
      <ProgressBar :value="percent" />
    </div>

    <AppSpinner v-if="isLoading">Загрузка уроков…</AppSpinner>
    <AppError v-else-if="error" :message="error" @retry="load" />

    <div v-else-if="lessons.length" class="language__content">
      <aside class="language__sidebar">
        <h2 class="language__sidebar-title">Уроки</h2>
        <LessonList
          :lessons="lessons"
          :active-lesson-id="activeLesson?.id ?? ''"
          :is-read-fn="isReadFn"
          @select="selectLesson"
          @toggle-read="toggleRead"
        />
      </aside>
      <div class="language__reader">
        <LessonReader
          v-if="activeLesson"
          :lesson="activeLesson"
          :is-read="isReadFn(activeLesson.id)"
          @toggle-read="toggleRead(activeLesson)"
        />
      </div>
    </div>

    <p v-else class="language__empty">Уроки по этому языку скоро появятся.</p>
  </section>

  <p v-else class="language__empty">Язык не найден.</p>
</template>

<style scoped>
.language {
  display: flex;
  flex-direction: column;
  gap: var(--space-md);
}

.language__back {
  color: var(--color-accent);
  font-weight: 500;
}

.language__header {
  display: flex;
  gap: var(--space-md);
  align-items: flex-start;
}

.language__icon {
  font-size: 3rem;
}

.language__title {
  font-size: var(--font-xl);
}

.language__level {
  display: inline-block;
  color: var(--color-text-muted);
  font-size: var(--font-sm);
  margin-bottom: var(--space-xs);
}

.language__description {
  color: var(--color-text-muted);
}

.language__topics {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-sm);
}

.language__topic {
  padding: 4px 12px;
  background-color: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: 16px;
  font-size: var(--font-sm);
  color: var(--color-text-muted);
}

.language__progress {
  display: flex;
  flex-direction: column;
  gap: var(--space-xs);
  background-color: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius);
  padding: var(--space-md);
}

.language__progress-label {
  font-size: var(--font-sm);
  font-weight: 600;
  color: var(--color-text-muted);
}

.language__content {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--space-md);
}

.language__sidebar-title {
  font-size: var(--font-lg);
  margin-bottom: var(--space-sm);
}

.language__empty {
  color: var(--color-text-muted);
  text-align: center;
  padding: var(--space-xl) 0;
}

@media (min-width: 900px) {
  .language__content {
    grid-template-columns: 320px 1fr;
    align-items: start;
  }
}
</style>
