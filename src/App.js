import React, { useState } from 'react';

function App() {
  const [number, setNumber] = useState('');
  const [result, setResult] = useState('');

  // Function to calculate factorial
  const calculateFactorial = (num) => {
    if (num < 0) return 'Factorial is not defined for negative numbers';
    let factorial = 1;
    for (let i = 1; i <= num; i++) {
      factorial *= i;
    }
    return factorial;
  };

  // Handle input change
  const handleInputChange = (e) => {
    setNumber(e.target.value);
  };

  // Handle form submission to calculate factorial
  const handleSubmit = (e) => {
    e.preventDefault();
    const num = parseInt(number);
    if (isNaN(num)) {
      setResult('Please enter a valid number.');
    } else {
      setResult(`Factorial of ${num} is ${calculateFactorial(num)}.`);
    }
  };

  return (
    <div className="App">
      <h1>Factorial Calculator</h1>
      <form onSubmit={handleSubmit}>
        <input
          type="number"
          value={number}
          onChange={handleInputChange}
          placeholder="Enter a number"
        />
        <button type="submit">Calculate Factorial</button>
      </form>
      <p>{result}</p>
    </div>
  );
}

export default App;