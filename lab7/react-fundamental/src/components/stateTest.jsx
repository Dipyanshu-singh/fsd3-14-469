import { useState } from 'react'
const StateTest =()=>{
      const [counter, setCounter] = useState(0);
      const handleClickpos=()=> {
    setCounter(counter+ 1);
    
  };
  const handleClickneg=()=> {
    if(counter<1) return;
    setCounter(counter-1);
  };
  return(
    <div>
        <h2>{counter}</h2>
        <button onClick={handleClickpos}>+</button>
        <button onClick={handleClickneg}>-</button>
    </div>
  );

};
export default StateTest;