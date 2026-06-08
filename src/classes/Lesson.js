export class Lesson {
  constructor({ name, path, downloadUrl, content = '' }) {
    this.fileName = name
    this.path = path
    this.downloadUrl = downloadUrl
    this.content = content
  }

  get id() {
    return this.fileName.replace(/\.md$/i, '')
  }

  get order() {
    const match = this.fileName.match(/^(\d+)/)
    return match ? Number(match[1]) : 0
  }

  get title() {
    const match = this.content.match(/^#\s+(.+)$/m)
    if (match) return match[1].trim()
    return this.order ? `Урок ${this.order}` : this.id
  }
}
