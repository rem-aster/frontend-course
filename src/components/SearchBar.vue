<script setup>
defineProps({
  modelValue: {
    type: String,
    default: '',
  },
})

defineEmits(['update:modelValue'])
</script>

<template>
  <div class="search-bar">
    <span class="search-bar__icon">🔍</span>
    <input
      class="search-bar__input"
      type="text"
      placeholder="Поиск по названию языка…"
      :value="modelValue"
      @input="$emit('update:modelValue', $event.target.value)"
    />
  </div>
</template>

<style scoped>
.search-bar {
  display: flex;
  align-items: center;
  gap: var(--space-sm);
  background-color: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius);
  padding: 0 var(--space-md);
  transition: border-color var(--transition);
}

.search-bar:focus-within {
  border-color: var(--color-accent);
}

.search-bar__icon {
  color: var(--color-text-muted);
}

.search-bar__input {
  flex: 1;
  border: none;
  outline: none;
  background: transparent;
  padding: var(--space-sm) 0;
  min-height: 44px;
  font-size: var(--font-base);
  color: var(--color-text);
}
</style>
