import React from 'react';
import { Link } from 'react-router-dom';

interface MainLayoutProps {
  children: React.ReactNode;
}

export const MainLayout = ({ children }: MainLayoutProps) => {
  return (
    <div style={{ padding: 'var(--space-32)', maxWidth: '900px', margin: '0 auto', textAlign: 'left' }}>
      <header className="neo-box" style={{ marginBottom: 'var(--space-32)', backgroundColor: 'var(--color-primary)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1 style={{ margin: 0, fontSize: '24px' }}>REACT INTERVIEW DEMO</h1>
        <nav style={{ display: 'flex', gap: 'var(--space-16)' }}>
          <Link to="/" className="neo-button" style={{ textDecoration: 'none' }}>Trang chủ</Link>
          <Link to="/about" className="neo-button secondary" style={{ textDecoration: 'none' }}>Giới thiệu</Link>
        </nav>
      </header>
      <main>
        {children}
      </main>
    </div>
  );
};
