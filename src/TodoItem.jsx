import './TodoItem.css'

export function TodoItem({
  task,
  isEditing,
  draftText,
  onDraftChange,
  onStartEdit,
  onSaveEdit,
  onCancelEdit,
  onDelete,
  onCopy,
}) {
  return (
    <li className="todo-item">
      {isEditing ? (
        <div className="todo-item__edit">
          <input
            className="todo-item__input"
            type="text"
            value={draftText}
            onChange={(e) => onDraftChange(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') onSaveEdit()
              if (e.key === 'Escape') onCancelEdit()
            }}
            autoFocus
          />
          <div className="todo-item__edit-actions">
            <button type="button" className="btn btn--primary" onClick={onSaveEdit}>
              Сохранить
            </button>
            <button type="button" className="btn" onClick={onCancelEdit}>
              Отмена
            </button>
          </div>
        </div>
      ) : (
        <>
          <span className="todo-item__text">{task.text}</span>
          <div className="todo-item__actions">
            <button type="button" className="btn" onClick={onStartEdit}>
              Изменить
            </button>
            <button type="button" className="btn" onClick={onCopy}>
              Копировать
            </button>
            <button type="button" className="btn btn--danger" onClick={onDelete}>
              Удалить
            </button>
          </div>
        </>
      )}
    </li>
  )
}
