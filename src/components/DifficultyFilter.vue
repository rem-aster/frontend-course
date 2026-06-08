<script setup>
defineProps({
  modelValue: {
    type: String,
    default: '',
  },
})

defineEmits(['update:modelValue'])

const options = [
  { value: '', label: 'Все' },
  { value: 'beginner', label: 'Начинающий' },
  { value: 'middle', label: 'Средний' },
  { value: 'advanced', label: 'Продвинутый' },
]
</script>

<template>
  <nav class="filter">
    <button
      v-for="option in options"
      :key="option.value"
      class="filter__btn"
      :class="{ 'filter__btn--active': modelValue === option.value }"
      @click="$emit('update:modelValue', option.value)"
    >
      {{ option.label }}
    </button>
  </nav>
</template>

<style scoped>
.filter {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-sm);
}

.filter__btn {
  min-height: 40px;
  padding: var(--space-xs) var(--space-md);
  border: 1px solid var(--color-border);
  border-radius: var(--radius);
  background-color: var(--color-surface);
  color: var(--color-text-muted);
  font-size: var(--font-sm);
  font-weight: 500;
  transition:
    background-color var(--transition),
    color var(--transition),
    border-color var(--transition);
}

.filter__btn:hover {
  border-color: var(--color-accent);
  color: var(--color-accent);
}

.filter__btn--active {
  background-color: var(--color-accent);
  border-color: var(--color-accent);
  color: #fff;
}
</style>
