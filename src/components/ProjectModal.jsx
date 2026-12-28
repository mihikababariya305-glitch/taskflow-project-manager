import { useState } from 'react'
import { X } from 'lucide-react'
import { PROJECT_COLORS } from '../utils/taskHelpers'

export default function ProjectModal({ project, onSave, onClose }) {
  const isEditing = Boolean(project)
  const [name, setName] = useState(project?.name || '')
  const [description, setDescription] = useState(project?.description || '')
  const [color, setColor] = useState(project?.color || PROJECT_COLORS[0])
  const [error, setError] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!name.trim()) {
      setError('Please enter a project name.')
      return
    }
    onSave({
      name: name.trim(),
      description: description.trim(),
      color,
    })
  }

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <form className="modal-dialog is-sm" onSubmit={handleSubmit}>
        <div className="modal-header">
          <h2 id="project-modal-title" className="modal-title">
            {isEditing ? 'Edit Project' : 'New Project'}
          </h2>
          <button
            type="button"
            className="card-action-btn"
            onClick={onClose}
            aria-label="Close modal"
          >
            <X size={18} />
          </button>
        </div>

        <div className="modal-body">
          <div className="form-field">
            <label htmlFor="project-name-input" className="form-label">
              Project Name *
            </label>
            <input
              id="project-name-input"
              type="text"
              className="form-input"
              value={name}
              onChange={(e) => {
                setName(e.target.value)
                if (error) setError('')
              }}
              placeholder="e.g., Portfolio Website"
              autoFocus
            />
            {error && <span className="form-error">{error}</span>}
          </div>

          <div className="form-field">
            <label htmlFor="project-desc-input" className="form-label">
              Description
            </label>
            <textarea
              id="project-desc-input"
              className="form-textarea"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Brief summary of this project's goal..."
              style={{ minHeight: 68 }}
            />
          </div>

          <div className="form-field">
            <span className="form-label">Color Label</span>
            <div className="color-picker-row">
              {PROJECT_COLORS.map((swatch) => (
                <button
                  key={swatch}
                  type="button"
                  className={`color-swatch${color === swatch ? ' is-selected' : ''}`}
                  style={{ backgroundColor: swatch }}
                  onClick={() => setColor(swatch)}
                  aria-label={`Select color ${swatch}`}
                  aria-pressed={color === swatch}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="modal-footer">
          <div className="modal-footer-right">
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button id="btn-save-project" type="submit" className="btn btn-primary">
              {isEditing ? 'Save Project' : 'Create Project'}
            </button>
          </div>
        </div>
      </form>
    </div>
  )
}
