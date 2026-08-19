import React, { useState } from 'react';

function Counter() {
  //state variables
  const [count, setCount] = useState(0);

  //handlers for buttton logic
  const handleIncrement = () => {
    setCount(count + 1);
  };

  const handleDecrement = () => {
    // Prevent count from going below zero
    if (count > 0) {
      setCount(count - 1);
    } else {
      alert("Count cannot go below zero!");
    }
  };

  return (
    <div className="counter">
        <h1>Counter</h1>
        <h2>{count}</h2>
        <button onClick={handleIncrement}>Increase Count</button>
        <button onClick={handleDecrement}>Decrease Count</button>
    </div>
  );
}

export default Counter;
