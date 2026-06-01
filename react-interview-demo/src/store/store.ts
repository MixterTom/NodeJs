import { configureStore } from '@reduxjs/toolkit';
import { postsApi } from '../features/posts/api/postsApi';
import counterReducer from '../features/counter/counterSlice';

// CÂU HỎI PHỎNG VẤN: "Cấu hình Redux Toolkit có gì khác biệt Redux cũ?"
// TRẢ LỜI: Dùng `configureStore` thay cho `createStore`, nó tự động thiết lập Redux DevTools,
// tích hợp sẵn Thunk middleware và Immer.js để code gọn hơn.
export const store = configureStore({
  reducer: {
    // 1. Classic Redux Toolkit State
    counter: counterReducer,
    
    // 2. RTK Query (In-cache memory) API State
    // Đưa reducer của API vào root reducer. 
    // Data trả về từ API sẽ nằm trong state của Redux
    [postsApi.reducerPath]: postsApi.reducer,
  },
  // Phải nối (concat) middleware của RTK Query vào để nó xử lý các tính năng 
  // như caching, polling (tự gọi lại API), và cache invalidation.
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(postsApi.middleware),
});

// Xuất các type chuẩn của TS để dùng cho Hooks (useSelector, useDispatch)
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
