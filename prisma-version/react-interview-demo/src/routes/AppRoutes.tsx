import { Routes, Route } from 'react-router-dom';
import { HomePage } from '../pages/Home/HomePage';
import { MainLayout } from '../components/layouts/MainLayout';

export const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/about" element={
        <MainLayout>
          <h2>Về dự án này</h2>
          <p>Đây là cấu trúc thư mục module hóa chuyên nghiệp (Feature-based structure).</p>
        </MainLayout>
      } />
    </Routes>
  );
};
