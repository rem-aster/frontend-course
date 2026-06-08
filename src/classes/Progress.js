export const STORAGE_KEY = 'codelearn-progress'

export class Progress {
  constructor(data = {}) {
    this.read = {}
    for (const [languageId, ids] of Object.entries(data)) {
      this.read[languageId] = new Set(ids)
    }
  }

  isRead(languageId, lessonId) {
    return this.read[languageId]?.has(lessonId) ?? false
  }

  markRead(languageId, lessonId) {
    if (!this.read[languageId]) this.read[languageId] = new Set()
    this.read[languageId].add(lessonId)
  }

  unmarkRead(languageId, lessonId) {
    this.read[languageId]?.delete(lessonId)
    if (this.read[languageId] && this.read[languageId].size === 0) {
      delete this.read[languageId]
    }
  }

  toggle(languageId, lessonId) {
    if (this.isRead(languageId, lessonId)) this.unmarkRead(languageId, lessonId)
    else this.markRead(languageId, lessonId)
  }

  readCount(languageId) {
    return this.read[languageId]?.size ?? 0
  }

  languageProgress(languageId, totalLessons) {
    if (!totalLessons) return 0
    return Math.round((this.readCount(languageId) / totalLessons) * 100)
  }

  resetLanguage(languageId) {
    delete this.read[languageId]
  }

  clearAll() {
    this.read = {}
  }

  get totalRead() {
    return Object.values(this.read).reduce((sum, set) => sum + set.size, 0)
  }

  get startedLanguageIds() {
    return Object.keys(this.read)
  }

  toJSON() {
    const result = {}
    for (const [languageId, set] of Object.entries(this.read)) {
      result[languageId] = [...set]
    }
    return result
  }

  static fromStorage() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      return new Progress(raw ? JSON.parse(raw) : {})
    } catch {
      return new Progress()
    }
  }
}
