import { useState } from 'react'
import './App.css'

function App(){
  const [counter, setCounter] = useState(0);
  return <div className="container">
    <h1 className='counter-value'>{counter}</h1>
    <div>
    <button className='btn' onClick={()=>{setCounter(counter+1)}}>Increment</button>
    <button className='btn' onClick={()=>{setCounter(0)}}>Reset</button>
    <button className='btn' onClick={()=>{setCounter(counter-1)}}>Decrement</button>
    </div>
  </div>
}



export default App;