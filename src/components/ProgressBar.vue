<script setup>
defineProps({
  value: {
    type: Number,
    default: 0,
  },
})
</script>

<template>
  <div class="progress-bar">
    <div class="progress-bar__track">
      <div
        class="progress-bar__fill"
        :class="{ 'progress-bar__fill--full': value >= 100 }"
        :style="{ width: value + '%' }"
      ></div>
    </div>
    <span class="progress-bar__label">{{ value }}%</span>
  </div>
</template>

<style scoped>
.progress-bar {
  display: flex;
  align-items: center;
  gap: var(--space-sm);
}

.progress-bar__track {
  flex: 1;
  height: 8px;
  background-color: var(--color-border);
  border-radius: 4px;
  overflow: hidden;
}

.progress-bar__fill {
  height: 100%;
  background-color: var(--color-accent);
  border-radius: 4px;
  transition: width 0.3s ease;
}

.progress-bar__fill--full {
  background-color: var(--color-success);
}

.progress-bar__label {
  min-width: 38px;
  text-align: right;
  font-size: var(--font-sm);
  font-weight: 600;
  color: var(--color-text-muted);
}
</style>
