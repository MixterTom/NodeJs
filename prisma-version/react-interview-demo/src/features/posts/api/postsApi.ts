import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import type { Post } from '../types';

// CÂU HỎI PHỎNG VẤN: "Tại sao dùng RTK Query thay vì Axios + useEffect?"
// TRẢ LỜI: RTK Query tự động xử lý các state isLoading, isError, và đặc biệt là Caching (In-cache memory).
export const postsApi = createApi({
  // Tên của reducer trong store
  reducerPath: 'postsApi', 
  
  // baseUrl giống hệt config của axios
  baseQuery: fetchBaseQuery({ baseUrl: 'https://jsonplaceholder.typicode.com/' }), 
  
  // Định nghĩa các endpoint API
  endpoints: (builder) => ({
    // Query lấy danh sách post. Kiểu trả về là mảng Post[], tham số gửi lên là void
    getPosts: builder.query<Post[], void>({
      query: () => 'posts?_limit=10', 
    }),
  }),
});

// RTK Query tự động sinh ra một React Hook dể lấy data tên là `useGetPostsQuery`
export const { useGetPostsQuery } = postsApi;
