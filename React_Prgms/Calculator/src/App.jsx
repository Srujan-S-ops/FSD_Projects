import { useState } from 'react'

// Does the actual math for two numbers and an operator
function calculate(a, b, op) {
  switch (op) {
    case '+': return a + b
    case '-': return a - b
    case '×': return a * b
    case '÷': return b === 0 ? 'Error' : a / b
    default: return b
  }
}

function App() {
  const [display, setDisplay] = useState('0')     // number shown on screen
  const [previous, setPrevious] = useState(null)  // first number
  const [operator, setOperator] = useState(null)  // + - × ÷
  const [waiting, setWaiting] = useState(false)   // true right after pressing an operator

  // Number or decimal point pressed
  const handleDigit = (digit) => {
    if (display === 'Error' || waiting) {
      setDisplay(digit === '.' ? '0.' : digit)
      setWaiting(false)
      return
    }
    if (digit === '.' && display.includes('.')) return
    setDisplay(display === '0' && digit !== '.' ? digit : display + digit)
  }

  // Operator (+ - × ÷) pressed
  const handleOperator = (op) => {
    if (display === 'Error') return
    const current = parseFloat(display)
    if (previous !== null && operator && !waiting) {
      const result = calculate(previous, current, operator)
      setDisplay(String(result))
      setPrevious(result === 'Error' ? null : result)
    } else {
      setPrevious(current)
    }
    setOperator(op)
    setWaiting(true)
  }

  // "=" pressed
  const handleEquals = () => {
    if (previous === null || !operator || waiting) return
    const result = calculate(previous, parseFloat(display), operator)
    setDisplay(String(result))
    setPrevious(null)
    setOperator(null)
    setWaiting(true)
  }

  // "C" pressed
  const handleClear = () => {
    setDisplay('0')
    setPrevious(null)
    setOperator(null)
    setWaiting(false)
  }

  // "⌫" pressed
  const handleBackspace = () => {
    if (waiting || display === 'Error') return
    setDisplay(display.length > 1 ? display.slice(0, -1) : '0')
  }

  const buttons = [
    'C', '⌫', '÷', '×',
    '7', '8', '9', '-',
    '4', '5', '6', '+',
    '1', '2', '3', '=',
    '0', '.',
  ]

  const handleClick = (btn) => {
    if (btn === 'C') handleClear()
    else if (btn === '⌫') handleBackspace()
    else if (btn === '=') handleEquals()
    else if (['+', '-', '×', '÷'].includes(btn)) handleOperator(btn)
    else handleDigit(btn)
  }

  const getClass = (btn) => {
    if (btn === '=') return 'btn equals'
    if (btn === '0') return 'btn zero'
    if (['+', '-', '×', '÷'].includes(btn)) return 'btn operator'
    if (btn === 'C' || btn === '⌫') return 'btn function'
    return 'btn'
  }

  return (
    <div className="calculator">
      <h1>Calculator</h1>
      <div className="display">
        <div className="expression">
          {previous !== null && operator ? `${previous} ${operator}` : ''}
        </div>
        <div className="value">{display}</div>
      </div>
      <div className="keypad">
        {buttons.map((btn) => (
          <button key={btn} className={getClass(btn)} onClick={() => handleClick(btn)}>
            {btn}
          </button>
        ))}
      </div>
    </div>
  )
}

export default App
