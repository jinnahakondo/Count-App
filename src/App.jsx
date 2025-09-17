import { useState } from 'react'
import './App.css'



function App() {
  const [count, setCount] = useState(0);
  const add1 = () => setCount(count => count + 1);

  const minas1 = () => count > 0 && setCount(count => count - 1);

  const reset = () => setCount(count => count = 0);


  return (
    <>
      <h1>Count: {count} </h1>
      <button onClick={add1} className='btn'> Add 1 </button>
      <button onClick={minas1} className='btn'> - 1 </button>
      <button onClick={reset} className='btn'> Reset </button>

    </>
  )
}

export default App
