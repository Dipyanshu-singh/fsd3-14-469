
// <> </> : fragment can be used to group multiple items without adding extra nodes to the DOM
// component any js funtion return html directly
// component can be called as html tag
// the tag must be closed
// component first character must be capital



import { useState } from 'react'
import './App.css'
import BookList from './components/BookList';
import MyButton from './components/myButton';
import StateTest from './components/stateTest';
import Products from './components/Products';

export default function App() {
  const [counter, setCounter] = useState(10);

  function handleClick() {
    setCounter(counter+ 1);
  }

  return (
    <>
      
      {/* <MyButton/>
      <StateTest/> */}
      <Products/>
      
    </>
  );
}

