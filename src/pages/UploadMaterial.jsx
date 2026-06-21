import React, { useState } from 'react';
import { UploadCloud, CheckCircle } from 'lucide-react';
import './UploadMaterial.css';

const UploadMaterial = () => {
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSuccess(true);
    setTimeout(() => setIsSuccess(false), 3000);
  };

  return (
    <div className="upload-container animate-fade-in">
      <div className="upload-header">
        <h1>Đóng góp tài liệu</h1>
        <p>Chia sẻ tài liệu học tập của bạn để giúp đỡ cộng đồng StudyHub.</p>
      </div>

      <div className="upload-card glass-panel">
        {isSuccess ? (
          <div className="success-message">
            <CheckCircle size={64} color="var(--success-color)" />
            <h2>Tải lên thành công!</h2>
            <p>Tài liệu của bạn đang ở trạng thái pending và chờ Admin phê duyệt.</p>
            <button className="btn btn-primary mt-4" onClick={() => setIsSuccess(false)}>
              Tải lên tài liệu khác
            </button>
          </div>
        ) : (
          <form className="upload-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Tên tài liệu</label>
              <input type="text" className="input-field" placeholder="Ví dụ: Slide bài giảng tuần 1..." required />
            </div>

            <div className="form-group">
              <label>Môn học</label>
              <select className="input-field" required>
                <option value="">-- Chọn môn học --</option>
                <option value="IT101">IT101 - Cấu trúc dữ liệu</option>
                <option value="MATH101">MATH101 - Giải tích 1</option>
                <option value="IT302">IT302 - Lập trình Mobile</option>
              </select>
            </div>

            <div className="form-group">
              <label>Mô tả ngắn gọn</label>
              <textarea className="input-field" rows="4" placeholder="Nhập mô tả tài liệu..."></textarea>
            </div>

            <div className="form-group">
              <label>File đính kèm (PDF, DOCX, ZIP)</label>
              <div className="file-drop-area">
                <UploadCloud size={48} color="var(--primary-light)" />
                <p>Kéo thả file vào đây hoặc nhấn để chọn file</p>
                <input type="file" className="file-input" required />
              </div>
            </div>

            <div className="form-actions">
              <button type="submit" className="btn btn-primary btn-lg">Gửi phê duyệt</button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

export default UploadMaterial;
