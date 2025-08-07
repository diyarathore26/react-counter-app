import logo from './logo.svg';
import './App.css';
import React from "react";

function App() {
  const [counter, setCounter] = React.useState(0);

  const addBtn = () => {
    setCounter(counter + 1);
  };

  const reduceBtn = () => {
    setCounter(counter - 1);
  };

  return (
    <div className="App">
      <h1>Counter: {counter}</h1>
      <button onClick={addBtn}>ADD</button>
      <button onClick={reduceBtn}>REDUCE</button>
    </div>
  );
}

export default App;
