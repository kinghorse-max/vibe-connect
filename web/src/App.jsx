import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuthStore } from './store/authStore';

// Pages
import SplashScreen from './pages/SplashScreen';
import Login from './pages/Login';
import Register from './pages/Register';
import Home from './pages/Home';
import Search from './pages/Search';
import Profile from './pages/Profile';
import SubjectProfile from './pages/SubjectProfile';
import BookingPage from './pages/BookingPage';
import Messages from './pages/Messages';
import Notifications from './pages/Notifications';
import Dashboard from './pages/Dashboard';
import CreatePost from './pages/CreatePost';
import ManageBookings from './pages/ManageBookings';
import AdminDashboard from './pages/AdminDashboard';
import AdminUsers from './pages/AdminUsers';
import AdminActivity from './pages/AdminActivity';

// Protected Route Component
const ProtectedRoute = ({ children }) => {
  const { user, token } = useAuthStore();
  
  if (!token || !user) {
    return <Navigate to="/login" replace />;
  }
  
  return children;
};

// Subject Only Route
const SubjectRoute = ({ children }) => {
  const { user } = useAuthStore();
  
  if (user?.userType !== 'subject') {
    return <Navigate to="/" replace />;
  }
  
  return children;
};

// Admin Only Route
const AdminRoute = ({ children }) => {
  const { user } = useAuthStore();
  
  if (!user?.isAdmin && user?.userType !== 'admin') {
    return <Navigate to="/" replace />;
  }
  
  return children;
};

function App() {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/splash" element={<SplashScreen />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      
      {/* Protected Routes - User Side */}
      <Route
        path="/"
        element={
          <ProtectedRoute>
            <Home />
          </ProtectedRoute>
        }
      />
      <Route
        path="/search"
        element={
          <ProtectedRoute>
            <Search />
          </ProtectedRoute>
        }
      />
      <Route
        path="/profile"
        element={
          <ProtectedRoute>
            <Profile />
          </ProtectedRoute>
        }
      />
      <Route
        path="/subject/:id"
        element={
          <ProtectedRoute>
            <SubjectProfile />
          </ProtectedRoute>
        }
      />
      <Route
        path="/book/:id"
        element={
          <ProtectedRoute>
            <BookingPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/messages"
        element={
          <ProtectedRoute>
            <Messages />
          </ProtectedRoute>
        }
      />
      <Route
        path="/notifications"
        element={
          <ProtectedRoute>
            <Notifications />
          </ProtectedRoute>
        }
      />
      
      {/* Protected Routes - Subject Side */}
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <SubjectRoute>
              <Dashboard />
            </SubjectRoute>
          </ProtectedRoute>
        }
      />
      <Route
        path="/create-post"
        element={
          <ProtectedRoute>
            <SubjectRoute>
              <CreatePost />
            </SubjectRoute>
          </ProtectedRoute>
        }
      />
      <Route
        path="/manage-bookings"
        element={
          <ProtectedRoute>
            <SubjectRoute>
              <ManageBookings />
            </SubjectRoute>
          </ProtectedRoute>
        }
      />
      
      
      {/* Protected Routes - Admin Side */}
      <Route
        path="/admin"
        element={
          <ProtectedRoute>
            <AdminRoute>
              <AdminDashboard />
            </AdminRoute>
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/users"
        element={
          <ProtectedRoute>
            <AdminRoute>
              <AdminUsers />
            </AdminRoute>
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/activity"
        element={
          <ProtectedRoute>
            <AdminRoute>
              <AdminActivity />
            </AdminRoute>
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/posts"
        element={
          <ProtectedRoute>
            <AdminRoute>
              <AdminUsers />
            </AdminRoute>
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/bookings"
        element={
          <ProtectedRoute>
            <AdminRoute>
              <AdminUsers />
            </AdminRoute>
          </ProtectedRoute>
        }
      />
      
      {/* Fallback */}
      <Route path="*" element={<Navigate to="/splash" replace />} />
    </Routes>
  );
}

export default App;
