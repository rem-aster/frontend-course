<script setup>
defineProps({
  lesson: {
    type: Object,
    required: true,
  },
  isRead: {
    type: Boolean,
    default: false,
  },
  isActive: {
    type: Boolean,
    default: false,
  },
})

defineEmits(['select', 'toggle-read'])
</script>

<template>
  <li class="lesson-item" :class="{ 'lesson-item--active': isActive }">
    <button class="lesson-item__main" @click="$emit('select')">
      <span class="lesson-item__order">{{ lesson.order || '•' }}</span>
      <span class="lesson-item__title">{{ lesson.title }}</span>
    </button>
    <button
      class="lesson-item__check"
      :class="{ 'lesson-item__check--read': isRead }"
      :title="isRead ? 'Отметить непрочитанным' : 'Отметить прочитанным'"
      @click="$emit('toggle-read')"
    >
      {{ isRead ? '✓' : '' }}
    </button>
  </li>
</template>

<style scoped>
.lesson-item {
  display: flex;
  align-items: stretch;
  gap: var(--space-sm);
  border: 1px solid var(--color-border);
  border-radius: var(--radius);
  background-color: var(--color-surface);
  overflow: hidden;
  transition: border-color var(--transition);
}

.lesson-item--active {
  border-color: var(--color-accent);
}

.lesson-item__main {
  flex: 1;
  display: flex;
  align-items: center;
  gap: var(--space-sm);
  padding: var(--space-sm) var(--space-md);
  min-height: 48px;
  text-align: left;
  color: var(--color-text);
}

.lesson-item__main:hover {
  background-color: var(--color-bg);
}

.lesson-item__order {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 26px;
  height: 26px;
  border-radius: 50%;
  background-color: var(--color-bg);
  font-size: var(--font-sm);
  font-weight: 600;
  color: var(--color-text-muted);
}

.lesson-item--active .lesson-item__order {
  background-color: var(--color-accent);
  color: #fff;
}

.lesson-item__title {
  font-weight: 500;
}

.lesson-item__check {
  width: 48px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-left: 1px solid var(--color-border);
  color: #fff;
  font-size: 1.1rem;
  font-weight: 700;
  background-color: var(--color-bg);
  transition: background-color var(--transition);
}

.lesson-item__check--read {
  background-color: var(--color-success);
}
</style>
