import { Language } from '@/classes/Language'

const catalog = [
  {
    id: 'python',
    name: 'Python',
    level: 'beginner',
    icon: '🐍',
    description:
      'Высокоуровневый язык с простым синтаксисом. Отлично подходит для старта в программировании, анализа данных и веб-разработки.',
    topics: ['Синтаксис', 'Переменные и типы', 'Функции', 'Коллекции', 'ООП'],
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    level: 'beginner',
    icon: '🟨',
    description:
      'Язык веба, работающий в любом браузере. Основа фронтенд-разработки и интерактивных интерфейсов.',
    topics: ['Переменные', 'Функции', 'DOM', 'Асинхронность', 'Модули'],
  },
  {
    id: 'go',
    name: 'Go',
    level: 'middle',
    icon: '🐹',
    description:
      'Компилируемый язык от Google с акцентом на простоту и многопоточность. Популярен в бэкенде и инфраструктуре.',
    topics: ['Типы', 'Горутины', 'Каналы', 'Интерфейсы', 'Пакеты'],
  },
  {
    id: 'typescript',
    name: 'TypeScript',
    level: 'middle',
    icon: '🔷',
    description:
      'Надстройка над JavaScript со статической типизацией. Делает крупные проекты надёжнее и удобнее в поддержке.',
    topics: ['Типы', 'Интерфейсы', 'Дженерики', 'Утилиты типов', 'Настройка'],
  },
  {
    id: 'rust',
    name: 'Rust',
    level: 'advanced',
    icon: '🦀',
    description:
      'Системный язык с упором на безопасность памяти без сборщика мусора. Подходит для высокопроизводительных программ.',
    topics: ['Владение', 'Заимствование', 'Типы', 'Трейты', 'Конкурентность'],
  },
  {
    id: 'cpp',
    name: 'C++',
    level: 'advanced',
    icon: '⚙️',
    description:
      'Мощный компилируемый язык для системного и игрового программирования. Даёт полный контроль над ресурсами.',
    topics: ['Указатели', 'Классы', 'Шаблоны', 'STL', 'Управление памятью'],
  },
]

export const languages = catalog.map((item) => new Language(item))

export function getLanguageById(id) {
  return languages.find((language) => language.id === id) ?? null
}
