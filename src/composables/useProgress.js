import { reactive, watch } from 'vue'
import { Progress, STORAGE_KEY } from '@/classes/Progress'

const progress = reactive(Progress.fromStorage())

watch(
  () => JSON.stringify(progress.toJSON()),
  (json) => localStorage.setItem(STORAGE_KEY, json),
)

export function useProgress() {
  return progress
}
