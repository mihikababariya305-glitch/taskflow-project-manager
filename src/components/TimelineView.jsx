import { useMemo } from 'react'
import { ArrowRightLeft, Check, Pencil, Plus, Trash2 } from 'lucide-react'
import { formatDueDate, formatRelativeTime, getDueBucket } from '../utils/dateUtils'
import { getPriorityMeta, getStatusLabel, STATUSES } from '../utils/taskHelpers'

const GROUPS = [
  { id: 'overdue', label: 'Overdue', className: 'is-overdue' },
  { id: 'today', label: 'Due Today', className: 'is-today' },
  { id: 'tomorrow', label: 'Due Tomorrow', className: '' },
  { id: 'upcoming', label: 'Upcoming & Completed', className: '' },
  { id: 'none', label: 'Unscheduled', className: '' },
]

function ActivityIcon({ type }) {
  if (type === 'created') return <Plus size={12} />
  if (type === 'completed') return <Check size={12} />
  if (type === 'deleted') return <Trash2 size={12} />
  if (type === 'moved') return <ArrowRightLeft size={12} />
  return <Pencil size={12} />
}

export default function TimelineView({
  tasks,
  projects,
  activities,
  selectedProjectId,
  onEditTask,
}) {
  const projectMap = useMemo(
    () => Object.fromEntries(projects.map((p) => [p.id, p])),
    [projects],
  )

  const groupedTasks = useMemo(() => {
    const groups = { overdue: [], today: [], tomorrow: [], upcoming: [], none: [] }
    const sorted = [...tasks].sort((a, b) => {
      const aDate = a.dueDate ? new Date(`${a.dueDate}T00:00:00`).getTime() : Number.MAX_SAFE_INTEGER
      const bDate = b.dueDate ? new Date(`${b.dueDate}T00:00:00`).getTime() : Number.MAX_SAFE_INTEGER
      return aDate - bDate
    })
    sorted.forEach((task) => {
      const bucket = getDueBucket(task.dueDate, task.status)
      groups[bucket].push(task)
    })
    return groups
  }, [tasks])

  const filteredActivities = useMemo(() => {
    if (selectedProjectId === 'all') return activities
    return activities.filter((item) => item.projectId === selectedProjectId)
  }, [activities, selectedProjectId])

  return (
    <section className="timeline-layout" aria-label="Schedule timeline and activity log">
      <div className="panel-card">
        <div className="panel-header">
          <div>
            <h2 className="panel-title">Delivery Schedule</h2>
            <p className="panel-subtitle">Tasks grouped chronologically by deadline</p>
          </div>
          <span className="column-count">{tasks.length}</span>
        </div>

        <div className="panel-body">
          {GROUPS.map((group) => {
            const items = groupedTasks[group.id]
            if (items.length === 0) return null
            return (
              <div key={group.id} className="timeline-group">
                <div className={`timeline-group-label ${group.className}`}>
                  <span>{group.label}</span>
                  <span className="tabular">{items.length}</span>
                </div>
                {items.map((task) => {
                  const project = projectMap[task.projectId]
                  const statusColor =
                    STATUSES.find((s) => s.id === task.status)?.colorVar || 'var(--status-todo)'
                  const priority = getPriorityMeta(task.priority)

                  return (
                    <button
                      key={task.id}
                      type="button"
                      className="timeline-row"
                      onClick={() => onEditTask(task)}
                    >
                      <div className="timeline-row-left">
                        <span
                          className="column-status-dot"
                          style={{ backgroundColor: statusColor, flexShrink: 0 }}
                          aria-hidden="true"
                        />
                        <div className="timeline-row-text">
                          <div className={`timeline-row-title${task.status === 'done' ? ' is-done' : ''}`}>
                            {task.title}
                          </div>
                          <div className="timeline-row-meta">
                            {project ? `${project.name} · ` : ''}
                            {getStatusLabel(task.status)} · {formatDueDate(task.dueDate, task.status)}
                          </div>
                        </div>
                      </div>
                      <div className="timeline-row-right">
                        <span className={`priority-badge priority-${task.priority}`}>
                          <span className="priority-dot" aria-hidden="true" />
                          {priority.label}
                        </span>
                      </div>
                    </button>
                  )
                })}
              </div>
            )
          })}
        </div>
      </div>

      <div className="panel-card">
        <div className="panel-header">
          <div>
            <h2 className="panel-title">Activity Log</h2>
            <p className="panel-subtitle">Timestamped history of workspace changes</p>
          </div>
          <span className="column-count">{filteredActivities.length}</span>
        </div>

        <div className="panel-body">
          {filteredActivities.length === 0 ? (
            <p className="panel-subtitle">No activity recorded yet for this project.</p>
          ) : (
            <ul className="activity-list">
              {filteredActivities.map((entry) => (
                <li key={entry.id} className="activity-item">
                  <span
                    className={`activity-dot is-${entry.type}`}
                    aria-hidden="true"
                  >
                    <ActivityIcon type={entry.type} />
                  </span>
                  <div className="activity-content">
                    <span>
                      {entry.message} <strong>{entry.targetTitle}</strong>
                    </span>
                    <time className="activity-time" dateTime={entry.timestamp}>
                      {formatRelativeTime(entry.timestamp)}
                    </time>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  )
}
