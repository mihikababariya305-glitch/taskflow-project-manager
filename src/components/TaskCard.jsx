import { useEffect, useRef, useState } from 'react'
import {
  ArrowRight,
  Calendar,
  CheckSquare,
  Copy,
  MoreHorizontal,
  Pencil,
  Trash2,
} from 'lucide-react'
import { formatDueDate, getDueBucket } from '../utils/dateUtils'
import { getInitials, getPriorityMeta, STATUSES } from '../utils/taskHelpers'

export default function TaskCard({
  task,
  project,
  showProjectBadge,
  onEdit,
  onMove,
  onDuplicate,
  onDelete,
  onDragStart,
  onDragEnd,
  isDragging,
}) {
  const [menuOpen, setMenuOpen] = useState(false)
  const menuRef = useRef(null)

  useEffect(() => {
    if (!menuOpen) return
    const handleOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMenuOpen(false)
      }
    }
    document.addEventListener('mousedown', handleOutside)
    return () => document.removeEventListener('mousedown', handleOutside)
  }, [menuOpen])

  const priority = getPriorityMeta(task.priority)
  const dueBucket = getDueBucket(task.dueDate, task.status)
  const subtasks = task.subtasks || []
  const doneSubtasks = subtasks.filter((s) => s.done).length
  const subtaskPct = subtasks.length ? Math.round((doneSubtasks / subtasks.length) * 100) : 0

  return (
    <article
      className={`task-card${isDragging ? ' is-dragging' : ''}`}
      draggable
      onDragStart={(e) => {
        e.dataTransfer.effectAllowed = 'move'
        e.dataTransfer.setData('text/plain', task.id)
        onDragStart(task.id)
      }}
      onDragEnd={onDragEnd}
    >
      <div className="task-card-top">
        <span className={`priority-badge priority-${task.priority}`}>
          <span className="priority-dot" aria-hidden="true" />
          {priority.label}
        </span>

        <div className="card-menu-wrap" ref={menuRef}>
          <button
            type="button"
            className="card-action-btn"
            aria-label={`Actions for ${task.title}`}
            aria-expanded={menuOpen}
            onClick={(e) => {
              e.stopPropagation()
              setMenuOpen((prev) => !prev)
            }}
          >
            <MoreHorizontal size={16} />
          </button>

          {menuOpen && (
            <div className="card-dropdown" role="menu">
              <button
                type="button"
                role="menuitem"
                className="card-dropdown-item"
                onClick={() => {
                  setMenuOpen(false)
                  onEdit(task)
                }}
              >
                <Pencil size={13} />
                Edit task
              </button>
              <button
                type="button"
                role="menuitem"
                className="card-dropdown-item"
                onClick={() => {
                  setMenuOpen(false)
                  onDuplicate(task.id)
                }}
              >
                <Copy size={13} />
                Duplicate
              </button>
              <div className="card-dropdown-sep" />
              {STATUSES.filter((s) => s.id !== task.status).map((status) => (
                <button
                  key={status.id}
                  type="button"
                  role="menuitem"
                  className="card-dropdown-item"
                  onClick={() => {
                    setMenuOpen(false)
                    onMove(task.id, status.id)
                  }}
                >
                  <ArrowRight size={13} />
                  Move to {status.label}
                </button>
              ))}
              <div className="card-dropdown-sep" />
              <button
                type="button"
                role="menuitem"
                className="card-dropdown-item is-danger"
                onClick={() => {
                  setMenuOpen(false)
                  onDelete(task.id)
                }}
              >
                <Trash2 size={13} />
                Delete
              </button>
            </div>
          )}
        </div>
      </div>

      <button
        type="button"
        className={`task-title-btn${task.status === 'done' ? ' is-done' : ''}`}
        onClick={() => onEdit(task)}
      >
        {task.title}
      </button>

      {task.description && <p className="task-desc">{task.description}</p>}

      {showProjectBadge && project && (
        <div className="task-project-pill">
          <span
            className="project-dot"
            style={{ backgroundColor: project.color }}
            aria-hidden="true"
          />
          <span>{project.name}</span>
        </div>
      )}

      {task.tags && task.tags.length > 0 && (
        <div className="task-tags">
          {task.tags.slice(0, 3).map((tag) => (
            <span key={tag} className="tag-chip">
              #{tag}
            </span>
          ))}
          {task.tags.length > 3 && (
            <span className="tag-chip">+{task.tags.length - 3}</span>
          )}
        </div>
      )}

      {subtasks.length > 0 && (
        <div className="task-subtask-bar" title={`${doneSubtasks} of ${subtasks.length} subtasks done`}>
          <CheckSquare size={12} aria-hidden="true" />
          <div className="subtask-track">
            <div className="subtask-fill" style={{ width: `${subtaskPct}%` }} />
          </div>
          <span>
            {doneSubtasks}/{subtasks.length}
          </span>
        </div>
      )}

      <div className="task-card-footer">
        <span
          className={`due-pill${
            dueBucket === 'overdue'
              ? ' is-overdue'
              : dueBucket === 'today' && task.status !== 'done'
                ? ' is-today'
                : ''
          }`}
        >
          <Calendar size={12} aria-hidden="true" />
          {formatDueDate(task.dueDate, task.status)}
        </span>

        <span className="assignee-avatar" title={task.assignee || 'Unassigned'}>
          {getInitials(task.assignee)}
        </span>
      </div>
    </article>
  )
}
