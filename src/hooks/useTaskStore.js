import { useCallback, useEffect, useRef, useState } from 'react'
import { createSeedData } from '../data/seedData'
import { loadWorkspaceState, saveWorkspaceState } from '../utils/storage'
import { generateId, getStatusLabel } from '../utils/taskHelpers'

const MAX_ACTIVITIES = 40

export function useTaskStore() {
  const [state, setState] = useState(() => loadWorkspaceState(createSeedData()))
  const [lastDeleted, setLastDeleted] = useState(null)
  const toastTimerRef = useRef(null)
  const stateRef = useRef(state)
  const [toast, setToast] = useState(null)

  useEffect(() => {
    stateRef.current = state
    saveWorkspaceState(state)
  }, [state])

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current)
    }
  }, [])

  const showToast = useCallback((message, options = {}) => {
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current)
    setToast({ id: Date.now(), message, undoable: Boolean(options.undoable) })
    toastTimerRef.current = setTimeout(() => {
      setToast(null)
      if (!options.keepUndo) setLastDeleted(null)
    }, options.duration || 4200)
  }, [])

  const dismissToast = useCallback(() => {
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current)
    setToast(null)
  }, [])

  const pushActivity = (activities, entry) => {
    const newEntry = {
      id: generateId('act'),
      timestamp: new Date().toISOString(),
      ...entry,
    }
    return [newEntry, ...activities].slice(0, MAX_ACTIVITIES)
  }

  const addTask = useCallback(
    (payload) => {
      const now = new Date().toISOString()
      const newTask = {
        id: generateId('task'),
        projectId: payload.projectId,
        title: payload.title.trim(),
        description: (payload.description || '').trim(),
        status: payload.status || 'todo',
        priority: payload.priority || 'medium',
        assignee: (payload.assignee || 'Mihika Babariya').trim(),
        dueDate: payload.dueDate || '',
        tags: payload.tags || [],
        subtasks: payload.subtasks || [],
        createdAt: now,
        updatedAt: now,
      }

      setState((prev) => ({
        ...prev,
        tasks: [newTask, ...prev.tasks],
        activities: pushActivity(prev.activities, {
          type: 'created',
          message: 'Created task:',
          targetTitle: newTask.title,
          projectId: newTask.projectId,
        }),
      }))

      showToast(`Added "${newTask.title}"`)
      return newTask
    },
    [showToast],
  )

  const updateTask = useCallback(
    (taskId, updates) => {
      setState((prev) => {
        const existing = prev.tasks.find((t) => t.id === taskId)
        if (!existing) return prev

        const updatedTask = {
          ...existing,
          ...updates,
          updatedAt: new Date().toISOString(),
        }

        const statusChanged = updates.status && updates.status !== existing.status
        const activityType =
          statusChanged && updates.status === 'done'
            ? 'completed'
            : statusChanged
              ? 'moved'
              : 'updated'
        const activityMessage =
          statusChanged && updates.status === 'done'
            ? 'Completed task:'
            : statusChanged
              ? `Moved to ${getStatusLabel(updates.status)}:`
              : 'Updated task:'

        return {
          ...prev,
          tasks: prev.tasks.map((t) => (t.id === taskId ? updatedTask : t)),
          activities: pushActivity(prev.activities, {
            type: activityType,
            message: activityMessage,
            targetTitle: updatedTask.title,
            projectId: updatedTask.projectId,
          }),
        }
      })

      showToast('Task saved')
    },
    [showToast],
  )

  const moveTask = useCallback((taskId, targetStatus) => {
    setState((prev) => {
      const existing = prev.tasks.find((t) => t.id === taskId)
      if (!existing || existing.status === targetStatus) return prev

      const nextTask = {
        ...existing,
        status: targetStatus,
        updatedAt: new Date().toISOString(),
      }

      return {
        ...prev,
        tasks: prev.tasks.map((t) => (t.id === taskId ? nextTask : t)),
        activities: pushActivity(prev.activities, {
          type: targetStatus === 'done' ? 'completed' : 'moved',
          message:
            targetStatus === 'done'
              ? 'Completed task:'
              : `Moved to ${getStatusLabel(targetStatus)}:`,
          targetTitle: nextTask.title,
          projectId: nextTask.projectId,
        }),
      }
    })
  }, [])

  const duplicateTask = useCallback(
    (taskId) => {
      setState((prev) => {
        const existing = prev.tasks.find((t) => t.id === taskId)
        if (!existing) return prev
        const now = new Date().toISOString()
        const clone = {
          ...existing,
          id: generateId('task'),
          title: `${existing.title} (Copy)`,
          subtasks: (existing.subtasks || []).map((st) => ({
            ...st,
            id: generateId('st'),
            done: false,
          })),
          createdAt: now,
          updatedAt: now,
        }
        return {
          ...prev,
          tasks: [clone, ...prev.tasks],
          activities: pushActivity(prev.activities, {
            type: 'created',
            message: 'Duplicated task:',
            targetTitle: clone.title,
            projectId: clone.projectId,
          }),
        }
      })
      showToast('Task duplicated')
    },
    [showToast],
  )

  const deleteTask = useCallback(
    (taskId) => {
      const currentTasks = stateRef.current.tasks
      const index = currentTasks.findIndex((t) => t.id === taskId)
      if (index === -1) return
      const task = currentTasks[index]

      setLastDeleted({ task, index })
      setState((prev) => ({
        ...prev,
        tasks: prev.tasks.filter((t) => t.id !== taskId),
        activities: pushActivity(prev.activities, {
          type: 'deleted',
          message: 'Deleted task:',
          targetTitle: task.title,
          projectId: task.projectId,
        }),
      }))
      showToast(`Deleted "${task.title}"`, { undoable: true, keepUndo: true, duration: 5500 })
    },
    [showToast],
  )

  const undoDelete = useCallback(() => {
    if (!lastDeleted) return
    const { task, index } = lastDeleted
    setState((prev) => {
      if (prev.tasks.some((t) => t.id === task.id)) return prev
      const nextTasks = [...prev.tasks]
      nextTasks.splice(Math.min(index, nextTasks.length), 0, task)
      return {
        ...prev,
        tasks: nextTasks,
        activities: pushActivity(prev.activities, {
          type: 'created',
          message: 'Restored task:',
          targetTitle: task.title,
          projectId: task.projectId,
        }),
      }
    })
    setLastDeleted(null)
    showToast(`Restored "${task.title}"`)
  }, [lastDeleted, showToast])

  const addProject = useCallback(
    (payload) => {
      const project = {
        id: generateId('proj'),
        name: payload.name.trim(),
        description: (payload.description || '').trim(),
        color: payload.color || '#2D6A4F',
        createdAt: new Date().toISOString(),
      }
      setState((prev) => ({
        ...prev,
        projects: [...prev.projects, project],
        activities: pushActivity(prev.activities, {
          type: 'created',
          message: 'Created project:',
          targetTitle: project.name,
          projectId: project.id,
        }),
      }))
      showToast(`Project "${project.name}" created`)
      return project
    },
    [showToast],
  )

  const updateProject = useCallback(
    (projectId, updates) => {
      setState((prev) => ({
        ...prev,
        projects: prev.projects.map((p) => (p.id === projectId ? { ...p, ...updates } : p)),
        activities: pushActivity(prev.activities, {
          type: 'updated',
          message: 'Updated project:',
          targetTitle: updates.name || 'Project',
          projectId,
        }),
      }))
      showToast('Project updated')
    },
    [showToast],
  )

  const deleteProject = useCallback(
    (projectId) => {
      setState((prev) => {
        const target = prev.projects.find((p) => p.id === projectId)
        if (!target || prev.projects.length <= 1) return prev
        return {
          ...prev,
          projects: prev.projects.filter((p) => p.id !== projectId),
          tasks: prev.tasks.filter((t) => t.projectId !== projectId),
          activities: pushActivity(prev.activities, {
            type: 'deleted',
            message: 'Removed project:',
            targetTitle: target.name,
            projectId: null,
          }),
        }
      })
      showToast('Project removed')
    },
    [showToast],
  )

  const resetDemoData = useCallback(() => {
    setState(createSeedData())
    setLastDeleted(null)
    showToast('Demo workspace restored')
  }, [showToast])

  return {
    projects: state.projects,
    tasks: state.tasks,
    activities: state.activities,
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
  }
}
