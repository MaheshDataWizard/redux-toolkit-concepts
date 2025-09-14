import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addTodo, removeTodo } from "../features/todo/todoSlice";

const Todo = () => {
  const todos = useSelector((state) => state.todo.items);
  const dispatch = useDispatch();
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");

  const handleAddtodo = (e) => {
    e.preventDefault();
    if (!title.trim() || !desc.trim()) return;

    dispatch(addTodo({ title, desc }));
    setTitle("");
    setDesc("");
  };

  return (
    <div className="flex flex-col gap-6 mt-10 w-full md:w-2/3 mx-auto">
      {/* Form */}
      <form
        onSubmit={handleAddtodo}
        className="flex flex-col px-4 py-5 border-2 rounded-xl shadow-md"
      >
        <h2 className="text-xl font-bold mb-3">Add New Task</h2>

        <input
          onChange={(e) => setTitle(e.target.value)}
          value={title}
          type="text"
          placeholder="Enter your title here.."
          required
          className="px-3 py-2 my-2 outline-none border rounded-md"
        />

        <textarea
          onChange={(e) => setDesc(e.target.value)}
          value={desc}
          placeholder="Enter your task here..."
          required
          className="px-3 py-2 my-2 outline-none border rounded-md"
        />

        <button
          type="submit"
          className="bg-blue-600 text-white rounded-md px-4 py-2 mt-3 hover:bg-blue-700 transition"
        >
          ➕ Add Task
        </button>
      </form>

      {/* Todo List Below Form */}
      <div className="px-4 py-5 border-2 rounded-xl shadow-md">
        <h3 className="font-bold text-xl mb-3">My Todos</h3>
        {todos.length === 0 ? (
          <p className="text-gray-500">No tasks yet. Add one above 👆</p>
        ) : (
          todos.map((item) => (
            <div
              key={item.id}
              className="border rounded-md p-3 my-2 flex flex-col sm:flex-row sm:items-center sm:justify-between bg-white"
            >
              <div>
                <h4 className="font-semibold">{item.title}</h4>
                <p className="text-gray-600">{item.desc}</p>
                <p className="text-xs text-gray-400">
                  {new Date(item.id).toLocaleDateString()}{" "}
                  {new Date(item.id).toLocaleTimeString()}
                </p>
              </div>

              <button
                onClick={() => dispatch(removeTodo(item.id))}
                className="mt-2 sm:mt-0 px-3 py-1 rounded bg-red-500 text-white hover:bg-red-600"
              >
                ❌ Delete
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Todo;
