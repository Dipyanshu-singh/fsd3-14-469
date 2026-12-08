import { useState } from 'react'
const MyButton =()=>{
      const [counter, setCounter] = useState(0);
      const handleClickpos=()=> {
    setCounter(counter+ 1);
    
  };
  const handleClickneg=()=> {
    setCounter(counter-1);
  };
  return(
    <>

    <button onClick ={handleClickpos}>
        +{counter}
    </button>
    <button onClick ={handleClickneg}>
        -{counter}
    </button>
    </>
  );

};
export default MyButton;