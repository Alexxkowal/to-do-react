import { defaultItems, storageKey } from './constants'

function isTaskList(value) {
  if (!Array.isArray(value)) return false
  return value.every(
    (item) =>
      item &&
      typeof item === 'object' &&
      typeof item.id === 'string' &&
      typeof item.text === 'string',
  )
}

export function readTasksFromStorage() {
  try {
    const raw = localStorage.getItem(storageKey)
    if (!raw) return null
    const parsed = JSON.parse(raw)
    return isTaskList(parsed) ? parsed : null
  } catch {
    return null
  }
}

export function getInitialTasks() {
  const stored = readTasksFromStorage()
  if (stored) return stored
  return defaultItems.map((item) => ({ ...item }))
}

export function writeTasksToStorage(tasks) {
  localStorage.setItem(storageKey, JSON.stringify(tasks))
}
