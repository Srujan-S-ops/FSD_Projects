function TaskItem({ task, onDelete, onToggle }) {
  return (
    <li className={task.completed ? 'task completed' : 'task'}>
      <div className="task-info">
        <h3>
          {task.title}
          <span className={`badge ${task.priority.toLowerCase()}`}>{task.priority}</span>
        </h3>
        {task.description && <p>{task.description}</p>}
      </div>
      <div className="task-actions">
        <button className="btn-complete" onClick={() => onToggle(task.id)}>
          {task.completed ? 'Undo' : 'Mark as Completed'}
        </button>
        <button className="btn-delete" onClick={() => onDelete(task.id)}>
          Delete
        </button>
      </div>
    </li>
  )
}

export default TaskItem
