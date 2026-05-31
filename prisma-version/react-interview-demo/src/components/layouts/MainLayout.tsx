import React from 'react';
import { Link } from 'react-router-dom';

interface MainLayoutProps {
  children: React.ReactNode;
}

export const MainLayout = ({ children }: MainLayoutProps) => {
  return (
    <div style={{ padding: '2rem', maxWidth: '800px', margin: '0 auto', textAlign: 'left' }}>
      <header style={{ marginBottom: '2rem', paddingBottom: '1rem', borderBottom: '1px solid #eee' }}>
        <nav style={{ display: 'flex', gap: '1rem' }}>
          <Link to="/">Trang chủ</Link>
          <Link to="/about">Giới thiệu</Link>
        </nav>
      </header>
      <main>
        {children}
      </main>
    </div>
  );
};
