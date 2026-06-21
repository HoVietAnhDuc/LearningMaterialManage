import React from 'react';
import { Search, Bell, Moon, Sun } from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
  const [isDark, setIsDark] = React.useState(false);

  const toggleTheme = () => {
    setIsDark(!isDark);
    if (!isDark) {
      document.documentElement.setAttribute('data-theme', 'dark');
    } else {
      document.documentElement.removeAttribute('data-theme');
    }
  };

  return (
    <header className="navbar glass-panel">
      <div className="search-bar">
        <Search size={20} className="search-icon" />
        <input 
          type="text" 
          placeholder="Tìm kiếm tài liệu, môn học..." 
          className="search-input"
        />
      </div>

      <div className="navbar-actions">
        <button className="icon-btn" onClick={toggleTheme} title="Chế độ hiển thị">
          {isDark ? <Sun size={20} /> : <Moon size={20} />}
        </button>
        <button className="icon-btn" title="Thông báo">
          <Bell size={20} />
          <span className="badge-notification">3</span>
        </button>
      </div>
    </header>
  );
};

export default Navbar;
