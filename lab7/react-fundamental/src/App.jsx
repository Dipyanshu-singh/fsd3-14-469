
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
import Products19 from './components/Products19';

export default function App(){
  return (
    <>
      <Products19/>
    </>
  );
}

