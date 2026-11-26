
// <> </> : fragment can be used to group multiple items without adding extra nodes to the DOM
// component any js funtion return html directly
// component can be called as html tag
// the tag must be closed
// component first character must be capital


import { useState } from 'react'
import './App.css'
import BookList from './components/BookList';



export default function App() {


  return (
    <>
      <h1>Book Store</h1>

      <BookList/>
      <Hello {...books[0]}/>
      {
        books.map((item)=><Hello {...item}/>)
      }
    </>
  );
}
