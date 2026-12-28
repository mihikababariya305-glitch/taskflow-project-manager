const STORAGE_KEY = 'taskflow_workspace_state_v1'
const THEME_KEY = 'taskflow_theme_preference'

export function loadWorkspaceState(fallback) {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return fallback
    const parsed = JSON.parse(raw)
    if (
      !parsed ||
      !Array.isArray(parsed.projects) ||
      !Array.isArray(parsed.tasks) ||
      !Array.isArray(parsed.activities)
    ) {
      return fallback
    }
    return parsed
  } catch {
    return fallback
  }
}

export function saveWorkspaceState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  } catch {
    // Ignore storage quota or private browsing errors gracefully
  }
}

export function loadTheme() {
  try {
    const saved = localStorage.getItem(THEME_KEY)
    if (saved === 'light' || saved === 'dark') return saved
  } catch {
    // Ignore storage errors
  }
  if (typeof window !== 'undefined' && window.matchMedia?.('(prefers-color-scheme: dark)').matches) {
    return 'dark'
  }
  return 'light'
}

export function saveTheme(theme) {
  try {
    localStorage.setItem(THEME_KEY, theme)
  } catch {
    // Ignore storage errors
  }
}

function triggerDownload(content, filename, mimeType) {
  const blob = new Blob([content], { type: mimeType })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  URL.revokeObjectURL(url)
}

export function exportAsJSON(projects, tasks, activities) {
  const payload = {
    exportedAt: new Date().toISOString(),
    app: 'TaskFlow',
    version: 1,
    projects,
    tasks,
    activities,
  }
  const dateStamp = new Date().toISOString().slice(0, 10)
  triggerDownload(
    JSON.stringify(payload, null, 2),
    `taskflow-backup-${dateStamp}.json`,
    'application/json',
  )
}

function escapeCSV(value) {
  const str = String(value ?? '')
  if (/[",\n\r]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`
  }
  return str
}

export function exportTasksAsCSV(projects, tasks) {
  const projectMap = Object.fromEntries(projects.map((p) => [p.id, p.name]))
  const headers = [
    'ID',
    'Title',
    'Description',
    'Project',
    'Status',
    'Priority',
    'Assignee',
    'Due Date',
    'Tags',
    'Subtasks Completed',
    'Created At',
  ]
  const rows = tasks.map((task) => {
    const doneCount = (task.subtasks || []).filter((s) => s.done).length
    const totalCount = (task.subtasks || []).length
    return [
      task.id,
      task.title,
      task.description,
      projectMap[task.projectId] || 'Unassigned',
      task.status,
      task.priority,
      task.assignee,
      task.dueDate,
      (task.tags || []).join('; '),
      `${doneCount}/${totalCount}`,
      task.createdAt,
    ]
      .map(escapeCSV)
      .join(',')
  })

  const dateStamp = new Date().toISOString().slice(0, 10)
  triggerDownload([headers.join(','), ...rows].join('\n'), `taskflow-tasks-${dateStamp}.csv`, 'text/csv;charset=utf-8;')
}
