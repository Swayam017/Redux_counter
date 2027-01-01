import { useSelector, useDispatch } from "react-redux";

import {
  increment,
  decrement,
  incrementBy2,
  decrementBy2,
  incrementBy5,
  decrementBy5,
  reset
} from "../redux/counterSlice";

function Counter() {
  const count = useSelector(
    (state) => state.counter.count
  );

  const dispatch = useDispatch();

  return (
    <div className="counter-container">

      <div className="counter-card">

        <h1>Redux Counter</h1>

        <p className="counter-label">
          Current Count
        </p>

        <h2 className="counter-value">
          {count}
        </h2>

        <div className="button-group">

          <button onClick={() => dispatch(increment())}>
            Increment (+1)
          </button>

          <button onClick={() => dispatch(decrement())}>
            Decrement (-1)
          </button>

          <button onClick={() => dispatch(incrementBy2())}>
            IncrementBy2 (+2)
          </button>

          <button onClick={() => dispatch(decrementBy2())}>
            DecrementBy2 (-2)
          </button>

          <button onClick={() => dispatch(incrementBy5())}>
            IncrementBy5 (+5)
          </button>

          <button onClick={() => dispatch(decrementBy5())}>
            DecrementBy5 (-5)
          </button>

          <button
            className="reset-btn"
            onClick={() => dispatch(reset())}
          >
            Reset
          </button>

        </div>

      </div>

    </div>
  );
}

export default Counter;