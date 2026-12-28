import { X } from 'lucide-react'

export default function Toast({ toast, onUndo, onDismiss }) {
  if (!toast) return null

  return (
    <div className="toast-container" role="status" aria-live="polite">
      <div className="toast">
        <span>{toast.message}</span>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
          {toast.undoable && (
            <button
              id="btn-toast-undo"
              type="button"
              className="toast-undo-btn"
              onClick={onUndo}
            >
              Undo
            </button>
          )}
          <button
            type="button"
            className="toast-close-btn"
            onClick={onDismiss}
            aria-label="Dismiss notification"
          >
            <X size={15} />
          </button>
        </div>
      </div>
    </div>
  )
}
