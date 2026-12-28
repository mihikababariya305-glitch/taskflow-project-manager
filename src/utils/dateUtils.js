/**
 * Returns an ISO date string (YYYY-MM-DD) offset by a given number of days from today.
 */
export function getRelativeDateISO(offsetDays = 0) {
  const date = new Date()
  date.setHours(0, 0, 0, 0)
  date.setDate(date.getDate() + offsetDays)
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

/**
 * Classifies a YYYY-MM-DD due date relative to today.
 * Returns 'overdue' | 'today' | 'tomorrow' | 'upcoming' | 'none'.
 */
export function getDueBucket(dueDate, status) {
  if (!dueDate) return 'none'
  const today = new Date()
  today.setHours(0, 0, 0, 0)

  const target = new Date(`${dueDate}T00:00:00`)
  if (Number.isNaN(target.getTime())) return 'none'

  const diffDays = Math.round((target.getTime() - today.getTime()) / (1000 * 60 * 60 * 24))

  if (diffDays < 0) return status === 'done' ? 'upcoming' : 'overdue'
  if (diffDays === 0) return 'today'
  if (diffDays === 1) return 'tomorrow'
  return 'upcoming'
}

/**
 * Formats a YYYY-MM-DD date string into a crisp human-readable label.
 */
export function formatDueDate(dueDate, status) {
  if (!dueDate) return 'No due date'
  const today = new Date()
  today.setHours(0, 0, 0, 0)

  const target = new Date(`${dueDate}T00:00:00`)
  if (Number.isNaN(target.getTime())) return dueDate

  const diffDays = Math.round((target.getTime() - today.getTime()) / (1000 * 60 * 60 * 24))

  if (status !== 'done') {
    if (diffDays === -1) return 'Yesterday'
    if (diffDays < -1) return `${Math.abs(diffDays)}d overdue`
    if (diffDays === 0) return 'Today'
    if (diffDays === 1) return 'Tomorrow'
  }

  const sameYear = target.getFullYear() === today.getFullYear()
  return target.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    ...(sameYear ? {} : { year: 'numeric' }),
  })
}

/**
 * Formats an ISO timestamp into a concise relative time string (e.g., "12m ago").
 */
export function formatRelativeTime(isoTimestamp) {
  const timestamp = new Date(isoTimestamp).getTime()
  if (Number.isNaN(timestamp)) return ''

  const diffSeconds = Math.floor((Date.now() - timestamp) / 1000)
  if (diffSeconds < 45) return 'Just now'

  const diffMinutes = Math.floor(diffSeconds / 60)
  if (diffMinutes < 60) return `${diffMinutes}m ago`

  const diffHours = Math.floor(diffMinutes / 60)
  if (diffHours < 24) return `${diffHours}h ago`

  const diffDays = Math.floor(diffHours / 24)
  if (diffDays === 1) return 'Yesterday'
  if (diffDays < 7) return `${diffDays}d ago`

  return new Date(isoTimestamp).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
  })
}
