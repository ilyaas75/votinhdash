// import { createContext, useContext, useEffect, useState } from 'react';
// import { authApi } from '../services/api';
// import { useNavigate } from 'react-router-dom';

// const AuthContext = createContext();

// export const AuthProvider = ({ children }) => {
//   const [user, setUser] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const navigate = useNavigate();

//   useEffect(() => {
//     const checkAuth = async () => {
//       try {
//         const token = localStorage.getItem('authToken');
//         if (token) {
//           const response = await authApi.getMe();
//           setUser(response.data);
//         }
//       } catch (error) {
//         console.error('Error checking auth:', error);
//         localStorage.removeItem('authToken');
//       } finally {
//         setLoading(false);
//       }
//     };

//     checkAuth();
//   }, []);

//   const login = async (credentials) => {
//     const response = await authApi.login(credentials);
//     localStorage.setItem('authToken', response.data.token);
//     setUser(response.data.user);
//   };

//   const logout = () => {
//     localStorage.removeItem('authToken');
//     setUser(null);
//     navigate('/login');
//   };

//   return (
//     <AuthContext.Provider value={{ user, loading, login, logout }}>
//       {children}
//     </AuthContext.Provider>
//   );
// };

// export const useAuth = () => useContext(AuthContext);
// import { createContext, useContext, useEffect, useState } from 'react';
// import { authApi } from '../services/api';

// const AuthContext = createContext();

// export const AuthProvider = ({ children }) => {
//   const [user, setUser] = useState(null);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const checkAuth = async () => {
//       try {
//         const token = localStorage.getItem('authToken');
//         if (token) {
//           const response = await authApi.getMe();
//           setUser(response.data);
//         }
//       } catch (error) {
//         console.error('Error checking auth:', error);
//         localStorage.removeItem('authToken');
//       } finally {
//         setLoading(false);
//       }
//     };

//     checkAuth();
//   }, []);

//   const login = async (credentials) => {
//     const response = await authApi.login(credentials);
//     localStorage.setItem('authToken', response.data.token);
//     setUser(response.data.user);
//     return response; // Return the response for components to handle navigation
//   };

//   const logout = () => {
//     localStorage.removeItem('authToken');
//     setUser(null);
//     return true; // Return success status for components to handle navigation
//   };

//   return (
//     <AuthContext.Provider value={{ user, loading, login, logout }}>
//       {children}
//     </AuthContext.Provider>
//   );
// };

// export const useAuth = () => useContext(AuthContext);
//update laugu soo darey
// import { createContext, useContext, useEffect, useState } from 'react';
// import { authApi } from '../services/api'; // update path as needed

// const AuthContext = createContext();

// export const AuthProvider = ({ children }) => {
//   const [user, setUser] = useState(null);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const checkAuth = async () => {
//       try {
//         const token = localStorage.getItem('authToken');
//         if (token) {
//           const response = await authApi.getMe();
//           setUser(response.data);
//         }
//       } catch (error) {
//         console.error('Error checking auth:', error);
//         localStorage.removeItem('authToken');
//         setUser(null);
//       } finally {
//         setLoading(false);
//       }
//     };

//     checkAuth();
//   }, []);

//   // Login function
//   const login = async (credentials) => {
//     try {
//       const response = await authApi.login(credentials);
//       const { token, user } = response.data;
//       localStorage.setItem('authToken', token);
//       setUser(user);
//       return { success: true, user };
//     } catch (error) {
//       console.error('Login failed:', error);
//       return { success: false, error };
//     }
//   };

//   // Logout function
//   const logout = () => {
//     localStorage.removeItem('authToken');
//     setUser(null);
//     return true;
//   };

//   return (
//     <AuthContext.Provider value={{ user, loading, login, logout }}>
//       {children}
//     </AuthContext.Provider>
//   );
// };

// export const useAuth = () => {
//   const context = useContext(AuthContext);
//   if (!context) {
//     throw new Error('useAuth must be used within an AuthProvider');
//   }
//   return context;
// };
// import { createContext, useContext, useEffect, useState } from 'react';
// import { authApi } from '../services/api';

// const AuthContext = createContext();

// export const AuthProvider = ({ children }) => {
//   const [user, setUser] = useState(null);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const checkAuth = async () => {
//       try {
//         const token = localStorage.getItem('authToken');
//         if (token) {
//           const response = await authApi.getMe();
//           setUser(response.data);
//         }
//       } catch (error) {
//         console.error('Error checking auth:', error);
//         localStorage.removeItem('authToken');
//         setUser(null);
//       } finally {
//         setLoading(false);
//       }
//     };

//     checkAuth();
//   }, []);

//   const login = async (credentials) => {
//     try {
//       const response = await authApi.login(credentials);
//       const { token, user } = response.data;
//       localStorage.setItem('authToken', token);
//       setUser(user);
//       return { success: true, user };
//     } catch (error) {
//       console.error('Login failed:', error);
//       return { 
//         success: false, 
//         error: error.response?.data?.message || 'Login failed' 
//       };
//     }
//   };

//   const logout = () => {
//     localStorage.removeItem('authToken');
//     setUser(null);
//     return true;
//   };

//   return (
//     <AuthContext.Provider value={{ user, loading, login, logout }}>
//       {children}
//     </AuthContext.Provider>
//   );
// };

// export const useAuth = () => {
//   const context = useContext(AuthContext);
//   if (!context) {
//     throw new Error('useAuth must be used within an AuthProvider');
//   }
//   return context;
// };
import { createContext, useContext, useEffect, useState } from 'react';
import { authApi } from '../services/api';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const normalizeRole = (role) => {
    if (!role) return 'ROLE_USER';
    return role.startsWith('ROLE_') ? role : `ROLE_${role}`;
  };

  const clearAuth = () => {
    localStorage.removeItem('authToken');
    setUser(null);
    setError(null);
  };

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const token = localStorage.getItem('authToken');
        if (!token) {
          setLoading(false);
          return;
        }

        const response = await authApi.getMe();
        if (!response.data) {
          throw new Error('No user data received');
        }

        setUser({
          ...response.data,
          role: normalizeRole(response.data.role)
        });
      } catch (error) {
        console.error('Auth check failed:', error);
        clearAuth();
        setError(error.message || 'Session expired');
      } finally {
        setLoading(false);
      }
    };

    checkAuth();
  }, []);

  const login = async (credentials) => {
    try {
      setLoading(true);
      setError(null);
      
      const response = await authApi.login(credentials);
      const token = response.data?.token || response.data?.accessToken;
      
      if (!token) {
        throw new Error('Authentication token missing');
      }

      localStorage.setItem('authToken', token);

      const userData = response.data?.user || response.data;
      if (!userData) {
        throw new Error('User data missing');
      }

      const normalizedUser = {
        ...userData,
        role: normalizeRole(userData.role)
      };

      setUser(normalizedUser);
      return { success: true, user: normalizedUser };
    } catch (error) {
      console.error('Login failed:', error);
      clearAuth();
      const errorMsg = error.response?.data?.message || 
                     error.message || 
                     'Login failed. Please try again.';
      setError(errorMsg);
      return { success: false, error: errorMsg };
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    clearAuth();
    return true;
  };

  return (
    <AuthContext.Provider value={{ 
      user, 
      loading, 
      error,
      login, 
      logout,
      isAuthenticated: !!user,
      isAdmin: user?.role === 'ROLE_ADMIN'
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};