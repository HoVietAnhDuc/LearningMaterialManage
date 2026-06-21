import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { BookOpen } from 'lucide-react';
import './Login.css';

const Login = () => {
  const navigate = useNavigate();
  const [role, setRole] = useState('student');

  const handleLogin = (e) => {
    e.preventDefault();
    if (role === 'admin') {
      navigate('/admin');
    } else {
      navigate('/');
    }
  };

  return (
    <div className="login-container">
      <div className="login-card glass-panel animate-fade-in">
        <div className="login-header">
          <BookOpen size={48} color="var(--primary-color)" />
          <h1>StudyHub</h1>
          <p>Nền tảng chia sẻ tài liệu học tập</p>
        </div>

        <form onSubmit={handleLogin} className="login-form">
          <div className="form-group">
            <label>Tài khoản</label>
            <input type="text" className="input-field" placeholder="Nhập mã sinh viên hoặc email" required />
          </div>
          
          <div className="form-group">
            <label>Mật khẩu</label>
            <input type="password" className="input-field" placeholder="Nhập mật khẩu" required />
          </div>

          <div className="form-group role-selector">
            <label>Đăng nhập với tư cách:</label>
            <div className="role-options">
              <label className="radio-label">
                <input 
                  type="radio" 
                  name="role" 
                  value="student" 
                  checked={role === 'student'}
                  onChange={(e) => setRole(e.target.value)} 
                />
                Sinh viên
              </label>
              <label className="radio-label">
                <input 
                  type="radio" 
                  name="role" 
                  value="admin" 
                  checked={role === 'admin'}
                  onChange={(e) => setRole(e.target.value)} 
                />
                Admin
              </label>
            </div>
          </div>

          <button type="submit" className="btn btn-primary login-btn">
            Đăng nhập
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
