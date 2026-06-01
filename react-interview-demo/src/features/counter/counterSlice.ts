import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';

interface CounterState {
  value: number;
}

const initialState: CounterState = {
  value: 0,
};

// CÂU HỎI PHỎNG VẤN: "Slice trong Redux Toolkit là gì?"
// TRẢ LỜI: Slice là một tập hợp các Reducer logic và Action creators cho một tính năng cụ thể.
// Nó dùng thư viện Immer ngầm định, cho phép ta viết code "mutate" (thay đổi trực tiếp) 
// state một cách an toàn mà không cần copy thủ công (như `...state`).
export const counterSlice = createSlice({
  name: 'counter',
  initialState,
  reducers: {
    increment: (state) => {
      // Immer.js hoạt động ở đây: ta thấy như đang sửa trực tiếp state.value,
      // nhưng thực tế RTK sẽ tạo ra state mới an toàn dưới ngầm.
      state.value += 1;
    },
    decrement: (state) => {
      state.value -= 1;
    },
    incrementByAmount: (state, action: PayloadAction<number>) => {
      state.value += action.payload;
    },
    reset: (state) => {
      state.value = 0;
    }
  },
});

export const { increment, decrement, incrementByAmount, reset } = counterSlice.actions;

export default counterSlice.reducer;
