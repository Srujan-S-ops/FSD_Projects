import { useMemo } from 'react'

function Analytics({ tasks }) {
  const { total, completed, percent } = useMemo(() => {
    const total = tasks.length
    const completed = tasks.filter((t) => t.completed).length
    const percent = total === 0 ? 0 : Math.round((completed / total) * 100)
    return { total, completed, percent }
  }, [tasks])

  return (
    <div className="analytics">
      <div className="stat">
        <span className="stat-value">{total}</span>
        <span className="stat-label">Total Tasks</span>
      </div>
      <div className="stat">
        <span className="stat-value">{completed}</span>
        <span className="stat-label">Completed</span>
      </div>
      <div className="stat">
        <span className="stat-value">{percent}%</span>
        <span className="stat-label">Completed %</span>
        <div className="progress">
          <div className="progress-fill" style={{ width: `${percent}%` }}></div>
        </div>
      </div>
    </div>
  )
}

export default Analytics
