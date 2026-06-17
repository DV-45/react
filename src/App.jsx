import { useState } from 'react'

import './App.css'

function App() {
  const [count, setCount] = useState(0)

  const addValue = () => {
    setCount((prevCount) => prevCount < 20 ? prevCount + 1 :prevCount)
  }

  const removeValue = () => {
    setCount((prevCount) => prevCount > 0 ? prevCount - 1 : prevCount)
  }

  return (
    <><h1>Header</h1>
    <p>Count: {count}</p>
    <button onClick={addValue}>Add Value:{count}</button>
    <br/>
        <button onClick={removeValue}>Remove Value:{count}</button>
    <br/>

    </>
  )
}

export default App
