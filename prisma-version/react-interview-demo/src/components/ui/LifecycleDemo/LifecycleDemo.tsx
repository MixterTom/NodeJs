import { useState, useEffect } from 'react';

export const LifecycleDemo = () => {
  const [count, setCount] = useState(0);
  const [logs, setLogs] = useState<string[]>([]);

  const addLog = (message: string) => {
    setLogs((prev) => {
      // Giữ lại 5 log gần nhất để UI không bị quá dài
      const newLogs = [...prev, `${new Date().toLocaleTimeString()}: ${message}`];
      return newLogs.slice(-5); 
    });
  };

  // 1. MOUNTING (Chỉ chạy 1 lần duy nhất khi Component xuất hiện)
  // Tương đương: componentDidMount trong Class Component
  useEffect(() => {
    addLog('🟢 1. MOUNTING: Component vừa được đưa vào DOM.');
    
    // 3. UNMOUNTING (Chỉ chạy khi Component bị hủy/biến mất khỏi DOM)
    // Tương đương: componentWillUnmount
    return () => {
      // Chú ý: Ta dùng console.log vì khi unmount, state sẽ không còn để hiển thị UI
      console.log('🔴 3. UNMOUNTING: Component đã bị xoá khỏi DOM. (Dọn dẹp RAM, huỷ event listeners...)');
      alert('🔴 UNMOUNTING: LifecycleDemo vừa bị huỷ (Cleanup phase). Xem console log để rõ hơn!');
    };
  }, []);

  // 2. UPDATING (Chạy khi `count` thay đổi)
  // Tương đương: componentDidUpdate
  useEffect(() => {
    // Bỏ qua lần render đầu tiên để chỉ log khi thực sự update
    if (count > 0) {
      addLog(`🟡 2. UPDATING: State 'count' vừa thay đổi thành: ${count}`);
    }
  }, [count]);

  return (
    <div style={{ padding: '1rem', border: '2px dashed #9c27b0', borderRadius: '8px', marginTop: '1rem', backgroundColor: '#f3e5f5' }}>
      <h3 style={{ color: '#6a1b9a', marginTop: 0 }}>⚛️ Khu vực Test Lifecycle (Vòng đời)</h3>
      
      <p>Bấm nút bên dưới để trigger quá trình <b>UPDATING</b>:</p>
      <button 
        onClick={() => setCount(count + 1)}
        style={{ padding: '0.5rem 1rem', backgroundColor: '#9c27b0', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
      >
        Tăng Count: {count}
      </button>

      <div style={{ marginTop: '1rem', padding: '1rem', backgroundColor: '#000', color: '#0f0', fontFamily: 'monospace', borderRadius: '4px' }}>
        <p style={{ margin: 0, borderBottom: '1px solid #333', paddingBottom: '0.5rem', marginBottom: '0.5rem' }}>// Console Log Mô Phỏng</p>
        {logs.map((log, index) => (
          <div key={index}>{log}</div>
        ))}
      </div>
    </div>
  );
};
