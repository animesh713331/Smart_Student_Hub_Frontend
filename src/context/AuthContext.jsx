import React, { createContext, useContext } from 'react';
import useLocalStorage from '../hooks/useLocalStorage'; // ✅ Correct import

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useLocalStorage('currentUser', null);

  const role = currentUser ? currentUser.role : null;

  const login = (userData) => {
    setCurrentUser(userData); // ✅ Store full user object
  };

  const logout = () => {
    setCurrentUser(null);
    localStorage.removeItem("currentUser");
  };

  return (
    <AuthContext.Provider value={{ currentUser, role, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
}
