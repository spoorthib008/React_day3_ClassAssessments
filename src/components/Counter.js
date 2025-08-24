import React, {useState} from 'react'

export const Counter = () => {
    const [count, setCount] = useState(0)
  return (
    <div>
        <h2>Counter: {count}</h2>
        <button onClick={()=>setCount(count+1)}>Increment</button>
        <button onClick={()=>setCount(count-1)}>Increment</button>
        <button onClick={()=>setCount(0)}>Increment</button>
    </div>
  )
}

export default Counter