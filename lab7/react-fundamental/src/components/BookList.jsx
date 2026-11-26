//rfce 
import {books} from './data.js';
import Book from "./Book";

function BookList() {


  return (
    <>
    <h1>Book List are : total{books.length} found</h1>
    {books.map((book) => (
        <Book{...item}/>
      ))}
    </>
  )
}

export default BookList
