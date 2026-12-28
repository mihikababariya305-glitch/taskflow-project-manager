import { X } from 'lucide-react'

const SHORTCUTS = [
  { keys: 'N', description: 'Create a new task' },
  { keys: '/', description: 'Focus search bar' },
  { keys: '1', description: 'Switch to Board view' },
  { keys: '2', description: 'Switch to List view' },
  { keys: '3', description: 'Switch to Timeline view' },
  { keys: '?', description: 'Show keyboard shortcuts' },
  { keys: 'Esc', description: 'Close open modal or drawer' },
]

export default function ShortcutsModal({ onClose }) {
  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="shortcuts-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div className="modal-dialog is-sm">
        <div className="modal-header">
          <h2 id="shortcuts-modal-title" className="modal-title">
            Keyboard Shortcuts
          </h2>
          <button
            type="button"
            className="card-action-btn"
            onClick={onClose}
            aria-label="Close shortcuts dialog"
          >
            <X size={18} />
          </button>
        </div>
        <div className="modal-body">
          <div className="shortcut-list">
            {SHORTCUTS.map((item) => (
              <div key={item.keys} className="shortcut-row">
                <span>{item.description}</span>
                <kbd className="kbd">{item.keys}</kbd>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
