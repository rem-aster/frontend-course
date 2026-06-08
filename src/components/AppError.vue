<script setup>
defineProps({
  message: {
    type: String,
    default: 'Произошла ошибка',
  },
})

defineEmits(['retry'])
</script>

<template>
  <div class="error">
    <span class="error__icon">⚠️</span>
    <p class="error__message">{{ message }}</p>
    <button class="btn" @click="$emit('retry')">Повторить попытку</button>
  </div>
</template>

<style scoped>
.error {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-md);
  padding: var(--space-xl) var(--space-md);
  text-align: center;
}

.error__icon {
  font-size: 2.5rem;
}

.error__message {
  color: var(--color-text-muted);
  max-width: 420px;
}
</style>
