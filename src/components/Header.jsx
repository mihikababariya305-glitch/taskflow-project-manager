import { Menu, Moon, Plus, Search, Sun, X } from 'lucide-react'

export default function Header({
  activeProject,
  searchQuery,
  onSearchChange,
  searchInputRef,
  theme,
  onToggleTheme,
  onOpenNewTask,
  onOpenSidebar,
}) {
  const title = activeProject ? activeProject.name : 'All Tasks'
  const subtitle = activeProject
    ? activeProject.description || 'Track tasks, owners, and delivery milestones.'
    : 'Unified view of tasks across all workspace projects.'

  return (
    <header className="topbar">
      <div className="topbar-left">
        <button
          id="btn-open-sidebar"
          type="button"
          className="mobile-menu-btn"
          onClick={onOpenSidebar}
          aria-label="Open navigation menu"
        >
          <Menu size={18} />
        </button>
        <div className="topbar-heading-group">
          <div className="topbar-title-row">
            {activeProject && (
              <span
                className="project-dot"
                style={{ backgroundColor: activeProject.color }}
                aria-hidden="true"
              />
            )}
            <h1 className="page-title">{title}</h1>
          </div>
          <p className="page-subtitle">{subtitle}</p>
        </div>
      </div>

      <div className="topbar-right">
        <div className="search-box">
          <Search size={15} className="search-icon" aria-hidden="true" />
          <input
            ref={searchInputRef}
            id="task-search-input"
            type="search"
            className="search-input"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search tasks, tags..."
            aria-label="Search tasks"
          />
          {searchQuery ? (
            <button
              type="button"
              className="search-clear-btn"
              onClick={() => onSearchChange('')}
              aria-label="Clear search"
            >
              <X size={13} />
            </button>
          ) : (
            <span className="search-kbd" aria-hidden="true">
              <kbd className="kbd">/</kbd>
            </span>
          )}
        </div>

        <button
          id="btn-theme-toggle"
          type="button"
          className="icon-btn"
          onClick={onToggleTheme}
          aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          title={theme === 'dark' ? 'Light mode' : 'Dark mode'}
        >
          {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
        </button>

        <button
          id="btn-new-task"
          type="button"
          className="btn btn-primary"
          onClick={() => onOpenNewTask('todo')}
        >
          <Plus size={16} />
          <span className="btn-label-hide-xs">New Task</span>
        </button>
      </div>
    </header>
  )
}
