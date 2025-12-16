// src/App.jsx
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Splash from './views/splash/view';
import Auth from './views/auth/view';
import Dashboard from './views/dashboard/view';

import Users from './views/users/view';
import Diagnoses from './views/diagnoses/view';
import Logs from './views/logs/view';
import Imaging from './views/imaging/view';
import Patients from './views/patients/view';
import Billing from './views/billing/view';

function ProtectedRoute({ children }) {
  const token = localStorage.getItem('token');
  if (!token) {
    return <Navigate to="/auth" replace />;
  }
  return children;
}

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Splash />} />
        <Route path="/auth" element={<Auth />} />

        {/* Protected layout that wraps all app pages */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        >
          {/* index → main dashboard cards */}
          <Route index element={null} />

          {/* nested pages – only main section changes */}
          <Route path="users" element={<Users />} />
          <Route path="diagnoses" element={<Diagnoses />} />
          <Route path="logs" element={<Logs />} />
          <Route path="imaging" element={<Imaging />} />
          <Route path="patients" element={<Patients />} />
          <Route path="billing" element={<Billing />} />
        </Route>

        {/* Catch-all → Splash */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
