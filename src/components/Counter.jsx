import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { decrement, increment, incrementByValue, setZero } from "../features/counter/counterSlice";

const Counter = () => {
  const count = useSelector((state) => state.counter.value);
  const dispatch = useDispatch();
  const [inputValue, setInputValue] = useState(1);

  const baseBtn =
    "px-3 py-1 text-white/80 rounded-md transition-colors duration-200";

  return (
    <div className="flex flex-col gap-10 border-2 border-black px-2 py-5 rounded-md">
      <div>
        <button
          onClick={() => dispatch(setZero())}
          className={`${baseBtn} bg-green-600 hover:bg-green-500`}
        >
          Set 0
        </button>
      </div>

      <h1 className="text-4xl font-medium text-center">
        Counter to Learn Redux Toolkit
      </h1>

      <p className="text-center text-black text-2xl font-medium">{count}</p>

      <div className="flex justify-evenly gap-10">
        <button
          onClick={() => dispatch(increment())}
          className={`${baseBtn} bg-slate-900 hover:bg-slate-700`}
        >
          INCREMENT
        </button>

        <button
          onClick={() => dispatch(decrement())}
          disabled={count <= 0}
          className={`${baseBtn} ${
            count <= 0
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-slate-900 hover:bg-slate-700"
          }`}
        >
          DECREMENT
        </button>

        <div className="flex items-center gap-2">
          <input
            type="number"
            value={inputValue}
            onChange={(e) => setInputValue(Number(e.target.value))}
            className="w-20 border rounded px-2 py-1"
          />
          <button
            onClick={() => dispatch(incrementByValue(inputValue))}
            className={`${baseBtn} bg-slate-900 hover:bg-slate-700`}
          >
            INCREMENT BY {inputValue}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Counter;
