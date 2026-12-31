import { useState } from "react";

function App() {
  // Store the current count in React state (starting at 0)
  const [count, setCount] = useState(0);

  // Increase the count by 1
  const handleIncrement = () => {
    setCount((prevCount) => prevCount + 1);
  };

  // Decrease the count by 1
  const handleDecrement = () => {
    setCount((prevCount) => prevCount - 1);
  };

  // Reset the count back to 0
  const handleReset = () => {
    setCount(0);
  };

  return (
    <main className="page">
      <section className="counter-card" aria-label="Counter Application">
        <h1 className="title">Counter App</h1>
        <p className="subtitle">Click a button to update the count</p>

        <div className="count-display" data-testid="count-value" aria-live="polite">
          {count}
        </div>

        <div className="button-group">
          <button
            type="button"
            className="btn btn-increment"
            onClick={handleIncrement}
          >
            Increment
          </button>
          <button
            type="button"
            className="btn btn-decrement"
            onClick={handleDecrement}
          >
            Decrement
          </button>
          <button
            type="button"
            className="btn btn-reset"
            onClick={handleReset}
          >
            Reset
          </button>
        </div>
      </section>
    </main>
  );
}

export default App;
