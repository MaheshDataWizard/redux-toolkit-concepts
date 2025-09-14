  import { createSlice } from "@reduxjs/toolkit";

  // Load todos from localStorage
  const loadTodos = () => {
    try {
      const data = localStorage.getItem("todos");
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error("Error loading todos:", error);
      return [];
    }
  };

  const initialState = {
    items: loadTodos(),
  };

  export const todoSlice = createSlice({
    name: "todo",
    initialState,
    reducers: {
      addTodo: (state, action) => {
        const newTodo = {
          id: Date.now(),
          title: action.payload.title,
          desc: action.payload.desc,
          completed: false,
        };
        state.items.push(newTodo);
        localStorage.setItem("todos", JSON.stringify(state.items));
      },
      removeTodo: (state, action) => {
        state.items = state.items.filter((todo) => todo.id !== action.payload);
        localStorage.setItem("todos", JSON.stringify(state.items));
      },
      toggleTodo: (state, action) => {
        const todo = state.items.find((t) => t.id === action.payload);
        if (todo) {
          todo.completed = !todo.completed;
        }
        localStorage.setItem("todos", JSON.stringify(state.items));
      },
    },
  });

  export const { addTodo, removeTodo, toggleTodo } = todoSlice.actions;
  export default todoSlice.reducer;
