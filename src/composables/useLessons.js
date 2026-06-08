import { ref } from 'vue'
import { lessonService } from '@/classes/LessonService'

export function useLessons() {
  const lessons = ref([])
  const isLoading = ref(false)
  const error = ref(null)

  async function loadLessons(languageId) {
    isLoading.value = true
    error.value = null
    try {
      lessons.value = await lessonService.fetchLessons(languageId)
    } catch (e) {
      error.value = e.message ?? 'Не удалось загрузить уроки'
      lessons.value = []
    } finally {
      isLoading.value = false
    }
  }

  return { lessons, isLoading, error, loadLessons }
}
