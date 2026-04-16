import React, {useState} from 'react'
import './index.css'

const Counter = () => {
  // 1) internal state
  const [count, setCount] = useState(0)

  // 2) event handlers
  const increment = () => setCount(prev => prev + 1)
  const decrement = () => setCount(prev => prev - 1)

  // 3) render
  return (
    <div className="counter-container">
      <button onClick={decrement} className="counter-button">–</button>
      <span className="counter-value">{count}</span>
      <button onClick={increment} className="counter-button">+</button>
    </div>
  )
}

export default Counter
