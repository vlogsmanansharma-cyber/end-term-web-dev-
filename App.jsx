import { useState } from "react";

function App(){

  const[count,setcount] = useState(0);

  const increment = ()=>{
    setcount(count+1);
  }

  const decrement = ()=>{
    setcount(count-1);
  }
  const reset = ()=>{
    setcount(0);
  }
  return(
    <>
    <h1>React Counter Application</h1>
    <h1>{count}</h1>
    <button onClick={increment}>INCREASE</button>
    <button onClick={decrement}>DECREASE</button>
    <button onClick={reset}>RESET</button>
    </>
  )
}

export default App;