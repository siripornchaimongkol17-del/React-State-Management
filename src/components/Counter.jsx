import { useState } from 'react'
function Counter() {
  let [count, setCount] = useState(0)


  const increase = (number) => setCount(count + number);
  const decrease = (number) => setCount(count - number);

  return (
    <div>
      <h1>{count}</h1>

      <button onClick={() => increase(10)} className="bg-blue-500 text-white px-4 py-2">
        +10
      </button>

      <button onClick={() => increase(5)} className="bg-blue-500 text-white px-4 py-2">
        +5
      </button>

      <button onClick={() => increase(1)} className="bg-blue-500 text-white px-4 py-2">
        +1
      </button>

      <button onClick={() => decrease(1)} className="bg-red-500 text-white px-4 py-2">
        -1
      </button>

      <button onClick={() => decrease(5)} className="bg-red-500 text-white px-4 py-2">
        -5
      </button>

      <button onClick={() => decrease(10)} className="bg-red-500 text-white px-4 py-2">
        -10
      </button>
    </div>
  )
}

export default Counter