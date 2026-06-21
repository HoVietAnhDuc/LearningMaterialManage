import React, { useState } from 'react';
import { Check, X, AlertTriangle, Eye } from 'lucide-react';
import './AdminDashboard.css';

const pendingMaterials = [
  { id: 101, title: 'Đề thi OOP 2025', uploader: 'Sinh viên X', date: '21/06/2026' },
  { id: 102, title: 'Tóm tắt lý thuyết Hệ điều hành', uploader: 'Sinh viên Y', date: '21/06/2026' },
];

const reportedMaterials = [
  { id: 201, title: 'Bài giải lab 1 (Bị báo cáo sai kiến thức)', reports: 5, uploader: 'Sinh viên Z' },
];

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('pending');

  const handleApprove = (id) => {
    alert(`Đã duyệt tài liệu ID: ${id}`);
  };

  const handleReject = (id) => {
    alert(`Đã từ chối tài liệu ID: ${id}`);
  };

  return (
    <div className="admin-container animate-fade-in">
      <div className="admin-header">
        <h1>Quản trị hệ thống</h1>
        <p>Phê duyệt tài liệu và xử lý báo cáo vi phạm.</p>
      </div>

      <div className="admin-tabs">
        <button 
          className={`tab-btn ${activeTab === 'pending' ? 'active' : ''}`}
          onClick={() => setActiveTab('pending')}
        >
          Chờ phê duyệt
          <span className="badge badge-warning">2</span>
        </button>
        <button 
          className={`tab-btn ${activeTab === 'reports' ? 'active' : ''}`}
          onClick={() => setActiveTab('reports')}
        >
          Báo cáo vi phạm
          <span className="badge badge-danger">1</span>
        </button>
      </div>

      <div className="admin-content glass-panel">
        {activeTab === 'pending' && (
          <div className="table-responsive">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Tên tài liệu</th>
                  <th>Người đăng</th>
                  <th>Ngày gửi</th>
                  <th>Hành động</th>
                </tr>
              </thead>
              <tbody>
                {pendingMaterials.map(m => (
                  <tr key={m.id}>
                    <td><strong>{m.title}</strong></td>
                    <td>{m.uploader}</td>
                    <td>{m.date}</td>
                    <td className="action-cell">
                      <button className="icon-btn-action view" title="Xem trước"><Eye size={18} /></button>
                      <button className="icon-btn-action approve" title="Phê duyệt" onClick={() => handleApprove(m.id)}><Check size={18} /></button>
                      <button className="icon-btn-action reject" title="Từ chối" onClick={() => handleReject(m.id)}><X size={18} /></button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {activeTab === 'reports' && (
          <div className="table-responsive">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Tên tài liệu</th>
                  <th>Người đăng</th>
                  <th>Số lượt báo cáo</th>
                  <th>Hành động</th>
                </tr>
              </thead>
              <tbody>
                {reportedMaterials.map(m => (
                  <tr key={m.id}>
                    <td><strong>{m.title}</strong></td>
                    <td>{m.uploader}</td>
                    <td><span className="badge badge-danger">{m.reports}</span></td>
                    <td className="action-cell">
                      <button className="btn btn-outline" style={{ padding: '0.25rem 0.75rem', fontSize: '0.85rem' }}>
                        Xem chi tiết
                      </button>
                      <button className="icon-btn-action reject" title="Xóa tài liệu"><X size={18} /></button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
