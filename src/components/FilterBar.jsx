import { CalendarClock, Columns3, List, X } from 'lucide-react'
import { PRIORITIES } from '../utils/taskHelpers'

const VIEWS = [
  { id: 'board', label: 'Board', icon: Columns3 },
  { id: 'list', label: 'List', icon: List },
  { id: 'timeline', label: 'Timeline', icon: CalendarClock },
]

export default function FilterBar({
  view,
  onViewChange,
  priorityFilter,
  onPriorityChange,
  dueFilter,
  onDueChange,
  tagFilter,
  onTagChange,
  availableTags,
  hasActiveFilters,
  onClearFilters,
}) {
  return (
    <div className="toolbar">
      <div className="view-switcher" role="tablist" aria-label="Task view mode">
        {VIEWS.map((item) => {
          const Icon = item.icon
          const isActive = view === item.id
          return (
            <button
              key={item.id}
              id={`tab-view-${item.id}`}
              type="button"
              role="tab"
              aria-selected={isActive}
              className={`view-tab${isActive ? ' is-active' : ''}`}
              onClick={() => onViewChange(item.id)}
            >
              <Icon size={14} />
              <span>{item.label}</span>
            </button>
          )
        })}
      </div>

      <div className="filters-group" aria-label="Task filters">
        <select
          id="filter-priority"
          className={`filter-select${priorityFilter !== 'all' ? ' is-active' : ''}`}
          value={priorityFilter}
          onChange={(e) => onPriorityChange(e.target.value)}
          aria-label="Filter by priority"
        >
          <option value="all">All Priorities</option>
          {PRIORITIES.map((priority) => (
            <option key={priority.id} value={priority.id}>
              {priority.label}
            </option>
          ))}
        </select>

        <select
          id="filter-due"
          className={`filter-select${dueFilter !== 'all' ? ' is-active' : ''}`}
          value={dueFilter}
          onChange={(e) => onDueChange(e.target.value)}
          aria-label="Filter by due date"
        >
          <option value="all">Any Due Date</option>
          <option value="overdue">Overdue</option>
          <option value="today">Due Today</option>
          <option value="upcoming">Upcoming</option>
          <option value="none">No Date</option>
        </select>

        <select
          id="filter-tag"
          className={`filter-select${tagFilter !== 'all' ? ' is-active' : ''}`}
          value={tagFilter}
          onChange={(e) => onTagChange(e.target.value)}
          aria-label="Filter by tag"
        >
          <option value="all">All Tags</option>
          {availableTags.map((tag) => (
            <option key={tag} value={tag}>
              #{tag}
            </option>
          ))}
        </select>

        {hasActiveFilters && (
          <button
            id="btn-clear-filters"
            type="button"
            className="filter-reset-btn"
            onClick={onClearFilters}
          >
            <X size={13} />
            Clear
          </button>
        )}
      </div>
    </div>
  )
}
