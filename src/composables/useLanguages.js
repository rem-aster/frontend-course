import { ref, computed } from 'vue'
import { languages, getLanguageById } from '@/data/languages'

export function useLanguages() {
  const searchQuery = ref('')
  const selectedLevel = ref('')

  const filteredLanguages = computed(() => {
    let list = languages

    if (selectedLevel.value) {
      list = list.filter((language) => language.level === selectedLevel.value)
    }

    if (searchQuery.value.trim()) {
      const query = searchQuery.value.trim().toLowerCase()
      list = list.filter((language) => language.name.toLowerCase().includes(query))
    }

    return list
  })

  return {
    languages,
    searchQuery,
    selectedLevel,
    filteredLanguages,
    getLanguageById,
  }
}
