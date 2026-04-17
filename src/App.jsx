import React, { useState } from "react";
import "./App.css";

function App() {
  const [input, setInput] = useState("");

  const handleClick = (value) => {
    setInput((prev) => prev + value);
  };

  const clearInput = () => {
    setInput("");
  };

  const deleteLast = () => {
    setInput((prev) => prev.slice(0, -1));
  };

  const calculate = () => {
    try {
      setInput(eval(input).toString());
    } catch {
      setInput("Error");
    }
  };

  return (
    <div className="app">
      <div className="calculator">
        <h2>Calculator</h2>

        <input type="text" value={input} readOnly className="display" />

        <div className="buttons">
          <button className="btn gray" onClick={clearInput}>C</button>
          <button className="btn gray" onClick={deleteLast}>⌫</button>
          <button className="btn orange" onClick={() => handleClick("/")}>÷</button>
          <button className="btn orange" onClick={() => handleClick("*")}>×</button>

          <button className="btn" onClick={() => handleClick("7")}>7</button>
          <button className="btn" onClick={() => handleClick("8")}>8</button>
          <button className="btn" onClick={() => handleClick("9")}>9</button>
          <button className="btn orange" onClick={() => handleClick("-")}>−</button>

          <button className="btn" onClick={() => handleClick("4")}>4</button>
          <button className="btn" onClick={() => handleClick("5")}>5</button>
          <button className="btn" onClick={() => handleClick("6")}>6</button>
          <button className="btn orange" onClick={() => handleClick("+")}>+</button>

          <button className="btn" onClick={() => handleClick("1")}>1</button>
          <button className="btn" onClick={() => handleClick("2")}>2</button>
          <button className="btn" onClick={() => handleClick("3")}>3</button>
          <button className="btn equal" onClick={calculate}>=</button>

          <button className="btn zero" onClick={() => handleClick("0")}>0</button>
          <button className="btn" onClick={() => handleClick(".")}>.</button>
        </div>
      </div>
    </div>
  );
}

export default App;