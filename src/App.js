import React, { useState } from "react";
import "./App.css";

function App() {
  const [num1, setNum1] = useState("");
  const [num2, setNum2] = useState("");
  const [result, setResult] = useState(null);

  const handleAddition = () => {
    setResult(parseFloat(num1) + parseFloat(num2));
  };

  const handleSubtraction = () => {
    setResult(parseFloat(num1) - parseFloat(num2));
  };

  const handleMultiplication = () => {
    setResult(parseFloat(num1) * parseFloat(num2));
  };

  const handleDivision = () => {
    if (parseFloat(num2) === 0) {
      setResult("Error: Division by zero");
    } else {
      setResult(parseFloat(num1) / parseFloat(num2));
    }
  };

  const handleClear = () => {
    setNum1("");
    setNum2("");
    setResult(null);
  };

  return (
    <div className="calculator">
      <h1>Calculator</h1>
      <div className="input-container">
        <input
          type="number"
          value={num1}
          onChange={(e) => setNum1(e.target.value)}
          placeholder="Enter first number"
        />
        <input
          type="number"
          value={num2}
          onChange={(e) => setNum2(e.target.value)}
          placeholder="Enter second number"
        />
      </div>
      <div className="button-container">
        <button onClick={handleAddition}>+</button>
        <button onClick={handleSubtraction}>-</button>
        <button onClick={handleMultiplication}>×</button>
        <button onClick={handleDivision}>÷</button>
        <button onClick={handleClear} className="clear-btn">C</button>
      </div>
      <div className="result">
        {result !== null && <h2>Result: {result}</h2>}
      </div>
    </div>
  );
}

export default App;
