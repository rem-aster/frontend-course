<script setup>
import LessonItem from '@/components/LessonItem.vue'

defineProps({
  lessons: {
    type: Array,
    default: () => [],
  },
  activeLessonId: {
    type: String,
    default: '',
  },
  isReadFn: {
    type: Function,
    required: true,
  },
})

defineEmits(['select', 'toggle-read'])
</script>

<template>
  <ul class="lesson-list">
    <LessonItem
      v-for="lesson in lessons"
      :key="lesson.id"
      :lesson="lesson"
      :is-read="isReadFn(lesson.id)"
      :is-active="lesson.id === activeLessonId"
      @select="$emit('select', lesson)"
      @toggle-read="$emit('toggle-read', lesson)"
    />
  </ul>
</template>

<style scoped>
.lesson-list {
  display: flex;
  flex-direction: column;
  gap: var(--space-sm);
}
</style>
