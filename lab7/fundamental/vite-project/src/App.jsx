// function must return single element
// <> </> : fragments can be used to group multiple elements
// component - any js function returns html directly
//  component can be called as html tag
// the tag must be closed
// component first character must be capital

import { useState } from "react";
// import BookList from "./components/BookList";

export default function App() {
  const [counter, setCounter] = useState(10);

  function handleClick() {
    setCounter(counter + 1);
    console.log('Counter:', counter + 1);
  }

  return (
    <>
      <h1>Hello React</h1>
      {/* <BookList /> */}
      <h2>Counter: {counter}</h2>
      <button onClick={handleClick}>Click Me</button>
    </>
  );
}
