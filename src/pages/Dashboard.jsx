import React from 'react';
import MaterialCard from '../components/MaterialCard';
import './Dashboard.css';

const mockMaterials = [
  { id: 1, title: 'Cấu trúc dữ liệu và giải thuật (Slide bài giảng)', subject_name: 'IT101', uploader_name: 'Giảng viên A', download_count: 1240, isHot: true },
  { id: 2, title: 'Đề thi cuối kỳ Giải tích 1 (Có đáp án)', subject_name: 'MATH101', uploader_name: 'Sinh viên B', download_count: 850, isHot: true },
  { id: 3, title: 'Tài liệu hướng dẫn React Native từ Zero đến Hero', subject_name: 'IT302', uploader_name: 'Sinh viên C', download_count: 420, isHot: false },
  { id: 4, title: 'Bài tập nhóm Phân tích thiết kế hệ thống', subject_name: 'IT205', uploader_name: 'Nhóm 5', download_count: 120, isHot: false },
];

const Dashboard = () => {
  return (
    <div className="dashboard-container animate-fade-in">
      <div className="dashboard-header">
        <h1>Khám phá tài liệu</h1>
        <p>Tìm kiếm và tải xuống tài liệu học tập bạn cần.</p>
      </div>

      <section className="dashboard-section">
        <h2 className="section-title">Tài liệu nổi bật (HOT)</h2>
        <div className="materials-grid">
          {mockMaterials.filter(m => m.isHot).map(material => (
            <MaterialCard key={material.id} material={material} />
          ))}
        </div>
      </section>

      <section className="dashboard-section">
        <h2 className="section-title">Mới nhất</h2>
        <div className="materials-grid">
          {mockMaterials.map(material => (
            <MaterialCard key={material.id} material={material} />
          ))}
        </div>
      </section>
    </div>
  );
};

export default Dashboard;
