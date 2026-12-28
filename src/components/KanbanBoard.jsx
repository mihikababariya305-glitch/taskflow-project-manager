import { useState } from 'react'
import { Plus } from 'lucide-react'
import { STATUSES } from '../utils/taskHelpers'
import TaskCard from './TaskCard'

export default function KanbanBoard({
  tasks,
  projects,
  selectedProjectId,
  defaultProjectId,
  onQuickAdd,
  onOpenNewTask,
  onEditTask,
  onMoveTask,
  onDuplicateTask,
  onDeleteTask,
}) {
  const [draggingId, setDraggingId] = useState(null)
  const [dragOverStatus, setDragOverStatus] = useState(null)
  const [quickAddCol, setQuickAddCol] = useState(null)
  const [quickTitle, setQuickTitle] = useState('')

  const projectMap = Object.fromEntries(projects.map((p) => [p.id, p]))

  const handleDragOver = (e, statusId) => {
    e.preventDefault()
    e.dataTransfer.dropEffect = 'move'
    if (dragOverStatus !== statusId) {
      setDragOverStatus(statusId)
    }
  }

  const handleDrop = (e, statusId) => {
    e.preventDefault()
    const taskId = e.dataTransfer.getData('text/plain') || draggingId
    if (taskId) {
      onMoveTask(taskId, statusId)
    }
    setDraggingId(null)
    setDragOverStatus(null)
  }

  const handleQuickSubmit = (e, statusId) => {
    e.preventDefault()
    const trimmed = quickTitle.trim()
    if (!trimmed) return
    onQuickAdd({
      title: trimmed,
      status: statusId,
      projectId: selectedProjectId === 'all' ? defaultProjectId : selectedProjectId,
      priority: 'medium',
      assignee: 'Mihika Babariya',
      dueDate: '',
      tags: [],
      subtasks: [],
    })
    setQuickTitle('')
    setQuickAddCol(null)
  }

  return (
    <section className="kanban-board" aria-label="Kanban task board">
      {STATUSES.map((status) => {
        const colTasks = tasks.filter((t) => t.status === status.id)
        const isOver = dragOverStatus === status.id

        return (
          <div
            key={status.id}
            id={`kanban-col-${status.id}`}
            className={`kanban-column${isOver ? ' is-drag-over' : ''}`}
            onDragOver={(e) => handleDragOver(e, status.id)}
            onDragLeave={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget)) {
                setDragOverStatus(null)
              }
            }}
            onDrop={(e) => handleDrop(e, status.id)}
          >
            <div className="column-header">
              <div className="column-title-group">
                <span
                  className="column-status-dot"
                  style={{ backgroundColor: status.colorVar }}
                  aria-hidden="true"
                />
                <h2 className="column-title">{status.label}</h2>
                <span className="column-count">{colTasks.length}</span>
              </div>
              <button
                type="button"
                className="column-add-icon"
                onClick={() => onOpenNewTask(status.id)}
                aria-label={`Add task to ${status.label}`}
                title={`Add task to ${status.label}`}
              >
                <Plus size={15} />
              </button>
            </div>

            <div className="column-list">
              {colTasks.length === 0 ? (
                <div className="column-empty">
                  Drop a task here or add a new one
                </div>
              ) : (
                colTasks.map((task) => (
                  <TaskCard
                    key={task.id}
                    task={task}
                    project={projectMap[task.projectId]}
                    showProjectBadge={selectedProjectId === 'all'}
                    onEdit={onEditTask}
                    onMove={onMoveTask}
                    onDuplicate={onDuplicateTask}
                    onDelete={onDeleteTask}
                    onDragStart={setDraggingId}
                    onDragEnd={() => {
                      setDraggingId(null)
                      setDragOverStatus(null)
                    }}
                    isDragging={draggingId === task.id}
                  />
                ))
              )}
            </div>

            {quickAddCol === status.id ? (
              <form
                className="quick-add-form"
                onSubmit={(e) => handleQuickSubmit(e, status.id)}
              >
                <input
                  type="text"
                  className="quick-add-input"
                  value={quickTitle}
                  onChange={(e) => setQuickTitle(e.target.value)}
                  placeholder="Task title..."
                  aria-label="Quick add task title"
                  autoFocus
                  onKeyDown={(e) => {
                    if (e.key === 'Escape') {
                      setQuickAddCol(null)
                      setQuickTitle('')
                    }
                  }}
                />
                <div className="quick-add-actions">
                  <button type="submit" className="btn btn-primary btn-sm">
                    Add Task
                  </button>
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm"
                    onClick={() => {
                      setQuickAddCol(null)
                      setQuickTitle('')
                    }}
                  >
                    Cancel
                  </button>
                </div>
              </form>
            ) : (
              <button
                type="button"
                className="quick-add-trigger"
                onClick={() => {
                  setQuickAddCol(status.id)
                  setQuickTitle('')
                }}
              >
                <Plus size={14} />
                Add task
              </button>
            )}
          </div>
        )
      })}
    </section>
  )
}
