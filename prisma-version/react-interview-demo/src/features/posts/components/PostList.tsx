import type { Post } from '../types';

interface PostListProps {
  posts: Post[];
  isLoading: boolean; // True nếu gọi API LẦN ĐẦU TIÊN (Network fetch)
  isFetching: boolean; // True nếu đang lấy data ngầm hoặc cache hết hạn
  isPending: boolean; // True do useTransition
}

export const PostList = ({ posts, isLoading, isFetching, isPending }: PostListProps) => {
  if (isLoading) return <p style={{ fontWeight: 'bold' }}>📡 Đang tải dữ liệu từ Server (Network Request)...</p>;

  return (
    <div>
      {/* Indicator từ Redux Toolkit (RTK) */}
      {isFetching && <p style={{ color: 'orange' }}>🔄 Background fetching... (Đang làm mới dữ liệu dưới ngầm)</p>}
      
      {/* Indicator từ React 18 Concurrent (isPending) */}
      <ul style={{ 
        listStyle: 'none', 
        padding: 0, 
        // Thay đổi UI mờ đi một chút nếu đang trong quá trình lọc
        opacity: isPending ? 0.5 : 1, 
        transition: 'opacity 0.2s'
      }}>
        {posts.map(post => (
          <li key={post.id} style={{ padding: '1rem', borderBottom: '1px solid #eee', backgroundColor: '#fff' }}>
            <h3 style={{ margin: '0 0 0.5rem', color: '#333' }}>{post.title}</h3>
            <p style={{ margin: 0, color: '#666' }}>{post.body}</p>
          </li>
        ))}
        {posts.length === 0 && <p>❌ Không tìm thấy kết quả.</p>}
      </ul>
    </div>
  );
};
