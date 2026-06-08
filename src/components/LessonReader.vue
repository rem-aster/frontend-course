<script setup>
import { Comark } from '@comark/vue'
import AppSpinner from '@/components/AppSpinner.vue'

defineProps({
  lesson: {
    type: Object,
    required: true,
  },
  isRead: {
    type: Boolean,
    default: false,
  },
})

defineEmits(['toggle-read'])
</script>

<template>
  <article class="reader">
    <div class="reader__body">
      <Suspense>
        <Comark class="reader__content" :markdown="lesson.content" />
        <template #fallback>
          <AppSpinner>Подготовка урока…</AppSpinner>
        </template>
      </Suspense>
    </div>
    <div class="reader__actions">
      <button
        class="btn"
        :class="isRead ? 'btn--success' : ''"
        @click="$emit('toggle-read')"
      >
        {{ isRead ? '✓ Прочитано' : 'Отметить прочитанным' }}
      </button>
    </div>
  </article>
</template>

<style scoped>
.reader {
  display: flex;
  flex-direction: column;
  gap: var(--space-md);
  background-color: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius);
  padding: var(--space-lg);
  box-shadow: var(--shadow);
}

.reader__actions {
  display: flex;
  justify-content: flex-end;
  border-top: 1px solid var(--color-border);
  padding-top: var(--space-md);
}

.reader__content :deep(h1) {
  font-size: var(--font-xl);
  margin-bottom: var(--space-md);
}

.reader__content :deep(h2) {
  font-size: var(--font-lg);
  margin: var(--space-lg) 0 var(--space-sm);
}

.reader__content :deep(p) {
  margin-bottom: var(--space-md);
}

.reader__content :deep(ul),
.reader__content :deep(ol) {
  margin: 0 0 var(--space-md) var(--space-lg);
  list-style: revert;
}

.reader__content :deep(li) {
  margin-bottom: var(--space-xs);
}

.reader__content :deep(code) {
  font-family: 'Consolas', 'Courier New', monospace;
  background-color: var(--color-bg);
  padding: 2px 6px;
  border-radius: 4px;
  font-size: 0.9em;
}

.reader__content :deep(pre) {
  background-color: #0f172a;
  color: #e2e8f0;
  padding: var(--space-md);
  border-radius: var(--radius);
  overflow-x: auto;
  margin-bottom: var(--space-md);
}

.reader__content :deep(pre code) {
  background: transparent;
  color: inherit;
  padding: 0;
}
</style>
