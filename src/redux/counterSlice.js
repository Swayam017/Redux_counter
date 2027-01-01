import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  count: 0
};

const counterSlice = createSlice({
  name: "counter",

  initialState,

  reducers: {
    increment: (state) => {
      state.count++;
    },

    decrement: (state) => {
      state.count--;
    },

    incrementBy2: (state) => {
      state.count += 2;
    },

    decrementBy2: (state) => {
      state.count -= 2;
    },

    incrementBy5: (state) => {
      state.count += 5;
    },

    decrementBy5: (state) => {
      state.count -= 5;
    },

    reset: (state) => {
      state.count = 0;
    }
  }
});

export const {
  increment,
  decrement,
  incrementBy2,
  decrementBy2,
  incrementBy5,
  decrementBy5,
  reset
} = counterSlice.actions;

export default counterSlice.reducer;