import { useEffect, useMemo, useRef, useState } from 'react'
import { FolderOpen, Plus } from 'lucide-react'
import FilterBar from './components/FilterBar'
import Header from './components/Header'
import KanbanBoard from './components/KanbanBoard'
import ListView from './components/ListView'
import ProjectModal from './components/ProjectModal'
import ShortcutsModal from './components/ShortcutsModal'
import Sidebar from './components/Sidebar'
import SummaryStrip from './components/SummaryStrip'
import TaskModal from './components/TaskModal'
import TimelineView from './components/TimelineView'
import Toast from './components/Toast'
import { useTaskStore } from './hooks/useTaskStore'
import { exportAsJSON, exportTasksAsCSV, loadTheme, saveTheme } from './utils/storage'
import { collectTags, computeStats, filterTasks } from './utils/taskHelpers'

export default function App() {
  const {
    projects,
    tasks,
    activities,
    toast,
    dismissToast,
    showToast,
    addTask,
    updateTask,
    moveTask,
    duplicateTask,
    deleteTask,
    undoDelete,
    addProject,
    updateProject,
    deleteProject,
    resetDemoData,
  } = useTaskStore()

  const [theme, setTheme] = useState(() => loadTheme())
  const [selectedProjectId, setSelectedProjectId] = useState('all')
  const [view, setView] = useState('board')
  const [searchQuery, setSearchQuery] = useState('')
  const [priorityFilter, setPriorityFilter] = useState('all')
  const [dueFilter, setDueFilter] = useState('all')
  const [tagFilter, setTagFilter] = useState('all')
  const [sidebarOpen, setSidebarOpen] = useState(false)

  // Modal state
  const [taskModalState, setTaskModalState] = useState(null) // { task?: object, defaultStatus?: string }
  const [projectModalState, setProjectModalState] = useState(null) // { project?: object }
  const [shortcutsOpen, setShortcutsOpen] = useState(false)

  const searchInputRef = useRef(null)

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    saveTheme(theme)
  }, [theme])

  // Global keyboard shortcuts for fast navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      const target = e.target
      const isTyping =
        target instanceof HTMLInputElement ||
        target instanceof HTMLTextAreaElement ||
        target instanceof HTMLSelectElement ||
        target?.isContentEditable

      if (e.key === 'Escape') {
        if (taskModalState) setTaskModalState(null)
        else if (projectModalState) setProjectModalState(null)
        else if (shortcutsOpen) setShortcutsOpen(false)
        else if (sidebarOpen) setSidebarOpen(false)
        return
      }

      if (isTyping || e.ctrlKey || e.metaKey || e.altKey) return

      if (e.key === '/') {
        e.preventDefault()
        searchInputRef.current?.focus()
      } else if (e.key === 'n' || e.key === 'N') {
        e.preventDefault()
        setTaskModalState({ defaultStatus: 'todo' })
      } else if (e.key === '1') {
        setView('board')
      } else if (e.key === '2') {
        setView('list')
      } else if (e.key === '3') {
        setView('timeline')
      } else if (e.key === '?') {
        e.preventDefault()
        setShortcutsOpen(true)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [taskModalState, projectModalState, shortcutsOpen, sidebarOpen])

  const activeProject = useMemo(
    () => projects.find((p) => p.id === selectedProjectId) || null,
    [projects, selectedProjectId],
  )

  const scopedTasks = useMemo(
    () =>
      selectedProjectId === 'all'
        ? tasks
        : tasks.filter((task) => task.projectId === selectedProjectId),
    [tasks, selectedProjectId],
  )

  const stats = useMemo(() => computeStats(scopedTasks), [scopedTasks])
  const availableTags = useMemo(() => collectTags(tasks), [tasks])

  const visibleTasks = useMemo(
    () =>
      filterTasks(tasks, {
        projectId: selectedProjectId,
        searchQuery,
        priorityFilter,
        dueFilter,
        tagFilter,
      }),
    [tasks, selectedProjectId, searchQuery, priorityFilter, dueFilter, tagFilter],
  )

  const hasActiveFilters =
    searchQuery.trim() !== '' ||
    priorityFilter !== 'all' ||
    dueFilter !== 'all' ||
    tagFilter !== 'all'

  const clearFilters = () => {
    setSearchQuery('')
    setPriorityFilter('all')
    setDueFilter('all')
    setTagFilter('all')
  }

  const handleSaveTaskModal = (payload) => {
    if (taskModalState?.task) {
      updateTask(taskModalState.task.id, payload)
    } else {
      addTask(payload)
    }
    setTaskModalState(null)
  }

  const handleDeleteTaskFromModal = (taskId) => {
    deleteTask(taskId)
    setTaskModalState(null)
  }

  const handleSaveProjectModal = (payload) => {
    if (projectModalState?.project) {
      updateProject(projectModalState.project.id, payload)
    } else {
      const created = addProject(payload)
      setSelectedProjectId(created.id)
    }
    setProjectModalState(null)
  }

  const handleDeleteProject = (project) => {
    if (projects.length <= 1) return
    const confirmed = window.confirm(
      `Delete "${project.name}" and its tasks? You can keep a JSON backup first from the sidebar.`,
    )
    if (!confirmed) return
    if (selectedProjectId === project.id) setSelectedProjectId('all')
    deleteProject(project.id)
  }

  const handleResetDemo = () => {
    const confirmed = window.confirm(
      'Reset workspace back to the default sample projects and tasks?',
    )
    if (!confirmed) return
    setSelectedProjectId('all')
    clearFilters()
    resetDemoData()
  }

  const handleExportCSV = () => {
    exportTasksAsCSV(projects, visibleTasks)
    showToast(`Exported ${visibleTasks.length} tasks as CSV`)
  }

  const handleExportJSON = () => {
    exportAsJSON(projects, tasks, activities)
    showToast('Workspace JSON backup downloaded')
  }

  return (
    <div className="app-shell">
      <Sidebar
        projects={projects}
        tasks={tasks}
        selectedProjectId={selectedProjectId}
        onSelectProject={setSelectedProjectId}
        onOpenNewProject={() => setProjectModalState({})}
        onEditProject={(project) => setProjectModalState({ project })}
        onDeleteProject={handleDeleteProject}
        onExportJSON={handleExportJSON}
        onExportCSV={handleExportCSV}
        onResetDemo={handleResetDemo}
        onOpenShortcuts={() => setShortcutsOpen(true)}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <div className="main-area">
        <Header
          activeProject={activeProject}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          searchInputRef={searchInputRef}
          theme={theme}
          onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
          onOpenNewTask={(defaultStatus) => setTaskModalState({ defaultStatus })}
          onOpenSidebar={() => setSidebarOpen(true)}
        />

        <main className="workspace-content">
          <SummaryStrip stats={stats} />

          <FilterBar
            view={view}
            onViewChange={setView}
            priorityFilter={priorityFilter}
            onPriorityChange={setPriorityFilter}
            dueFilter={dueFilter}
            onDueChange={setDueFilter}
            tagFilter={tagFilter}
            onTagChange={setTagFilter}
            availableTags={availableTags}
            hasActiveFilters={hasActiveFilters}
            onClearFilters={clearFilters}
          />

          {visibleTasks.length === 0 && (hasActiveFilters || view !== 'board') ? (
            <div className="empty-state">
              <span className="empty-icon" aria-hidden="true">
                <FolderOpen size={22} />
              </span>
              <h2 className="empty-title">No matching tasks</h2>
              <p className="empty-text">
                {hasActiveFilters
                  ? 'Try adjusting your search query or clearing active filters.'
                  : 'Get started by creating your first task in this project.'}
              </p>
              <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.35rem' }}>
                {hasActiveFilters && (
                  <button type="button" className="btn btn-secondary" onClick={clearFilters}>
                    Clear Filters
                  </button>
                )}
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => setTaskModalState({ defaultStatus: 'todo' })}
                >
                  <Plus size={15} />
                  New Task
                </button>
              </div>
            </div>
          ) : view === 'board' ? (
            <KanbanBoard
              tasks={visibleTasks}
              projects={projects}
              selectedProjectId={selectedProjectId}
              defaultProjectId={projects[0]?.id}
              onQuickAdd={addTask}
              onOpenNewTask={(defaultStatus) => setTaskModalState({ defaultStatus })}
              onEditTask={(task) => setTaskModalState({ task })}
              onMoveTask={moveTask}
              onDuplicateTask={duplicateTask}
              onDeleteTask={deleteTask}
            />
          ) : view === 'list' ? (
            <ListView
              tasks={visibleTasks}
              projects={projects}
              onEditTask={(task) => setTaskModalState({ task })}
              onMoveTask={moveTask}
              onDeleteTask={deleteTask}
            />
          ) : (
            <TimelineView
              tasks={visibleTasks}
              projects={projects}
              activities={activities}
              selectedProjectId={selectedProjectId}
              onEditTask={(task) => setTaskModalState({ task })}
            />
          )}
        </main>
      </div>

      {taskModalState && (
        <TaskModal
          task={taskModalState.task}
          defaultStatus={taskModalState.defaultStatus}
          defaultProjectId={selectedProjectId === 'all' ? projects[0]?.id : selectedProjectId}
          projects={projects}
          onSave={handleSaveTaskModal}
          onDelete={handleDeleteTaskFromModal}
          onClose={() => setTaskModalState(null)}
        />
      )}

      {projectModalState && (
        <ProjectModal
          project={projectModalState.project}
          onSave={handleSaveProjectModal}
          onClose={() => setProjectModalState(null)}
        />
      )}

      {shortcutsOpen && <ShortcutsModal onClose={() => setShortcutsOpen(false)} />}

      <Toast toast={toast} onUndo={undoDelete} onDismiss={dismissToast} />
    </div>
  )
}
