
import { useState } from 'react'
import './App.css'

function App() {
  
  const [count, setCount] = useState(0)

  return (
    <>
      <h1 className='text-7xl font-extrabold text-red-400 text-center mt-70'>COUNTER APP</h1>
      {count > 0 ?  <div className='text-center mt-10 text-7xl font-bold text-green-900'>{count}</div> : count==0 ?<div className='text-center mt-10 text-7xl font-bold text-black'>{count}</div>: <div className='text-center mt-10 text-7xl font-bold text-red-600'>{count}</div>}
      <div className='flex gap-5 justify-center items-center mt-10'>
        <button className='p-3 bg-gray-300 rounded' onClick={()=>setCount(count+1)}>Increase</button>
        <button className='p-3 bg-gray-300 rounded' onClick={()=>setCount(0)}>Reset</button>
        <button className='p-3 bg-gray-300 rounded' onClick={()=>setCount(count-1)}>Decrease</button>
      </div>
    </>
  )
}

export default App
