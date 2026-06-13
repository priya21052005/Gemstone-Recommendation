import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';

// Layout Components
import Sidebar from './components/Layout/Sidebar';
import Navbar from './components/Layout/Navbar';

// Page Components
import Login from './pages/Auth/Login';
import Register from './pages/Auth/Register';
import Dashboard from './pages/User/Dashboard';
import RecommendationForm from './pages/User/RecommendationForm';
import RecommendationResult from './pages/User/RecommendationResult';
import History from './pages/User/History';
import Favorites from './pages/User/Favorites';
import AdminDashboard from './pages/Admin/AdminDashboard';
import GemstoneManagement from './pages/Admin/GemstoneManagement';
import UserManagement from './pages/Admin/UserManagement';

// Common UI Loader
import Spinner from './components/Common/Spinner';

// Route guards
const PrivateRoute = ({ children }) => {
  const { isAuthenticated, loading } = useAuth();
  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center bg-[#f8fafc] dark:bg-[#080b11]">
        <Spinner size="lg" />
      </div>
    );
  }
  return isAuthenticated ? children : <Navigate to="/login" replace />;
};

const AdminRoute = ({ children }) => {
  const { isAuthenticated, isAdmin, loading } = useAuth();
  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center bg-[#f8fafc] dark:bg-[#080b11]">
        <Spinner size="lg" />
      </div>
    );
  }
  return isAuthenticated && isAdmin ? children : <Navigate to="/dashboard" replace />;
};

// Main Layout Wrapper
const MainLayout = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex h-screen bg-[#f8fafc] dark:bg-[#080b11] overflow-hidden transition-colors duration-300">
      <Sidebar isOpen={sidebarOpen} toggleSidebar={() => setSidebarOpen(!sidebarOpen)} />
      {/* Content pane offsets sidebar on desktop with lg:pl-64 */}
      <div className="flex flex-col flex-1 overflow-hidden lg:pl-64">
        <Navbar toggleSidebar={() => setSidebarOpen(!sidebarOpen)} />
        <main className="flex-1 overflow-y-auto p-4 sm:p-6">
          {children}
        </main>
      </div>
    </div>
  );
};

const AppRoutes = () => {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* Protected User Routes */}
      <Route
        path="/dashboard"
        element={
          <PrivateRoute>
            <MainLayout>
              <Dashboard />
            </MainLayout>
          </PrivateRoute>
        }
      />
      <Route
        path="/recommend"
        element={
          <PrivateRoute>
            <MainLayout>
              <RecommendationForm />
            </MainLayout>
          </PrivateRoute>
        }
      />
      <Route
        path="/recommendation/:id"
        element={
          <PrivateRoute>
            <MainLayout>
              <RecommendationResult />
            </MainLayout>
          </PrivateRoute>
        }
      />
      <Route
        path="/history"
        element={
          <PrivateRoute>
            <MainLayout>
              <History />
            </MainLayout>
          </PrivateRoute>
        }
      />
      <Route
        path="/favorites"
        element={
          <PrivateRoute>
            <MainLayout>
              <Favorites />
            </MainLayout>
          </PrivateRoute>
        }
      />

      {/* Protected Admin Routes */}
      <Route
        path="/admin/dashboard"
        element={
          <AdminRoute>
            <MainLayout>
              <AdminDashboard />
            </MainLayout>
          </AdminRoute>
        }
      />
      <Route
        path="/admin/gemstones"
        element={
          <AdminRoute>
            <MainLayout>
              <GemstoneManagement />
            </MainLayout>
          </AdminRoute>
        }
      />
      <Route
        path="/admin/users"
        element={
          <AdminRoute>
            <MainLayout>
              <UserManagement />
            </MainLayout>
          </AdminRoute>
        }
      />

      {/* Catch-all redirect */}
      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  );
};

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <Router>
          <AppRoutes />
        </Router>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
