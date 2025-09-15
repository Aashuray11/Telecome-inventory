import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Landing from './pages/Landing.jsx';
import Dashboard from './pages/Dashboard.jsx';
import Inventory from './pages/Inventory.jsx';
import Suppliers from './pages/Suppliers.jsx';
import Reports from './pages/Reports.jsx';
import Alerts from './pages/Alerts.jsx';
import UserManagement from './pages/UserManagement.jsx';
import Profile from './pages/Profile.jsx';
import Layout from './components/Layout.jsx';
import { useAuth } from './context/AuthContext.jsx';

const PrivateRoute = ({ children, roles }) => {
  const { user } = useAuth();
  if (!user) return <Navigate to="/" replace />; // unified landing acts as login/signup
  if (roles && !roles.includes(user.role)) return <Navigate to="/app" replace />;
  return children;
};

export default function App({ toggleTheme, themeMode }){
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
  <Route path="/app" element={<PrivateRoute><Layout toggleTheme={toggleTheme} themeMode={themeMode} /></PrivateRoute>}>
        <Route index element={<Dashboard />} />
        <Route path="inventory" element={<Inventory />} />
        <Route path="suppliers" element={<Suppliers />} />
        <Route path="reports" element={<PrivateRoute roles={['admin','manager']}><Reports /></PrivateRoute>} />
  <Route path="users" element={<PrivateRoute roles={['admin']}><UserManagement /></PrivateRoute>} />
        <Route path="alerts" element={<Alerts />} />
  <Route path="profile" element={<Profile />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
