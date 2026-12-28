import { AlertCircle, CheckCircle2, Clock3, Layers } from 'lucide-react'

export default function SummaryStrip({ stats }) {
  return (
    <section className="summary-strip" aria-label="Workspace summary">
      <div className="summary-item">
        <div>
          <div className="summary-label">Total Tasks</div>
          <div className="summary-value">{stats.total}</div>
        </div>
        <span className="summary-icon-wrap" aria-hidden="true">
          <Layers size={17} />
        </span>
      </div>

      <div className="summary-item">
        <div>
          <div className="summary-label">Completed</div>
          <div className="summary-value is-accent">{stats.completionPct}%</div>
        </div>
        <span className="summary-icon-wrap is-accent" aria-hidden="true">
          <CheckCircle2 size={17} />
        </span>
      </div>

      <div className="summary-item">
        <div>
          <div className="summary-label">Due Today</div>
          <div className="summary-value">{stats.dueToday}</div>
        </div>
        <span className="summary-icon-wrap is-warning" aria-hidden="true">
          <Clock3 size={17} />
        </span>
      </div>

      <div className="summary-item">
        <div>
          <div className="summary-label">Overdue</div>
          <div className={`summary-value${stats.overdue > 0 ? ' is-danger' : ''}`}>
            {stats.overdue}
          </div>
        </div>
        <span
          className={`summary-icon-wrap${stats.overdue > 0 ? ' is-danger' : ''}`}
          aria-hidden="true"
        >
          <AlertCircle size={17} />
        </span>
      </div>
    </section>
  )
}
