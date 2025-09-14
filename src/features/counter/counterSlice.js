import { createSlice } from "@reduxjs/toolkit";

// Load from localStorage
const loadValue = () => {
  try {
    const data = localStorage.getItem("counter");
    return data ? JSON.parse(data) : 0;
  } catch {
    return 0;
  }
};

const initialState = {
  value: loadValue(),
};

export const counterSlice = createSlice({
  name: "counter",
  initialState,
  reducers: {
    increment: (state) => {
      state.value += 1;
      localStorage.setItem("counter", JSON.stringify(state.value));
    },
    decrement: (state) => {
      state.value -= 1;
      localStorage.setItem("counter", JSON.stringify(state.value));
    },
    incrementByValue: (state, action) => {
      state.value += action.payload;
      localStorage.setItem("counter", JSON.stringify(state.value));
    },
    setZero: (state) => {
      state.value = 0;
      localStorage.setItem("counter", JSON.stringify(state.value));
    },
  },
});

export const { increment, decrement, incrementByValue, setZero } =
  counterSlice.actions;
export default counterSlice.reducer;
