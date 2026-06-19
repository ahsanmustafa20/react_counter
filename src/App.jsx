import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  
  const [counter, setCounter] = useState(0)

  //let counter = 4
  
  // function addValue(){
  //   setCounter(counter + 1)
  //   console.log("Value incremented to: ", counter)
  // }

  // function subtractValue(){
  //   setCounter(counter - 1)
  //   console.log("Value decremented to: ", counter)
  // }

  const addValue = () => {
    setCounter(counter + 1)
    console.log("Value incremented to: ", counter)
  }

  const subtractValue = () => {
    if(counter > 0){
      setCounter(counter - 1)
      console.log("Value decremented to: ", counter)
    }
    else{
      alert("Counter value cannot be less than zero.")
    }
  }

  return (
    <>
      <h1>  Ahsan</h1>
      <h2>  Counter value: {counter}</h2>

      <button
      onClick ={addValue}
      >Increment</button>
      <br />
      <button
      onClick ={subtractValue}
      >Decrement</button>
    </>
  )
}

export default App
