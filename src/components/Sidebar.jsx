import {
  Download,
  FileSpreadsheet,
  FolderKanban,
  Keyboard,
  Pencil,
  Plus,
  RotateCcw,
  Trash2,
  X,
} from 'lucide-react'

export default function Sidebar({
  projects,
  tasks,
  selectedProjectId,
  onSelectProject,
  onOpenNewProject,
  onEditProject,
  onDeleteProject,
  onExportJSON,
  onExportCSV,
  onResetDemo,
  onOpenShortcuts,
  isOpen,
  onClose,
}) {
  const totalTasks = tasks.length
  const doneTasks = tasks.filter((t) => t.status === 'done').length
  const overallPct = totalTasks === 0 ? 0 : Math.round((doneTasks / totalTasks) * 100)

  const handleSelect = (id) => {
    onSelectProject(id)
    onClose()
  }

  return (
    <>
      <div
        className={`sidebar-backdrop${isOpen ? ' is-open' : ''}`}
        onClick={onClose}
        aria-hidden="true"
      />
      <aside className={`sidebar${isOpen ? ' is-open' : ''}`} aria-label="Workspace navigation">
        <div className="sidebar-brand">
          <div className="brand-mark-wrap">
            <img src="./favicon.svg" alt="" className="brand-logo" width="28" height="28" />
            <div>
              <div className="brand-name">TaskFlow</div>
              <div className="brand-sub">Project Workspace</div>
            </div>
          </div>
          <button
            id="btn-close-sidebar"
            type="button"
            className="sidebar-close-btn"
            onClick={onClose}
            aria-label="Close navigation menu"
          >
            <X size={18} />
          </button>
        </div>

        <div className="sidebar-scroll">
          <nav aria-label="Views">
            <div className="sidebar-section-header">
              <span className="sidebar-section-title">Overview</span>
            </div>
            <ul className="sidebar-nav-list">
              <li className="sidebar-nav-item">
                <button
                  id="nav-project-all"
                  type="button"
                  className={`sidebar-nav-btn${selectedProjectId === 'all' ? ' is-active' : ''}`}
                  onClick={() => handleSelect('all')}
                >
                  <span className="sidebar-nav-left">
                    <FolderKanban size={16} />
                    <span className="sidebar-nav-label">All Tasks</span>
                  </span>
                  <span className="sidebar-count">{totalTasks}</span>
                </button>
              </li>
            </ul>
          </nav>

          <nav aria-label="Projects">
            <div className="sidebar-section-header">
              <span className="sidebar-section-title">Projects</span>
              <button
                id="btn-new-project"
                type="button"
                className="sidebar-add-btn"
                onClick={onOpenNewProject}
                aria-label="Create new project"
                title="Create new project"
              >
                <Plus size={15} />
              </button>
            </div>
            <ul className="sidebar-nav-list">
              {projects.map((project) => {
                const count = tasks.filter((t) => t.projectId === project.id).length
                const isActive = selectedProjectId === project.id
                return (
                  <li key={project.id} className="sidebar-nav-item">
                    <button
                      id={`nav-project-${project.id}`}
                      type="button"
                      className={`sidebar-nav-btn${isActive ? ' is-active' : ''}`}
                      onClick={() => handleSelect(project.id)}
                    >
                      <span className="sidebar-nav-left">
                        <span
                          className="project-dot"
                          style={{ backgroundColor: project.color }}
                          aria-hidden="true"
                        />
                        <span className="sidebar-nav-label">{project.name}</span>
                      </span>
                      <span className="sidebar-count">{count}</span>
                    </button>
                    <div className="sidebar-project-actions">
                      <button
                        type="button"
                        className="sidebar-mini-action"
                        onClick={() => onEditProject(project)}
                        aria-label={`Edit ${project.name}`}
                        title="Edit project"
                      >
                        <Pencil size={12} />
                      </button>
                      {projects.length > 1 && (
                        <button
                          type="button"
                          className="sidebar-mini-action is-danger"
                          onClick={() => onDeleteProject(project)}
                          aria-label={`Delete ${project.name}`}
                          title="Delete project"
                        >
                          <Trash2 size={12} />
                        </button>
                      )}
                    </div>
                  </li>
                )
              })}
            </ul>
          </nav>

          <div className="sidebar-progress-card">
            <div className="sidebar-progress-top">
              <span>Overall Progress</span>
              <span className="sidebar-progress-pct">{overallPct}%</span>
            </div>
            <div
              className="progress-track"
              role="progressbar"
              aria-valuenow={overallPct}
              aria-valuemin={0}
              aria-valuemax={100}
            >
              <div className="progress-fill" style={{ width: `${overallPct}%` }} />
            </div>
            <p className="sidebar-progress-meta">
              {doneTasks} of {totalTasks} tasks completed across {projects.length} projects
            </p>
          </div>
        </div>

        <div className="sidebar-footer">
          <button
            id="btn-export-csv"
            type="button"
            className="sidebar-util-btn"
            onClick={onExportCSV}
          >
            <FileSpreadsheet size={15} />
            Export Tasks (CSV)
          </button>
          <button
            id="btn-export-json"
            type="button"
            className="sidebar-util-btn"
            onClick={onExportJSON}
          >
            <Download size={15} />
            Backup Workspace (JSON)
          </button>
          <button
            id="btn-shortcuts"
            type="button"
            className="sidebar-util-btn"
            onClick={onOpenShortcuts}
          >
            <Keyboard size={15} />
            Keyboard Shortcuts
          </button>
          <button
            id="btn-reset-demo"
            type="button"
            className="sidebar-util-btn is-danger"
            onClick={onResetDemo}
          >
            <RotateCcw size={15} />
            Reset Demo Data
          </button>
        </div>
      </aside>
    </>
  )
}
