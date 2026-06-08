<script setup>
defineProps({
  language: {
    type: Object,
    required: true,
  },
})
</script>

<template>
  <RouterLink :to="`/language/${language.id}`" class="language-card">
    <div class="language-card__head">
      <span class="language-card__icon">{{ language.icon }}</span>
      <span
        class="language-card__level"
        :class="`language-card__level--${language.level}`"
      >
        {{ language.formattedLevel }}
      </span>
    </div>
    <h3 class="language-card__title">{{ language.name }}</h3>
    <p class="language-card__description">{{ language.description }}</p>
    <div class="language-card__footer">
      <span class="language-card__topics">{{ language.topicsCount }} тем</span>
      <span class="language-card__action">Изучать →</span>
    </div>
  </RouterLink>
</template>

<style scoped>
.language-card {
  display: flex;
  flex-direction: column;
  gap: var(--space-sm);
  height: 100%;
  background-color: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius);
  padding: var(--space-md);
  box-shadow: var(--shadow);
  transition:
    transform var(--transition),
    box-shadow var(--transition);
}

.language-card:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-hover);
}

.language-card__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.language-card__icon {
  font-size: 2.25rem;
}

.language-card__level {
  padding: 2px 10px;
  border-radius: 12px;
  font-size: 0.75rem;
  font-weight: 600;
  color: #fff;
}

.language-card__level--beginner {
  background-color: var(--color-level-beginner);
}

.language-card__level--middle {
  background-color: var(--color-level-middle);
}

.language-card__level--advanced {
  background-color: var(--color-level-advanced);
}

.language-card__title {
  font-size: var(--font-lg);
}

.language-card__description {
  flex: 1;
  color: var(--color-text-muted);
  font-size: var(--font-sm);
}

.language-card__footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: var(--space-sm);
  padding-top: var(--space-sm);
  border-top: 1px solid var(--color-border);
}

.language-card__topics {
  font-size: var(--font-sm);
  color: var(--color-text-muted);
}

.language-card__action {
  font-weight: 600;
  color: var(--color-accent);
}
</style>
