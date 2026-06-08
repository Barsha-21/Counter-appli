import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  const increment = () => {
    setCount(prevCount => prevCount + 1)
  }

  const decrement = () => {
    if (count > 0) {
      setCount(prevCount => prevCount - 1)
    }
  }

  const reset = () => {
    setCount(0)
  }

  return (
    <div className="container">
      <h1>Counter Application</h1>
      <div className="card">
        <h2>Current Count: {count}</h2>
        <div className="button-group">
          <button onClick={increment} className="btn increment">Increment</button>
          <button onClick={decrement} className="btn decrement">Decrement</button>
          <button onClick={reset} className="btn reset">Reset</button>
        </div>
      </div>
    </div>
  )
}

export default App
