import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { BookOpen, Upload, Home, Shield } from 'lucide-react';
import './Sidebar.css';

const Sidebar = () => {
  const location = useLocation();

  const navItems = [
    { path: '/', name: 'Trang chủ', icon: <Home size={20} /> },
    { path: '/upload', name: 'Đóng góp tài liệu', icon: <Upload size={20} /> },
    { path: '/admin', name: 'Quản trị (Admin)', icon: <Shield size={20} /> },
  ];

  return (
    <div className="sidebar glass-panel">
      <div className="sidebar-logo">
        <BookOpen size={28} color="var(--primary-color)" />
        <h2>StudyHub</h2>
      </div>
      
      <nav className="sidebar-nav">
        {navItems.map((item) => (
          <Link 
            key={item.path} 
            to={item.path}
            className={`nav-item ${location.pathname === item.path ? 'active' : ''}`}
          >
            {item.icon}
            <span>{item.name}</span>
          </Link>
        ))}
      </nav>

      <div className="sidebar-footer">
        <div className="user-info">
          <div className="avatar">SV</div>
          <div>
            <p className="user-name">Sinh Viên</p>
            <p className="user-role">Học viên</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
