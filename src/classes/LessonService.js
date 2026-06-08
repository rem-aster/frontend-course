import { Lesson } from '@/classes/Lesson'
import fallbackData from '@/data/fallback-lessons.json'

const REPO = 'rem-aster/frontend-course'
const CONTENTS_API = `https://api.github.com/repos/${REPO}/contents/content`

export class LessonService {
  constructor() {
    this._cache = new Map()
  }

  async fetchLessons(languageId) {
    if (this._cache.has(languageId)) return this._cache.get(languageId)

    try {
      const res = await fetch(`${CONTENTS_API}/${languageId}`)
      if (!res.ok) {
        const err = new Error(`GitHub API вернул статус ${res.status}`)
        err.notFound = res.status === 404
        throw err
      }

      const files = await res.json()
      const mdFiles = files
        .filter((f) => f.type === 'file' && f.name.endsWith('.md'))
        .sort((a, b) => a.name.localeCompare(b.name))

      const lessons = await Promise.all(
        mdFiles.map(async (f) => {
          const content = await this._fetchRaw(f.download_url)
          return new Lesson({
            name: f.name,
            path: f.path,
            downloadUrl: f.download_url,
            content,
          })
        }),
      )

      this._cache.set(languageId, lessons)
      return lessons
    } catch (error) {
      const fallback = this._loadFallback(languageId)
      if (fallback) {
        this._cache.set(languageId, fallback)
        return fallback
      }
      if (error.notFound) {
        this._cache.set(languageId, [])
        return []
      }
      throw error
    }
  }

  async _fetchRaw(url) {
    const res = await fetch(url)
    if (!res.ok) throw new Error(`Не удалось загрузить урок (${res.status})`)
    return res.text()
  }

  _loadFallback(languageId) {
    const items = fallbackData[languageId]
    if (!items || !items.length) return null
    return items.map(
      (item) => new Lesson({ name: item.name, path: item.name, downloadUrl: '', content: item.content }),
    )
  }
}

export const lessonService = new LessonService()
