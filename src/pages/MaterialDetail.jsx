import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Download, AlertTriangle, FileText, Calendar, User } from 'lucide-react';
import './MaterialDetail.css';

const MaterialDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  // Mock data fetching based on ID
  const material = {
    id,
    title: 'Cấu trúc dữ liệu và giải thuật (Slide bài giảng)',
    subject_name: 'IT101 - Cấu trúc dữ liệu',
    uploader_name: 'Giảng viên A',
    upload_date: '20/06/2026',
    download_count: 1240,
    description: 'Bộ slide bài giảng đầy đủ môn Cấu trúc dữ liệu và giải thuật, bao gồm các chủ đề: mảng, danh sách liên kết, cây, đồ thị và các thuật toán sắp xếp, tìm kiếm cơ bản. Tài liệu rất phù hợp cho việc ôn thi.',
    file_type: 'PDF',
    file_size: '4.5 MB'
  };

  const handleDownload = () => {
    alert('Đang tải file xuống...');
    // Gọi API tăng download_count ở đây
  };

  const handleReport = () => {
    alert('Đã gửi báo cáo vi phạm cho Admin.');
  };

  return (
    <div className="material-detail-container animate-fade-in">
      <button className="btn btn-outline back-btn" onClick={() => navigate(-1)}>
        <ArrowLeft size={18} /> Quay lại
      </button>

      <div className="detail-card glass-panel">
        <div className="detail-header">
          <div className="detail-icon">
            <FileText size={48} color="white" />
          </div>
          <div className="detail-title-section">
            <span className="badge badge-primary">{material.subject_name}</span>
            <h1>{material.title}</h1>
            <div className="detail-meta">
              <span><User size={16} /> {material.uploader_name}</span>
              <span><Calendar size={16} /> {material.upload_date}</span>
              <span><Download size={16} /> {material.download_count} lượt tải</span>
            </div>
          </div>
        </div>

        <div className="detail-body">
          <h3>Mô tả tài liệu</h3>
          <p className="description">{material.description}</p>
          
          <div className="file-info-box">
            <div className="info-item">
              <span className="label">Định dạng</span>
              <span className="value">{material.file_type}</span>
            </div>
            <div className="info-item">
              <span className="label">Kích thước</span>
              <span className="value">{material.file_size}</span>
            </div>
          </div>
        </div>

        <div className="detail-actions">
          <button className="btn btn-primary btn-lg" onClick={handleDownload}>
            <Download size={20} /> Tải xuống tài liệu
          </button>
          
          <button className="btn btn-outline btn-report" onClick={handleReport}>
            <AlertTriangle size={18} /> Báo cáo vi phạm
          </button>
        </div>
      </div>
    </div>
  );
};

export default MaterialDetail;
