import { Routes, Route, Navigate } from 'react-router-dom';
import { ProtectedRoute } from './ProtectedRoute';
import { PublicRoute } from './PublicRoute';
import Login from '../pages/Login';
import Register from '../pages/Register';
import { ROUTES } from './routes';

// Lazy load dashboard and other protected pages here when they're created
// import Dashboard from '../pages/Dashboard';
// import Profile from '../pages/Profile';
// import Settings from '../pages/Settings';

/**
 * AppRoutes Component
 * Main routing configuration for the application
 */
export const AppRoutes = () => {
  return (
    <Routes>
      {/* Public Routes */}
      <Route
        path={ROUTES.LOGIN}
        element={
          <PublicRoute>
            <Login loading={false} setLoading={() => {}} />
          </PublicRoute>
        }
      />

      <Route
        path={ROUTES.REGISTER}
        element={
          <PublicRoute>
            <Register loading={false} setLoading={() => {}} />
          </PublicRoute>
        }
      />

      {/* Home Route - Redirects based on auth status */}
      <Route
        path={ROUTES.HOME}
        element={
          <Navigate to={ROUTES.LOGIN} replace />
        }
      />

      {/* Protected Routes - Uncomment when pages are created */}
      {/* <Route
        path={ROUTES.DASHBOARD}
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path={ROUTES.PROFILE}
        element={
          <ProtectedRoute>
            <Profile />
          </ProtectedRoute>
        }
      />

      <Route
        path={ROUTES.SETTINGS}
        element={
          <ProtectedRoute>
            <Settings />
          </ProtectedRoute>
        }
      /> */}

      {/* 404 Not Found Route */}
       <Route path={ROUTES.NOT_FOUND} element={<NotFound />} />
    </Routes>
  );
};

/**
 * NotFound Component
 * Displayed when user navigates to an undefined route
 */
const NotFound = () => (
  <div className="flex items-center justify-center h-screen bg-gray-100">
    <div className="text-center">
      <h1 className="text-4xl font-bold text-gray-800 mb-4">404</h1>
      <p className="text-lg text-gray-600 mb-6">Page Not Found</p>
      <a
        href={ROUTES.HOME}
        className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
      >
        Go Home
      </a>
    </div>
  </div>
);
