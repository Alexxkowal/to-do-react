import { useEffect, useState } from 'react'
import { getInitialTasks, writeTasksToStorage } from './storage'
import { TodoItem } from './TodoItem.jsx'
import './App.css'

function createId() {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return crypto.randomUUID()
  }
  return `id-${Date.now()}-${Math.random().toString(16).slice(2)}`
}

export default function App() {
  const [tasks, setTasks] = useState(getInitialTasks)
  const [newTitle, setNewTitle] = useState('')
  const [editingId, setEditingId] = useState(null)
  const [editDraft, setEditDraft] = useState('')

  useEffect(() => {
    writeTasksToStorage(tasks)
  }, [tasks])

  function handleAddSubmit(e) {
    e.preventDefault()
    const text = newTitle.trim()
    if (!text) return
    setTasks((prev) => [{ id: createId(), text }, ...prev])
    setNewTitle('')
  }

  function handleDelete(id) {
    setTasks((prev) => prev.filter((t) => t.id !== id))
    if (editingId === id) {
      setEditingId(null)
      setEditDraft('')
    }
  }

  function handleCopy(id) {
    const target = tasks.find((t) => t.id === id)
    if (!target) return
    setTasks((prev) => [{ id: createId(), text: target.text }, ...prev])
  }

  function handleStartEdit(id) {
    const target = tasks.find((t) => t.id === id)
    if (!target) return
    setEditingId(id)
    setEditDraft(target.text)
  }

  function handleSaveEdit() {
    if (!editingId) return
    const next = editDraft.trim()
    if (!next) return
    setTasks((prev) =>
      prev.map((t) => (t.id === editingId ? { ...t, text: next } : t)),
    )
    setEditingId(null)
    setEditDraft('')
  }

  function handleCancelEdit() {
    setEditingId(null)
    setEditDraft('')
  }

  return (
    <div className="app">
      <header className="app__header">
        <h1 className="app__title">Сервис To-Do</h1>
        <p className="app__subtitle">
          Без сервера: список остаётся после перезагрузки страницы.
        </p>
      </header>

      <form className="add-form" onSubmit={handleAddSubmit}>
        <label className="add-form__label" htmlFor="new-task">
          Новая задача
        </label>
        <div className="add-form__row">
          <input
            id="new-task"
            className="add-form__input"
            type="text"
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            placeholder="Например: сходить за хлебом"
            autoComplete="off"
          />
          <button type="submit" className="btn btn--primary">
            Добавить
          </button>
        </div>
      </form>

      <section className="list-section" aria-labelledby="list-heading">
        <h2 id="list-heading" className="list-section__title">
          Текущие задачи
        </h2>
        {tasks.length === 0 ? (
          <p className="list-section__empty">Пока пусто — добавьте первую.</p>
        ) : (
          <ul className="todo-list">
            {tasks.map((task) => (
              <TodoItem
                key={task.id}
                task={task}
                isEditing={editingId === task.id}
                draftText={editDraft}
                onDraftChange={setEditDraft}
                onStartEdit={() => handleStartEdit(task.id)}
                onSaveEdit={handleSaveEdit}
                onCancelEdit={handleCancelEdit}
                onDelete={() => handleDelete(task.id)}
                onCopy={() => handleCopy(task.id)}
              />
            ))}
          </ul>
        )}
      </section>
    </div>
  )
}
