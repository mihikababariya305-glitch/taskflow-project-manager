import { useState } from 'react'
import { Plus, Trash2, X } from 'lucide-react'
import { generateId, PRIORITIES, STATUSES } from '../utils/taskHelpers'

export default function TaskModal({
  task,
  defaultStatus,
  defaultProjectId,
  projects,
  onSave,
  onDelete,
  onClose,
}) {
  const isEditing = Boolean(task)

  const [title, setTitle] = useState(task?.title || '')
  const [description, setDescription] = useState(task?.description || '')
  const [projectId, setProjectId] = useState(
    task?.projectId || defaultProjectId || projects[0]?.id || '',
  )
  const [status, setStatus] = useState(task?.status || defaultStatus || 'todo')
  const [priority, setPriority] = useState(task?.priority || 'medium')
  const [assignee, setAssignee] = useState(task?.assignee || 'Mihika Babariya')
  const [dueDate, setDueDate] = useState(task?.dueDate || '')
  const [tagsText, setTagsText] = useState((task?.tags || []).join(', '))
  const [subtasks, setSubtasks] = useState(task?.subtasks || [])
  const [newSubtask, setNewSubtask] = useState('')
  const [error, setError] = useState('')

  const handleAddSubtask = () => {
    const trimmed = newSubtask.trim()
    if (!trimmed) return
    setSubtasks((prev) => [...prev, { id: generateId('st'), text: trimmed, done: false }])
    setNewSubtask('')
  }

  const handleToggleSubtask = (id) => {
    setSubtasks((prev) =>
      prev.map((item) => (item.id === id ? { ...item, done: !item.done } : item)),
    )
  }

  const handleRemoveSubtask = (id) => {
    setSubtasks((prev) => prev.filter((item) => item.id !== id))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!title.trim()) {
      setError('Please enter a task title.')
      return
    }
    const parsedTags = tagsText
      .split(',')
      .map((t) => t.trim().replace(/^#/, ''))
      .filter(Boolean)
      .slice(0, 8)

    onSave({
      title: title.trim(),
      description: description.trim(),
      projectId,
      status,
      priority,
      assignee: assignee.trim() || 'Mihika Babariya',
      dueDate,
      tags: Array.from(new Set(parsedTags)),
      subtasks,
    })
  }

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="task-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <form className="modal-dialog" onSubmit={handleSubmit}>
        <div className="modal-header">
          <h2 id="task-modal-title" className="modal-title">
            {isEditing ? 'Edit Task' : 'Create New Task'}
          </h2>
          <button
            type="button"
            className="card-action-btn"
            onClick={onClose}
            aria-label="Close modal"
          >
            <X size={18} />
          </button>
        </div>

        <div className="modal-body">
          <div className="form-field">
            <label htmlFor="task-title-input" className="form-label">
              Title *
            </label>
            <input
              id="task-title-input"
              type="text"
              className="form-input"
              value={title}
              onChange={(e) => {
                setTitle(e.target.value)
                if (error) setError('')
              }}
              placeholder="e.g., Implement API error boundary"
              autoFocus
            />
            {error && <span className="form-error">{error}</span>}
          </div>

          <div className="form-field">
            <label htmlFor="task-desc-input" className="form-label">
              Description
            </label>
            <textarea
              id="task-desc-input"
              className="form-textarea"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Add acceptance criteria, technical notes, or context..."
            />
          </div>

          <div className="form-row">
            <div className="form-field">
              <label htmlFor="task-project-select" className="form-label">
                Project
              </label>
              <select
                id="task-project-select"
                className="form-select"
                value={projectId}
                onChange={(e) => setProjectId(e.target.value)}
              >
                {projects.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-field">
              <label htmlFor="task-status-select" className="form-label">
                Status
              </label>
              <select
                id="task-status-select"
                className="form-select"
                value={status}
                onChange={(e) => setStatus(e.target.value)}
              >
                {STATUSES.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="form-row">
            <div className="form-field">
              <label htmlFor="task-priority-select" className="form-label">
                Priority
              </label>
              <select
                id="task-priority-select"
                className="form-select"
                value={priority}
                onChange={(e) => setPriority(e.target.value)}
              >
                {PRIORITIES.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-field">
              <label htmlFor="task-due-input" className="form-label">
                Due Date
              </label>
              <input
                id="task-due-input"
                type="date"
                className="form-input"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-field">
              <label htmlFor="task-assignee-input" className="form-label">
                Assignee
              </label>
              <input
                id="task-assignee-input"
                type="text"
                className="form-input"
                value={assignee}
                onChange={(e) => setAssignee(e.target.value)}
                placeholder="e.g., Mihika Babariya"
              />
            </div>

            <div className="form-field">
              <label htmlFor="task-tags-input" className="form-label">
                Tags (comma separated)
              </label>
              <input
                id="task-tags-input"
                type="text"
                className="form-input"
                value={tagsText}
                onChange={(e) => setTagsText(e.target.value)}
                placeholder="React, UI, API"
              />
            </div>
          </div>

          <div className="form-field">
            <span className="form-label">Subtasks ({subtasks.filter((s) => s.done).length}/{subtasks.length})</span>
            <div className="subtasks-box">
              {subtasks.map((item) => (
                <div key={item.id} className="subtask-item">
                  <label className="subtask-check-label">
                    <input
                      type="checkbox"
                      checked={item.done}
                      onChange={() => handleToggleSubtask(item.id)}
                    />
                    <span className={item.done ? 'is-done' : ''}>{item.text}</span>
                  </label>
                  <button
                    type="button"
                    className="card-action-btn"
                    onClick={() => handleRemoveSubtask(item.id)}
                    aria-label={`Remove subtask ${item.text}`}
                  >
                    <Trash2 size={13} />
                  </button>
                </div>
              ))}

              <div className="subtask-add-row">
                <input
                  id="new-subtask-input"
                  type="text"
                  className="form-input"
                  value={newSubtask}
                  onChange={(e) => setNewSubtask(e.target.value)}
                  placeholder="Add a checklist item..."
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault()
                      handleAddSubtask()
                    }
                  }}
                />
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={handleAddSubtask}
                >
                  <Plus size={15} />
                  Add
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="modal-footer">
          {isEditing && (
            <button
              id="btn-delete-task-modal"
              type="button"
              className="btn btn-ghost"
              style={{ color: 'var(--danger)' }}
              onClick={() => onDelete(task.id)}
            >
              <Trash2 size={15} />
              Delete
            </button>
          )}
          <div className="modal-footer-right">
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button id="btn-save-task" type="submit" className="btn btn-primary">
              {isEditing ? 'Save Changes' : 'Create Task'}
            </button>
          </div>
        </div>
      </form>
    </div>
  )
}
