import { useState, useRef, useReducer, useCallback, memo } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import type { RootState } from '../../../store/store';
import { increment, decrement, reset } from '../../../features/counter/counterSlice';

// -------------------------------------------------------------
// DEMO USECALLBACK & REACT.MEMO
// -------------------------------------------------------------
// React.memo giúp component con KHÔNG render lại nếu props không đổi.
const ChildComponent = memo(({ onClick, name }: { onClick: () => void, name: string }) => {
  // Console log này để chứng minh nếu không dùng useCallback, 
  // Component con sẽ bị render lại vô tội vạ mỗi khi Component cha render.
  console.log(`[ChildComponent] Render: ${name}`);
  
  return (
    <button 
      onClick={onClick} 
      className="neo-button"
      style={{ margin: 'var(--space-4)' }}
    >
      Nút của {name} (Click me)
    </button>
  );
});

// -------------------------------------------------------------
// DEMO USEREDUCER
// -------------------------------------------------------------
type State = { count: number };
type Action = { type: 'TANG' } | { type: 'GIAM' } | { type: 'RESET' };

const reducer = (state: State, action: Action): State => {
  switch (action.type) {
    case 'TANG': return { count: state.count + 1 };
    case 'GIAM': return { count: state.count - 1 };
    case 'RESET': return { count: 0 };
    default: return state;
  }
};

export const AdvancedHooksDemo = () => {
  // 1. USE-REF: Lưu trữ giá trị không gây render lại, hoặc truy xuất DOM thật.
  const renderCountRef = useRef(0);
  const inputRef = useRef<HTMLInputElement>(null);
  
  // Tăng số lần render mỗi khi component cập nhật
  renderCountRef.current++;

  // 2. USE-REDUCER: Quản lý state phức tạp ở phạm vi LOCAL.
  // Thường dùng khi state tiếp theo phụ thuộc logic phức tạp vào state trước đó.
  const [localState, localDispatch] = useReducer(reducer, { count: 0 });

  // 3. REDUX TOOLKIT (Global State)
  // Quản lý state ở phạm vi TOÀN CỤC.
  const reduxCount = useSelector((state: RootState) => state.counter.value);
  const reduxDispatch = useDispatch();

  // 4. USE-CALLBACK: Ghi nhớ reference của hàm, giúp ChildComponent không bị re-render dư thừa.
  const handleChildClick = useCallback(() => {
    console.log("Child component was clicked!");
  }, []); // Cột mốc dependency array trống => Hàm này chỉ tạo 1 lần duy nhất

  // Hàm không dùng useCallback: Sẽ bị tạo lại mỗi lần AdvancedHooksDemo render, làm Child bị render theo.
  const handleChildClickBad = () => {
    console.log("Child component BAD was clicked!");
  };

  const focusInput = () => {
    // Tác động thẳng vào DOM
    if (inputRef.current) {
      inputRef.current.focus();
      inputRef.current.style.border = '2px solid red';
    }
  };

  return (
    <div className="neo-box" style={{ marginBottom: 'var(--space-32)', backgroundColor: 'var(--color-surface)' }}>
      <h2 style={{ color: 'var(--color-text)', marginTop: 0 }}>🔥 Các Hooks Còn Lại & Redux Toolkit (Global State)</h2>
      
      <p style={{ marginBottom: 'var(--space-16)' }}>Số lần component này render (dùng <b>useRef</b> để đếm ngầm): <strong>{renderCountRef.current}</strong></p>
      
      <div style={{ display: 'flex', gap: 'var(--space-16)', marginBottom: 'var(--space-16)', flexWrap: 'wrap' }}>
        {/* KHU VỰC 1: useRef */}
        <div className="neo-box" style={{ flex: 1, minWidth: '250px', backgroundColor: 'var(--color-primary)' }}>
          <h4 style={{ margin: '0 0 var(--space-8)' }}>1. useRef (DOM Manipulation)</h4>
          <input ref={inputRef} className="neo-input" placeholder="Tôi đang mờ nhạt..." style={{ marginBottom: 'var(--space-8)' }} />
          <button onClick={focusInput} className="neo-button secondary" style={{ width: '100%' }}>Click để Focus Input</button>
        </div>

        {/* KHU VỰC 2: useCallback */}
        <div className="neo-box" style={{ flex: 1, minWidth: '250px', backgroundColor: 'var(--color-warning)' }}>
          <h4 style={{ margin: '0 0 var(--space-8)' }}>2. useCallback + React.memo</h4>
          <p style={{ fontSize: '0.9rem', marginBottom: 'var(--space-8)' }}>Mở F12 Console. Ấn Tăng/Giảm bên dưới xem log.</p>
          <ChildComponent name="Tốt (useCallback)" onClick={handleChildClick} />
          <ChildComponent name="Xấu (No useCallback)" onClick={handleChildClickBad} />
        </div>
      </div>

      <div style={{ display: 'flex', gap: 'var(--space-16)', flexWrap: 'wrap' }}>
        {/* KHU VỰC 3: useReducer (Local) */}
        <div className="neo-box" style={{ flex: 1, minWidth: '250px', backgroundColor: 'var(--color-success)' }}>
          <h4 style={{ margin: '0 0 var(--space-8)' }}>3. useReducer (Trạng thái cục bộ)</h4>
          <h1 style={{ margin: 'var(--space-8) 0', color: 'var(--color-text)' }}>{localState.count}</h1>
          <button className="neo-button" onClick={() => localDispatch({ type: 'GIAM' })}>-</button>
          <button className="neo-button secondary" onClick={() => localDispatch({ type: 'RESET' })} style={{ margin: '0 var(--space-8)' }}>Reset</button>
          <button className="neo-button" onClick={() => localDispatch({ type: 'TANG' })}>+</button>
        </div>

        {/* KHU VỰC 4: Redux Toolkit (Global) */}
        <div className="neo-box" style={{ flex: 1, minWidth: '250px', backgroundColor: '#e0e7ff' }}>
          <h4 style={{ margin: '0 0 var(--space-8)' }}>4. Redux Toolkit (Trạng thái toàn cục)</h4>
          <h1 style={{ margin: 'var(--space-8) 0', color: 'var(--color-secondary)' }}>{reduxCount}</h1>
          <button className="neo-button" onClick={() => reduxDispatch(decrement())}>-</button>
          <button className="neo-button danger" onClick={() => reduxDispatch(reset())} style={{ margin: '0 var(--space-8)' }}>Reset</button>
          <button className="neo-button" onClick={() => reduxDispatch(increment())}>+</button>
          <p style={{ fontSize: '0.8rem', marginTop: 'var(--space-8)' }}>Dù sang trang khác quay lại, số này vẫn giữ (Global Store).</p>
        </div>
      </div>

    </div>
  );
};
