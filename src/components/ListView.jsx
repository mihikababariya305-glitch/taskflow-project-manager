import { useMemo, useState } from 'react'
import { ArrowDown, ArrowUp, ArrowUpDown, Calendar, CheckSquare, Pencil, Trash2 } from 'lucide-react'
import { formatDueDate, getDueBucket } from '../utils/dateUtils'
import {
  getInitials,
  getNextStatus,
  getPriorityMeta,
  getStatusLabel,
  sortTasks,
  STATUSES,
} from '../utils/taskHelpers'

export default function ListView({
  tasks,
  projects,
  onEditTask,
  onMoveTask,
  onDeleteTask,
}) {
  const [sortBy, setSortBy] = useState('dueDate')
  const [sortDir, setSortDir] = useState('asc')

  const projectMap = useMemo(
    () => Object.fromEntries(projects.map((p) => [p.id, p])),
    [projects],
  )

  const sortedTasks = useMemo(
    () => sortTasks(tasks, sortBy, sortDir),
    [tasks, sortBy, sortDir],
  )

  const handleSort = (column) => {
    if (sortBy === column) {
      setSortDir((prev) => (prev === 'asc' ? 'desc' : 'asc'))
    } else {
      setSortBy(column)
      setSortDir('asc')
    }
  }

  const renderSortIcon = (column) => {
    if (sortBy !== column) return <ArrowUpDown size={13} />
    return sortDir === 'asc' ? <ArrowUp size={13} /> : <ArrowDown size={13} />
  }

  return (
    <section className="table-card" aria-label="Task list view">
      <div className="table-scroll">
        <table className="task-table">
          <thead>
            <tr>
              <th>
                <button
                  type="button"
                  className={`sort-btn${sortBy === 'title' ? ' is-active' : ''}`}
                  onClick={() => handleSort('title')}
                >
                  Task {renderSortIcon('title')}
                </button>
              </th>
              <th>
                <button
                  type="button"
                  className={`sort-btn${sortBy === 'status' ? ' is-active' : ''}`}
                  onClick={() => handleSort('status')}
                >
                  Status {renderSortIcon('status')}
                </button>
              </th>
              <th>
                <button
                  type="button"
                  className={`sort-btn${sortBy === 'priority' ? ' is-active' : ''}`}
                  onClick={() => handleSort('priority')}
                >
                  Priority {renderSortIcon('priority')}
                </button>
              </th>
              <th>Project</th>
              <th>
                <button
                  type="button"
                  className={`sort-btn${sortBy === 'dueDate' ? ' is-active' : ''}`}
                  onClick={() => handleSort('dueDate')}
                >
                  Due Date {renderSortIcon('dueDate')}
                </button>
              </th>
              <th>Owner</th>
              <th style={{ textAlign: 'right' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {sortedTasks.map((task) => {
              const project = projectMap[task.projectId]
              const priority = getPriorityMeta(task.priority)
              const statusColor =
                STATUSES.find((s) => s.id === task.status)?.colorVar || 'var(--status-todo)'
              const dueBucket = getDueBucket(task.dueDate, task.status)
              const subtasks = task.subtasks || []
              const doneSubtasks = subtasks.filter((s) => s.done).length

              return (
                <tr key={task.id}>
                  <td>
                    <div className="table-task-cell">
                      <button
                        type="button"
                        className={`task-title-btn${task.status === 'done' ? ' is-done' : ''}`}
                        onClick={() => onEditTask(task)}
                      >
                        {task.title}
                      </button>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                        {subtasks.length > 0 && (
                          <span className="due-pill">
                            <CheckSquare size={11} aria-hidden="true" />
                            {doneSubtasks}/{subtasks.length}
                          </span>
                        )}
                        {(task.tags || []).slice(0, 2).map((tag) => (
                          <span key={tag} className="tag-chip">
                            #{tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </td>
                  <td>
                    <button
                      type="button"
                      className="table-status-btn"
                      onClick={() => onMoveTask(task.id, getNextStatus(task.status))}
                      title="Click to cycle status"
                    >
                      <span
                        className="column-status-dot"
                        style={{ backgroundColor: statusColor, width: 7, height: 7 }}
                        aria-hidden="true"
                      />
                      {getStatusLabel(task.status)}
                    </button>
                  </td>
                  <td>
                    <span className={`priority-badge priority-${task.priority}`}>
                      <span className="priority-dot" aria-hidden="true" />
                      {priority.label}
                    </span>
                  </td>
                  <td>
                    {project && (
                      <span className="task-project-pill">
                        <span
                          className="project-dot"
                          style={{ backgroundColor: project.color }}
                          aria-hidden="true"
                        />
                        {project.name}
                      </span>
                    )}
                  </td>
                  <td>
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
                  </td>
                  <td>
                    <span className="assignee-avatar" title={task.assignee || 'Unassigned'}>
                      {getInitials(task.assignee)}
                    </span>
                  </td>
                  <td>
                    <div className="table-row-actions">
                      <button
                        type="button"
                        className="card-action-btn"
                        onClick={() => onEditTask(task)}
                        aria-label={`Edit ${task.title}`}
                        title="Edit task"
                      >
                        <Pencil size={14} />
                      </button>
                      <button
                        type="button"
                        className="card-action-btn"
                        onClick={() => onDeleteTask(task.id)}
                        aria-label={`Delete ${task.title}`}
                        title="Delete task"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </section>
  )
}
