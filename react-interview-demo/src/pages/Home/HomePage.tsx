import { useState, useMemo, useTransition } from 'react';
import { useGetPostsQuery } from '../../features/posts/api/postsApi';
import { PostList } from '../../features/posts/components/PostList';
import { Input } from '../../components/ui/Input/Input';
import { MainLayout } from '../../components/layouts/MainLayout';
import { LifecycleDemo } from '../../components/ui/LifecycleDemo/LifecycleDemo';
import { AdvancedHooksDemo } from '../../components/ui/AdvancedHooksDemo/AdvancedHooksDemo';

export const HomePage = () => {
  // 1. LOCAL STATE (useState)
  // `searchTerm`: Trạng thái ăn ngay (cập nhật input lập tức để gõ mượt).
  // `filterText`: Trạng thái ưu tiên thấp (sẽ được cập nhật sau nhờ useTransition).
  const [searchTerm, setSearchTerm] = useState('');
  const [filterText, setFilterText] = useState('');
  const [showLifecycle, setShowLifecycle] = useState(false); // Bật tắt component để test Lifecycle
  
  // 2. CONCURRENT REACT 18 (useTransition)
  // `isPending`: Bằng true khi transition đang diễn ra (chưa render xong filter).
  // `startTransition`: Đánh dấu state nằm trong nó là "ưu tiên thấp", không làm khoá giao diện (non-blocking).
  const [isPending, startTransition] = useTransition();

  // 3. RTK QUERY (In-cache memory)
  // Hook này tự gọi API. Nếu sang trang /about rồi quay lại trang chủ,
  // data sẽ được lấy từ Cache (RAM), KHÔNG gọi lại API.
  const { data: posts = [], isLoading, isFetching } = useGetPostsQuery();

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    
    // Ưu tiên 1: Cập nhật chữ trong ô Input ngay lập tức
    setSearchTerm(value);
    
    // Ưu tiên 2 (thấp): Cập nhật giá trị dùng để Lọc.
    // Nếu bạn có 1 triệu item, React sẽ không làm đơ giật UI lúc gõ.
    startTransition(() => {
      setFilterText(value);
    });
  };

  // 4. MEMOIZATION (useMemo)
  // CHÚ Ý PHỎNG VẤN: Tránh việc lặp lại array mệt mỏi sau mỗi lần gõ phím.
  // filteredPosts chỉ được tính toán lại NẾU 1 trong 2 dependencies (`posts` hoặc `filterText`) thay đổi.
  const filteredPosts = useMemo(() => {
    return posts.filter(post => post.title.includes(filterText));
  }, [posts, filterText]);

  return (
    <MainLayout>
      <div className="neo-box" style={{ backgroundColor: 'var(--color-surface)' }}>
        <h2 style={{ color: 'var(--color-text)', marginTop: 0 }}>💡 Hướng dẫn UI</h2>
        <p><b>1. Nhập vào ô tìm kiếm:</b> Bạn sẽ thấy chữ được gõ ngay lập tức (useState), nhưng kết quả bên dưới có thể có độ trễ nhỏ nếu danh sách dài, kèm theo hiệu ứng mờ (useTransition).</p>
        <p><b>2. In-cache Memory (RTK):</b> Bấm vào nút "Giới thiệu" trên menu rồi bấm "Trang chủ" lại. Bạn sẽ thấy danh sách hiện ra ngay lập tức mà <b>không cần thấy chữ Đang tải (Network)</b>.</p>
      </div>

      <div style={{ marginBottom: 'var(--space-32)' }}>
        <button 
          onClick={() => setShowLifecycle(!showLifecycle)}
          className={showLifecycle ? 'neo-button danger' : 'neo-button secondary'}
        >
          {showLifecycle ? '🔴 Tắt Component Lifecycle' : '🟢 Bật Test Lifecycle Component'}
        </button>
        {showLifecycle && <LifecycleDemo />}
      </div>

      <AdvancedHooksDemo />

      <div style={{ display: 'flex', gap: 'var(--space-16)', marginBottom: 'var(--space-32)', flexWrap: 'wrap' }}>
        <div className="neo-box" style={{ flex: 1, minWidth: '250px' }}>
          <h4>Local State (Input)</h4>
          <Input
            label="Tìm bài viết (Nhập chữ 's'):"
            value={searchTerm}
            onChange={handleSearch}
            placeholder="Nhập tên bài viết..."
          />
          <small className="mono">Search Term: <strong>"{searchTerm}"</strong></small>
        </div>
        
        <div className="neo-box" style={{ flex: 1, minWidth: '250px', backgroundColor: 'var(--color-primary)' }}>
          <h4>Transition State (Bên dưới ngầm)</h4>
          <p className="mono" style={{ margin: 'var(--space-8) 0' }}>Filter Text: <strong>"{filterText}"</strong></p>
          {isPending && <span className="neo-badge">⏳ Đang xử lý tính toán dưới ngầm...</span>}
        </div>
      </div>

      <PostList 
        posts={filteredPosts} 
        isLoading={isLoading} 
        isFetching={isFetching} 
        isPending={isPending} 
      />
    </MainLayout>
  );
};
