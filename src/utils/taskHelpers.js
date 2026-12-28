import { getDueBucket } from './dateUtils'

export const STATUSES = [
  { id: 'todo', label: 'To Do', colorVar: 'var(--status-todo)' },
  { id: 'in-progress', label: 'In Progress', colorVar: 'var(--status-in-progress)' },
  { id: 'in-review', label: 'In Review', colorVar: 'var(--status-in-review)' },
  { id: 'done', label: 'Done', colorVar: 'var(--status-done)' },
]

export const PRIORITIES = [
  { id: 'urgent', label: 'Urgent', rank: 0 },
  { id: 'high', label: 'High', rank: 1 },
  { id: 'medium', label: 'Medium', rank: 2 },
  { id: 'low', label: 'Low', rank: 3 },
]

export const PROJECT_COLORS = [
  '#2D6A4F',
  '#2563EB',
  '#B45309',
  '#0F766E',
  '#BE123C',
  '#475569',
]

export function generateId(prefix = 'id') {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`
}

export function getStatusLabel(statusId) {
  return STATUSES.find((s) => s.id === statusId)?.label || 'To Do'
}

export function getNextStatus(statusId) {
  const index = STATUSES.findIndex((s) => s.id === statusId)
  if (index === -1) return STATUSES[0].id
  return STATUSES[(index + 1) % STATUSES.length].id
}

export function getPriorityMeta(priorityId) {
  return PRIORITIES.find((p) => p.id === priorityId) || PRIORITIES[2]
}

export function getInitials(name = '') {
  const parts = name.trim().split(/\s+/).filter(Boolean)
  if (parts.length === 0) return 'TF'
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase()
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase()
}

export function filterTasks(tasks, { projectId, searchQuery, priorityFilter, dueFilter, tagFilter }) {
  const query = searchQuery.trim().toLowerCase()

  return tasks.filter((task) => {
    if (projectId !== 'all' && task.projectId !== projectId) return false
    if (priorityFilter !== 'all' && task.priority !== priorityFilter) return false

    if (tagFilter !== 'all' && !(task.tags || []).includes(tagFilter)) return false

    if (dueFilter !== 'all') {
      const bucket = getDueBucket(task.dueDate, task.status)
      if (dueFilter === 'overdue' && bucket !== 'overdue') return false
      if (dueFilter === 'today' && bucket !== 'today') return false
      if (dueFilter === 'upcoming' && bucket !== 'tomorrow' && bucket !== 'upcoming') return false
      if (dueFilter === 'none' && bucket !== 'none') return false
    }

    if (query) {
      const haystack = [
        task.title,
        task.description,
        task.assignee,
        ...(task.tags || []),
        ...(task.subtasks || []).map((s) => s.text),
      ]
        .join(' ')
        .toLowerCase()
      if (!haystack.includes(query)) return false
    }

    return true
  })
}

export function sortTasks(tasks, sortBy, sortDir) {
  const dir = sortDir === 'desc' ? -1 : 1
  return [...tasks].sort((a, b) => {
    if (sortBy === 'priority') {
      return (getPriorityMeta(a.priority).rank - getPriorityMeta(b.priority).rank) * dir
    }
    if (sortBy === 'dueDate') {
      const aDate = a.dueDate ? new Date(`${a.dueDate}T00:00:00`).getTime() : Number.MAX_SAFE_INTEGER
      const bDate = b.dueDate ? new Date(`${b.dueDate}T00:00:00`).getTime() : Number.MAX_SAFE_INTEGER
      return (aDate - bDate) * dir
    }
    if (sortBy === 'status') {
      const aIdx = STATUSES.findIndex((s) => s.id === a.status)
      const bIdx = STATUSES.findIndex((s) => s.id === b.status)
      return (aIdx - bIdx) * dir
    }
    return a.title.localeCompare(b.title) * dir
  })
}

export function computeStats(tasks) {
  const total = tasks.length
  const completed = tasks.filter((t) => t.status === 'done').length
  const overdue = tasks.filter((t) => getDueBucket(t.dueDate, t.status) === 'overdue').length
  const dueToday = tasks.filter(
    (t) => t.status !== 'done' && getDueBucket(t.dueDate, t.status) === 'today',
  ).length
  const completionPct = total === 0 ? 0 : Math.round((completed / total) * 100)

  return { total, completed, overdue, dueToday, completionPct }
}

export function collectTags(tasks) {
  const set = new Set()
  tasks.forEach((task) => {
    ;(task.tags || []).forEach((tag) => set.add(tag))
  })
  return Array.from(set).sort((a, b) => a.localeCompare(b))
}
