import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import MaterialDetail from './pages/MaterialDetail';
import UploadMaterial from './pages/UploadMaterial';
import AdminDashboard from './pages/AdminDashboard';

function App() {
  // A simple layout wrapper for authenticated pages
  const AuthLayout = ({ children }) => (
    <div className="app-layout">
      <Sidebar />
      <div className="main-content">
        <Navbar />
        <div style={{ marginTop: 'var(--spacing-lg)' }}>
          {children}
        </div>
      </div>
    </div>
  );

  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        
        <Route path="/" element={<AuthLayout><Dashboard /></AuthLayout>} />
        <Route path="/material/:id" element={<AuthLayout><MaterialDetail /></AuthLayout>} />
        <Route path="/upload" element={<AuthLayout><UploadMaterial /></AuthLayout>} />
        <Route path="/admin" element={<AuthLayout><AdminDashboard /></AuthLayout>} />
        
        {/* Fallback route */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
