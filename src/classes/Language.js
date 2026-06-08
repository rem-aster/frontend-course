export class Language {
  constructor({ id, name, level, description, topics = [], icon = '' }) {
    this.id = id
    this.name = name
    this.level = level
    this.description = description
    this.topics = topics
    this.icon = icon
  }

  get formattedLevel() {
    const map = {
      beginner: 'Начинающий',
      middle: 'Средний',
      advanced: 'Продвинутый',
    }
    return map[this.level] ?? this.level
  }

  get topicsCount() {
    return this.topics.length
  }
}
