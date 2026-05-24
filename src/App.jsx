import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Portfolio    from './pages/Portfolio.jsx';
import AdminLogin   from './pages/AdminLogin.jsx';
import AdminDashboard from './pages/AdminDashboard.jsx';
import { useAuth }  from './context/index.jsx';

function Protected({ children }) {
  const { user } = useAuth();
  return user ? children : <Navigate to="/admin/login" replace />;
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/"              element={<Portfolio />} />
        <Route path="/admin/login"   element={<AdminLogin />} />
        <Route path="/admin"         element={<Protected><AdminDashboard /></Protected>} />
        <Route path="/admin/*"       element={<Protected><AdminDashboard /></Protected>} />
        <Route path="*"              element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
