import { useSelector, useDispatch } from "react-redux";

function Counter() {
  const count = useSelector((state) => state.count);
  const dispatch = useDispatch();

  const handleIncrement = () => {
    dispatch({ type: "increment" });
  };

  const handleDecrement = () => {
    dispatch({ type: "decrement" });
  };

  const handleIncrementByFive = () => {
    dispatch({
      type: "incrementByFive",
      payload: 5
    });
  };

  const handleIncrementByTwo = () => {
    dispatch({ type: "INCREMENTBY2" });
  };

  const handleDecrementByTwo = () => {
    dispatch({ type: "DECREMENTBY2" });
  };

  const handleReset = () => {
    dispatch({ type: "reset" });
  };

  return (
    <div className="counter-card">
      <h1>Redux Counter</h1>

      <p className="counter-label">Current Count</p>

      <h2 className="counter-value">{count}</h2>

      <div className="button-group">
        <button onClick={handleIncrement}>
          Increment (+1)
        </button>

        <button onClick={handleDecrement}>
          Decrement (-1)
        </button>

        <button onClick={handleIncrementByFive}>
          Increment by 5
        </button>

        <button onClick={handleIncrementByTwo}>
          Increment by 2
        </button>

        <button onClick={handleDecrementByTwo}>
          Decrement by 2
        </button>

        <button onClick={() => dispatch({ type: "INCREMENTBY5" })}>
          IncrementBy5
        </button>

        <button onClick={() => dispatch({ type: "DECREMENTBY5" })}>
          DecrementBy5
        </button>
      </div>

      <button className="reset-button" onClick={handleReset}>
        Reset
      </button>
    </div>
  );
}

export default Counter;