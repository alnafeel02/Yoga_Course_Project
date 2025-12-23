import { createContext, useState, useEffect } from "react";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [admin, setAdmin] = useState(null);
  const [userRole, setUserRole] = useState(null); // 'user' or 'admin'
  const [loading, setLoading] = useState(true);

  // Load user/admin from localStorage if token exists
  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    const token = localStorage.getItem("token");
    const storedAdmin = JSON.parse(localStorage.getItem("admin"));
    const adminToken = localStorage.getItem("adminToken");
    const role = localStorage.getItem("userRole");

    if (storedUser && token) {
      setUser(storedUser);
      setUserRole('user');
    } else if (storedAdmin && adminToken) {
      setAdmin(storedAdmin);
      setUserRole('admin');
    }

    setLoading(false);
  }, []);

  // Login for regular user
  const login = (userData, token) => {
    localStorage.setItem("user", JSON.stringify(userData));
    localStorage.setItem("token", token);
    localStorage.setItem("userRole", "user");
    setUser(userData);
    setAdmin(null);
    setUserRole('user');
  };

  // Login for admin
  const adminLogin = (adminData, adminToken) => {
    localStorage.setItem("admin", JSON.stringify(adminData));
    localStorage.setItem("adminToken", adminToken);
    localStorage.setItem("userRole", "admin");
    setAdmin(adminData);
    setUser(null);
    setUserRole('admin');
  };

  // Logout
  const logout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    localStorage.removeItem("admin");
    localStorage.removeItem("adminToken");
    localStorage.removeItem("userRole");
    setUser(null);
    setAdmin(null);
    setUserRole(null);
  };

  // Get current token based on role
  const getToken = () => {
    if (userRole === 'user') {
      return localStorage.getItem("token");
    } else if (userRole === 'admin') {
      return localStorage.getItem("adminToken");
    }
    return null;
  };

  return (
    <AuthContext.Provider 
      value={{ 
        user, 
        admin,
        userRole,
        loading,
        login, 
        adminLogin,
        logout,
        getToken,
        isAuthenticated: !!(user || admin)
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
