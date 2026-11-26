import { useState, useMemo } from 'react'
import TaskForm from './components/TaskForm'
import TaskList from './components/TaskList'
import Analytics from './components/Analytics'

const priorityOrder = { High: 1, Medium: 2, Low: 3 }

function App() {
  const [tasks, setTasks] = useState([])
  const [filter, setFilter] = useState('All')
  const [sortByPriority, setSortByPriority] = useState(false)

  const addTask = (task) => {
    setTasks([...tasks, { ...task, id: Date.now(), completed: false }])
  }

  const deleteTask = (id) => {
    setTasks(tasks.filter((t) => t.id !== id))
  }

  const toggleTask = (id) => {
    setTasks(tasks.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)))
  }

  const visibleTasks = useMemo(() => {
    let result = tasks
    if (filter === 'Pending') result = tasks.filter((t) => !t.completed)
    if (filter === 'Completed') result = tasks.filter((t) => t.completed)
    if (sortByPriority) {
      result = [...result].sort((a, b) => priorityOrder[a.priority] - priorityOrder[b.priority])
    }
    return result
  }, [tasks, filter, sortByPriority])

  return (
    <div className="container">
      <h1>Task Tracker</h1>
      <Analytics tasks={tasks} />
      <TaskForm onAdd={addTask} />

      <div className="controls">
        <label>
          Filter:{' '}
          <select value={filter} onChange={(e) => setFilter(e.target.value)}>
            <option>All</option>
            <option>Pending</option>
            <option>Completed</option>
          </select>
        </label>
        <button onClick={() => setSortByPriority(!sortByPriority)}>
          {sortByPriority ? 'Unsort' : 'Sort by Priority'}
        </button>
      </div>

      <TaskList tasks={visibleTasks} onDelete={deleteTask} onToggle={toggleTask} />
    </div>
  )
}

export default App
