import React, { useState } from "react";
import Todo from "./components/Todo";
import Counter from "./components/Counter";

const App = () => {
  const [showTodo, setShowTodo] = useState(true);

  return (
    <div className="p-5">
      <div className="flex justify-center gap-4 mb-5">
        <button
          onClick={() => setShowTodo(true)}
          className={`px-4 py-2 rounded-md ${
            showTodo ? "bg-blue-600 text-white" : "bg-gray-300"
          }`}
        >
          Show Todo
        </button>

        <button
          onClick={() => setShowTodo(false)}
          className={`px-4 py-2 rounded-md ${
            !showTodo ? "bg-blue-600 text-white" : "bg-gray-300"
          }`}
        >
          Show Counter
        </button>
      </div>

      {/* Conditional rendering */}
      {showTodo ? <Todo /> : <Counter />}
    </div>
  );
};

export default App;
