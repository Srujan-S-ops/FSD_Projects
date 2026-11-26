import { useState, useEffect } from 'react'

// Pads a number to two digits, e.g. 5 -> "05"
const pad = (n) => String(n).padStart(2, '0')

function App() {
  // Live clock
  const [now, setNow] = useState(new Date())

  // Counter (stopwatch) in seconds
  const [seconds, setSeconds] = useState(0)
  const [running, setRunning] = useState(false)

  // Update the clock every second
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(id) // cleanup when component unmounts
  }, [])

  // Increase the counter every second while running
  useEffect(() => {
    if (!running) return
    const id = setInterval(() => setSeconds((s) => s + 1), 1000)
    return () => clearInterval(id)
  }, [running])

  const hrs = Math.floor(seconds / 3600)
  const mins = Math.floor((seconds % 3600) / 60)
  const secs = seconds % 60

  return (
    <div className="container">
      <h1>Clock Counter</h1>

      <div className="card">
        <h2>Current Time</h2>
        <p className="time">{now.toLocaleTimeString()}</p>
        <p className="date">{now.toDateString()}</p>
      </div>

      <div className="card">
        <h2>Counter</h2>
        <p className="time">
          {pad(hrs)}:{pad(mins)}:{pad(secs)}
        </p>
        <div className="buttons">
          <button onClick={() => setRunning(true)} disabled={running}>
            Start
          </button>
          <button onClick={() => setRunning(false)} disabled={!running}>
            Stop
          </button>
          <button
            onClick={() => {
              setRunning(false)
              setSeconds(0)
            }}
          >
            Reset
          </button>
        </div>
      </div>
    </div>
  )
}

export default App
