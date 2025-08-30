// import { useAuth } from '../context/AuthContext';
// import { Navigate, Outlet } from 'react-router-dom';

// const ProtectedRoute = () => {
//   const { user, loading } = useAuth();

//   if (loading) return <div>Loading...</div>;
//   if (!user) return <Navigate to="/login" replace />;

//   return <Outlet />;
// };

// export default ProtectedRoute;
//update lagu darey
// import { useAuth } from '../context/AuthContext';
// import { Navigate, Outlet } from 'react-router-dom';

// const ProtectedRoute = ({ roles = [] }) => {
//   const { user, loading } = useAuth();

//   if (loading) return <div>Loading...</div>;

//   if (!user) {
//     // User not logged in
//     return <Navigate to="/login" replace />;
//   }

//   if (roles.length > 0 && !roles.includes(user.role)) {
//     // User role not authorized
//     return <Navigate to="/login" replace />;
//   }

//   // User logged in and authorized
//   return <Outlet />;
// };

// export default ProtectedRoute;
import { useAuth } from '../context/AuthContext';
import { Navigate, Outlet, useLocation } from 'react-router-dom';

const ProtectedRoute = ({ roles = [] }) => {
  const { user, loading, isAuthenticated } = useAuth();
  const location = useLocation();

  if (loading) return <div className="flex justify-center items-center h-screen">Loading...</div>;

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (roles.length > 0) {
    const hasRequiredRole = roles.some(requiredRole => 
      user.role === requiredRole || 
      user.role === `ROLE_${requiredRole}` ||
      `ROLE_${user.role}` === requiredRole
    );

    if (!hasRequiredRole) {
      return <Navigate to="/unauthorized" replace />;
    }
  }

  return <Outlet />;
};

export default ProtectedRoute;
